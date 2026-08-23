---
title: "开放服务"
description: "各设备上的服务，经各自的 Traefik 反向代理对外暴露。"
---

# 开放服务

每台设备各自运行 **Traefik v3** 反向代理，证书经 **Cloudflare DNS-01** 自动签发，并接入了 **OIDC** 认证插件。域名里的服务标识正是 Traefik 匹配的前缀，因此一个反代入口与一个域名标记一一对应。

**端口**随设备而定。**FibreNAS** `h` 挂在家宽上，家宽没有 `443`，所以用 **`55443`** 提供 HTTPS —— `8443` 留作 CDN 备用。其余设备 `s`、`a` 用标准的 **`80` / `443`**。

**认证**以表格中的标注为准：`FibreUID（OIDC）` 表示挂了 OIDC 中间件，`SSO（FibreUID）` 表示服务自身对接了 FibreUID，`Basic-Auth` 是简单的 HTTP 认证，`—` 表示无。所有 OIDC issuer 都指向 **FibreUID**（`uid.h…`）。

### `h` · FibreNAS（pzh）— 端口 `:55443`

| 标识（label） | 服务 | 用途 | 认证 |
| --- | --- | --- | --- |
| `uid` | **FibreUID**（Authentik） | 统一登录与身份 —— OIDC issuer | —（它即认证方） |
| `s-pdf` | Stirling PDF | 在线 PDF 处理 | — |
| `panel` | Sun Panel | 容器 / 运维面板（直连域 `panel.fibrecase.pp.ua`） | — |
| `log` | WriteFreely | 个人博客 | — |
| `it-tools` | IT-Tools | 网络 / 开发工具集 | — |
| `bitwarden` | Vaultwarden（Bitwarden） | 密码管理 | SSO（FibreUID） |
| `jellyfin` | Jellyfin | 媒体库 / 影音 | — |
| `immich` | Immich | 自托管照片 / 视频库 | — |
| `frigate` | Frigate | 视频安防 / AI 目标检测 | FibreUID（OIDC） |
| `ol` | OpenList | 网盘 / 文件列表 | — |
| `git` | Gitea | 代码托管（直连域 `git.fibrecase.pp.ua`） | — |
| `cyberchef` | CyberChef | 编码 / 加密 / 分析 | — |
| `baidunetdisk` | BaiduNetdisk | 百度网盘离线下载 | FibreUID（OIDC） |
| `ddns-go` | ddns-go | 动态 DNS 管理 | FibreUID（OIDC） |
| `whoami` | Whoami | 反代链路诊断 | — |
| `cr.fyb.pp.ua`（独立域名） | Docker Registry UI | 自托管镜像仓库 | — |

### `s` · ncepu-pi — 端口 `443`

| 标识（label） | 服务 | 用途 | 认证 |
| --- | --- | --- | --- |
| `live` | SRS（实时音视频） | 直播 / 实时流（含 `/api`、`/rtc`） | — |
| `speed` | LibreSpeed | 网络测速 | — |
| `ol` | OpenList | 网盘 / 文件列表 | — |
| `qbit` | qBittorrent | BT / PT 下载 | FibreUID（OIDC） |
| `baidunetdisk` | BaiduNetdisk | 百度网盘离线下载 | FibreUID（OIDC） |
| `pad` | Rustpad | 在线便签 / 共享笔记 | — |
| `whoami` | Whoami | 反代链路诊断 | Basic-Auth |
| `web` | Nginx 静态站 | 通用 Web 前端 | — |

### `a` · beijing-aliyun — 端口 `443`

| 标识（label） | 服务 | 用途 | 认证 |
| --- | --- | --- | --- |
| `beszel` | Beszel | 服务器监控（中心，各机 agent 上报至此） | — |
| `pt` | Portainer | 容器管理 | — |
| `gt` | Gotify | 推送通知 | — |
| `ddns` | ddns-go | 动态 DNS 管理 | FibreUID（OIDC） |
| `whoami` | Whoami | 反代链路诊断 | — |
| `web` | Nginx 静态站 | 通用 Web 前端 | — |

## 其他服务

并非一切都挂在反代域名之下。下面这些要么走直连端口，要么属于主机级组件 —— **FibreNAS 上尤其多**，因为它本身就是 NAS。

**`h` · FibreNAS（pzh）：**

- **Samba** 走 SMB，端口 `445`，另配 **wsdd** 做 WS-Discovery，让 FibreNAS 出现在 Windows 网络邻居里 —— NAS 文件共享。
- **Frigate** 媒体走直连端口：`8554` RTSP、`8555` WebRTC、`51984` go2rtc。**frigate-notify** 负责告警，无 Web 界面。
- **Jellyfin** 服务发现 `7359/udp`。
- **beszel-agent**、**portainer-agent** —— 监控 / 运维 Agent，上报到 `a` 的 Beszel 中心；portainer-agent 另监听 `9001`。

**`s` · ncepu-pi：**

- **Samba** 走 SMB，端口 `139` / `445` —— 文件共享，含 Time Machine 目录。
- **SRS** 走直连端口：`1935` RTMP、`8000/udp` WebRTC。**Live-Recorder** 负责直播录制，无 Web 界面。
- **qBittorrent** 走 `6881/udp` 做 DHT。
- **beszel-agent**、**portainer-agent** —— 同上。
- **Minecraft** 的 `mineport` 入口，端口 `:25565`，当前闲置。

**`a` · beijing-aliyun：**

- **coturn** —— TURN 服务器，`3478` / `5349` tcp + udp，用于 WebRTC 中继。
- **MQTT** —— eclipse-mosquitto 消息代理，端口 `1883`。
- **beszel-agent** —— 本机监控 Agent。
