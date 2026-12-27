# soli-sfu

A lightweight group **SFU** (Selective Forwarding Unit) for the Soli
ecosystem, built on [str0m](https://github.com/algesten/str0m) (sans-IO
WebRTC). Designed for bonfire's 3D office: small **proximity groups** whose
media must scale past what a client-side mesh can carry (~4-6 peers), without
running a heavyweight media server.

```
browser ──HTTPS (soli-proxy)──▶ control API  (axum,  :9300)   SDP + groups
browser ──UDP, direct────────▶ media engine (str0m, :3478)   RTP/RTCP, ONE port
```

* **ICE-lite, single UDP port.** The SFU is the publicly reachable side; all
  peers are multiplexed on one socket (STUN ufrag / source-address demux).
  No TURN needed for the common case.
* **No transcoding, no simulcast, no BWE** - v1 forwards packets, period.
  Cap your bitrates client-side.
* **Slots behave like one stream.** When a slot changes hands the viewer's
  timestamps carry on, and video resumes on a keyframe of the new speaker, so
  a decoder never paints one person's frames over another's.
* **Group-scoped forwarding.** Each session carries a `peers` list (the
  user_ids it should hear - bonfire's proximity group). Media fans out only
  inside the group, never to the whole room.
* **Slot-based downstream, zero renegotiation.** Subscribers pre-allocate
  `audio_slots`/`video_slots` recvonly m-lines in their offer; the SFU maps
  publishers onto free slots dynamically (steals the longest-idle slot past
  3s when full). Group sizes of 2-8 never exhaust the defaults (8/4).
* **Own service on purpose.** Do NOT embed in soli-proxy: media sessions are
  long-lived UDP state and must survive proxy blue-green deployments.

## Run

```bash
cargo run -- dev.toml                     # local: unauthenticated, loopback
open examples/client.html                 # in two tabs -> they hear each other

cp config.example.toml sfu.toml           # production: set public_ip, secret
SOLI_SFU_SECRET=... cargo run --release -- sfu.toml
```

Open UDP `udp_port` in the firewall (default 3478). Front `control_addr`
with soli-proxy for TLS; never proxy the UDP port.

All media shares one socket, so the server asks for 4 MiB UDP buffers and warns
at startup if the kernel grants less. To allow them:
`sysctl -w net.core.rmem_max=4194304 net.core.wmem_max=4194304`.

If the media thread ever dies the process exits with an error, so run it under
something that restarts it (`Restart=on-failure`, `--restart on-failure`).

## Control API

| Route | Body | Response |
|---|---|---|
| `POST /v1/sessions` | `{token, sdp_offer, peers?}` | `{session_id, sdp_answer}` |
| `PATCH /v1/sessions/:id` | `{token, peers}` | 204 |
| `DELETE /v1/sessions/:id` | `{token}` | 204 |
| `POST /v1/sessions/:id/slots` | `{token}` | `{slot_mid: publisher_user_id}` |
| `GET /v1/stats` | `Authorization: Bearer <token>` | `{sessions, rooms}` |
| `GET /healthz` | - | `ok`, or 503 once the media engine is gone |

`/v1/stats` requires a valid session token (Bearer) and reports only that
token's room (`sessions` is the server-wide total), so one tenant cannot list
another's rooms. `/healthz` stays open for load balancers.

Session routes match the token's user **and room** against the session.
Bodies are capped at 256 KiB, `peers` at 256 entries; the SDP offer is parsed
on the HTTP side, never on the media thread.

`peers` is the list of user_ids this subscriber should hear; `null`/omitted
means everyone in the room. Re-PATCH it whenever the conversation group
changes shape. Reconnecting (same user + room) replaces the previous session.

## Tokens

Byte-compatible with bonfire's `GatherWs` scheme so the Soli app mints them
with existing builtins (HMAC-SHA256, lowercase hex - `Crypto.hmac`):

```soli
exp     = DateTime.utc().to_unix() + 3600
payload = Base64.encode(user_id) + ":" + Base64.encode(room) + ":" + str(exp)
signed  = "sfu1." + payload
token   = signed + "." + Crypto.hmac(signed, secret)
```

The secret is `SOLI_SFU_SECRET`, falling back to `SOLI_WEBHOOK_SECRET` (so
bonfire and the SFU can share one). Dev configs may set
`allow_unauthenticated = true` to accept `dev.<user>.<room>` pseudo-tokens.

```bash
soli-sfu mint-token u1 spatial:acme 3600   # CLI mint for curl/testing
```

## Client contract

The browser builds ONE RTCPeerConnection per room:

1. `addTransceiver(micTrack, {direction:'sendonly'})` (+ one sendonly video
   transceiver, `replaceTrack` when the cam/screen starts);
2. `audio_slots` x `addTransceiver('audio', {direction:'recvonly'})` and
   `video_slots` x video - these are the downstream slots;
3. `createOffer` -> `POST /v1/sessions` -> `setRemoteDescription(answer)`.

No STUN servers needed: the answer carries the SFU's host candidate.
`examples/client.html` is the reference implementation.

## Bonfire integration sketch

* `Sfu` service in the app mints the token (`Rtc`/`GatherWs` style) and
  proxies `POST /v1/sessions` server-side (or the browser calls the SFU
  directly - the token is the auth either way).
* `gather-3d.js`: keep the mesh for groups <= 4; past that, switch the group
  to one SFU PeerConnection (room `spatial:<cid>`), and PATCH `peers` from
  `reconcileRtc` whenever the proximity group changes.
* `peers` is chosen by whoever holds the session's token. If the browser
  talks to the SFU directly, a user can widen their own `peers` (or send
  `null`) and hear everyone in the room. For a locked circle that must stay
  private, keep the token server-side and have the app proxy `PATCH`, or
  give private circles their own room - rooms are signed into the token.

## Limits (v1, deliberate)

* No simulcast / congestion control: fix sane client bitrates
  (`sender.setParameters` maxBitrate ~64kbps audio / 600kbps video).
* No TCP/TLS media fallback: UDP-blocked networks won't connect (add ice-tcp
  or a TURN later if it matters).
* Slots bound concurrent publishers per subscriber (defaults 8 audio /
  4 video) - matched to proximity-group sizes, not all-hands broadcasts.
* In-memory state only: an SFU restart drops live calls (clients re-join).
* A session that has not connected (ICE + DTLS) within 30 s is dropped.

## Website

`site/` is the Soli app for the website and documentation
(`soli serve site --dev`); locally it is served by soli-proxy at
https://sfu.solisoft.test. `www/` is the previous docs app.

`.github/workflows/deploy-site.yml` checks the site on each pull request and
deploys it to https://sfu.solisoft.net on each push to `main`. The server fetches
the commit itself: `site/deploy/sfu-site-deploy` says how to install it, and the
workflow lists the secrets it needs. Without them it deploys nothing.
