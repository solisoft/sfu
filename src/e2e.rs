//! End-to-end tests: real str0m clients doing ICE + DTLS + SRTP against a
//! running `Engine` over loopback. The unit tests in engine.rs cover the slot
//! table; these cover what only shows up with packets on the wire.

use crate::auth::Claims;
use crate::engine::{Cmd, Engine, NewSession};
use std::collections::HashMap;
use std::net::UdpSocket;
use std::thread::JoinHandle;
use std::time::{Duration, Instant};
use str0m::change::{SdpAnswer, SdpOffer, SdpPendingOffer};
use str0m::format::Codec;
use str0m::media::{Direction, MediaData, MediaKind, MediaTime, Mid};
use str0m::net::{Protocol, Receive, Transmit};
use str0m::rtp::VideoOrientation;
use str0m::{Candidate, Event, Input, Output, Rtc};
use tokio::sync::{mpsc, oneshot};

const ROOM: &str = "spatial:test";

// ---------------------------------------------------------------------------
// Harness
// ---------------------------------------------------------------------------

struct Sfu {
    cmd_tx: Option<mpsc::Sender<Cmd>>,
    media: Option<JoinHandle<()>>,
}

impl Sfu {
    fn start(audio_slots: usize, video_slots: usize) -> Self {
        let socket = UdpSocket::bind("127.0.0.1:0").unwrap();
        let addr = socket.local_addr().unwrap();
        let (cmd_tx, cmd_rx) = mpsc::channel(16);
        let engine = Engine::new(socket, addr, cmd_rx, audio_slots, video_slots).unwrap();
        Self {
            cmd_tx: Some(cmd_tx),
            media: Some(std::thread::spawn(move || engine.run())),
        }
    }

    fn ask<T>(&self, cmd: impl FnOnce(oneshot::Sender<T>) -> Cmd) -> T {
        let (reply, rx) = oneshot::channel();
        let tx = self.cmd_tx.as_ref().unwrap();
        assert!(tx.blocking_send(cmd(reply)).is_ok(), "engine is gone");
        rx.blocking_recv().expect("engine dropped the reply")
    }

    fn join(
        &self,
        user: &str,
        offer: SdpOffer,
        peers: Option<Vec<&str>>,
    ) -> anyhow::Result<NewSession> {
        self.ask(|reply| Cmd::NewSession {
            claims: claims(user),
            offer,
            peers: peers.map(owned),
            reply,
        })
    }

    fn set_peers(&self, session_id: u64, user: &str, peers: Vec<&str>) {
        self.ask(|reply| Cmd::SetPeers {
            session_id,
            claims: claims(user),
            peers: Some(owned(peers)),
            reply,
        })
        .unwrap();
    }

    fn leave(&self, session_id: u64, user: &str) {
        self.ask(|reply| Cmd::Drop {
            session_id,
            claims: claims(user),
            reply,
        })
        .unwrap();
    }

    fn slots(&self, session_id: u64, user: &str) -> anyhow::Result<HashMap<String, String>> {
        self.ask(|reply| Cmd::Slots {
            session_id,
            claims: claims(user),
            reply,
        })
    }
}

impl Drop for Sfu {
    fn drop(&mut self) {
        self.cmd_tx.take();
        let joined = self.media.take().unwrap().join();
        if !std::thread::panicking() {
            joined.expect("media thread panicked");
        }
    }
}

fn claims(user: &str) -> Claims {
    Claims {
        user_id: user.into(),
        room: ROOM.into(),
    }
}

fn owned(list: Vec<&str>) -> Vec<String> {
    list.into_iter().map(String::from).collect()
}

/// A browser stand-in: one Rtc on its own sockets, driven by `pump`.
struct Peer {
    rtc: Rtc,
    /// One per network path: a laptop on both Wi-Fi and a cable has two.
    sockets: Vec<UdpSocket>,
    /// Send everything but STUN through this path, whatever ICE nominated.
    media_path: Option<usize>,
    session_id: u64,
    mic: Mid,
    cam: Mid,
    connected: bool,
    received: Vec<(Instant, MediaData)>,
    keyframe_requests: usize,
    /// Outgoing datagrams still to swallow, to simulate loss on the uplink.
    drop_next: usize,
}

impl Peer {
    fn offer(
        audio_slots: usize,
        video_slots: usize,
        paths: usize,
    ) -> (Self, SdpOffer, SdpPendingOffer) {
        let mut rtc = Rtc::new(Instant::now());
        let mut sockets = Vec::new();
        for _ in 0..paths {
            let socket = UdpSocket::bind("127.0.0.1:0").unwrap();
            socket
                .set_read_timeout(Some(Duration::from_millis(1)))
                .unwrap();
            let addr = socket.local_addr().unwrap();
            rtc.add_local_candidate(Candidate::host(addr, Protocol::Udp).unwrap());
            sockets.push(socket);
        }
        let mut api = rtc.sdp_api();
        let mic = api.add_media(MediaKind::Audio, Direction::SendOnly, None, None, None);
        let cam = api.add_media(MediaKind::Video, Direction::SendOnly, None, None, None);
        for _ in 0..audio_slots {
            api.add_media(MediaKind::Audio, Direction::RecvOnly, None, None, None);
        }
        for _ in 0..video_slots {
            api.add_media(MediaKind::Video, Direction::RecvOnly, None, None, None);
        }
        let (offer, pending) = api.apply().unwrap();
        let peer = Self {
            rtc,
            sockets,
            media_path: None,
            session_id: 0,
            mic,
            cam,
            connected: false,
            received: Vec::new(),
            keyframe_requests: 0,
            drop_next: 0,
        };
        (peer, offer, pending)
    }

    fn join(sfu: &Sfu, user: &str, peers: Option<Vec<&str>>) -> Self {
        Self::join_over(sfu, user, peers, 1)
    }

    fn join_over(sfu: &Sfu, user: &str, peers: Option<Vec<&str>>, paths: usize) -> Self {
        let (mut peer, offer, pending) = Self::offer(2, 1, paths);
        let session = sfu.join(user, offer, peers).unwrap();
        peer.session_id = session.session_id;
        let answer = SdpAnswer::from_sdp_string(&session.answer_sdp).unwrap();
        peer.rtc.sdp_api().accept_answer(pending, answer).unwrap();
        peer
    }

    fn send(&self, t: Transmit) {
        let is_stun = t.contents[0] < 2;
        let socket = match self.media_path {
            Some(path) if !is_stun => &self.sockets[path],
            _ => self
                .sockets
                .iter()
                .find(|s| s.local_addr().unwrap() == t.source)
                .unwrap(),
        };
        socket.send_to(&t.contents, t.destination).unwrap();
    }

    /// Send what is due, then read at most one datagram per path (waits up to
    /// 1 ms on each).
    fn pump(&mut self) {
        loop {
            match self.rtc.poll_output().unwrap() {
                Output::Timeout(t) => {
                    let now = Instant::now();
                    if t > now {
                        break;
                    }
                    self.rtc.handle_input(Input::Timeout(now)).unwrap();
                }
                Output::Transmit(t) => {
                    if self.drop_next > 0 {
                        self.drop_next -= 1;
                    } else {
                        self.send(t);
                    }
                }
                Output::Event(Event::Connected) => self.connected = true,
                Output::Event(Event::MediaData(d)) => self.received.push((Instant::now(), d)),
                Output::Event(Event::KeyframeRequest(_)) => self.keyframe_requests += 1,
                Output::Event(_) => {}
            }
        }
        let mut buf = [0u8; 2000];
        for socket in &self.sockets {
            let Ok((n, source)) = socket.recv_from(&mut buf) else {
                continue;
            };
            let receive = Receive {
                proto: Protocol::Udp,
                source,
                destination: socket.local_addr().unwrap(),
                contents: buf[..n].try_into().unwrap(),
            };
            self.rtc
                .handle_input(Input::Receive(Instant::now(), receive))
                .unwrap();
        }
    }

    fn say(&mut self, rtp_time: u64, payload: &[u8]) {
        let writer = self.rtc.writer(self.mic).unwrap();
        let pt = writer
            .payload_params()
            .find(|p| p.spec().codec == Codec::Opus)
            .unwrap()
            .pt();
        let time = MediaTime::new(rtp_time, str0m::media::Frequency::FORTY_EIGHT_KHZ);
        writer.write(pt, Instant::now(), time, payload).unwrap();
    }

    /// One VP8 frame. `tag` ends the payload so a viewer can tell who sent it.
    fn show(&mut self, rtp_time: u64, keyframe: bool, tag: u8) {
        let writer = self
            .rtc
            .writer(self.cam)
            .unwrap()
            .video_orientation(VideoOrientation::Deg90);
        let pt = writer
            .payload_params()
            .find(|p| p.spec().codec == Codec::Vp8)
            .unwrap()
            .pt();
        // VP8 frame header: bit 0 of the first byte is 0 on a keyframe.
        let frame = [if keyframe { 0x10 } else { 0x11 }, 2, 0, 0x9d, 1, 0x2a, tag];
        writer
            .write(
                pt,
                Instant::now(),
                MediaTime::from_90khz(rtp_time),
                &frame[..],
            )
            .unwrap();
    }

    fn heard(&self, kind: MediaKind) -> Vec<&(Instant, MediaData)> {
        self.received
            .iter()
            .filter(|(_, d)| d.params.spec().codec.kind() == kind)
            .collect()
    }
}

fn pump_for(peers: &mut [&mut Peer], span: Duration) {
    let until = Instant::now() + span;
    while Instant::now() < until {
        peers.iter_mut().for_each(|p| p.pump());
    }
}

fn connect(peers: &mut [&mut Peer]) {
    let deadline = Instant::now() + Duration::from_secs(10);
    while !peers.iter().all(|p| p.connected) {
        assert!(Instant::now() < deadline, "peers never connected");
        peers.iter_mut().for_each(|p| p.pump());
    }
    // `connected` is the client's view; let the SFU finish its own handshake.
    pump_for(peers, Duration::from_millis(100));
}

fn median(mut v: Vec<Duration>) -> Duration {
    v.sort();
    v[v.len() / 2]
}

// ---------------------------------------------------------------------------
// Tests
// ---------------------------------------------------------------------------

/// A lone speaker in a quiet room: nothing else wakes the loop, so a forwarded
/// packet that is not sent in the turn it arrived waits for the next tick.
/// Both join orders matter: sessions are driven in that order.
fn forwarding_delay(listener_joins_first: bool) -> Duration {
    let sfu = Sfu::start(2, 1);
    let (mut ana, mut theo);
    if listener_joins_first {
        theo = Peer::join(&sfu, "theo", None);
        ana = Peer::join(&sfu, "ana", None);
    } else {
        ana = Peer::join(&sfu, "ana", None);
        theo = Peer::join(&sfu, "theo", None);
    }
    connect(&mut [&mut ana, &mut theo]);

    let mut sent = Vec::new();
    for i in 0..20u64 {
        sent.push(Instant::now());
        ana.say(i * 2880, &[i as u8; 40]);
        pump_for(&mut [&mut ana, &mut theo], Duration::from_millis(60));
    }
    let heard = theo.heard(MediaKind::Audio);
    assert_eq!(heard.len(), 20, "every frame arrives");
    let delays = heard
        .iter()
        .map(|(at, d)| at.duration_since(sent[d.data[0] as usize]));
    median(delays.collect())
}

#[test]
fn forwards_in_the_same_turn_to_a_later_session() {
    let delay = forwarding_delay(false);
    println!("median delay, listener joined last: {delay:?}");
    assert!(delay < Duration::from_millis(10), "median delay {delay:?}");
}

#[test]
fn forwards_in_the_same_turn_to_an_earlier_session() {
    let delay = forwarding_delay(true);
    println!("median delay, listener joined first: {delay:?}");
    assert!(delay < Duration::from_millis(10), "median delay {delay:?}");
}

/// A browser with several network paths checks them all, then sends media over
/// the one it prefers, which need not be the one str0m nominated. Someone else
/// leaving must not make the engine forget either path.
#[test]
fn media_is_accepted_on_every_path_the_browser_checked() {
    let sfu = Sfu::start(2, 1);
    let sam = Peer::join(&sfu, "sam", None);
    let mut ana = Peer::join_over(&sfu, "ana", None, 2);
    let mut theo = Peer::join(&sfu, "theo", None);
    connect(&mut [&mut ana, &mut theo]);
    pump_for(&mut [&mut ana, &mut theo], Duration::from_millis(400));

    sfu.leave(sam.session_id, "sam");
    for path in 0..2 {
        ana.media_path = Some(path);
        theo.received.clear();
        for i in 0..10u64 {
            ana.say((path as u64 * 10 + i) * 960, &[7; 40]);
            pump_for(&mut [&mut ana, &mut theo], Duration::from_millis(20));
        }
        let heard = theo.heard(MediaKind::Audio).len();
        println!("path {path}: heard {heard} of 10");
        assert!(heard >= 9, "path {path}: only {heard} of 10 frames arrived");
    }
}

/// Opus has no retransmission: waiting for a lost packet only turns one
/// missing frame into a long hole.
#[test]
fn a_lost_audio_packet_does_not_hold_back_the_next_ones() {
    let sfu = Sfu::start(2, 1);
    let mut ana = Peer::join(&sfu, "ana", None);
    let mut theo = Peer::join(&sfu, "theo", None);
    connect(&mut [&mut ana, &mut theo]);

    let mut sent = Vec::new();
    for i in 0..30u64 {
        sent.push(Instant::now());
        ana.say(i * 960, &[i as u8; 40]);
        if i == 10 {
            // the packet carrying frame 10 never leaves the machine
            ana.drop_next = 1;
        }
        pump_for(&mut [&mut ana, &mut theo], Duration::from_millis(20));
    }
    pump_for(&mut [&mut ana, &mut theo], Duration::from_millis(100));

    let heard = theo.heard(MediaKind::Audio);
    let worst = heard
        .iter()
        .map(|(at, d)| at.duration_since(sent[d.data[0] as usize]))
        .max()
        .unwrap();
    println!("heard {} of 30, worst delay {worst:?}", heard.len());
    assert!(heard.len() >= 28, "only {} frames arrived", heard.len());
    assert!(worst < Duration::from_millis(100), "worst delay {worst:?}");
}

/// The promise on the front page: media reaches the people in `peers`, and
/// nobody else in the room.
#[test]
fn media_stays_inside_the_group() {
    let sfu = Sfu::start(2, 1);
    let mut ana = Peer::join(&sfu, "ana", Some(vec!["theo"]));
    let mut theo = Peer::join(&sfu, "theo", Some(vec!["ana"]));
    let mut sam = Peer::join(&sfu, "sam", Some(vec!["lou"]));
    connect(&mut [&mut ana, &mut theo, &mut sam]);

    for i in 0..10u64 {
        ana.say(i * 960, b"ana");
        pump_for(
            &mut [&mut ana, &mut theo, &mut sam],
            Duration::from_millis(20),
        );
    }
    assert_eq!(theo.heard(MediaKind::Audio).len(), 10);
    assert_eq!(sam.received.len(), 0, "sam is in another conversation");

    // theo's slot is labelled with who is on it, and freed when they part
    let slots = sfu.slots(theo.session_id, "theo").unwrap();
    let mid = theo.heard(MediaKind::Audio)[0].1.mid.to_string();
    assert_eq!(slots.get(&mid).map(String::as_str), Some("ana"));
    sfu.set_peers(theo.session_id, "theo", vec!["sam"]);
    assert!(sfu.slots(theo.session_id, "theo").unwrap().is_empty());
    ana.say(9600, b"ana");
    pump_for(
        &mut [&mut ana, &mut theo, &mut sam],
        Duration::from_millis(60),
    );
    assert_eq!(theo.heard(MediaKind::Audio).len(), 10, "theo left ana");
}

/// One camera slot, two publishers in turn. The viewer sees one stream: it
/// must restart on a keyframe, on a clock that carries on, the right way up.
#[test]
fn a_reused_video_slot_restarts_on_a_keyframe() {
    let sfu = Sfu::start(2, 1);
    let mut viewer = Peer::join(&sfu, "viewer", Some(vec!["ana"]));
    let mut ana = Peer::join(&sfu, "ana", Some(vec![]));
    let mut sam = Peer::join(&sfu, "sam", Some(vec![]));
    connect(&mut [&mut viewer, &mut ana, &mut sam]);

    let mut step = |i: u64, viewer: &mut Peer, sam_key: bool| {
        ana.show(4_000_000_000 + i * 3000, i == 0, b'a');
        sam.show(700 + i * 3000, i == 0 || sam_key, b's');
        pump_for(&mut [viewer, &mut ana, &mut sam], Duration::from_millis(33));
        sam.keyframe_requests
    };
    for i in 0..10 {
        step(i, &mut viewer, false);
    }
    let from_ana = viewer.received.len();
    assert_eq!(from_ana, 10);

    sfu.set_peers(viewer.session_id, "viewer", vec!["sam"]);
    let mut asked = 0;
    for i in 10..15 {
        asked = step(i, &mut viewer, false);
    }
    assert!(asked > 0, "sam is asked for a keyframe");
    assert_eq!(viewer.received.len(), from_ana, "sam's deltas are useless");
    for i in 15..20 {
        step(i, &mut viewer, i == 15);
    }

    let (_, last_ana) = &viewer.received[from_ana - 1];
    let (_, first_sam) = &viewer.received[from_ana];
    assert_eq!(last_ana.data.last(), Some(&b'a'));
    assert_eq!(first_sam.data.last(), Some(&b's'));
    assert_eq!(first_sam.mid, last_ana.mid, "same slot");
    assert!(first_sam.is_keyframe());
    let jump = first_sam.time.saturating_sub(last_ana.time).as_seconds();
    assert!((0.05..2.0).contains(&jump), "clock jumped by {jump} s");
    assert_eq!(viewer.received.len(), from_ana + 5);
    assert_eq!(
        first_sam.ext_vals.video_orientation,
        Some(VideoOrientation::Deg90)
    );
}

/// Reconnecting replaces the old session, but a broken offer must not hang up
/// the call it was meant to replace.
#[test]
fn a_rejected_offer_leaves_the_live_session_alone() {
    let sfu = Sfu::start(2, 1);
    let mut ana = Peer::join(&sfu, "ana", None);
    connect(&mut [&mut ana]);

    let (_, offer, _) = Peer::offer(2, 1, 1);
    let broken: String = offer
        .to_sdp_string()
        .lines()
        .filter(|l| !l.starts_with("a=fingerprint"))
        .map(|l| format!("{l}\r\n"))
        .collect();
    let offer = SdpOffer::from_sdp_string(&broken).expect("parses, but cannot be accepted");
    assert!(sfu.join("ana", offer, None).is_err());
    assert!(sfu.slots(ana.session_id, "ana").is_ok(), "still there");

    let (_, offer, _) = Peer::offer(2, 1, 1);
    let replacement = sfu.join("ana", offer, None).unwrap();
    assert!(sfu.slots(replacement.session_id, "ana").is_ok());
    assert!(sfu.slots(ana.session_id, "ana").is_err(), "replaced");
}
