//! HTTP control plane (axum). The Soli app (or the test page) exchanges SDP
//! and group updates here; media never touches HTTP. In production this sits
//! behind soli-proxy for TLS - it is a tiny, low-traffic API.
//!
//!   POST   /v1/sessions          {token, sdp_offer, peers?} -> {session_id, sdp_answer}
//!   PATCH  /v1/sessions/:id      {token, peers}             -> 204
//!   DELETE /v1/sessions/:id      {token}                    -> 204
//!   POST   /v1/sessions/:id/slots {token}                   -> {slot_mid: user_id}
//!   GET    /v1/stats             Authorization: Bearer …    -> {sessions, rooms}
//!   GET    /healthz                                         -> ok | 503
//!
//! Every session route checks the token's user AND room against the session,
//! so a token minted for one room cannot touch the same user's other rooms.

use crate::auth;
use crate::config::Config;
use crate::engine::{Cmd, StatsSnapshot};
use axum::extract::{DefaultBodyLimit, Path, State};
use axum::http::header::{HeaderMap, AUTHORIZATION};
use axum::http::{Method, StatusCode};
use axum::response::{IntoResponse, Response};
use axum::routing::{get, post};
use axum::{Json, Router};
use serde::{Deserialize, Serialize};
use std::sync::Arc;
use std::time::Duration;
use str0m::change::SdpOffer;
use tokio::sync::{mpsc, oneshot};
use tower_http::cors::{AllowOrigin, CorsLayer};

#[derive(Clone)]
pub struct AppState {
    pub cfg: Arc<Config>,
    pub cmd_tx: mpsc::Sender<Cmd>,
}

/// Request bodies are an SDP offer plus a few ids. A Chrome offer with the
/// default 8 audio + 4 video slots is ~30 KiB; axum's default is 2 MiB.
const MAX_BODY: usize = 256 * 1024;
/// `peers` is checked on every forwarded packet; proximity groups are tiny.
const MAX_PEERS: usize = 256;
/// The media thread answers in well under a millisecond; past this it is
/// wedged, and holding HTTP requests open forever would only pile them up.
const ENGINE_TIMEOUT: Duration = Duration::from_secs(5);

pub fn router(state: AppState) -> Router {
    // Browser clients call this from the bonfire origin; auth is the HMAC
    // token on every mutating route. Reflect any origin (token is the ACL)
    // but only the methods / headers we actually use.
    let cors = CorsLayer::new()
        .allow_origin(AllowOrigin::mirror_request())
        .allow_methods([
            Method::GET,
            Method::POST,
            Method::PATCH,
            Method::DELETE,
            Method::OPTIONS,
        ])
        .allow_headers([axum::http::header::CONTENT_TYPE, AUTHORIZATION]);
    Router::new()
        .route("/healthz", get(healthz))
        .route("/v1/stats", get(stats))
        .route("/v1/sessions", post(create_session))
        .route(
            "/v1/sessions/{id}",
            axum::routing::patch(set_peers).delete(drop_session),
        )
        .route("/v1/sessions/{id}/slots", post(slots))
        .layer(DefaultBodyLimit::max(MAX_BODY))
        .layer(cors)
        .with_state(state)
}

// ---------------------------------------------------------------------------

#[derive(Deserialize)]
struct CreateReq {
    token: String,
    sdp_offer: String,
    /// user_ids this subscriber should hear; omitted = everyone in the room.
    peers: Option<Vec<String>>,
}

#[derive(Serialize)]
struct CreateRes {
    session_id: u64,
    sdp_answer: String,
}

#[derive(Deserialize)]
struct PeersReq {
    token: String,
    peers: Option<Vec<String>>,
}

#[derive(Deserialize)]
struct DropReq {
    token: String,
}

fn err(status: StatusCode, msg: &str) -> Response {
    (status, Json(serde_json::json!({ "error": msg }))).into_response()
}

fn authenticate(state: &AppState, token: &str) -> Option<auth::Claims> {
    auth::verify(token, &state.cfg.secret, state.cfg.allow_unauthenticated)
}

fn too_many_peers(peers: &Option<Vec<String>>) -> Option<Response> {
    match peers {
        Some(list) if list.len() > MAX_PEERS => Some(err(
            StatusCode::BAD_REQUEST,
            &format!("peers: at most {MAX_PEERS} entries"),
        )),
        _ => None,
    }
}

/// Send one command to the media thread and wait (bounded) for its reply.
/// `None` means the engine is gone or wedged.
async fn ask<T>(state: &AppState, cmd: impl FnOnce(oneshot::Sender<T>) -> Cmd) -> Option<T> {
    let (reply, rx) = oneshot::channel();
    state.cmd_tx.send(cmd(reply)).await.ok()?;
    tokio::time::timeout(ENGINE_TIMEOUT, rx).await.ok()?.ok()
}

fn engine_down() -> Response {
    err(StatusCode::SERVICE_UNAVAILABLE, "engine down")
}

/// Liveness for load balancers: fails once the media thread is gone, so a
/// panicked engine is not reported healthy while every session route 503s.
async fn healthz(State(state): State<AppState>) -> Response {
    if state.cmd_tx.is_closed() {
        (StatusCode::SERVICE_UNAVAILABLE, "engine down").into_response()
    } else {
        "ok".into_response()
    }
}

async fn create_session(State(state): State<AppState>, Json(req): Json<CreateReq>) -> Response {
    let Some(claims) = authenticate(&state, &req.token) else {
        return err(StatusCode::UNAUTHORIZED, "invalid token");
    };
    if let Some(r) = too_many_peers(&req.peers) {
        return r;
    }
    // Parse here, on the async side: the media thread only ever sees an
    // already-validated offer.
    let offer = match SdpOffer::from_sdp_string(&req.sdp_offer) {
        Ok(o) => o,
        Err(e) => return err(StatusCode::BAD_REQUEST, &format!("bad offer: {e}")),
    };
    let peers = req.peers;
    match ask(&state, |reply| Cmd::NewSession {
        claims,
        offer,
        peers,
        reply,
    })
    .await
    {
        Some(Ok(s)) => Json(CreateRes {
            session_id: s.session_id,
            sdp_answer: s.answer_sdp,
        })
        .into_response(),
        Some(Err(e)) => err(StatusCode::BAD_REQUEST, &e.to_string()),
        None => engine_down(),
    }
}

async fn set_peers(
    State(state): State<AppState>,
    Path(id): Path<u64>,
    Json(req): Json<PeersReq>,
) -> Response {
    let Some(claims) = authenticate(&state, &req.token) else {
        return err(StatusCode::UNAUTHORIZED, "invalid token");
    };
    if let Some(r) = too_many_peers(&req.peers) {
        return r;
    }
    let peers = req.peers;
    match ask(&state, |reply| Cmd::SetPeers {
        session_id: id,
        claims,
        peers,
        reply,
    })
    .await
    {
        Some(Ok(())) => StatusCode::NO_CONTENT.into_response(),
        Some(Err(e)) => err(StatusCode::NOT_FOUND, &e.to_string()),
        None => engine_down(),
    }
}

async fn drop_session(
    State(state): State<AppState>,
    Path(id): Path<u64>,
    Json(req): Json<DropReq>,
) -> Response {
    let Some(claims) = authenticate(&state, &req.token) else {
        return err(StatusCode::UNAUTHORIZED, "invalid token");
    };
    match ask(&state, |reply| Cmd::Drop {
        session_id: id,
        claims,
        reply,
    })
    .await
    {
        Some(Ok(())) => StatusCode::NO_CONTENT.into_response(),
        Some(Err(e)) => err(StatusCode::NOT_FOUND, &e.to_string()),
        None => engine_down(),
    }
}

/// Current slot bindings of MY session: {slot_mid: publisher_user_id}.
/// POST (not GET) so the token rides the body like every other route.
async fn slots(
    State(state): State<AppState>,
    Path(id): Path<u64>,
    Json(req): Json<DropReq>,
) -> Response {
    let Some(claims) = authenticate(&state, &req.token) else {
        return err(StatusCode::UNAUTHORIZED, "invalid token");
    };
    match ask(&state, |reply| Cmd::Slots {
        session_id: id,
        claims,
        reply,
    })
    .await
    {
        Some(Ok(map)) => Json(map).into_response(),
        Some(Err(e)) => err(StatusCode::NOT_FOUND, &e.to_string()),
        None => engine_down(),
    }
}

/// Room names are sensitive (tenants / office ids). Require a valid SFU
/// token via `Authorization: Bearer <token>`, and report only the token's
/// own room: `sessions` is the global total, `rooms` holds that one room.
async fn stats(State(state): State<AppState>, headers: HeaderMap) -> Response {
    let Some(token) = bearer_token(&headers) else {
        return err(StatusCode::UNAUTHORIZED, "missing bearer token");
    };
    let Some(claims) = authenticate(&state, token) else {
        return err(StatusCode::UNAUTHORIZED, "invalid token");
    };
    match ask(&state, |reply| Cmd::Stats {
        room: claims.room,
        reply,
    })
    .await
    {
        Some(snap) => Json::<StatsSnapshot>(snap).into_response(),
        None => engine_down(),
    }
}

fn bearer_token(headers: &HeaderMap) -> Option<&str> {
    let value = headers.get(AUTHORIZATION)?.to_str().ok()?;
    value
        .strip_prefix("Bearer ")
        .or_else(|| value.strip_prefix("bearer "))
        .map(str::trim)
        .filter(|t| !t.is_empty())
}

#[cfg(test)]
mod tests {
    use super::*;
    use crate::auth::mint;
    use crate::engine::Engine;
    use axum::body::{to_bytes, Body};
    use axum::http::Request;
    use std::net::UdpSocket;
    use tower::ServiceExt;

    const SECRET: &str = "s3cret";

    /// The real router in front of a real engine.
    fn api() -> Router {
        let socket = UdpSocket::bind("127.0.0.1:0").unwrap();
        let addr = socket.local_addr().unwrap();
        let (cmd_tx, cmd_rx) = mpsc::channel(8);
        let engine = Engine::new(socket, addr, cmd_rx, 8, 4).unwrap();
        std::thread::spawn(move || engine.run());
        router_with(cmd_tx)
    }

    fn router_with(cmd_tx: mpsc::Sender<Cmd>) -> Router {
        let cfg = Config {
            secret: SECRET.into(),
            ..Config::default()
        };
        router(AppState {
            cfg: Arc::new(cfg),
            cmd_tx,
        })
    }

    async fn call(
        api: &Router,
        method: &str,
        path: &str,
        body: serde_json::Value,
    ) -> (StatusCode, serde_json::Value) {
        let req = Request::builder()
            .method(method)
            .uri(path)
            .header("content-type", "application/json")
            .body(Body::from(body.to_string()))
            .unwrap();
        send(api, req).await
    }

    async fn send(api: &Router, req: Request<Body>) -> (StatusCode, serde_json::Value) {
        let res = api.clone().oneshot(req).await.unwrap();
        let status = res.status();
        let bytes = to_bytes(res.into_body(), MAX_BODY).await.unwrap();
        (status, serde_json::from_slice(&bytes).unwrap_or_default())
    }

    fn offer() -> String {
        use str0m::media::{Direction, MediaKind};
        let mut rtc = str0m::Rtc::new(std::time::Instant::now());
        let mut change = rtc.sdp_api();
        change.add_media(MediaKind::Audio, Direction::SendOnly, None, None, None);
        change.apply().unwrap().0.to_sdp_string()
    }

    #[tokio::test]
    async fn a_session_belongs_to_one_user_in_one_room() {
        let api = api();
        let ana = mint("ana", "office", SECRET, 60);
        let body = serde_json::json!({ "token": ana, "sdp_offer": offer() });
        let (status, res) = call(&api, "POST", "/v1/sessions", body).await;
        assert_eq!(status, StatusCode::OK);
        assert!(res["sdp_answer"].as_str().unwrap().contains("a=ice-lite"));
        let path = format!("/v1/sessions/{}", res["session_id"]);

        // same user, other room; other user, same room: neither owns it
        for stranger in [
            mint("ana", "lobby", SECRET, 60),
            mint("sam", "office", SECRET, 60),
        ] {
            let body = serde_json::json!({ "token": stranger, "peers": null });
            let (status, _) = call(&api, "PATCH", &path, body.clone()).await;
            assert_eq!(status, StatusCode::NOT_FOUND);
            let (status, _) = call(&api, "DELETE", &path, body).await;
            assert_eq!(status, StatusCode::NOT_FOUND);
        }

        let body = serde_json::json!({ "token": ana, "peers": ["theo"] });
        let (status, _) = call(&api, "PATCH", &path, body).await;
        assert_eq!(status, StatusCode::NO_CONTENT);
        let body = serde_json::json!({ "token": ana });
        let (status, _) = call(&api, "DELETE", &path, body.clone()).await;
        assert_eq!(status, StatusCode::NO_CONTENT);
        let (status, _) = call(&api, "DELETE", &path, body).await;
        assert_eq!(status, StatusCode::NOT_FOUND);
    }

    #[tokio::test]
    async fn stats_only_show_the_room_in_the_token() {
        let api = api();
        for (user, room) in [("ana", "acme"), ("sam", "globex")] {
            let token = mint(user, room, SECRET, 60);
            let body = serde_json::json!({ "token": token, "sdp_offer": offer() });
            assert_eq!(
                call(&api, "POST", "/v1/sessions", body).await.0,
                StatusCode::OK
            );
        }
        let get = |auth: Option<String>| {
            let mut req = Request::builder().uri("/v1/stats");
            if let Some(token) = auth {
                req = req.header("authorization", format!("Bearer {token}"));
            }
            req.body(Body::empty()).unwrap()
        };
        let (status, _) = send(&api, get(None)).await;
        assert_eq!(status, StatusCode::UNAUTHORIZED);
        let (status, stats) = send(&api, get(Some(mint("ana", "acme", SECRET, 60)))).await;
        assert_eq!(status, StatusCode::OK);
        assert_eq!(
            stats,
            serde_json::json!({ "sessions": 2, "rooms": { "acme": 1 } })
        );
    }

    #[tokio::test]
    async fn bad_requests_are_refused_before_the_engine() {
        // no engine behind this one: reaching it would answer 503
        let (cmd_tx, cmd_rx) = mpsc::channel(1);
        drop(cmd_rx);
        let api = router_with(cmd_tx);
        let good = mint("ana", "office", SECRET, 60);
        let forged = mint("ana", "office", "guess", 60);
        let many = vec!["x"; MAX_PEERS + 1];

        let cases = [
            (
                serde_json::json!({ "token": forged, "sdp_offer": "v=0" }),
                StatusCode::UNAUTHORIZED,
            ),
            (
                serde_json::json!({ "token": good, "sdp_offer": "not sdp" }),
                StatusCode::BAD_REQUEST,
            ),
            (
                serde_json::json!({ "token": good, "sdp_offer": offer(), "peers": many }),
                StatusCode::BAD_REQUEST,
            ),
            (
                serde_json::json!({ "token": good, "sdp_offer": "x".repeat(MAX_BODY) }),
                StatusCode::PAYLOAD_TOO_LARGE,
            ),
            (
                serde_json::json!({ "token": good, "sdp_offer": offer() }),
                StatusCode::SERVICE_UNAVAILABLE,
            ),
        ];
        for (body, expected) in cases {
            let (status, _) = call(&api, "POST", "/v1/sessions", body).await;
            assert_eq!(status, expected);
        }
        let (status, _) = call(&api, "GET", "/healthz", serde_json::Value::Null).await;
        assert_eq!(status, StatusCode::SERVICE_UNAVAILABLE);
    }
}
