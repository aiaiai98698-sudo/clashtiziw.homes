---
title: 系统代理、TUN 虚拟网卡模式与分流规则精细化配置
seoTitle: Clash 系统代理 vs TUN 模式区别与五策略组分流规则配置指南（2026–2027）
description: 深度解析代理客户端“系统代理（HTTP/SOCKS）”与“TUN 虚拟网卡（网络层）”的底层技术差异，提供 Windows/macOS/Linux/移动端 TUN 权限开启 SOP、system/gvisor/mixed 协议栈选型模板、五策略组精细分流蓝图、FullCone UDP 调优及多 VPN 冲突命令行诊断方法。
schemaType: TechArticle
categoryLabel: 使用教程 · TUN 与分流
dataStatus: 实操教程
reviewedAt: '2026-12-17'
datePublished: '2026-12-17'
dateModified: '2026-12-17'
sourceRef: Mihomo 内核路由机制、光速云 FullCone 实测与全平台客户端文档
breadcrumbLabel: TUN 模式与分流规则
faqItems:
  - q: 开启 TUN 模式以后还需要同时打开系统代理吗？
    a: 通常不需要同时开启两者。TUN 虚拟网卡已经能在操作系统网络栈底层接管绝大多数 TCP 与 UDP 流量，再同时打开系统代理多数情况下只是冗余；仅当个别老旧软件或特定内置浏览器显式检查操作系统 HTTP 代理注册表键值时，才需要临时配合开启。日常仅保留 TUN 单一接管路径更干净，排查问题也更直观。
  - q: 为什么开了系统代理后，浏览器一切正常，但终端里的 git clone、npm、curl 和 Cursor 却还是直连或超时？
    a: 因为系统代理只是在操作系统里写入一个 HTTP/SOCKS 端口建议，很多命令行工具、编程语言运行时和桌面开发软件默认不读取这个系统建议，而是直接向网卡发送数据包。开启 TUN 模式后，客户端会创建一张虚拟网卡并改写系统路由表，从内核三层强行拦截这些流量，无需挨个软件手动配代理环境变量。
  - q: TUN 配置里的堆栈（stack）选 system、gvisor 还是 mixed 更好？
    a: 现代 Mihomo 内核默认推荐 mixed（混合模式）：它在 TCP 上使用系统原生协议栈以获得接近物理网卡的极高吞吐与低 CPU 占用，在 UDP 上使用 gVisor 用户态协议栈以大幅提升跨平台稳定性与 NAT 兼容性。仅在个别与杀毒软件驱动冲突的 Windows 机器上，才考虑回退到纯 gvisor 模式。
  - q: 打开 TUN 模式为什么会导致公司内网 VPN、网游加速器或部分国内软件断网？
    a: 因为 TUN 本质上也通过修改系统默认路由来接管全机流量，如果电脑上同时开着企业 SSL VPN、WireGuard、Tailscale 或网易 UU/雷神等加速器，两张虚拟网卡会互相抢夺路由表与 DNS 劫持权，导致双向数据包死锁。日常使用严禁将 Clash TUN 与其他 VPN 或加速器同时开启；公司内网域名和网段则应提前加入绕过列表。
  - q: 开启 TUN 模式是不是一定比系统代理更耗电、更占内存？
    a: 在现代桌面电脑上，TUN 模式的额外内存开销微乎其微，CPU 占用在使用 mixed 堆栈时也很低；但在移动设备（特别是 iOS 的 Network Extension 通道）上，如果同时挂载几十万条明文规则集并开启复杂流量嗅探，容易逼近系统的 50MB 扩展内存上限。移动端应尽量使用二进制规则集（mrs）或精简分流清单。
  - q: 游戏联机或 Discord 语音时开启了 TUN 为什么还是掉线或连不上 P2P？
    a: "光在客户端开启 TUN 接管了本地 UDP 还不够，还必须同时满足两个条件：第一，客户端节点配置开启了 udp: true；第二，机场节点自身在远端支持 FullCone 全锥形 NAT（参考光速云 2026-08-19 实测对比，VLESS 订阅组 60 节点中 56 个测出 FullCone，而 Shadowsocks 组亚太美主力节点多为 Unknown）。因此游戏与语音用户需同时用对 TUN 与支持 FullCone 的协议分组。"
  - q: 什么是路由环路（Routing Loop），为什么 TUN 配置不当会导致网速瞬间归零、CPU 飙升？
    a: "如果 TUN 虚拟网卡把客户端自己发往境外机场服务器 IP 的加密流量又拦截回了自己，数据包就会在虚拟网卡和内核之间无限绕圈，瞬间打满 CPU 并导致彻底断网。防止环路的关键是在 Mihomo 配置中始终开启 auto-detect-interface: true（让出站直连绑定真实物理出口网卡），并在 Linux/Windows 上保留正确的 bypass 路由策略。"
---

# 系统代理、TUN 虚拟网卡模式与分流规则精细化配置

## 核心机制与分流总览（Answer-First）

很多用户对代理客户端最困惑的问题莫过于：<strong>界面上“系统代理（System Proxy）”和“TUN 模式”两个开关到底有什么区别？为什么开了系统代理后，Chrome 上网飞快，但终端里跑 `git clone`、`pip`、`docker`、打联机游戏或者用 Cursor 依然卡死？</strong>

答案在于接管位置完全不同：<strong>系统代理只是在应用层“礼貌通知”支持代理的软件走本地端口；而 TUN 模式则是直接在操作系统网络层注册一张虚拟网卡，把整台机器绝大部分 TCP 与 UDP 流量强行拉进规则引擎。</strong> 把硬件通道铺平之后，再配合一套职责明确的<strong>“五策略组分流蓝图”（国内直连、日常高速、OpenAI/Claude、Gemini、流媒体）</strong>，才能既不消耗冤枉流量，又让所有软件全自动高效运转。

<InPageToc />

## 一、系统代理与 TUN 虚拟网卡底层原理深度对比

在决定开哪个开关之前，先用一张技术对照表彻底看清两种模式的工程差异：

| 对比维度 | 系统代理（System Proxy） | TUN 模式（虚拟网卡接管） |
| :--- | :--- | :--- |
| <strong>接管网络层级</strong> | 应用层 / 会话层（在系统设置中写入 `127.0.0.1:7897` HTTP/SOCKS 地址） | 网络层 / 传输层（创建 `utun` / `Mihomo` 虚拟网卡，通过路由表接管三层 IP 包） |
| <strong>对协议的覆盖能力</strong> | 主要覆盖 HTTP、HTTPS 与主动走 SOCKS5 的连接；<strong>无法接管原生 UDP 与 ICMP</strong> | 完整接管 TCP 与 <strong>UDP（包括 QUIC/HTTP3、DNS UDP 53、语音、游戏）</strong> |
| <strong>适用软件范围</strong> | Chrome、Edge、Safari 等主动遵循系统代理的常规浏览器与部分 GUI 应用 | 浏览器 + <strong>终端 CLI（git/curl/npm/pip/brew）、AI IDE、Telegram、Docker、UWP 应用与游戏</strong> |
| <strong>系统权限需求</strong> | 极低；普通用户权限即可随手开关 | <strong>需要更高权限</strong>（Windows 需安装 Service Mode 服务；macOS 需授权系统网络扩展/管理员密码） |
| <strong>内网与 VPN 冲突风险</strong> | 极低；除浏览器扩展（如 SwitchyOmega）抢端口外几乎无冲突 | <strong>高敏感</strong>；绝对不能与企业 SSL VPN、网游加速器或第二款 VPN 同时打开 |
| <strong>日常推荐用法</strong> | 仅日常网页浏览、笔记本外接陌生公司内网怕冲突时使用 | <strong>开发者、AI 重度用户、全协议接管与主力电脑默认长期推荐</strong> |

一句话总结选型逻辑：<strong>如果你只用浏览器看网页和流媒体，开“系统代理”就够了；只要你用到终端命令、AI 编辑器、Telegram 桌面客户端或任何 UDP 语音与游戏，请果断切换为“TUN 模式”并关闭多余的系统代理开关。</strong>

## 二、Windows / macOS / Linux / 移动端开启 TUN 的标准权限配置 SOP

许多新手反馈“我点了一下 TUN 开关，结果根本没效果甚至直接断网”，十有八九是因为没有正确赋予底层虚拟网卡驱动权限。不同操作系统开启步骤截然不同：

### 1. Windows（10 / 11）标准开通流程

1. 打开 [Clash Verge Rev](/clients/clash-verge-rev/)（[Clash Party](/clients/clash-party/)、[Clash Nyanpasu](/clients/clash-nyanpasu/) 逻辑同理），进入左侧<strong>“设置（Settings）”</strong>。
2. 找到<strong>“服务模式（Service Mode）”</strong>右侧的管理/安装按钮，点击安装后台服务（系统会弹出 UAC 管理员确认框，点击允许）。如果系统装有安全防护软件弹出驱动拦截，务必放行核心进程 `verge-mihomo.exe`。
3. 看到服务模式旁边显示绿色的运行中图标后，回到开关区打开<strong>“TUN 模式”</strong>。
4. <strong>关键避坑：</strong> 部分早期 Win10/11 环境下，Windows 自带的“允许其他网络用户通过此计算机的 Internet 连接来连接（ICS）”或 Hyper-V/WSL2 虚拟交换机可能占用特定网段，若开启后无法联网，请核查第三章的 `route-exclude-address` 设置。

### 2. macOS（Apple Silicon / Intel）标准开通流程

1. 在 macOS 中使用 [Clash Verge Rev](/clients/clash-verge-rev/) 或 [FlClash](/clients/flclash/) 开启 TUN 时，系统通常会弹窗请求管理员密码以向内核授权创建 `utun` 虚拟网络接口（或通过授权核心二进制 `chmod +sx` / 系统网络扩展实现）。
2. 正确输入开机密码授权后，可在终端运行 `ifconfig | grep -A 3 utun` 检查是否已经多出一段类似 `198.18.0.1` 的虚拟接口；如果使用 [Surge Mac](/clients/surge-mac/)，则需前往“系统设置 → 隐私与安全性 → 网络扩展”中手动点击允许。
3. <strong>macOS 特别提醒：</strong> 若你曾在“系统设置 → 网络 → Wi-Fi → 详细信息 → 代理”里手动勾选过遗留代理端口，开启 TUN 后如果关闭了系统代理开关，务必确认系统网络设置里的网页代理框已被干净取消。

### 3. Linux 桌面与无桌面主机权限配置

在 Ubuntu、Debian 或 Arch Linux 上运行 Clash Verge Rev 或原生 `mihomo` 核心开启 TUN，不需要把整个图形界面以 `root` 身份乱跑，只需要为底层 `mihomo` 二进制文件授予精准的网络管理能力即可：

```bash
# 查看实际内核路径（以常见 Clash Verge 安装路径为例，请按本机实际路径核对）
which mihomo || find /usr/lib /opt -name "*mihomo*" 2>/dev/null

# 授予非 root 用户启动 TUN 虚拟网卡所需的最最小特权集
sudo setcap cap_net_admin,cap_net_bind_service,cap_net_raw=+ep /usr/bin/verge-mihomo
```

### 4. Android 与 iOS 移动端的“隐形 TUN”真相

很多手机用户到处找“iOS 小火箭怎么开 TUN 模式”，其实在手机端不需要找这个名词：无论是 iOS 上的 [Shadowrocket](/clients/shadowrocket/)、[Stash](/clients/stash/)，还是 Android 上的 [Clash Meta for Android](/clients/clash-meta-for-android/) 与 [FlClash](/clients/flclash/)，它们通过操作系统 VPN 接口启动连接时，<strong>本质上就已经运行在全局接管的虚拟网卡模式下了</strong>，天然接管手机上的全部 App 与 UDP 流量。移动端真正要防的是 iOS 50MB 扩展内存红线（切勿加载过大纯文本规则，详见 [移动端客户端优化](/clients/platform-mobile/)）。

## 三、生产级 Mihomo TUN 配置模板与堆栈（Stack）选型

现代 Mihomo 内核的 `tun` 模块在性能、防环路和局域网兼容性上非常成熟，核心要理解三个堆栈引擎（`stack`）的区别：
- <strong>`mixed`（2026–2027 默认首选）：</strong> TCP 走操作系统原生内核栈（吞吐极高、低 CPU），UDP 走用户态 gVisor 栈（兼容性强、不易死锁），兼顾速度与稳健。
- <strong>`system`：</strong> TCP 和 UDP 全部走系统原生协议栈，性能极限最高，但对极少数 Windows 网卡驱动或特定内网环境偶发兼容性异常。
- <strong>`gvisor`：</strong> 全用户态网络栈，兼容性最强、极少蓝屏或驱动冲突，适合容器环境、老旧虚拟机或遇到 `mixed` 莫名丢包时的备选方案。

下面是一份可直接写进 Clash Verge Rev <strong>全局扩展覆写（Global Merge）</strong> 的生产级 `tun` 与 `sniffer` 组合 YAML 模板：

```yaml
# =========================================================================
# Mihomo 生产级 TUN 虚拟网卡与域名嗅探 Merge 配置模板
# 适用于 Clash Verge Rev / Clash Party / Clash Nyanpasu / FlClash
# =========================================================================

# 1. 强依赖：开启隧道域名嗅探，防止游戏/桌面软件按 IP 直连逃逸域名规则
sniffer:
  enable: true
  force-dns-mapping: true
  parse-pure-ip: true
  override-destination: false
  sniff:
    HTTP:
      ports: [80, 8080-8880]
      override-destination: true
    TLS:
      ports: [443, 8443]
    QUIC:
      ports: [443, 8443]
  skip-domain:
    - "Mijia Cloud"
    - "+.push.apple.com"
    - "+.weixin.qq.com"

# 2. TUN 虚拟网卡核心配置
tun:
  enable: true
  stack: mixed                # 强烈推荐 mixed；异常时可临时改为 gvisor 验证
  dns-hijack:
    - "any:53"                # 强制劫持局域网/系统发往任何目标 53 端口的明文 DNS
    - "tcp://any:53"
  auto-route: true            # 自动写入系统路由表接管全部出站流量
  auto-detect-interface: true # 核心防环路：出站直连自动绑定真实物理出口网卡
  strict-route: true          # 严禁直连 DNS 绕路泄漏；若导致 Docker/WSL2 异常可改 false
  mtu: 1500                   # 若所在宽带或校园网频繁分片丢包，可尝试调低至 1400
  # 排除局域网、私有内网与 Docker/WSL 网段，绝不劫持内网与容器互访
  route-exclude-address:
    - 192.168.0.0/16
    - 10.0.0.0/8
    - 172.16.0.0/12
    - fc00::/7
```

<strong>关键参数提醒：</strong> 开启 TUN 模式时，务必同时在 `dns` 配置中保持 `enable: true`（推荐配合 `enhanced-mode: fake-ip`）。因为 `auto-route` 接管的是 IP 层路由，如果缺少 DNS 劫持和 Fake-IP 配合，浏览器或终端一旦先拿到被本地污染的假 IP，TUN 把假 IP 送去境外节点也是打不开网页的（完整 DNS 配置可对照 [DNS 防污染与防泄漏实操教程](/guides/dns-leak-prevention/)）。

## 四、五策略组精细化分流蓝图与进程/域名规则实战

通道建好了，接下来就要设计“什么流量走哪条路”。无论你用哪家支持 Clash 的机场（如 [光速云](/brands/guangsuyun/) 或 [Clash 兼容列表](/clash/) 中的开放订阅品牌），把流量精细划分为下面这五个职责分明的策略组，是兼顾速度、省流量、AI 防风控与看剧体验的最佳结构：

1. <strong>`DIRECT`（国内与局域网直连）：</strong> 涵盖私有局域网、国内主流域名（`cn.mrs`）、国内 IP 段（`cn.mrs`）以及高频直连办公进程（如微信、腾讯会议、钉钉、国内网盘），零套餐流量消耗。
2. <strong>`Proxy-Fast`（日常低延迟国际浏览）：</strong> 服务于 Google 搜索、GitHub、开发者文档站、海外日常网页与工具软件，首选香港或台湾低 RTT 节点。
3. <strong>`AI-OpenAI-Claude`（对话与 AI 编程主力）：</strong> 固定绑定<strong>日本、美国或新加坡</strong>节点（关闭高频自动切换），物理排除香港，避免误触发仅 APP 限制或封号风控。
4. <strong>`AI-Gemini`（Google AI 专项）：</strong> 独立于组 A，依据实测数据定向固定到<strong>新加坡</strong>节点（参考 2026-08-19 实测中新加坡通过 Gemini 而美/日/港/台全失败的边界）。
5. <strong>`Streaming`（影音流媒体）：</strong> 专供 YouTube、Netflix、Disney+ 等片源流量（例如在 VLESS 订阅下为避开新加坡/台湾 YouTube 送中现象，可把 YouTube 单独指向日本、美国或香港）。

### 生产级五组精细分流规则链模板（含进程名与二进制 `.mrs` 规则集）

在本地配置文件或覆盖模板中，参考下方规则顺序书写（注意：Mihomo 按从上到下首次命中原则执行，精准规则务必放前面，`CN` 与 `MATCH` 垫底）：

```yaml
rule-providers:
  private:
    type: http
    behavior: domain
    format: mrs
    interval: 86400
    url: "https://fastly.jsdelivr.net/gh/MetaCubeX/meta-rules-dat@meta/geo/geosite/private.mrs"
  cn_domain:
    type: http
    behavior: domain
    format: mrs
    interval: 86400
    url: "https://fastly.jsdelivr.net/gh/MetaCubeX/meta-rules-dat@meta/geo/geosite/cn.mrs"
  cn_ip:
    type: http
    behavior: ipcidr
    format: mrs
    interval: 86400
    url: "https://fastly.jsdelivr.net/gh/MetaCubeX/meta-rules-dat@meta/geo/geoip/cn.mrs"

rules:
  # 1. 局域网与高频国产应用进程强制直连（在 TUN 模式下极其有效）
  - RULE-SET,private,DIRECT
  - PROCESS-NAME,WeChat.exe,DIRECT
  - PROCESS-NAME,WeChat,DIRECT
  - PROCESS-NAME,qbittorrent.exe,DIRECT
  - PROCESS-NAME,Transmission,DIRECT
  - PROCESS-NAME,baidunetdisk.exe,DIRECT

  # 2. Google Gemini 独立组（避开美/日/港/台，锁定新加坡）
  - DOMAIN-SUFFIX,gemini.google.com,AI-Gemini
  - DOMAIN-SUFFIX,generativelanguage.googleapis.com,AI-Gemini
  - DOMAIN-SUFFIX,aistudio.google.com,AI-Gemini

  # 3. OpenAI / Claude / Cursor 主力 AI 组（物理排除香港，手动固定日/新/美）
  - DOMAIN-SUFFIX,openai.com,AI-OpenAI-Claude
  - DOMAIN-SUFFIX,chatgpt.com,AI-OpenAI-Claude
  - DOMAIN-SUFFIX,anthropic.com,AI-OpenAI-Claude
  - DOMAIN-SUFFIX,claude.ai,AI-OpenAI-Claude
  - DOMAIN-SUFFIX,cursor.sh,AI-OpenAI-Claude
  - DOMAIN-SUFFIX,cursor.com,AI-OpenAI-Claude

  # 4. 流媒体独立组（防止 YouTube 送中或片库错区干扰办公）
  - DOMAIN-SUFFIX,youtube.com,Streaming
  - DOMAIN-SUFFIX,googlevideo.com,Streaming
  - DOMAIN-SUFFIX,netflix.com,Streaming
  - DOMAIN-SUFFIX,nflxvideo.net,Streaming
  - DOMAIN-SUFFIX,disneyplus.com,Streaming

  # 5. 国内域名与国内 IP 兜底直连（务必加 no-resolve 防止触发多余本地 DNS 反查）
  - RULE-SET,cn_domain,DIRECT
  - RULE-SET,cn_ip,DIRECT,no-resolve

  # 6. 其余未命中海外流量进入日常高速组
  - MATCH,Proxy-Fast
```

提示：将 BT 下载器（如 `qbittorrent.exe`、`Transmission`）按 `PROCESS-NAME` 强制写死 `DIRECT`，是开 TUN 模式必须养成的省钱习惯，否则挂机下载开源镜像或 PT 种子一夜之间就能把机场月流量全部跑光。

### 多机场场景下如何配合分流规则防止高倍率或异常节点误扣流量？

在实际运行五策略组架构时，还建议给各组配合使用不同的测速与选线策略：日常高速组 `Proxy-Fast` 可以开启 `url-test`（间隔设为 `600` 秒、容差 `50ms`），自动淘汰像实测中偶发的单点慢节点或高延迟入口；而 `AI-OpenAI-Claude` 与 `AI-Gemini` 则务必保持 `select` 手动固定模式，绝不让 AI 账号跟着测速波动跨区跳变。另外，如果你手头既有月付主力机场又有一次性流量包作为备份，可以通过 `proxy-providers` 在本地将高倍率稀缺节点与常规 `×1` 倍率节点做分组隔离，避免刷网页或下载开发依赖包时不知不觉耗光高成本备用配额（关于多订阅容灾配置可直接参考 [Clash 订阅与双活配置教程](/guides/clash-subscription/)）。

## 五、UDP、FullCone 与游戏语音场景的 TUN 专项调优

开 TUN 模式的一个巨大价值，就是接管系统代理管不了的 <strong>UDP 流量</strong>——包括 Chrome/Edge 的 HTTP/3（QUIC）、Discord 语音频道、Telegram 语音通话、Zoom/Teams 跨国会议以及主机/PC 联机游戏。但要想 UDP 真正跑顺，需要本地 TUN 与远端节点双端协同：

1. <strong>本地必须确保 UDP 未被拦截或丢弃：</strong> 在 TUN 配置中保留 `dns-hijack: ["any:53"]`，并且确保订阅节点属性中含 `udp: true`。在 Clash Verge Rev 覆盖或 JS 脚本中，可检查机场是否误给节点打了 `udp: false`；对于国内语音、微信通话和 STUN 检测域名，在 `fake-ip-filter` 中加入 `stun.*.*` 避免延迟飙升。
2. <strong>远端节点协议必须支持 FullCone UDP：</strong> 在客户端开好了 TUN，如果机场本身对 UDP 采用严苛的对称型 NAT（Symmetric NAT）或直接屏蔽，游戏大厅依然会报 NAT Type D/F 无法联机。参考本站 [光速云 2026-08-19 实测报告](/performance/guangsuyun-lab/)，同一家服务商的 <strong>VLESS 订阅组在 60 个实测节点中有 56 个通过 FullCone 全锥形检测</strong>，而其 Shadowsocks 分组亚太美主力节点却大面积显示 `Unknown`。关于 NAT 类型、STUN 检测与游戏加速器的技术边界，可进一步查阅 [UDP FullCone 与游戏加速技术百科](/knowledge/udp-fullcone-gaming/)。

## 六、TUN 模式冲突排查与命令行验证工具箱

开启 TUN 模式后一旦遇到特定应用异常或系统路由紊乱，切忌盲目重装客户端，先对照下表用系统自带命令行工具一秒验明正身：

### 1. 四条必会命令行验收指令

```bash
# [macOS] 查看是否已成功拉起 Mihomo utun 虚拟网卡与默认路由指向
ifconfig | grep -A 2 "utun" && netstat -rn -f inet | head -n 15

# [Windows PowerShell] 查看默认网关跃点数是否已指向 Mihomo 虚拟网卡，以及排查冗余 VPN 网卡
route print 0.0.0.0

# [全平台通用] 在不开任何浏览器插件的情况下，直接测试终端 CLI 是否已被 TUN 接管并正确分流
curl -s --max-time 8 https://ipinfo.io/json
curl -I -s --max-time 5 -o /dev/null -w "国内直连状态: %{http_code}\n" https://www.taobao.com
```

### 2. TUN 模式高发冲突与精准解决诊断表

| 冲突表象或报错场景 | 常见底层冲突原因 | 精准排障与修复方案 |
| :--- | :--- | :--- |
| 开启 TUN 后整机彻底断网，或浏览器也打不开国内网站 | 未正确安装 Windows Service Mode；或 `strict-route` 与本地网卡/校园网网关冲突 | 确认服务模式绿灯运行；将 `tun.strict-route` 设为 `false` 并核对 `auto-detect-interface: true` |
| 公司远程办公打开企业 SSL VPN 后，外网和内网同时失灵 | 企业 VPN 虚拟网卡与 Clash TUN 互相争抢默认路由与 DNS | 使用公司 VPN 时暂时关闭 TUN，切回按需代理或仅内网时期暂时关闭 Clash |
| 开了 WSL2（Windows）或 Docker 容器后，容器内无法访问外网或宿主机 | `strict-route: true` 屏蔽了非默认接口，或未放行 `172.16.0.0/12` 网段 | 将 `172.16.0.0/12` 加入 `route-exclude-address`，并将 WSL2 网络模式调为 `mirrored` 或放宽 `strict-route` |
| 开着游戏加速器（UU/雷神）时，Clash TUN 测速全部变红或掉线 | 网游加速器创建了底层驱动级流量钩子，劫持了 Clash 的境外入口握手 | 两者严禁同时运行；玩国服/用加速器时请先彻底关闭 Clash TUN |
| 苹果设备开启 iCloud 专用代理或部分系统 VPN 后分流失效 | 系统级 VPN 通道抢占或覆盖了第三方规则优先级 | 关闭冲突的系统级第三方 VPN 工具，只保留单一活跃规则隧道 |
| 微信语音接通后几秒钟断线或无法传输声音 | 微信 P2P/STUN 语音域名被误当作海外 UDP 走代理或被 Fake-IP 映射 | 将 `+.weixin.qq.com` 和 `stun.*.*` 加入 `fake-ip-filter`，并把微信进程加入直连规则 |

更多与客户端启动权限或系统代理端口占用相关的疑难杂症，可延伸阅读 [客户端启动与权限冲突排障手册](/troubleshooting/client-startup/) 以及 [DNS 防污染与 Fake-IP 实操教程](/guides/dns-leak-prevention/)。
