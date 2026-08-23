---
title: "Network structure"
description: "The subnets, domain markers, DNS, connectivity and topology of FibreNetwork."
---

# Network structure

FibreNetwork is a self-hosted network built from **three subnets**, tied together by **two overlay tunnels**, and described in DNS by a set of **single-letter markers**. This page covers the structure in depth; the [naming](/docs/naming) and [open services](/docs/services) pages build on it.

## Subnets

The network is three subnets, each on its own FibreRouter running **OpenWrt**, each with its own IP range:

| Subnet | Router | Range | Location | Hosts |
| --- | --- | --- | --- | --- |
| K | FibreRouter-K | `192.168.30.0/24` | Home — pzh | **FibreNAS** |
| U | FibreRouter-U | `192.168.31.0/24` | Dorm — ncepu | — |
| R | FibreRouter-R | `192.168.32.0/24` | Lab — ncepu | **ncepu-pi** |

## Domain markers

The single letter in a hostname is **not the subnet number**. It says *which device* a name points at and *how* to reach it. There are eight base markers, and each can also take a `.4` or `.6` single-stack suffix, described under [DNS](#dns) below.

**Routers — `k`, `u`, `r`.** These DDNS to the corresponding router's WAN address, one per subnet.

| Marker | Router | Subnet | Reachable |
| --- | --- | --- | --- |
| `k` | FibreRouter-K | K | Publicly reachable. `.k` is v6; `.k4` is the router's public v4, found via STUN and used only for limited services. |
| `u` | FibreRouter-U | U | ncepu campus only |
| `r` | FibreRouter-R | R | ncepu campus only |

**Servers, external — `h`, `s`.** Both point at a server, but resolve differently.

| Marker | Meaning | Server | Subnet | Resolves to | Accessible from |
| --- | --- | --- | --- | --- | --- |
| `h` | home, code `pzh` | FibreNAS | K | FibreNAS's **own public IPv6**, separate from the router WAN | Public and **directly reachable**. HTTPS on `55443`; `8443` is a CDN backup |
| `s` | school, code `ncepu` | ncepu-pi | R | The same address as `r`, the FibreRouter-R WAN, reached via **R's port forwarding** | ncepu campus only |

**Servers, intranet — `n`, `t`.** These resolve to the servers' **local subnet addresses**, for access from the LAN or through a tunnel. On their own, `n` and `t` carry no meaning — they are simply the internal markers for `h` and `s`.

| Marker | Server | Subnet | Local subnet address |
| --- | --- | --- | --- |
| `n` | FibreNAS | K | `192.168.30.10` |
| `t` | ncepu-pi | R | `192.168.32.11` |

**Central server — `a`.** The WireGuard hub.

| Marker | Server | Location | Role |
| --- | --- | --- | --- |
| `a` | beijing-aliyun, an Alibaba Cloud ECS | Beijing | WireGuard network center |

### Addresses at a glance

| Device | Subnet | Local subnet address | WireGuard address, `192.168.190.0/24` |
| --- | --- | --- | --- |
| beijing-aliyun, `a` | — | — | `192.168.190.1` |
| FibreNAS, `h` / `n` | K | `192.168.30.10` | `192.168.190.10` |
| ncepu-pi, `s` / `t` | R | `192.168.32.11` | `192.168.190.11` |
| FibreRouter-K, `k` | K | — | `192.168.190.30` |
| FibreRouter-U, `u` | U | — | `192.168.190.31` |
| FibreRouter-R, `r` | R | — | `192.168.190.32` |

Each router has one WAN entry — `k`, `u`, or `r`. Each server has two: **FibreNAS** is `h` for public access and `n` for intranet, and **ncepu-pi** is `s` for campus access and `t` for intranet. The two servers differ in how they are reached externally. **`h`** points at FibreNAS's own public IPv6 and is directly reachable, whereas **`s`** shares `r`'s address and must come through **R's port forwarding**. Subnet U currently has a router, so it has a `u` WAN entry and a WireGuard endpoint, but no server yet.

## Connectivity

- **K, home broadband**, has public IPv6 but no public IPv4 for the LAN — it sits behind NAT, so services run over IPv6 on `55443`, and `80` / `443` are unavailable. The only IPv4 it presents to the outside is a public address the router discovers via STUN, and it is used only for a limited set of services (`h4` / `k4`). K is the **only entry reachable from the outside**.
- **U and R, the ncepu campus**, sit inside the campus network. They are dual-stack and can reach each other, but nothing outside can reach them directly.
- **Tailscale** connects the three routers and turns on **subnet routing**, stitching the K / U / R subnets together so a whole subnet is reachable.
- **WireGuard** is a separate overlay, `192.168.190.0/24`, centred on beijing-aliyun at `192.168.190.1`. The three routers join as `.30`, `.31`, and `.32`, and the two servers as `.10` and `.11`, for the critical links.

Tailscale and WireGuard are **two independent tunnels**, each with its own job.

## DNS

Beyond each device marker's main record, there are single-stack versions: **`.x4`** resolves to IPv4 only and **`.x6`** to IPv6 only. The main `x` record is dual-stack, carrying both an A and an AAAA. All of them are served by **Cloudflare**, so a given name resolves to the same address from anywhere — it does not change with where you are.

**Maintenance** is split two ways. **ddns-go**, under **Cloudflare** dual-stack domains, updates `.s`, `.r`, `.u`, `.a`, `.h`, and `.k` dynamically, along with their `4` and `6` variants. `.n` and `.t` are static internal addresses and need no DDNS at all.

**What each record points at.** The address behind a marker is whatever **ddns-go** has written into Cloudflare (or a static value, for `n` / `t`), and every client sees the same thing. Per device, it works out like this:

On K / pzh (home): `.h`, `.k`, `.h6`, and `.k6` each resolve to a single IPv6 address. `.h4` and `.k4` are the same address — the router's public IPv4 discovered via STUN, used for limited services.

On U / R / ncepu (campus), the router sits behind the campus NAT, so the values ddns-go writes differ: `.r4` and the IPv4 part of `.r` are internal addresses within `10.0.0.0/8`, and `.r6` and the IPv6 part of `.r` are public IPv6 addresses (`2001:` and up) that are nonetheless **unreachable from outside**.

**Direct domains.** A few services have a marker-free direct domain that CNAMEs to the marked one. `git` is `git.fibrecase.pp.ua` pointing at `git.h.fibrecase.pp.ua`, and `panel` is `panel.fibrecase.pp.ua` pointing at `panel.h.fibrecase.pp.ua`. The marked domain is the canonical record; the direct domain is just a convenient alias.

## Topology

```
Public internet
 ├─ a · beijing-aliyun  (Alibaba Cloud ECS · publicly reachable · WireGuard centre 192.168.190.1)
 ├─ K · pzh   (home broadband: public v6, no public v4) — the only external entry
 │    └─ FibreNAS (h/n) 192.168.30.10
 └─ ncepu campus  (not externally reachable; U / R reach each other)
      ├─ U · dorm      192.168.31.0/24  Router-U
      └─ R · lab       192.168.32.0/24  Router-R
           └─ ncepu-pi (s/t) 192.168.32.11

Overlay tunnels (two, independent):
 · Tailscale — interconnects the three routers + subnet routing (stitches K/U/R)
 · WireGuard — 192.168.190.0/24, centred on a; 3 routers (.30/.31/.32) + 2 servers (.10/.11)
```

**In short:** the three routers, all running OpenWrt, are linked by both Tailscale and WireGuard, and Tailscale additionally provides subnet routing so the whole subnets are reachable. beijing-aliyun, `a`, is the only publicly reachable central node and hosts the WireGuard centre. K is the only externally reachable entry, while U and R are campus-reachable only. The servers run **largely independently**, with no hard dependencies between them; cross-subnet and cross-network access goes through the tunnels.
