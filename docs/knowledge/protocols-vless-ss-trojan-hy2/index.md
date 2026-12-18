---
title: VLESS、Shadowsocks、Trojan、Hysteria 2 与 AnyTLS 协议对照百科
seoTitle: 代理协议对比（2026–2027）：VLESS、Shadowsocks、Trojan、Hysteria 2 与 AnyTLS
description: 全面解析主流五大代理协议：VLESS（含 REALITY/Vision）、Shadowsocks（SS-2022）、Trojan、Hysteria 2 与 AnyTLS 的传输原理、TLS-in-TLS 消解、优缺点与 Mihomo/sing-box 客户端配置示例。
schemaType: TechArticle
categoryLabel: 网络百科 · 代理协议
dataStatus: 技术原理文档
reviewedAt: '2026-12-17'
datePublished: '2026-12-17'
dateModified: '2026-12-17'
sourceRef: 开源代理核心公开协议规范；data/protocols-routes.json 与客户端档案
breadcrumbLabel: 五大主流代理协议
faqItems:
  - q: 机场用 VLESS 协议一定比 Shadowsocks 更快更稳吗？
    a: 不一定。协议只负责客户端与节点之间的认证、加密与传输封装；在低丢包的优质 IEPL 或 IPLC 专线环境下，Shadowsocks（尤其是 AEAD 与 SS-2022 套件）因封装极简、CPU 开销极低，吞吐表现往往非常优异，而 VLESS 在无状态设计与现代传输层扩展上更具优势。最终网速主要由底层线路带宽与拥堵程度决定，而不是单纯由协议决定。
  - q: 为什么我的老版 Clash 导入 VLESS、Hysteria 2 或 AnyTLS 节点会直接报错？
    a: 因为原版 Clash 内核在停止维护前从未支持 VLESS、Hysteria 2 与 AnyTLS，导入带有这些协议字段的 YAML 订阅时会出现解析失败或直接忽略节点。必须迁移至基于 Mihomo（Clash Meta）内核的 Clash Verge Rev、Clash Party、OpenClash 或基于 sing-box 的客户端才能正常连接。
  - q: 同样是 VLESS 协议，后面跟着的 TCP、WebSocket、gRPC 和 REALITY 有什么区别？
    a: VLESS 本身只定义轻量化控制头，具体数据包如何在网络上传输由承载层决定。原生 TCP 配合 XTLS-Vision 或 REALITY 延迟最低、零套娃加密损耗；WebSocket 方便套用 Cloudflare 等 CDN 救援但有额外握手开销；gRPC 支持 HTTP/2 多路复用但在高丢包下存在队头阻塞；REALITY 则允许节点借用外部大型站点的 TLS 指纹而无需自行购买域名证书。
  - q: Hysteria 2 既然在丢包弱网下提速这么猛，为什么还有机场主打 TCP 协议？
    a: Hysteria 2 基于 QUIC（UDP）传输并支持 Brutal 等主动拥塞控制算法，在高丢包公网直连环境下确实优势巨大；但部分地区家庭宽带、校园网与企业内网会对持续大流量 UDP 实施 QoS 限速甚至端口阻断。如果机场只提供 UDP 协议而遇上运营商限制，用户就会彻底断流，因此主流专线机场仍以 TCP 承载协议为主干。
  - q: 什么是 AnyTLS 协议，目前哪些客户端已经可以正常使用？
    a: AnyTLS 是一种较新的 TLS 传输封装协议，旨在通过 TLS 记录长度填充与连接复用改善传统嵌套加密产生的包长指纹特征，已在光速云等品牌的部分电信专线分组中部署。普通用户需要确保本地使用的是已合入 AnyTLS 支持的较新版本 Mihomo 或 sing-box 内核客户端，老旧版本客户端无法识别该节点类型。
  - q: 什么是 TLS-in-TLS 双层加密问题，为什么会影响路由器和手机性能？
    a: 当你访问 HTTPS 网站时，原始数据本身已经做过一层 TLS 1.3 加密；如果代理隧道外层再次完整套上一层传统 TLS 加密，数据包就会经历两次加解密并产生固定的握手包长指纹。在算力有限的入门级 ARM 路由器或低端手机上，双层加密会明显拉高 CPU 占用并限制极限吞吐。VLESS 搭配 XTLS-Vision 正是为了消解这一冗余开销。
  - q: 普通用户挑选机场时，应优先看重哪些协议组合以保证设备兼容性？
    a: 对于大多数电脑、手机与软路由用户，建议优先选择至少同时提供 Shadowsocks、Trojan 或 VLESS 其中一种主流协议且支持标准 Clash YAML 订阅的服务商。若你是硬核软路由玩家或跨平台用户，确认软件本身使用较新的 Mihomo 或 sing-box 内核后，几乎无需为协议差异发愁。
---

# VLESS、Shadowsocks、Trojan、Hysteria 2 与 AnyTLS 协议对照百科

## 五大主流协议工程对照表（Answer-First）

如果说跨境线路决定了数据包走“泥泞国道”还是“私有高架”，那么代理协议决定的就是数据包在车厢里“如何装箱、如何加密鉴权以及如何在颠簸路面上保速”。根据本工作台维护的协议规范档案与全站 24 张实测截图观察，当前商业机场与开源代理工具已高度收敛至五大主流协议家族：<strong>VLESS、Shadowsocks（AEAD / SS-2022）、Trojan、Hysteria 2 与 AnyTLS</strong>。任何把“协议名字”直接包装成“专线速度”的宣传都属于概念混淆——协议本身不创造带宽，真正决定体验的是协议特性与底层线路、本地设备算力之间的匹配度。

| 协议名称 | 底层传输与承载 | 核心加密与安全机制 | 工程优势与短板 | 客户端内核支持现状 |
|---|---|---|---|---|
| <strong>VLESS</strong> | TCP / WS / gRPC / REALITY / XTLS-Vision | 协议本身无内置加密，完全依赖外层 TLS 1.3 或 REALITY | 现代无状态设计，配合 Vision 消除双层加密损耗；严格依赖准确系统时间 | Mihomo、Xray、sing-box、Shadowrocket、Stash（旧版原版 Clash 不支持） |
| <strong>Shadowsocks (SS / SS-2022)</strong> | TCP + UDP | AEAD 套件；SS-2022 引入 BLAKE3 密钥派生与严格防重放 | 加密开销极低、路由器与低算力设备跑分极佳；公网直连需靠 2022 或插件加固 | 全系列 Clash、Mihomo、sing-box、Shadowrocket 广泛兼容 |
| <strong>Trojan</strong> | TLS over TCP | 标准 HTTPS/TLS 1.3 加密 + 密码哈希首包鉴权与静态页面回落 | 复用常见 443 端口流量特征，企业内网穿透率高；弱网下无原生 UDP 拥塞加速 | 主流 Mihomo、Clash Verge Rev、sing-box、Shadowrocket、Stash 均支持 |
| <strong>Hysteria 2</strong> | QUIC (UDP) | TLS 1.3 + 定制拥塞控制（支持 Brutal 主动发包速率控制） | 3%–10% 高丢包公网弱网下提速显著；易受运营商大流量 UDP QoS 限速或阻断 | 新版 Mihomo、sing-box、Clash Verge Rev、Shadowrocket（旧内核不支持） |
| <strong>AnyTLS</strong> | TLS Padding + 连接复用 | 标准外层 TLS 加密结合动态长度填充平滑包长统计指纹 | 兼顾现代抗识别特征与连接复用低延迟；生态较新，老旧客户端会直接报错 | 需已合入 AnyTLS 支持的较新版本 Mihomo 或 sing-box 客户端 |

<InPageToc title="五大主流代理协议工程对照目录（点击跳转章节）" />

## 一、协议在代理链路中的真实定位：别把协议当成线路

在选购或排障时，最容易出现的误判是“觉得某家机场慢，是因为它还在用 Shadowsocks 而不是 VLESS”。对照本工作台归档的 2026-08-11 批次 16 张同日实测截图与 2026-08-19 光速云 6 张截图，可以清晰看到真实行业的工程部署逻辑：

- <strong>专线与传统兼容层仍广泛使用 Shadowsocks 与 Trojan：</strong> 在 2026-08-11 的 16 品牌快照中，包括光速云、飞猫云、星岛梦、极连云、唯兔云、全球云、SOGO云等在内的 14 家品牌均在当次测试分组中下发了 Shadowsocks 协议（部分品牌另配有 VLESS 或 Trojan 分组，如唯兔云资料标注 IPLC + Trojan、全球云标注 Shadowsocks + Trojan）。原因非常务实：在已经与公网国际出口物理隔离的 IEPL / IPLC 二层专线隧道中，链路自身丢包率极低，不需要协议层面额外引入复杂的重传或伪装机制，Shadowsocks 极低的封装头开销和极少的 CPU 占用反而更容易让百兆千兆路由器跑满带宽。
- <strong>新一代订阅正向 VLESS 与 AnyTLS 演进：</strong> 同在 2026-08-11 批次的快狸与宇宙云，以及 2026-07-18 无忧链接、2026-07-19 微风网络与 2026-08-19 [光速云实测](/performance/guangsuyun-lab/) 70 节点批次，则全面展现了 VLESS（60 节点）与 AnyTLS（10 节点电信专用分组）的实际部署。VLESS 在珠海联通 9Gbps 单线程下跑出了香港18 峰值 500.78MB、香港10 平均 424.21MB 的优异成绩，且全集群广泛支持 FullCone UDP。

由此可见，协议与线路是正交的两件事：<strong>优质的专线跑 Shadowsocks 依然秒开 4K；劣质的公网直连就算用上 VLESS-REALITY，晚高峰遇到国际出口丢包照样转圈</strong>。

## 二、VLESS 协议家族全解：TCP、WS、gRPC、XTLS-Vision 与 REALITY

VLESS 最初源自 Xray 生态，随后被 Mihomo（Clash Meta）与 sing-box 两大通用核心全面采纳，成为当前新建节点生态的中坚力量。与传统 VMess 协议内置复杂加密与强时间依赖不同，VLESS 采用精简的无状态请求头设计——协议本身不重复发明加密算法，而是彻底把数据保密与完整性校验交给外层的 TLS 1.3 或 REALITY 传输层完成。

在实际工程应用中，光说“支持 VLESS”还不够，必须进一步看清其背后搭配的<strong>传输与流控组合</strong>，因为不同承载方式的性能与容灾特征截然不同：

| 传输组合模式 | 技术机制核心 | 延迟与 CPU 表现 | 核心适用场景与常见短板 |
|---|---|---|---|
| <strong>VLESS + TCP + TLS</strong> | 标准单连接 TCP 承载 TLS 1.3 | 延迟极低、无多路复用队头阻塞 | 常规直连与中转主力；存在“TLS 内套 TLS”双层加密开销 |
| <strong>VLESS + XTLS-Vision</strong> | 识别内层 TLS 1.3 握手后填充首包并转零冗余透传 | 显著降低低算力设备 CPU 占用与指纹特征 | 当前中高端公网直连与高性能落地机首选组合 |
| <strong>VLESS + REALITY</strong> | 无需自有域名证书，服务端借用外部合规大站真实 TLS 指纹完成伪装 | 握手特征高度逼真，省去证书续签故障点 | 对客户端与服务端系统时间同步以及 SNI 目标站选择有严格要求 |
| <strong>VLESS + WebSocket (WS)</strong> | 将代理载荷封装成标准 HTTP Upgrade 长连接帧 | 握手多一轮协商，单帧开销略高于裸 TCP | 最大价值是可接入 Cloudflare 等 CDN 实现边缘回源救援，但免费 CDN 易绕路 |
| <strong>VLESS + HTTPUpgrade / gRPC</strong> | HTTPUpgrade 握手后转纯流；gRPC 走 HTTP/2 多路复用 | HTTPUpgrade 轻量无帧膨胀；gRPC 并发建连快 | gRPC 在高丢包弱网上会因单条底层 TCP 连接丢包触发全连接队头阻塞 |

使用 VLESS 系列协议有一个极易被新手忽略的排障硬条件：<strong>本地设备系统时间误差必须控制在允许窗口内（建议误差不超过 30 秒）</strong>。如果电脑主板 CMOS 电池耗尽、虚拟机休眠唤醒后时钟漂移或软路由刚开机尚未完成 NTP 对时，所有基于 TLS 或 REALITY 的节点都会在握手阶段直接返回超时或被服务端静默丢弃。

## 三、Shadowsocks（AEAD / SS-2022）与 Trojan：务实老兵与 HTTPS 伪装

在讨论现代协议时，很多用户误以为 Shadowsocks 已经彻底过时，其实这忽视了协议演进与场景分工。早期基于流密码（如 RC4、CFB）的旧版 Shadowsocks 确实因为缺乏完整性校验与抗重放保护而被历史淘汰，但现代生产环境运行的全部是 <strong>AEAD 加密套件</strong>（`aes-128-gcm`、`aes-256-gcm`、`chacha20-ietf-poly1305`）以及更加严谨的 <strong>Shadowsocks 2022（SS-2022）</strong> 规范。

SS-2022 引入了基于 BLAKE3 密钥派生函数的独立会话子密钥机制，并在协议头部强制加入了严格的 Unix 时间戳防重放校验与可控数据填充，彻底修补了传统 Shadowsocks 在面对主动探测与重放攻击时的历史短板，同时依然保留了单包头极小、无需额外 TLS 握手等待（0-RTT 建连）的天然速度优势。对于内存仅 128MB 至 256MB 的家用硬路由或老旧 OpenWrt 设备而言，AES-GCM 硬件指令集加持下的 Shadowsocks 往往能跑出比嵌套复杂传输层高出数倍的并发转发速率。

而 <strong>Trojan</strong> 则代表了另一条简洁高效的工程路线：它放弃自定义流量特征的尝试，直接让代理服务监听在互联网最常见的 TCP 443 端口上，完成一次百分之百标准的 HTTPS/TLS 1.3 握手。握手成功后的首包携带经过 SHA224 哈希的密码凭据；如果任何未知探测端试图用普通浏览器或扫描器访问该端口，Trojan 服务端在鉴权失败后会无缝把流量回落（Fallback）给后端的 Nginx 或真实 Web 页面，从而使服务器在外部视角与普通加密网站完全一致。需要注意的限制在于：Trojan 同样运行在原生 TCP 之上，自身缺乏 Hysteria 2 那样的弱网主动发包补偿能力，因此它在优质中转或专线环境下稳健如磐石，在跨洋高丢包普通直连下则会随 TCP 拥塞而掉速。

## 四、Hysteria 2 与 AnyTLS：弱网 QUIC 加速与新一代 TLS 整形

当用户直连一条夜间丢包率高达 5% 甚至 10% 的普通海外 VPS 时，无论采用 VLESS-TCP 还是 Trojan，只要底层还是传统操作系统 TCP 协议栈，就逃不过丢包退避造成的速度暴跌。<strong>Hysteria 2</strong> 正是为解决这一痛点而生的颠覆性协议：它完全舍弃 TCP，改用基于 UDP 的现代化 <strong>QUIC 协议</strong>作为承载底座，消除了 HTTP/2 多路复用的队头阻塞，并在拥塞控制层面提供了著名的 <strong>Brutal 模式</strong>（允许客户端与服务端依据预先申报的真实物理带宽，无视偶发丢包按恒定速率主动发包并重传丢失分片）。

然而，Hysteria 2 的工程双刃剑同样锋利。正因为它在弱网下极具侵略性的 UDP 发包特性，部分省份的宽带运营商、高校校园网以及企业网关部署了针对“持续大流量高速 UDP 端口”的严格 QoS 限速策略——表现为刚连接前 10 秒跑满百兆，随后被运营商骨干网主动限速至几百 KB 甚至直接断流。针对这一现象，许多提供 Hysteria 2 的品牌（例如 [一翻云](/brands/yifanyun/) 同时提供 VLESS-Reality、Shadowsocks 与 Hysteria 2）都会在同一订阅内保留 TCP 类协议节点作为平行备选，用户在宿舍或受限内网遇到 UDP 断流时只需切换回 VLESS 或 Trojan 即可恢复。

至于近一年在部分专线节点中逐渐露面的 <strong>AnyTLS</strong>（例如 2026-08-19 光速云 70 节点检测样本末尾第 61 至 70 号电信优化节点），它解决的是 TLS-in-TLS 嵌套场景下的流量包长特征整形与连接复用效率问题。传统思路依靠类似 XTLS-Vision 的状态机识别内层握手，而 AnyTLS 则通过可配置的 TLS 记录长度填充（Padding）和更灵活的复用池管理，在客户端与服务端之间维持平滑的加密流量分布。不过由于 AnyTLS 合入开源生态的时间相对较晚，一旦发现某机场订阅导入后出现“AnyTLS 协议不支持”报错，第一步应当核对客户端内核版本并升级至最新的 Mihomo 或 sing-box 发行版。

## 五、客户端内核兼容矩阵与可复制配置模板

协议再先进，也必须由本地客户端软件里的代理内核来解析执行。结合本工作台维护的 `data/clients.json` 28 款软件数据库，用户选配客户端时应认准两大现代活跃内核阵营，并避开已停止维护或存在第三方冒名风险的历史软件：

- <strong>Mihomo（原 Clash Meta）活跃阵营：</strong> 桌面端优先选用 [Clash Verge Rev](/clients/clash-verge-rev/)、[Clash Party](/clients/clash-party/) 或 [Clash Nyanpasu](/clients/clash-nyanpasu/)；全平台可用 [Clash Mi](/clients/clash-mi/)；Android 端对应 [Clash Meta for Android](/clients/clash-meta-for-android/)；OpenWrt 路由器端对应 [OpenClash](/clients/openclash/)（切换 Meta 内核）与 [Nikki](/clients/nikki/)。需注意原版 Clash 已归档，且全站档案中的 [FlClash](/clients/flclash/) 已被标记为历史参考状态。
- <strong>sing-box 与多核心活跃阵营：</strong> 追求跨平台原生一致性或轻量架构可选 [sing-box for Desktop](/clients/sing-box-desktop/)、[sing-box for Android](/clients/sing-box-android/)、[sing-box for iOS](/clients/sing-box-ios/)、[sing-box for macOS](/clients/sing-box-macos/)、[Hiddify](/clients/hiddify/)、[Karing](/clients/karing/)，以及 OpenWrt 下的 [HomeProxy](/clients/homeproxy/) 与 [PassWall2](/clients/passwall2/)；iOS 生态独立应用则包括 [Shadowrocket](/clients/shadowrocket/)、[Stash](/clients/stash/)、[Streisand](/clients/streisand/) 与 [Surge 5](/clients/surge-ios/)。同理，已被归档且存在同名商店风险的 [NekoBox for Android](/clients/nekobox-android/) 与旧档案 [Potatso](/clients/potatso/) 不建议作为新装机首选。

### 1. Mihomo（YAML）四大现代协议节点语法对照模板

在自建节点或使用客户端覆写功能排查节点字段时，可参考以下标准 Mihomo YAML `proxies` 写法（包含 VLESS-REALITY、SS-2022、Hysteria 2 与 AnyTLS）：

```yaml
proxies:
  - name: "节点A-VLESS-REALITY"
    type: vless
    server: example.node.net
    port: 443
    uuid: 11111111-2222-3333-4444-555555555555
    network: tcp
    tls: true
    udp: true
    flow: xtls-rprx-vision
    servername: learn.microsoft.com
    client-fingerprint: chrome
    reality-opts:
      public-key: EXAMPLE_PUBLIC_KEY_STRING
      short-id: 01ab23cd

  - name: "节点B-SS2022"
    type: ss
    server: hk-iepl.example.net
    port: 8443
    cipher: 2022-blake3-aes-128-gcm
    password: "BASE64_16BYTE_KEY_EXAMPLE=="
    udp: true

  - name: "节点C-Hysteria2"
    type: hysteria2
    server: us-direct.example.net
    port: 443
    password: your-strong-password
    up: "50 Mbps"
    down: "200 Mbps"
    sni: us-direct.example.net
    skip-cert-verify: false

  - name: "节点D-AnyTLS"
    type: anytls
    server: ct-line.example.net
    port: 443
    password: your-anytls-password
    client-fingerprint: chrome
    udp: true
    idle-session-check-interval: 30
    idle-session-timeout: 30
```

### 2. sing-box（JSON）对应 VLESS-REALITY 与 Hysteria 2 出站片段

若你使用原生 sing-box 核心或自定义配置模板，其对应出站对象（`outbounds`）字段结构如下：

```json
{
  "outbounds": [
    {
      "type": "vless",
      "tag": "node-vless-reality",
      "server": "example.node.net",
      "server_port": 443,
      "uuid": "11111111-2222-3333-4444-555555555555",
      "flow": "xtls-rprx-vision",
      "tls": {
        "enabled": true,
        "server_name": "learn.microsoft.com",
        "utls": { "enabled": true, "fingerprint": "chrome" },
        "reality": {
          "enabled": true,
          "public_key": "EXAMPLE_PUBLIC_KEY_STRING",
          "short_id": "01ab23cd"
        }
      }
    },
    {
      "type": "hysteria2",
      "tag": "node-hy2",
      "server": "us-direct.example.net",
      "server_port": 443,
      "up_mbps": 50,
      "down_mbps": 200,
      "password": "your-strong-password",
      "tls": {
        "enabled": true,
        "server_name": "us-direct.example.net"
      }
    }
  ]
}
```

## 六、不同网络场景下的协议选型与故障切换策略

回到日常使用，消费者无需记住所有加密算法细节，只需按自己所处的真实网络环境匹配协议优先级：

| 实际网络环境 | 首选协议组合 | 备选与避坑策略 |
|---|---|---|
| <strong>高质量 IEPL / IPLC 专线</strong> | Shadowsocks（AEAD / SS-2022）、Trojan、VLESS | 三者速率差距极小，按手头客户端或路由器 CPU 余量就近选择 |
| <strong>校园网 / 公司防火墙内网</strong> | Trojan（443 端口）、VLESS+TLS / WS | 优先避开容易被 UDP 策略掐断的 Hysteria 2 |
| <strong>高丢包公网直连 / 偏远跨洋链路</strong> | Hysteria 2（配合限速参数）、VLESS-REALITY | 若遇运营商 UDP QoS 限速，及时切回 VLESS-Vision 或多连接方案 |
| <strong>低配 OpenWrt 嵌入式路由器</strong> | Shadowsocks（AES-GCM 硬件加速） | 减少 TLS-in-TLS 双层加密对弱算力单核路由器的负载压力 |

如果手头某一条订阅在导入后出现节点无法解析或连接超时，建议先前往 [28 款客户端兼容矩阵](/clients/) 核对软件内核状态，再参照 [Mihomo 与 sing-box 双内核技术对比](/knowledge/mihomo-vs-singbox/) 或 [节点超时与断连诊断树](/troubleshooting/node-timeout/) 逐层排查系统时间、端口阻断与协议字段版本差异。
