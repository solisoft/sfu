//! soli-sfu: a lightweight group SFU for the Soli ecosystem.
//!
//! Topology:
//!   browser --HTTPS (via soli-proxy)--> control API (axum, this process)
//!   browser --UDP, direct, ONE port--> media engine (str0m, ICE-lite)
//!
//! Run as its OWN service, not inside soli-proxy: media sessions are
//! long-lived UDP state and must survive proxy blue-green deployments.

mod auth;
mod config;
mod control;
#[cfg(test)]
mod e2e;
mod engine;

use anyhow::{Context, Result};
use std::net::{IpAddr, Ipv4Addr, Ipv6Addr, SocketAddr, UdpSocket};
use std::path::PathBuf;
use tokio::sync::mpsc;

const USAGE: &str = "\
soli-sfu: a lightweight group SFU

Usage:
  soli-sfu [config.toml]                       run the server
  soli-sfu mint-token <user> <room> [ttl]      print a session token (ttl in seconds)
  soli-sfu --version | --help

Environment: SOLI_SFU_SECRET (or SOLI_WEBHOOK_SECRET), SOLI_SFU_PUBLIC_IP, RUST_LOG";

/// Requested UDP buffer size. All media shares one socket and one thread: a
/// few keyframes landing together overflow the usual 208 KiB default, and the
/// kernel drops what does not fit without telling anyone.
const UDP_BUFFER: usize = 4 * 1024 * 1024;

fn main() -> Result<()> {
    tracing_subscriber::fmt()
        .with_env_filter(
            tracing_subscriber::EnvFilter::try_from_default_env()
                .unwrap_or_else(|_| "soli_sfu=info".into()),
        )
        .init();

    // `soli-sfu mint-token <user_id> <room> [ttl_secs]` - mint a token from
    // the configured secret (handy for curl / the test page).
    let args: Vec<String> = std::env::args().collect();
    match args.get(1).map(String::as_str) {
        Some("--version" | "-V") => {
            println!("soli-sfu {}", env!("CARGO_PKG_VERSION"));
            return Ok(());
        }
        Some("--help" | "-h") => {
            println!("{USAGE}");
            return Ok(());
        }
        Some(flag) if flag.starts_with('-') => anyhow::bail!("unknown option {flag}\n\n{USAGE}"),
        _ => {}
    }
    if args.get(1).map(String::as_str) == Some("mint-token") {
        let user = args
            .get(2)
            .context("usage: mint-token <user_id> <room> [ttl]")?;
        let room = args
            .get(3)
            .context("usage: mint-token <user_id> <room> [ttl]")?;
        let ttl: u64 = args.get(4).map(|s| s.parse()).transpose()?.unwrap_or(3600);
        let secret = std::env::var("SOLI_SFU_SECRET")
            .or_else(|_| std::env::var("SOLI_WEBHOOK_SECRET"))
            .context("set SOLI_SFU_SECRET or SOLI_WEBHOOK_SECRET")?;
        println!("{}", auth::mint(user, room, &secret, ttl));
        return Ok(());
    }

    let config_path = args.get(1).map(PathBuf::from);
    let cfg = config::Config::load(config_path.as_deref())?;
    if cfg.allow_unauthenticated {
        tracing::warn!("allow_unauthenticated is ON - dev tokens accepted, do not expose this");
    } else if cfg.public_ip.is_loopback() {
        tracing::warn!(
            "public_ip is {}: only browsers on this machine can connect. \
             Set it (or SOLI_SFU_PUBLIC_IP) to the server's public address",
            cfg.public_ip
        );
    }

    let advertised = SocketAddr::new(cfg.public_ip, cfg.udp_port);
    let (socket, bind) = bind_media(advertised, cfg.control_addr.ip().is_loopback())?;
    tracing::info!("media: udp {bind} (advertised as {advertised}, ice-lite)");

    let (cmd_tx, cmd_rx) = mpsc::channel(64);
    let media = engine::Engine::new(socket, advertised, cmd_rx, cfg.audio_slots, cfg.video_slots)?;
    let media_thread = std::thread::Builder::new()
        .name("sfu-media".into())
        .spawn(move || media.run())
        .context("spawning media thread")?;

    // Control plane on the tokio runtime. When it returns, `cmd_tx` is dropped
    // with the router state, which signals the media thread to exit.
    let control_addr = cfg.control_addr;
    let engine_gone = cmd_tx.clone();
    let state = control::AppState {
        cfg: std::sync::Arc::new(cfg),
        cmd_tx,
    };
    let rt = tokio::runtime::Builder::new_multi_thread()
        .worker_threads(2)
        .enable_all()
        .build()?;
    let serve_result = rt.block_on(async move {
        let listener = tokio::net::TcpListener::bind(control_addr)
            .await
            .with_context(|| format!("binding control {control_addr}"))?;
        tracing::info!("control: http://{control_addr}");
        axum::serve(listener, control::router(state))
            .with_graceful_shutdown(async move {
                tokio::select! {
                    _ = shutdown_signal() => tracing::info!("shutting down"),
                    // The API is useless without the media thread. Exit, so
                    // the supervisor starts a working process instead.
                    _ = engine_gone.closed() => tracing::error!("media engine died, exiting"),
                }
            })
            .await
            .context("control server")
    });
    // Join media so we don't tear down mid-datagram (and so process exit
    // status reflects a clean stop).
    if media_thread.join().is_err() {
        anyhow::bail!("media thread panicked");
    }
    serve_result
}

/// Bind the media port on every interface of the advertised address's family:
/// an IPv6 `public_ip` behind an IPv4 socket would never receive a packet.
///
/// Except on a purely local setup, where both ports are on loopback. A browser
/// checks 127.0.0.1 from its LAN address, a wildcard socket answers from that
/// same LAN address, and the browser discards the answer: no call ever connects.
fn bind_media(advertised: SocketAddr, local_control: bool) -> Result<(UdpSocket, SocketAddr)> {
    let ip: IpAddr = match advertised.ip() {
        ip if ip.is_loopback() && local_control => ip,
        IpAddr::V4(_) => Ipv4Addr::UNSPECIFIED.into(),
        IpAddr::V6(_) => Ipv6Addr::UNSPECIFIED.into(),
    };
    let bind = SocketAddr::new(ip, advertised.port());
    let socket = UdpSocket::bind(bind).with_context(|| format!("binding UDP {bind}"))?;

    let buffers = socket2::SockRef::from(&socket);
    let _ = buffers.set_send_buffer_size(UDP_BUFFER);
    let _ = buffers.set_recv_buffer_size(UDP_BUFFER);
    // The kernel silently caps the request, so check what we really got.
    match buffers.recv_buffer_size() {
        Ok(got) if got < UDP_BUFFER => tracing::warn!(
            "UDP receive buffer is {} KiB, wanted {}: bursts may be dropped. \
             Raise net.core.rmem_max (and wmem_max) to {UDP_BUFFER}",
            got / 1024,
            UDP_BUFFER / 1024
        ),
        _ => {}
    }
    Ok((socket, bind))
}

/// Ctrl-C, or SIGTERM from systemd / `docker stop`: without the latter the
/// default handler kills the process before the media thread is joined.
async fn shutdown_signal() {
    #[cfg(unix)]
    {
        use tokio::signal::unix::{signal, SignalKind};
        match signal(SignalKind::terminate()) {
            Ok(mut term) => {
                tokio::select! {
                    _ = tokio::signal::ctrl_c() => {}
                    _ = term.recv() => {}
                }
            }
            Err(_) => {
                let _ = tokio::signal::ctrl_c().await;
            }
        }
    }
    #[cfg(not(unix))]
    {
        let _ = tokio::signal::ctrl_c().await;
    }
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn media_socket_matches_the_advertised_family() {
        let (_socket, bind) = bind_media("203.0.113.7:0".parse().unwrap(), true).unwrap();
        assert!(bind.is_ipv4());
        // machines without IPv6 cannot bind it at all: nothing to check there
        if let Ok((_socket, bind)) = bind_media("[2001:db8::7]:0".parse().unwrap(), true) {
            assert!(bind.is_ipv6());
        }
    }

    #[test]
    fn a_purely_local_setup_answers_from_loopback() {
        let loopback = "127.0.0.1:0".parse().unwrap();
        let (_socket, bind) = bind_media(loopback, true).unwrap();
        assert!(bind.ip().is_loopback());
        // in a container the control API is on 0.0.0.0, and media comes in
        // through eth0 even when 127.0.0.1 is advertised
        let (_socket, bind) = bind_media(loopback, false).unwrap();
        assert!(bind.ip().is_unspecified());
    }
}
