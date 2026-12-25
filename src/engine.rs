//! The media engine: ONE OS thread, ONE UDP socket, all peers multiplexed.
//!
//! str0m is sans-IO: each peer is an `Rtc` state machine we feed with UDP
//! input and drain via `poll_output()`. The loop is the classic shape from
//! str0m's chat example, extended with:
//!
//!   * rooms + per-subscriber "peers" sets (bonfire's proximity groups), so
//!     a publisher's media only fans out to the people in their conversation
//!     - never the whole office;
//!   * slot-based downstream: every subscriber pre-allocates N recvonly
//!     m-lines in its offer (audio_slots/video_slots). Publishers are mapped
//!     onto free slots - NO renegotiation, ever. With proximity groups of
//!     2-8 people, slots never run out in practice; if they do we steal the
//!     longest-idle slot.
//!
//! The control plane (axum, in main.rs) talks to this thread through an mpsc
//! channel; replies ride oneshot channels. The UDP read timeout doubles as
//! the command-poll tick, so a new session is admitted within ~20ms.
//!
//! Each loop turn blocks for at most one datagram, then drains what else is
//! queued without blocking (bounded by READ_BUDGET) before driving the
//! `Rtc`s again: under sustained media the socket never goes quiet for a
//! whole TICK, so "read until timeout" would starve forwarding, str0m's
//! timers and the command queue alike.

use crate::auth::Claims;
use anyhow::{Context, Result};
use std::collections::{HashMap, HashSet};
use std::io::ErrorKind;
use std::net::{SocketAddr, UdpSocket};
use std::sync::Arc;
use std::time::{Duration, Instant};
use str0m::change::{SdpAnswer, SdpOffer};
use str0m::channel::ChannelId;
use str0m::crypto::dtls::DtlsCert;
use str0m::media::{Direction, KeyframeRequestKind, MediaData, MediaKind, Mid};
use str0m::net::{Protocol, Receive};
use str0m::{Candidate, Event, IceConnectionState, Input, Output, Rtc};
use tokio::sync::mpsc::error::TryRecvError;
use tokio::sync::{mpsc, oneshot};

/// Max UDP datagram we accept (Ethernet MTU-ish; WebRTC keeps under this).
const MAX_DATAGRAM: usize = 2000;
/// Socket read timeout = how often we re-check commands & timeouts.
const TICK: Duration = Duration::from_millis(20);
/// A slot whose publisher said nothing for this long may be stolen.
const SLOT_IDLE_STEAL: Duration = Duration::from_secs(3);
/// Datagrams handled per loop turn before the `Rtc`s are driven again.
const READ_BUDGET: usize = 64;
/// A session that has not completed ICE+DTLS by then is dropped. ICE-lite
/// never times out on its own while no remote candidate is known, so a
/// client that posts an offer and vanishes would otherwise live forever.
const CONNECT_DEADLINE: Duration = Duration::from_secs(30);
/// Minimum spacing of keyframe requests relayed to one publisher track, so
/// a subscriber spamming PLI cannot make the whole group eat keyframes.
const KEYFRAME_MIN_INTERVAL: Duration = Duration::from_millis(500);

// ---------------------------------------------------------------------------
// Control-plane commands
// ---------------------------------------------------------------------------

pub enum Cmd {
    /// Accept an SDP offer for an authenticated user; reply with the answer.
    NewSession {
        claims: Claims,
        /// Parsed on the control plane so oversized / malformed SDP never
        /// costs the media thread anything.
        offer: SdpOffer,
        /// user_ids this subscriber should hear. None = everyone in the room.
        peers: Option<Vec<String>>,
        reply: oneshot::Sender<Result<NewSession>>,
    },
    /// Replace the peer set of a session (conversation group changed shape).
    SetPeers {
        session_id: u64,
        claims: Claims,
        peers: Option<Vec<String>>,
        reply: oneshot::Sender<Result<()>>,
    },
    /// Tear a session down (client left the office).
    Drop {
        session_id: u64,
        claims: Claims,
        reply: oneshot::Sender<Result<()>>,
    },
    /// Lightweight introspection for /v1/stats, scoped to one room so a
    /// token from one tenant cannot enumerate another tenant's rooms.
    Stats {
        room: String,
        reply: oneshot::Sender<StatsSnapshot>,
    },
    /// The session's current slot bindings: slot mid -> publisher user_id.
    /// Clients poll this to label tiles (the slot model carries no identity).
    Slots {
        session_id: u64,
        claims: Claims,
        reply: oneshot::Sender<Result<HashMap<String, String>>>,
    },
}

pub struct NewSession {
    pub session_id: u64,
    pub answer_sdp: String,
}

#[derive(serde::Serialize)]
pub struct StatsSnapshot {
    pub sessions: usize,
    pub rooms: HashMap<String, usize>,
}

// ---------------------------------------------------------------------------
// Per-peer state
// ---------------------------------------------------------------------------

/// One pre-allocated downstream m-line of a subscriber, dynamically bound to
/// a publisher's upstream track.
#[derive(Clone, Debug)]
struct Slot {
    mid: Mid,
    kind: MediaKind,
    /// (publisher session id, publisher's upstream mid) currently mapped here.
    src: Option<(u64, Mid)>,
    last_data: Instant,
}

/// Downstream slot table for a subscriber. Extracted so binding / release
/// logic is unit-testable without standing up a full `Rtc`.
#[derive(Clone, Debug, Default)]
struct SlotTable {
    slots: Vec<Slot>,
}

impl SlotTable {
    fn push(&mut self, mid: Mid, kind: MediaKind, now: Instant) {
        self.slots.push(Slot {
            mid,
            kind,
            src: None,
            last_data: now,
        });
    }

    fn count_kind(&self, kind: MediaKind) -> usize {
        self.slots.iter().filter(|s| s.kind == kind).count()
    }

    /// Find the slot currently bound to `(publisher, mid)`, or bind a free /
    /// stealable one. Returns `(slot_mid, newly_bound)`.
    fn slot_for(&mut self, src: (u64, Mid), kind: MediaKind, now: Instant) -> Option<(Mid, bool)> {
        if let Some(s) = self
            .slots
            .iter_mut()
            .find(|s| s.kind == kind && s.src == Some(src))
        {
            s.last_data = now;
            return Some((s.mid, false));
        }
        // free slot first, otherwise steal the longest-idle one past SLOT_IDLE_STEAL
        let candidate = self
            .slots
            .iter_mut()
            .filter(|s| s.kind == kind)
            .filter(|s| s.src.is_none() || now.duration_since(s.last_data) > SLOT_IDLE_STEAL)
            .min_by_key(|s| (s.src.is_some(), s.last_data));
        let s = candidate?;
        s.src = Some(src);
        s.last_data = now;
        Some((s.mid, true))
    }

    /// Unbind every slot fed by a departed publisher session.
    fn release_publisher(&mut self, publisher_id: u64) {
        for s in self.slots.iter_mut() {
            if matches!(s.src, Some((id, _)) if id == publisher_id) {
                s.src = None;
            }
        }
    }

    /// Unbind publishers that are no longer heard (peer-set shrink) or whose
    /// session has already gone away.
    fn release_unheard(&mut self, peers: &Peers, pub_users: &HashMap<u64, Arc<str>>) {
        for s in self.slots.iter_mut() {
            let Some((pub_id, _)) = s.src else { continue };
            let heard = match pub_users.get(&pub_id) {
                None => false, // publisher session gone
                Some(user) => hears(peers, user),
            };
            if !heard {
                s.src = None;
            }
        }
    }

    fn bindings(&self) -> impl Iterator<Item = (Mid, u64)> + '_ {
        self.slots
            .iter()
            .filter_map(|s| s.src.map(|(pub_id, _)| (s.mid, pub_id)))
    }

    fn src_for_mid(&self, mid: Mid) -> Option<(u64, Mid)> {
        self.slots.iter().find(|s| s.mid == mid).and_then(|s| s.src)
    }
}

/// Who a subscriber hears. None = everyone in the room. A set, not a list:
/// it is consulted for every forwarded packet.
type Peers = Option<HashSet<String>>;

fn peer_set(peers: Option<Vec<String>>) -> Peers {
    peers.map(|list| list.into_iter().collect())
}

fn would_block(e: &std::io::Error) -> bool {
    matches!(e.kind(), ErrorKind::WouldBlock | ErrorKind::TimedOut)
}

fn hears(peers: &Peers, publisher_user: &str) -> bool {
    match peers {
        None => true,
        Some(set) => set.contains(publisher_user),
    }
}

struct Client {
    id: u64,
    // Arc: cloned on every forwarded packet, a refcount bump not a copy.
    user_id: Arc<str>,
    room: Arc<str>,
    /// Who this client hears. None = everyone in the room.
    peers: Peers,
    rtc: Rtc,
    /// When str0m next wants `Input::Timeout` (from its last `Output::Timeout`).
    next_timeout: Instant,
    created: Instant,
    /// Last keyframe request relayed to each of this client's uplinks.
    last_keyframe_req: HashMap<Mid, Instant>,
    /// Their upstream (publishing) m-lines.
    uplinks: HashMap<Mid, MediaKind>,
    /// Our pre-allocated downstream m-lines toward them.
    slots: SlotTable,
    connected: bool,
    _data_channels: Vec<ChannelId>,
}

impl Client {
    fn is(&self, session_id: u64, claims: &Claims) -> bool {
        self.id == session_id && *self.user_id == *claims.user_id && *self.room == *claims.room
    }
}

// ---------------------------------------------------------------------------
// Engine
// ---------------------------------------------------------------------------

pub struct Engine {
    socket: UdpSocket,
    advertised: SocketAddr,
    clients: Vec<Client>,
    /// Source address -> index in `clients`, so steady-state SRTP finds its
    /// session in O(1) instead of probing every `Rtc`. Indices shift on
    /// removal, so any removal clears it; it refills on the next packets.
    by_addr: HashMap<SocketAddr, usize>,
    /// One DTLS certificate for every session, generated at startup: the
    /// fingerprint travels in each answer, and minting a key pair per
    /// session would stall media forwarding on every join.
    dtls_cert: DtlsCert,
    next_id: u64,
    cmd_rx: mpsc::Receiver<Cmd>,
    audio_slots: usize,
    video_slots: usize,
}

impl Engine {
    pub fn new(
        socket: UdpSocket,
        advertised: SocketAddr,
        cmd_rx: mpsc::Receiver<Cmd>,
        audio_slots: usize,
        video_slots: usize,
    ) -> Result<Self> {
        socket
            .set_read_timeout(Some(TICK))
            .context("set_read_timeout")?;
        let dtls_cert = str0m::crypto::from_feature_flags()
            .dtls_provider
            .generate_certificate()
            .context("generating the DTLS certificate")?;
        Ok(Self {
            socket,
            advertised,
            clients: Vec::new(),
            by_addr: HashMap::new(),
            dtls_cert,
            next_id: 1,
            cmd_rx,
            audio_slots,
            video_slots,
        })
    }

    /// Blocking loop - run on a dedicated thread. Exits when the control
    /// plane drops its command sender (process shutdown).
    pub fn run(mut self) {
        let mut buf = vec![0u8; MAX_DATAGRAM];
        loop {
            if !self.drain_commands() {
                tracing::info!("media engine shutting down");
                break;
            }
            self.drive_clients();
            self.read_socket(&mut buf);
            self.reap_dead();
        }
    }

    // ---- control plane ----------------------------------------------------

    /// Drain pending control commands. Returns `false` when the control
    /// channel is closed (all senders dropped) and the media loop should exit.
    fn drain_commands(&mut self) -> bool {
        loop {
            match self.cmd_rx.try_recv() {
                Ok(cmd) => self.handle_cmd(cmd),
                Err(TryRecvError::Empty) => return true,
                Err(TryRecvError::Disconnected) => return false,
            }
        }
    }

    fn handle_cmd(&mut self, cmd: Cmd) {
        match cmd {
            Cmd::NewSession {
                claims,
                offer,
                peers,
                reply,
            } => {
                let res = self.accept_session(claims, offer, peers);
                let _ = reply.send(res);
            }
            Cmd::SetPeers {
                session_id,
                claims,
                peers,
                reply,
            } => {
                let res = self.set_peers(session_id, &claims, peers);
                let _ = reply.send(res);
            }
            Cmd::Drop {
                session_id,
                claims,
                reply,
            } => {
                if let Some(idx) = self.clients.iter().position(|c| c.is(session_id, &claims)) {
                    self.remove_client(idx);
                    let _ = reply.send(Ok(()));
                } else {
                    let _ = reply.send(Err(anyhow::anyhow!("unknown session")));
                }
            }
            Cmd::Slots {
                session_id,
                claims,
                reply,
            } => {
                let res = self.slot_bindings(session_id, &claims);
                let _ = reply.send(res);
            }
            Cmd::Stats { room, reply } => {
                let here = self.clients.iter().filter(|c| *c.room == *room).count();
                let mut rooms = HashMap::new();
                if here > 0 {
                    rooms.insert(room, here);
                }
                let _ = reply.send(StatsSnapshot {
                    sessions: self.clients.len(),
                    rooms,
                });
            }
        }
    }

    /// Replace the peer set and immediately free slots bound to publishers
    /// the subscriber no longer hears (proximity group shrink / walk-away).
    fn set_peers(
        &mut self,
        session_id: u64,
        claims: &Claims,
        peers: Option<Vec<String>>,
    ) -> Result<()> {
        let pub_users: HashMap<u64, Arc<str>> = self
            .clients
            .iter()
            .filter(|c| *c.room == *claims.room)
            .map(|c| (c.id, c.user_id.clone()))
            .collect();
        let Some(c) = self.clients.iter_mut().find(|c| c.is(session_id, claims)) else {
            return Err(anyhow::anyhow!("unknown session"));
        };
        c.peers = peer_set(peers);
        c.slots.release_unheard(&c.peers, &pub_users);
        Ok(())
    }

    fn slot_bindings(&self, session_id: u64, claims: &Claims) -> Result<HashMap<String, String>> {
        let idx = self
            .clients
            .iter()
            .position(|c| c.is(session_id, claims))
            .ok_or_else(|| anyhow::anyhow!("unknown session"))?;
        let mut map = HashMap::new();
        for (mid, pub_id) in self.clients[idx].slots.bindings() {
            if let Some(p) = self.clients.iter().find(|c| c.id == pub_id) {
                map.insert(mid.to_string(), p.user_id.to_string());
            }
        }
        Ok(map)
    }

    fn accept_session(
        &mut self,
        claims: Claims,
        offer: SdpOffer,
        peers: Option<Vec<String>>,
    ) -> Result<NewSession> {
        // One session per (user, room): a reconnect replaces the old leg.
        if let Some(old) = self
            .clients
            .iter()
            .position(|c| *c.user_id == *claims.user_id && *c.room == *claims.room)
        {
            self.remove_client(old);
        }

        let now = Instant::now();
        let mut rtc = Rtc::builder()
            // ICE-lite: we are the reachable side; we only answer STUN checks.
            .set_ice_lite(true)
            .set_dtls_cert(self.dtls_cert.clone())
            .build(now);
        let candidate = Candidate::host(self.advertised, Protocol::Udp)
            .map_err(|e| anyhow::anyhow!("host candidate: {e}"))?;
        rtc.add_local_candidate(candidate);

        let answer: SdpAnswer = rtc
            .sdp_api()
            .accept_offer(offer)
            .map_err(|e| anyhow::anyhow!("accept_offer: {e}"))?;

        let id = self.next_id;
        self.next_id += 1;
        tracing::info!(session = id, user = %claims.user_id, room = %claims.room, "session created");
        self.clients.push(Client {
            id,
            user_id: claims.user_id.into(),
            room: claims.room.into(),
            peers: peer_set(peers),
            rtc,
            next_timeout: now,
            created: now,
            last_keyframe_req: HashMap::new(),
            uplinks: HashMap::new(),
            slots: SlotTable::default(),
            connected: false,
            _data_channels: Vec::new(),
        });

        Ok(NewSession {
            session_id: id,
            answer_sdp: answer.to_sdp_string(),
        })
    }

    // ---- media plane ------------------------------------------------------

    /// Poll every client until it returns Timeout, forwarding media between
    /// them. Forwarding writes into OTHER clients, possibly ones already
    /// polled this round, so any event triggers another round.
    fn drive_clients(&mut self) {
        loop {
            let now = Instant::now();
            let mut progressed = false;
            for i in 0..self.clients.len() {
                // str0m's contract: feed time only once its deadline is due.
                if self.clients[i].next_timeout <= now {
                    let _ = self.clients[i].rtc.handle_input(Input::Timeout(now));
                }
                loop {
                    match self.clients[i].rtc.poll_output() {
                        Ok(Output::Timeout(t)) => {
                            self.clients[i].next_timeout = t;
                            break;
                        }
                        Ok(Output::Transmit(t)) => {
                            if let Err(e) = self.socket.send_to(&t.contents, t.destination) {
                                tracing::debug!("udp send_to {}: {}", t.destination, e);
                            }
                        }
                        Ok(Output::Event(event)) => {
                            self.handle_event(i, event, now);
                            progressed = true;
                        }
                        Err(e) => {
                            tracing::warn!(session = self.clients[i].id, "rtc error: {e}");
                            self.clients[i].rtc.disconnect();
                            break;
                        }
                    }
                }
            }
            if !progressed {
                break;
            }
        }
    }

    fn handle_event(&mut self, idx: usize, event: Event, now: Instant) {
        match event {
            Event::Connected => {
                self.clients[idx].connected = true;
                tracing::info!(session = self.clients[idx].id, "connected");
            }
            Event::IceConnectionStateChange(IceConnectionState::Disconnected) => {
                tracing::info!(session = self.clients[idx].id, "ice disconnected");
                self.clients[idx].rtc.disconnect();
            }
            Event::IceConnectionStateChange(_) => {}
            Event::MediaAdded(added) => {
                let c = &mut self.clients[idx];
                // Directions are from the CLIENT's point of view in the offer;
                // str0m reports our local view: RecvOnly = they publish to us,
                // SendOnly = a downstream slot we may write to.
                match added.direction {
                    Direction::RecvOnly | Direction::SendRecv => {
                        c.uplinks.insert(added.mid, added.kind);
                        tracing::debug!(session = c.id, mid = %added.mid, kind = ?added.kind, "uplink");
                    }
                    Direction::SendOnly => {
                        // cap what one client may pre-allocate (a hostile
                        // offer with hundreds of m-lines must not balloon us)
                        let cap = match added.kind {
                            MediaKind::Audio => self.audio_slots,
                            MediaKind::Video => self.video_slots,
                        };
                        if c.slots.count_kind(added.kind) >= cap {
                            tracing::debug!(session = c.id, mid = %added.mid, "slot over cap, ignored");
                        } else {
                            c.slots.push(added.mid, added.kind, now);
                            tracing::debug!(session = c.id, mid = %added.mid, kind = ?added.kind, "slot");
                        }
                    }
                    Direction::Inactive => {}
                }
            }
            Event::MediaData(data) => self.forward(idx, data, now),
            Event::KeyframeRequest(req) => {
                // A subscriber asks for a keyframe on one of its slots:
                // relay to the publisher currently feeding that slot.
                if let Some((pub_id, pub_mid)) = self.clients[idx].slots.src_for_mid(req.mid) {
                    self.request_keyframe(pub_id, pub_mid, req.kind);
                }
            }
            _ => {}
        }
    }

    /// Fan a publisher's media out to every connected room-mate whose peer
    /// set includes the publisher.
    fn forward(&mut self, from_idx: usize, data: MediaData, now: Instant) {
        let (from_id, from_user, from_room) = {
            let c = &self.clients[from_idx];
            (c.id, Arc::clone(&c.user_id), Arc::clone(&c.room))
        };
        let kind = match self.clients[from_idx].uplinks.get(&data.mid) {
            Some(k) => *k,
            None => return, // data on a non-uplink mid: ignore
        };

        let mut want_keyframe = false;
        for i in 0..self.clients.len() {
            if i == from_idx {
                continue;
            }
            {
                let sub = &self.clients[i];
                if !sub.connected || *sub.room != *from_room || !hears(&sub.peers, &from_user) {
                    continue;
                }
            }
            let Some((slot_mid, newly_bound)) =
                self.clients[i]
                    .slots
                    .slot_for((from_id, data.mid), kind, now)
            else {
                continue; // no slot available - drop for this subscriber
            };
            // freshly bound video slots need a keyframe to start decoding
            if newly_bound && kind == MediaKind::Video {
                want_keyframe = true;
            }
            let sub = &mut self.clients[i];
            let Some(writer) = sub.rtc.writer(slot_mid) else {
                continue;
            };
            let Some(pt) = writer.match_params(data.params) else {
                continue; // no compatible codec on this slot
            };
            if let Err(e) = writer.write(pt, data.network_time, data.time, data.data.clone()) {
                tracing::debug!(session = sub.id, "write: {e}");
            }
        }
        if want_keyframe {
            self.request_keyframe(from_id, data.mid, KeyframeRequestKind::Pli);
        }
    }

    fn request_keyframe(&mut self, publisher_id: u64, mid: Mid, kind: KeyframeRequestKind) {
        let Some(p) = self.clients.iter_mut().find(|c| c.id == publisher_id) else {
            return;
        };
        let now = Instant::now();
        if let Some(last) = p.last_keyframe_req.get(&mid) {
            if now.duration_since(*last) < KEYFRAME_MIN_INTERVAL {
                return;
            }
        }
        p.last_keyframe_req.insert(mid, now);
        if let Some(mut writer) = p.rtc.writer(mid) {
            if let Err(e) = writer.request_keyframe(None, kind) {
                tracing::debug!(session = publisher_id, "request_keyframe: {e}");
            }
        }
    }

    // ---- socket -----------------------------------------------------------

    /// Wait up to TICK for one datagram, then drain what else is already
    /// queued without blocking, at most READ_BUDGET in all.
    fn read_socket(&mut self, buf: &mut [u8]) {
        match self.socket.recv_from(buf) {
            Ok((n, source)) => self.handle_datagram(&buf[..n], source),
            Err(e) if would_block(&e) => return,
            Err(e) => {
                tracing::warn!("udp recv: {e}");
                return;
            }
        }
        if let Err(e) = self.socket.set_nonblocking(true) {
            tracing::warn!("udp set_nonblocking: {e}");
            return;
        }
        for _ in 1..READ_BUDGET {
            match self.socket.recv_from(buf) {
                Ok((n, source)) => self.handle_datagram(&buf[..n], source),
                Err(e) if would_block(&e) => break,
                Err(e) => {
                    tracing::warn!("udp recv: {e}");
                    break;
                }
            }
        }
        if let Err(e) = self.socket.set_nonblocking(false) {
            tracing::warn!("udp set_nonblocking: {e}");
        }
    }

    fn handle_datagram(&mut self, datagram: &[u8], source: SocketAddr) {
        let Ok(contents) = datagram.try_into() else {
            return;
        };
        let input = Input::Receive(
            Instant::now(),
            Receive {
                proto: Protocol::Udp,
                source,
                destination: self.advertised,
                contents,
            },
        );
        // str0m demuxes: ICE by STUN ufrag, SRTP by known source. Try the
        // session last seen at this address before probing all of them.
        let cached = self
            .by_addr
            .get(&source)
            .copied()
            .filter(|&i| i < self.clients.len() && self.clients[i].rtc.accepts(&input));
        let idx = cached.or_else(|| {
            let i = self.clients.iter().position(|c| c.rtc.accepts(&input))?;
            self.by_addr.insert(source, i);
            Some(i)
        });
        let Some(idx) = idx else {
            tracing::trace!("datagram from unknown source {source}");
            return;
        };
        let client = &mut self.clients[idx];
        if let Err(e) = client.rtc.handle_input(input) {
            tracing::debug!(session = client.id, "handle_input: {e}");
        }
    }

    // ---- lifecycle --------------------------------------------------------

    fn reap_dead(&mut self) {
        let now = Instant::now();
        for c in self.clients.iter_mut() {
            if !c.connected && c.rtc.is_alive() && now.duration_since(c.created) > CONNECT_DEADLINE
            {
                tracing::info!(session = c.id, "never connected, dropping");
                c.rtc.disconnect();
            }
        }
        while let Some(idx) = self.clients.iter().position(|c| !c.rtc.is_alive()) {
            tracing::info!(session = self.clients[idx].id, "session ended");
            self.remove_client(idx);
        }
    }

    /// The single removal path: keeps the address cache and every other
    /// subscriber's slot table consistent.
    fn remove_client(&mut self, idx: usize) {
        let id = self.clients.remove(idx).id;
        self.by_addr.clear();
        self.publisher_gone(id);
    }

    fn publisher_gone(&mut self, publisher_id: u64) {
        for c in self.clients.iter_mut() {
            c.slots.release_publisher(publisher_id);
        }
    }
}

// ---------------------------------------------------------------------------
// Unit tests (slot binding, peer filtering, steal policy)
// ---------------------------------------------------------------------------

#[cfg(test)]
mod tests {
    use super::*;

    fn mid(s: &str) -> Mid {
        Mid::from(s)
    }

    fn table_with(kind: MediaKind, n: usize, now: Instant) -> SlotTable {
        let mut t = SlotTable::default();
        for i in 0..n {
            t.push(mid(&format!("{kind:?}{i}")), kind, now);
        }
        t
    }

    #[test]
    fn hears_everyone_when_peers_none() {
        assert!(hears(&None, "anyone"));
    }

    #[test]
    fn hears_only_listed_peers() {
        let peers = peer_set(Some(vec!["a".into(), "b".into()]));
        assert!(hears(&peers, "a"));
        assert!(hears(&peers, "b"));
        assert!(!hears(&peers, "c"));
    }

    #[test]
    fn slot_for_binds_free_then_reuses() {
        let now = Instant::now();
        let mut t = table_with(MediaKind::Audio, 2, now);
        let src = (1, mid("up"));
        let (s1, new1) = t.slot_for(src, MediaKind::Audio, now).unwrap();
        let (s2, new2) = t.slot_for(src, MediaKind::Audio, now).unwrap();
        assert!(new1);
        assert!(!new2);
        assert_eq!(s1, s2);
        // only one slot occupied
        assert_eq!(t.slots.iter().filter(|s| s.src.is_some()).count(), 1);
    }

    #[test]
    fn slot_for_fills_free_slots_before_stealing() {
        let now = Instant::now();
        let mut t = table_with(MediaKind::Audio, 2, now);
        let (a, _) = t.slot_for((1, mid("u1")), MediaKind::Audio, now).unwrap();
        let (b, _) = t.slot_for((2, mid("u2")), MediaKind::Audio, now).unwrap();
        assert_ne!(a, b);
        // both occupied; a third publisher with no idle steal window fails
        assert!(t.slot_for((3, mid("u3")), MediaKind::Audio, now).is_none());
    }

    #[test]
    fn slot_for_steals_longest_idle_past_threshold() {
        let t0 = Instant::now();
        let mut t = table_with(MediaKind::Video, 1, t0);
        let (stolen_mid, _) = t.slot_for((1, mid("old")), MediaKind::Video, t0).unwrap();
        // mark as idle past the steal window
        t.slots[0].last_data = t0;
        let later = t0 + SLOT_IDLE_STEAL + Duration::from_millis(1);
        let (got, newly) = t
            .slot_for((2, mid("new")), MediaKind::Video, later)
            .unwrap();
        assert_eq!(got, stolen_mid);
        assert!(newly);
        assert_eq!(t.slots[0].src, Some((2, mid("new"))));
    }

    #[test]
    fn slot_for_does_not_steal_before_idle_threshold() {
        let t0 = Instant::now();
        let mut t = table_with(MediaKind::Video, 1, t0);
        t.slot_for((1, mid("old")), MediaKind::Video, t0).unwrap();
        let soon = t0 + Duration::from_secs(1); // < SLOT_IDLE_STEAL
        assert!(t
            .slot_for((2, mid("new")), MediaKind::Video, soon)
            .is_none());
    }

    #[test]
    fn release_publisher_clears_matching_slots() {
        let now = Instant::now();
        let mut t = table_with(MediaKind::Audio, 2, now);
        t.slot_for((10, mid("a")), MediaKind::Audio, now).unwrap();
        t.slot_for((20, mid("b")), MediaKind::Audio, now).unwrap();
        t.release_publisher(10);
        assert!(t.slots.iter().any(|s| s.src == Some((20, mid("b")))));
        assert!(t.slots.iter().all(|s| s.src != Some((10, mid("a")))));
    }

    #[test]
    fn release_unheard_drops_publishers_outside_peer_set() {
        let now = Instant::now();
        let mut t = table_with(MediaKind::Audio, 2, now);
        t.slot_for((1, mid("a")), MediaKind::Audio, now).unwrap();
        t.slot_for((2, mid("b")), MediaKind::Audio, now).unwrap();
        let mut users = HashMap::new();
        users.insert(1, Arc::from("alice"));
        users.insert(2, Arc::from("bob"));
        let peers = peer_set(Some(vec!["alice".into()]));
        t.release_unheard(&peers, &users);
        let remaining: Vec<_> = t.bindings().map(|(_, id)| id).collect();
        assert_eq!(remaining, vec![1]);
    }

    #[test]
    fn release_unheard_drops_gone_publisher_sessions() {
        let now = Instant::now();
        let mut t = table_with(MediaKind::Audio, 1, now);
        t.slot_for((99, mid("gone")), MediaKind::Audio, now)
            .unwrap();
        let users = HashMap::new(); // session 99 no longer present
        t.release_unheard(&None, &users);
        assert!(t.slots.iter().all(|s| s.src.is_none()));
    }

    /// Media arriving more often than TICK must not keep the loop inside
    /// read_socket: commands (and forwarding) still get served.
    #[test]
    fn steady_udp_traffic_does_not_starve_the_loop() {
        use std::sync::atomic::{AtomicBool, Ordering};

        let socket = UdpSocket::bind("127.0.0.1:0").unwrap();
        let addr = socket.local_addr().unwrap();
        let (cmd_tx, cmd_rx) = mpsc::channel(4);
        let engine = Engine::new(socket, addr, cmd_rx, 8, 4).unwrap();
        let media = std::thread::spawn(move || engine.run());

        let stop = Arc::new(AtomicBool::new(false));
        let flood = {
            let stop = stop.clone();
            std::thread::spawn(move || {
                let tx = UdpSocket::bind("127.0.0.1:0").unwrap();
                while !stop.load(Ordering::Relaxed) {
                    let _ = tx.send_to(&[0x80; 100], addr); // RTP-looking junk
                    std::thread::sleep(Duration::from_millis(2));
                }
            })
        };
        std::thread::sleep(Duration::from_millis(100)); // let the flood settle in

        let (reply, mut rx) = oneshot::channel();
        cmd_tx
            .blocking_send(Cmd::Stats {
                room: "r".into(),
                reply,
            })
            .unwrap();
        let deadline = Instant::now() + Duration::from_secs(2);
        let answered = loop {
            match rx.try_recv() {
                Ok(_) => break true,
                Err(_) if Instant::now() > deadline => break false,
                Err(_) => std::thread::sleep(Duration::from_millis(5)),
            }
        };

        stop.store(true, Ordering::Relaxed);
        flood.join().unwrap();
        drop(cmd_tx);
        media.join().unwrap();
        assert!(
            answered,
            "engine never drained its command queue under load"
        );
    }

    #[test]
    fn kind_isolation_audio_does_not_consume_video_slots() {
        let now = Instant::now();
        let mut t = SlotTable::default();
        t.push(mid("v0"), MediaKind::Video, now);
        assert!(t.slot_for((1, mid("up")), MediaKind::Audio, now).is_none());
        let (m, _) = t.slot_for((1, mid("up")), MediaKind::Video, now).unwrap();
        assert_eq!(m, mid("v0"));
    }
}
