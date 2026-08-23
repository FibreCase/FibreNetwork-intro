---
title: "Naming"
description: "How hostnames are formed — the base domain, the device markers, and how service labels are chosen."
---

# Naming

Every hostname sits under the base domain **`fibrecase.pp.ua`** and follows:

```
<label>.<k|u|r|h|s|n|t|a>[4|6].fibrecase.pp.ua
```

Reading it from the left:

- **`<label>`** names the **service or instance** — `uid`, `jellyfin`, and so on.
- **`<k|u|r|h|s|n|t|a>`** is the **device / access marker** — which device, and how to reach it. The `k` / `u` / `r` markers are the routers, `h` / `s` the server's external entry, `n` / `t` its internal one, and `a` the central server. The full meaning of each is on the [Network structure](/docs/network-structure) page.
- **`[4|6]`** is an optional single-stack suffix, forcing IPv4-only or IPv6-only. Drop it for the default dual-stack record — `*.r6.fibrecase.pp.ua` is router R over IPv6 only.
- **`fibrecase.pp.ua`** is the base domain.

### A worked example: `uid.h.fibrecase.pp.ua`

| Part | Value | Meaning |
| --- | --- | --- |
| `<label>` | `uid` | The service — FibreUID, the unified login |
| `<marker>` | `h` | The device — FibreNAS, through its public entry |
| `fibrecase.pp.ua` | — | The base domain |

### Direct domains

A few services also have a direct domain with no marker, which CNAMEs to the marked one. `git` and `panel` are the two so far — for instance `git.fibrecase.pp.ua` points at `git.h.fibrecase.pp.ua`. The marked domain is the canonical record; the direct domain is just a shorter, friendlier alias, and not every service has one.

## Choosing a service label

The label is the first segment of the hostname — it says *which service instance* you mean. The rules below match the labels already in use, and existing names are **not renamed**; follow them when you add a new service.

1. **Characters** — lowercase only: `a-z`, `0-9`, and hyphens. A label never starts or ends with a hyphen, and never has two in a row.
2. **Length** — keep it to **12 characters or fewer**. It gets prefixed onto a long tail like `.h.fibrecase.pp.ua`, so a long label is painful to type.
3. **Wording** — pick one of these, favouring the short and recognisable:
   - Use the product name when it's already short: `git`, `log`, `pad`, `web`, `live`, `speed`.
   - Use a well-known abbreviation when it isn't: `ol` for OpenList, `pt` for Portainer, `gt` for Gotify, `qbit` for qBittorrent, `uid` for FibreUID.
   - Or take a hyphenated, recognisable prefix: `s-pdf` for Stirling PDF, plus `it-tools` and `ddns-go`.
4. **Uniqueness** — one label is one service instance. The same software may reuse the same label on different devices — `ol`, `whoami`, and `baidunetdisk` all appear on several — because the device marker `h` / `s` / `n` / `t` / `a` does the disambiguating. The label is independent of the device.
5. **Stay out of the other layers** — the single-stack `4` / `6` belongs to the device-marker layer (see Network structure → DNS), not to the service label.
