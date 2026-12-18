---
title: UDP 转发、FullCone NAT 与跨境语音/游戏网络机制
seoTitle: 代理测速图里的 FullCone、RestrictedCone 与 UDP 转发是什么意思？
description: 深度解析机场测速截图最后一列常见的 UDP 类型（FullCone / RestrictedCone / PortRestrictedCone / Symmetric / Unknown）对 Switch/PS5/Xbox 联机、Discord/WebRTC 语音与 QUIC 加速的真实影响，附 Mihomo 与 sing-box 游戏 UDP 实操配置。
schemaType: TechArticle
categoryLabel: 网络百科 · UDP 与 NAT
dataStatus: 技术原理文档
reviewedAt: '2026-12-17'
datePublished: '2026-12-17'
dateModified: '2026-12-17'
sourceRef: RFC 3489 / RFC 5389 NAT 定义；24 张实测截图样本观察
breadcrumbLabel: UDP 与 FullCone NAT
faqItems:
  - q: 测速图里写着 UDP Unknown，是不是说明这个节点完全不能用？
    a: 不是。绝大多数普通网页浏览、YouTube 或 Netflix 观影、GitHub 拉取代码以及 ChatGPT 或 Claude 对话均走 TCP 或 HTTPS 协议，即便节点 UDP 检测显示 Unknown 也不会影响上述常规使用；但如果你需要海外主机联机游戏、Discord 或 WebRTC 实时语音视频，或者启用浏览器 HTTP/3 QUIC 加速，支持 UDP 且测出 FullCone NAT 的节点体验会明显更好。
  - q: 为什么同样一家机场，VLESS 节点测出来全是 FullCone，而 Shadowsocks 节点却大量显示 Unknown？
    a: 节点最终呈现的 UDP 状态同时取决于代理协议封装对 UDP 报文的转发支持以及机场服务端在该节点分组上是否开启了 UDP 转发与相应 NAT 防火墙规则。例如在 2026-08-19 光速云实测中，珠海联通 9Gbps VLESS 分组绝大多数测出 FullCone，而同日 62 节点 Shadowsocks 分组亚太美节点多显示 Unknown，反映了不同分组服务端策略差异。
  - q: FullCone NAT（NAT1）和主机游戏里的 NAT Type A/B/C/D 是什么对应关系？
    a: 在任天堂 Switch、PlayStation 与 Xbox 联机测试中，NAT Type A（Open）通常对应无 NAT 限制或支持 FullCone（NAT1）且允许外部任意端口回包的宽松穿透状态；NAT Type B（Moderate）多对应受限锥形或端口受限锥形 NAT，可正常匹配大部分对局但偶尔受限；NAT Type D 或 F（Strict）则往往对应 Symmetric NAT4 或完全阻断 UDP 转发，极易导致联机匹配失败或语音掉线。
  - q: 我已经在 Clash 节点配置里看到 udp 设为 true 了，为什么开游戏还是显示无法连接 UDP？
    a: 因为绝大多数桌面与主机游戏进程不会去读取操作系统的 HTTP 系统代理端口，普通 HTTP 代理在协议层也无法承载纯 UDP 数据包。必须在客户端开启 TUN 虚拟网卡模式，或在路由器端启用透明代理接管三层 UDP 流量，同时检查客户端是否关闭了屏蔽 QUIC 或 UDP 的冲突规则。
  - q: 为什么开启 Fake-IP 模式后，有时候游戏 NAT 类型检测反而失败？
    a: 部分 STUN 检测接口或游戏大厅在建连前需要获取服务器真实 IP 进行端口打洞协商，如果客户端把 STUN 域名或游戏联机鉴权域名也映射成了 198.18.0.1/16 的虚拟 Fake-IP，可能干扰底层的 NAT 穿透逻辑。在 Mihomo 的 dns.fake-ip-filter 中放行常见 stun 与主机联机域名即可解决。
  - q: 机场开启 FullCone UDP 节点后，能完全取代专门的网游加速器吗？
    a: 不能完全替代。优质 FullCone 专线节点能胜任 Switch/PS5 主机联机、语音通话与部分区服游戏加速，但商业机场通常按整机全流量转发且面向网页/流媒体优化路由，缺乏针对特定冷门游戏服务器或国内多区服的精细进程分流与动态发包冗余；重度竞技网游仍可对比专线机场与专用游戏加速器的稳定性差异，且严禁将两者 TUN 模式同时开启。
  - q: 如何自己在本地电脑上验证代理后的节点到底支不支持 UDP 以及属于哪种 NAT 类型？
    a: 首先在代理客户端开启 TUN 模式并确保节点配置已启用 UDP 转发（udp 为 true），然后在终端运行开源 STUN 检测工具或 Python STUN 检测脚本向公共 STUN 服务器发起映射探测，或者直接在浏览器打开 WebRTC 连接探测页查看是否成功返回公网 srflx 候选地址。
---

# UDP 转发、FullCone NAT 与跨境语音/游戏网络机制

## 测速图里的 UDP 类型一览（Answer-First）

当你浏览本站 [24 张原始实测截图证据库](/performance/) 时，一定注意到了几乎每张测速长图最右侧都有一列 `UDP类型`，常见标注分别是 **`FullCone`、`RestrictedCone`、`PortRestrictedCone`、`Symmetric` 与 `Unknown`**。对于 80% 只用浏览器上网、看 4K 视频和用 AI 办公的用户而言，这一列就算显示 `Unknown` 也几乎不影响日常体验；但对于<strong>任天堂 Switch / PS5 / Xbox 海外联机玩家、Discord / WebRTC 高频实时语音用户以及依赖 HTTP/3 QUIC 的群体</strong>，它则是决定“连不连得上、语音卡不卡顿”的核心工程指标。

| 测速表显示状态 | NAT 工程对应级别 | 外部回包放行策略 | 游戏主机联机 / 语音体验 | 普通网页与流媒体影响 |
|---|---|---|---|---|
| <strong>FullCone（全锥形）</strong> | NAT1（最宽松） | 任何外部 IP 与端口均可向已建立的映射端口发回数据 | 极佳：Switch 常见 NAT A/B，P2P 打洞成功率最高 | 可完整发挥 HTTP/3 QUIC 加速优势 |
| <strong>RestrictedCone（地址受限锥形）</strong> | NAT2（较宽松） | 仅允许你主动发过包的外部 IP 从任意端口回包 | 良好：语音通话稳定，绝大多数主流联机匹配正常 | 几乎无负面影响 |
| <strong>PortRestrictedCone（端口受限锥形）</strong> | NAT3（中等限制） | 必须同时匹配曾通信过的外部 IP 与具体端口号才放行 | 尚可：普通语音正常，部分纯 P2P 房主联机偶发匹配慢 | 几乎无负面影响 |
| <strong>Symmetric（对称型）</strong> | NAT4（最严格） | 访问每个不同外部目标均分配全新外网映射端口 | 极差：P2P 无法打洞，游戏大厅频繁报错无法加入房间 | 不影响 TCP 网页与传统视频 |
| <strong>Unknown（未知/未通）</strong> | 无映射或未响应 | 服务端关闭 UDP 转发、测试端策略拦阻或 STUN 超时 | 不可用：纯 UDP 游戏与语音无法通过该节点转发 | 对纯 TCP/HTTPS 网页、ChatGPT 正常无影响 |

<InPageToc title="UDP 转发与 FullCone NAT 机制目录（点击跳转章节）" />

## 一、为什么网页秒开但游戏联机红灯、Discord 语音卡顿？

许多刚入门的代理用户常遇到一个百思不得其解的现象：节点测速跑到了几百兆、YouTube 4K 秒开、浏览器访问海外官网毫无延迟，可是一打开 Discord 语音频道就一直卡在 `RTC Connecting` 转圈，或者 Nintendo Switch 连上软路由测试网络连接直接弹出 `NAT 类型 D` 导致《斯普拉遁》《怪物猎人》彻底匹配不到队友。

产生这种割裂感的根源，在于<strong>互联网两大基础传输层协议（TCP 与 UDP）的本质差异</strong>：

- <strong>TCP（传输控制协议）</strong> 面向连接，内置顺序编号、确认回执（ACK）和丢包重传，是网页 HTTP/1.1/2、Git、ChatGPT 流式文本与绝大多数视频下载的基石。正因为浏览器和常规系统代理（HTTP 代理）天生围绕 TCP 设计，就算机场节点把 UDP 转发功能彻底关闭，你的网页测速照样能跑满百兆。
- <strong>UDP（用户数据报协议）</strong> 无连接、无握手确认、宁可丢掉过时的旧包也不愿卡住后面新到的包，专为实时性压倒一切的场景打造——包括在线多人竞技游戏的状态同步、WebRTC/Discord 实时语音视频流，以及现代浏览器广泛启用的 **HTTP/3（基于 UDP 的 QUIC 协议）**。在 P2P 联机与语音架构中，玩家设备与队友之间往往需要通过 STUN 服务器交换彼此的外网映射地址并直接“打洞（Hole Punching）”建立点对点 UDP 通道；一旦代理节点不支持 UDP 转发，或者落地机呈现为极其严苛的对称型 NAT，打洞立刻宣告失败。

## 二、RFC 3489 / RFC 5389 四种 NAT 模型深度图解

在网络地址转换（NAT）的工程规范中（经典分类源自 RFC 3489，后续演进至 RFC 5389），当代理落地服务器代表你的设备向外部游戏服务器或语音节点转发 UDP 数据包时，服务器出口防火墙决定“谁能顺着这个已打开的映射端口给你回包”的规则，共分为四个严格递进的等级：

1. <strong>全锥形 NAT（FullCone NAT / NAT1）：</strong> 一旦你的本地设备通过代理向任意外部主机发送过一个 UDP 包，代理落地机就会为你分配一个固定公网端口 `(IP_pub:Port_pub)`。此后，<strong>互联网上任何其他 IP 地址的任意端口</strong>，只要往这个 `(IP_pub:Port_pub)` 发包，都会被无条件转发回你的设备。这正是 Switch NAT A 与 P2P 语音房主最渴求的黄金形态。
2. <strong>地址受限锥形 NAT（RestrictedCone NAT / NAT2）：</strong> 同样沿用固定的外网映射端口，但增加了来源 IP 过滤——只有当你的设备主动向外部主机 `X` 发过数据包后，主机 `X` 才能通过它的任意端口给你回包，未曾主动联系过的陌生主机 `Y` 会被直接丢弃。
3. <strong>端口受限锥形 NAT（PortRestrictedCone NAT / NAT3）：</strong> 防火墙更进一步收紧，不仅要求外部主机的 IP 匹配，还要求回包的源端口号也必须与你当初发往的端口完全一致。虽然常规中心服务器模式的游戏影响不大，但在双方同时处于 NAT3 的纯 P2P 联机中，打洞成功率会明显下滑。
4. <strong>对称型 NAT（Symmetric NAT / NAT4）：</strong> 每当你访问一个不同的外部目标 IP 或端口，代理落地机都会重新分配一个全新的外网映射端口。这就导致 STUN 服务器刚刚帮双方记录下的外网端口，在真正向对方游戏主机发包时已经变成了另一个未知端口，最终造成双向打洞彻底瘫痪。

## 三、代理测速图里的 UDP 类型实证：协议与服务端配置如何决定结果

并不是只要用了某一个特定的代理协议，就天然保证能获得 `FullCone`。在本工作台归档的 24 张原始实测截图里，同一品牌不同订阅分组之间、甚至同一批 VLESS 节点内部，UDP 实测状态都呈现出了非常写实的工程差异：

| 实测样本与证据 ID | 协议与测试环境 | 截图实测 UDP 类型分布 | 工程启示解读 |
|---|---|---|---|
| <strong>光速云 VLESS 9Gbps</strong><br>（`ev-guangsuyun-vless-speed-20260819`） | VLESS<br>珠海联通 9Gbps 单线程 | 展示的 60 节点绝大多数为 `FullCone`；仅日本06、日本10、台湾09 为 `Unknown`，台湾02 为 `RestrictedCone` | 主力 VLESS 分组在服务端开启了完整的全锥形 UDP 转发支持 |
| <strong>光速云 SS 62 节点三网图</strong><br>（`ev-guangsuyun-telecom-20260819` 等） | Shadowsocks<br>三网 2Gbps 6 线程 | 亚太美主力节点普遍显示 `Unknown`，仅英法德土泰小众节点为 `FullCone` | 同品牌不同协议分组的底层转发与 NAT 放行策略相互独立 |
| <strong>无忧链接 VLESS 50 节点</strong><br>（`ev-worryfree-speed-20260718`） | VLESS<br>珠海联通 9Gbps 32 线程 | 大量港/日/新/美节点均测出 `FullCone` | 证明标准 VLESS 架构在现代服务端下具有良好的 FullCone 穿透能力 |
| <strong>微风网络 VLESS 50 节点</strong><br>（`ev-breezenet-speed-20260719`） | VLESS<br>珠海联通 9Gbps 32 线程 | 主力地区普遍呈现 `FullCone`，极个别异常节点为 `Unknown` | 单次全量订阅中应挑选明确显示 `FullCone` 的节点用于联机 |

这组跨品牌实测样本给玩家带来了两条极实用的经验：第一，<strong>如果某品牌同时提供 Shadowsocks 与 VLESS 订阅分组，游戏联机与语音通话优先导入 VLESS（或 Hysteria 2）分组并核查 UDP 状态</strong>；第二，即便同在 VLESS 分组内，偶尔也会有 1–2 个节点因机房防火墙策略显示 `Unknown` 或 `RestrictedCone`（例如样本中的台湾02、日本06），联机前锁定明确支持 `FullCone` 的具体节点编号最为稳妥。此外，某些机场为了节省境外防火墙状态跟踪内存或防御 UDP 反射滥用，可能会在特定高流量节点上临时关闭 UDP 转发或限制单用户的并发 UDP 会话数，一旦发现语音房突然无声、切到同集群下一个节点立刻恢复正常，往往就属于单台落地机的并发会话上限或防火墙规则差异所致。

## 四、必须开启 TUN 与 Fake-IP 排雷：为什么系统代理无法转发游戏与语音 UDP

买了支持 FullCone UDP 的专线节点，很多人实际进游戏还是显示报错，问题几乎全部出在本地客户端的接入方式上。常见踩坑原因有三个：

1. <strong>仅开启了“系统代理（System Proxy）”而未开 TUN 模式：</strong> Windows 与 macOS 的“系统代理”本质上只是向系统注册表写入了一个本地 HTTP/HTTPS（或极少数情况下的 SOCKS）监听地址（如 `127.0.0.1:7890`）。游戏客户端、语音软件原生引擎以及主机串联网络几乎从不主动读取系统 HTTP 代理；退一步讲，HTTP 代理协议本身也根本无法封装传输原生 UDP 数据报。要让本机所有进程的 UDP 流量顺利进入机场节点，必须在 [Clash Verge Rev](/clients/clash-verge-rev/)、[Clash Party](/clients/clash-party/)、[Surge Mac](/clients/surge-mac/) 或 [sing-box for Desktop](/clients/sing-box-desktop/) 中开启 <strong>TUN 虚拟网卡模式</strong>（或在路由器通过 [OpenClash](/clients/openclash/) / [Nikki](/clients/nikki/) / [HomeProxy](/clients/homeproxy/) 接管全屋流量）。
2. <strong>订阅节点参数漏写或被覆写关闭了 `udp: true`：</strong> 在 Mihomo YAML 语法里，如果某条代理节点声明缺少 `udp: true`（或部分面板转换模板默认设为 `false`），即便客户端开了 TUN，内核也会在本地直接丢弃或强制直连所有 UDP 包。
3. <strong>Fake-IP 与 STUN/主机联机探测的细微冲突：</strong> 在极少数主机联机和特定语音客户端场景下，STUN 穿透流程需要直接拿真实远端 IP 做端口协商，若客户端把 `stun.*` 或主机联机服务域名转成了 `198.18.0.1/16` 虚拟地址，可能导致 NAT 检测失败或降级。在 `fake-ip-filter` 中精确放行 STUN 与联机鉴权域名即可兼顾极速解析与 NAT 穿透。

## 五、Mihomo 与 sing-box 游戏/语音 UDP 专用配置与 CLI 检测实操

为了把支持 FullCone 的机场节点稳定喂给联机游戏与实时语音软件，你可以直接使用以下经过工程验证的 Mihomo YAML 覆写片段与终端 NAT 检测方法：

### 1. Mihomo 开启 TUN 全锥形 UDP 转发与 STUN 放行（YAML）

```yaml
tun:
  enable: true
  stack: mixed
  auto-route: true
  auto-detect-interface: true
  strict-route: true
  dns-hijack:
    - "any:53"

dns:
  enable: true
  enhanced-mode: fake-ip
  fake-ip-range: 198.18.0.1/16
  # 放行常见 STUN 检测与主流游戏联机域名，避免虚拟 IP 干扰 NAT 打洞测试
  fake-ip-filter:
    - "*.lan"
    - "*.local"
    - "stun.*"
    - "+.stun.*.*"
    - "+.stun.*.*.*"
    - "+.nintendo.net"
    - "+.playstation.net"
    - "+.xboxlive.com"
    - "time.*.com"

proxy-groups:
  - name: "Gaming-FullCone-UDP"
    type: select
    proxies:
      - "香港-VLESS-FullCone-01"
      - "日本-VLESS-FullCone-01"

rules:
  # 将 Discord 语音及指定游戏进程强制路由至 FullCone 固定节点组
  - PROCESS-NAME,Discord.exe,Gaming-FullCone-UDP
  - DOMAIN-SUFFIX,discord.gg,Gaming-FullCone-UDP
  - DOMAIN-SUFFIX,discord.media,Gaming-FullCone-UDP
  - DOMAIN-SUFFIX,nintendo.net,Gaming-FullCone-UDP
  - DOMAIN-SUFFIX,playstation.net,Gaming-FullCone-UDP
```

### 2. sing-box（JSON）允许出站 UDP 与本地检测

在 sing-box 中，绝大多数出站协议默认即支持 UDP 转发（确保不要误设 `"network": "tcp"` 强行禁用 UDP），仅需在入站 TUN 中保持常规配置，并在路由中将 `protocol: quic` 或语音域名指派到稳定出口即可。配置生效后，可通过如下 CLI 工具检查本地经 TUN 后的实际 NAT 表现：

```bash
# 使用开源 stunclient / python3-pystun3 探测当前 TUN 虚拟网卡出口真实的 NAT 类型
# (需确保代理客户端已开启 TUN 模式且目标节点包含 udp: true)
python3 -m pystun3 -H stun.l.google.com -P 19302
```

当终端返回结果出现 `NAT Type: Full Cone` 且打印出节点对应的境外公网 IPv4 地址时，说明从你的电脑内核 → TUN 虚拟网卡 → 代理加密协议 → 机场境外落地机这一整条链路，已经百分之百打通了全锥形 UDP 穿透通道。

## 六、游戏联机与跨境语音的理性边界：机场节点能替代专业游戏加速器吗？

虽然配置得当的 FullCone 专线节点能轻松搞定 Discord 语音、WebRTC 视频会议与主机游戏商店/常规联机匹配，但保持客观消费预期依然十分重要。通用代理机场与商业网游加速器在底层工程设计上存在明显分工差异：

1. <strong>流量模型与路由精度不同：</strong> 商业机场以全设备网页浏览、流媒体和 AI 工具为核心诉求，全节点走统一出口，不针对上百款游戏的特定游戏大厅端口做多路冗余发包（双倍发包抗抖动）或国内多区服智能动态中继；如果你玩的是对 5ms 抖动极其敏感的硬核 FPS 竞技网游，专用按进程加速的游戏加速器往往拥有更专门化的游戏服直连路由。
2. <strong>严禁“机场 TUN 模式 + 游戏加速器虚拟网卡”同时开启：</strong> 这是新手最容易把系统网络搞瘫痪的操作。两个工具都会抢占操作系统的默认路由表（`0.0.0.0/0`）和 DNS 劫持端口，同开几乎必然导致游戏掉线、网页打不开甚至电脑彻底断网。正确做法是：打游戏开加速器时彻底关闭 Clash/sing-box，平时上网办公或使用 [TUN 分流规则](/guides/tun-and-rules/) 时再开启代理客户端。
3. <strong>主机玩家（Switch / PS5 / Xbox）的局域网网关正确接法：</strong> 游戏主机本身无法安装 Clash 或 sing-box，切勿依赖不稳定的电脑“局域网共享 HTTP 代理”（主机填 HTTP 代理后依然只有浏览器/商店生效，游戏联机 UDP 完全走不到代理隧道）。最稳妥的做法是在 OpenWrt 软路由上运行支持完整 UDP 透明转发的代理插件，或者在电脑开启 TUN 后通过无线热点或有线网桥将虚拟网卡流量共享给主机，并把主机所在局域网内网 IP 加入独立分组强制走已验证的 FullCone 低延迟节点。

延伸排查与进阶教程可参阅 [DNS 防污染与 Fake-IP 实操](/guides/dns-leak-prevention/)、[TUN 与 DNS 故障排障](/troubleshooting/dns-tun/) 以及 [光速云实测实验室数据](/performance/guangsuyun-lab/)。
