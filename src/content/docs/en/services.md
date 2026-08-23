---
title: "Open services"
description: "The services hosted on each device, exposed through per-device Traefik reverse proxies."
---

# Open services

Every device runs its own **Traefik v3** reverse proxy, with certificates issued automatically over **Cloudflare DNS-01** and an **OIDC** authentication plugin wired in. The service label in a hostname is exactly the prefix Traefik matches, so a reverse-proxy entry maps one-to-one to a domain marker.

**Ports** follow the device. **FibreNAS** `h` is on home broadband, which has no `443`, so it serves HTTPS on **`55443`** — with `8443` held back as a CDN backup. The other devices, `s` and `a`, use the standard **`80` / `443`**.

**Auth**, as the table shows: `FibreUID (OIDC)` means an OIDC middleware is attached, `SSO (FibreUID)` means the app itself integrates with FibreUID, `Basic-Auth` is simple HTTP auth, and `—` means none. All the OIDC issuers point at **FibreUID** (`uid.h…`).

### `h` · FibreNAS (pzh) — port `:55443`

| Label | Service | Purpose | Auth |
| --- | --- | --- | --- |
| `uid` | **FibreUID** (Authentik) | Unified login and identity — the OIDC issuer | — (it is the auth provider) |
| `s-pdf` | Stirling PDF | Online PDF tools | — |
| `panel` | Sun Panel | Container / ops panel (direct domain `panel.fibrecase.pp.ua`) | — |
| `log` | WriteFreely | Personal blog | — |
| `it-tools` | IT-Tools | Network / dev toolbox | — |
| `bitwarden` | Vaultwarden (Bitwarden) | Password manager | SSO (FibreUID) |
| `jellyfin` | Jellyfin | Media library / streaming | — |
| `immich` | Immich | Self-hosted photo / video library | — |
| `frigate` | Frigate | Video surveillance / AI detection | FibreUID (OIDC) |
| `ol` | OpenList | Net-disk / file listing | — |
| `git` | Gitea | Git hosting (direct domain `git.fibrecase.pp.ua`) | — |
| `cyberchef` | CyberChef | Encode / crypto / analysis | — |
| `baidunetdisk` | BaiduNetdisk | Baidu net-disk offload | FibreUID (OIDC) |
| `ddns-go` | ddns-go | Dynamic DNS management | FibreUID (OIDC) |
| `whoami` | Whoami | Reverse-proxy diagnostics | — |
| `cr.fyb.pp.ua` (separate domain) | Docker Registry UI | Self-hosted image registry | — |

### `s` · ncepu-pi — port `443`

| Label | Service | Purpose | Auth |
| --- | --- | --- | --- |
| `live` | SRS (realtime media) | Live / realtime streaming (incl. `/api`, `/rtc`) | — |
| `speed` | LibreSpeed | Speed test | — |
| `ol` | OpenList | Net-disk / file listing | — |
| `qbit` | qBittorrent | BT / PT downloads | FibreUID (OIDC) |
| `baidunetdisk` | BaiduNetdisk | Baidu net-disk offload | FibreUID (OIDC) |
| `pad` | Rustpad | Shared notes / pad | — |
| `whoami` | Whoami | Reverse-proxy diagnostics | Basic-Auth |
| `web` | Nginx static | Generic web front | — |

### `a` · beijing-aliyun — port `443`

| Label | Service | Purpose | Auth |
| --- | --- | --- | --- |
| `beszel` | Beszel | Server monitoring (hub — each machine's agent reports here) | — |
| `pt` | Portainer | Container management | — |
| `gt` | Gotify | Push notifications | — |
| `ddns` | ddns-go | Dynamic DNS management | FibreUID (OIDC) |
| `whoami` | Whoami | Reverse-proxy diagnostics | — |
| `web` | Nginx static | Generic web front | — |

## Other services

Not everything sits behind a reverse-proxy domain. These are exposed on a direct port, or live at the host level — mostly on **FibreNAS**, since it is a NAS.

**`h` · FibreNAS (pzh):**

- **Samba** over SMB on `445`, with **wsdd** for WS-Discovery so FibreNAS shows up in Windows network neighbours — NAS file sharing.
- **Frigate** media on direct ports: `8554` RTSP, `8555` WebRTC, and `51984` go2rtc. **frigate-notify** handles alerts and has no web UI.
- **Jellyfin** service discovery on `7359/udp`.
- **beszel-agent** and **portainer-agent** — monitoring and ops agents. They report to the Beszel hub on `a`; portainer-agent also listens on `9001`.

**`s` · ncepu-pi:**

- **Samba** over SMB on `139` / `445` — file sharing, including a Time Machine share.
- **SRS** on direct ports: `1935` RTMP and `8000/udp` WebRTC. **Live-Recorder** records the live stream and has no web UI.
- **qBittorrent** on `6881/udp` for DHT.
- **beszel-agent** and **portainer-agent** — as above.
- A `mineport` entry on `:25565` for **Minecraft**, currently idle.

**`a` · beijing-aliyun:**

- **coturn** — a TURN server on `3478` / `5349` over tcp and udp, relaying WebRTC.
- **MQTT** — eclipse-mosquitto, the message broker, on `1883`.
- **beszel-agent** — the local monitoring agent.
