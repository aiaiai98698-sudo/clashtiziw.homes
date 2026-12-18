---
title: Mihomo（Clash Meta）与 sing-box 双主流代理内核技术对比
seoTitle: Mihomo（Clash Meta）vs sing-box 深度对比：配置格式、协议生态与选型建议
description: 全面对比两大开源代理内核 Mihomo（原 Clash Meta）与 sing-box：深入拆解 YAML 与 JSON 配置体系、MRS/SRS 规则集、DNS 与 Sniffing 机制、iOS/路由器内存占用及跨内核迁移实战方案。
schemaType: TechArticle
categoryLabel: 网络百科 · 代理内核
dataStatus: 技术原理对比
reviewedAt: '2026-12-17'
datePublished: '2026-12-17'
dateModified: '2026-12-17'
sourceRef: 客户端知识库 V2.0；开源内核公开特性与 28 款客户端档案
breadcrumbLabel: Mihomo vs sing-box
faqItems:
  - q: 普通机场用户选基于 Mihomo 的客户端还是基于 sing-box 的客户端？
    a: 绝大多数中文机场默认优先下发标准 Clash 或 Mihomo YAML 订阅，因此普通用户首选内置 Mihomo 内核的 Clash Verge Rev、Clash Party 或 OpenClash（Meta 模式），导入零门槛且社区覆写脚本最丰富。追求极低内存占用（如低内存路由器或 iOS 扩展）或偏好模块化统一配置的技术用户可优先考虑 sing-box。
  - q: 以前的老版 Clash 客户端还能继续用吗，为什么一定要升级到 Mihomo 或 sing-box？
    a: 原版 Clash（Dreamacro/clash）及 Clash for Windows 等传统项目已于多年前停止维护并归档。旧版内核不仅缺少安全漏洞修复，更无法解析当前主流的 VLESS、REALITY、Hysteria 2 与 AnyTLS 等现代协议。继续使用旧客户端会导致导入现代机场订阅直接报错或部分节点失踪。
  - q: Mihomo 的 MRS 规则集和 sing-box 的 SRS 规则集有什么区别？
    a: 两者都是为了解决早年纯文本规则与大体积 GeoIP/GeoSite 数据库加载慢、内存飙升问题而推出的二进制预编译规则集格式。Mihomo 使用后缀为 .mrs 的规则集，sing-box 使用后缀为 .srs 的规则集；两者均支持按需毫秒级匹配数万条域名并大幅降低路由器内存消耗，但二进制格式彼此不通用，需从各自对应源获取。
  - q: 为什么在 iPhone 和低配路由器上，很多人更推荐 sing-box 核心？
    a: 因为 Apple iOS 系统对 VPN 网络扩展进程（Network Extension）施加了严格的 50MB 内存硬上限，一旦规则表过大或连接并发骤增，高内存占用的内核极易被系统强杀断网；同样，很多百元级硬路由闪存和可用内存也极为局促。sing-box 采用高度模块化、零冗余的 Go 内存编排设计，在极低内存设备上抗溢出能力更强。
  - q: 机场只提供 Clash YAML 订阅，我能用 sing-box 客户端（如 Karing 或 Hiddify）导入吗？
    a: 可以。现代跨平台客户端如 Karing 和 Hiddify 内置了订阅解析与本地转换引擎，可以直接读取机场下发的 Clash YAML 或通用节点 URI，并在本地实时翻译为 sing-box 所需的 JSON 运行配置。但请注意切勿把包含个人鉴权 Token 的订阅链接提交给来历不明的网页版在线订阅转换站，防止节点盗刷。
  - q: Mihomo 和 sing-box 哪一个对 AI 工具分流（ChatGPT / Claude / Gemini）更友好？
    a: 两者在分流精度上均达到生产级水准。Mihomo 的优势在于配合 Clash Verge Rev 等图形界面切换策略组非常直观，通过 YAML 覆写脚本即可快速把 OpenAI、Claude、Gemini 分别固定到不同地区；sing-box 则通过严谨的 route.rules 与 dns.rules 分离设计，确保域名嗅探与 DNS 路由完全一致，避免 DNS 泄漏引发平台地区拦截。
  - q: 我已经在电脑上用 Clash Verge Rev（Mihomo），路由器端必须也装 Mihomo 系插件吗？
    a: 不强制要求同系，但同系维护成本最低。如果电脑习惯写 Clash YAML 覆写规则，路由器选用 OpenClash（Meta 内核）或 Nikki 可以直接复用同一套规则集与分流思路；如果路由器刷了 ImmortalWrt 且内存较小，选用 HomeProxy（sing-box 内核）会更轻巧稳定，只需单独维护路由器侧 JSON 或 LuCI 规则即可。
---

# Mihomo（Clash Meta）与 sing-box 双主流代理内核技术对比

## 核心定位与全维度工程对比（Answer-First）

在原版 Clash 内核退出历史舞台之后，现代跨平台代理客户端软件的底层路由心脏已经全面演进为双雄并立的格局：一方是完美继承并极大扩展 Clash YAML 生态的 <strong>Mihomo（原 Clash Meta）</strong>，另一方是以严谨模块化 JSON 架构和极致轻量化著称的新一代通用代理平台 <strong>sing-box</strong>。普通用户之所以常在“客户端该下哪款”上犯迷糊，是因为把外层的图形外壳（GUI）和底层的代理内核（Core）混为一谈。

| 对比维度 | Mihomo（原 Clash Meta） | sing-box |
|---|---|---|
| <strong>配置文件语言</strong> | YAML（人类可读性强，注释与覆写脚本极为顺手） | JSON（结构严格规范，极适合程序化生成与机器校验） |
| <strong>中文机场原生订阅兼容</strong> | <strong>极高</strong>（绝大多数支持第三方订阅的机场直出 Clash YAML） | 逐步普及（部分客户端内置本地转码，或依赖原生 JSON 模板） |
| <strong>现代协议覆盖能力</strong> | SS/SS-2022、VMess、VLESS(REALITY/Vision)、Trojan、Hysteria 2、TUIC、AnyTLS | 同样全面覆盖前沿协议，往往最快合入最新传输特性与安全补丁 |
| <strong>二进制规则集机制</strong> | `.mrs` 二进制规则集 + `rule-providers` + 成熟策略组体系 | `.srs` 二进制规则集 + 灵活的入站/出站有向路由图 |
| <strong>DNS 与分流引擎</strong> | Fake-IP / Redir-Host + `nameserver-policy` 精细域名策略 | 独立 DNS 路由服务器列表 + `dns.rules` 精准绑定出站 |
| <strong>低内存设备表现</strong> | 桌面端与主流 x86/ARM 软路由游刃有余；大规则集下内存略高 | <strong>极度轻量化</strong>，在 iOS 50MB 内存红线与百元低配路由优势显著 |
| <strong>核心代表软件</strong> | Clash Verge Rev、Clash Party、Clash Nyanpasu、OpenClash、Nikki | sing-box 官方端、Hiddify、Karing、HomeProxy |

<InPageToc title="Mihomo 与 sing-box 双内核对比目录（点击跳转章节）" />

## 一、历史演进与生态格局：从原版 Clash 停更到双内核时代

理解今天为什么会有这么多长得像但内核不同的客户端，必须先理清这条技术演进时间线。早年的原版 Clash 内核凭借直观的 YAML 规则和策略组交互统一了中文桌面端与软路由市场，但原版核心在停更归档前始终不支持 VLESS、REALITY、Hysteria 2 以及后来的 AnyTLS 等现代协议。随着开源社区接力维护，原 Clash Meta 分支正式更名为 <strong>Mihomo</strong>，不仅保持了对经典 Clash YAML 语法的向下兼容，还一口气补齐了全套现代协议、TUN 虚拟网卡增强、二进制 `.mrs` 规则集与完善的 Fake-IP 防泄漏机制，成为当前绝大多数中文机场订阅的事实标准。

几乎在同一时期，由 SagerNet 团队主导开发的 <strong>sing-box</strong> 从零开始用 Go 语言重写了一套统一的多协议通用代理平台。sing-box 刻意抛弃了 Clash 历史遗留的复杂隐式规则，采用类似现代网络路由器的“入站（Inbounds）→ 路由（Route）→ 出站（Outbounds）+ 独立 DNS 引擎”声明式 JSON 架构。由于代码洁净、内存占用极低且官方同步维护了 Windows、Linux、macOS、Android 与 iOS（SFI/SFM/SFT）全套客户端，sing-box 迅速获得了极客用户、高并发路由器玩家以及跨平台工具开发者的青睐。

## 二、配置体系深度对比：Mihomo YAML 声明式与 sing-box JSON 路由图

两套内核在日常折腾体感上最大的区别，体现在配置文件的组织哲学上。Mihomo 的设计哲学是“<strong>面向订阅消费者友好</strong>”：机场直接下发一份带有 `proxies`、`proxy-groups` 和 `rules` 的完整 YAML，用户只需通过客户端的局部覆写（Override / Mixin）插入几行自定义策略组就能立刻投入使用；而 sing-box 的设计哲学是“<strong>面向工程架构严谨</strong>”：所有 DNS 上游服务器、协议入站、虚拟网卡 TUN 参数、域名嗅探、分流逻辑与出站节点都在一张严丝合缝的 JSON 拓扑里显式声明，没有任何模糊猜测空间。

为了让你直观感受两套配置体系的对应关系，下面分别给出同一套生产需求——<strong>“开启 TUN 虚拟网卡 + 香港主力低延迟组 + OpenAI 固定日本节点 + 国内直连”</strong>在 Mihomo YAML 与 sing-box JSON 下的标准可复制骨架：

### 1. Mihomo（YAML）标准分流与 TUN 骨架

```yaml
mixed-port: 7890
mode: rule
unified-delay: true
tcp-concurrent: true

tun:
  enable: true
  stack: mixed
  auto-route: true
  auto-detect-interface: true
  dns-hijack:
    - "any:53"

dns:
  enable: true
  enhanced-mode: fake-ip
  fake-ip-range: 198.18.0.1/16
  nameserver:
    - https://223.5.5.5/dns-query
  proxy-server-nameserver:
    - https://223.5.5.5/dns-query

proxy-groups:
  - name: "Proxy-HK"
    type: select
    proxies: ["香港专线-01", "香港专线-02"]
  - name: "AI-Fixed-JP"
    type: select
    proxies: ["日本低风险-01"]

rules:
  - DOMAIN-SUFFIX,openai.com,AI-Fixed-JP
  - DOMAIN-SUFFIX,chatgpt.com,AI-Fixed-JP
  - GEOSITE,cn,DIRECT
  - GEOIP,CN,DIRECT,no-resolve
  - MATCH,Proxy-HK
```

### 2. sing-box（JSON）对应核心路由与 TUN 骨架

```json
{
  "dns": {
    "servers": [
      { "tag": "dns_proxy", "address": "https://1.1.1.1/dns-query", "detour": "Proxy-HK" },
      { "tag": "dns_direct", "address": "https://223.5.5.5/dns-query", "detour": "DIRECT" },
      { "tag": "dns_fakeip", "address": "fakeip" }
    ],
    "rules": [
      { "rule_set": ["geosite-cn"], "server": "dns_direct" },
      { "query_type": ["A", "AAAA"], "server": "dns_fakeip" }
    ],
    "fakeip": { "enabled": true, "inet4_range": "198.18.0.0/15" }
  },
  "inbounds": [
    {
      "type": "tun",
      "tag": "tun-in",
      "interface_name": "utun-sb",
      "address": ["172.19.0.1/30"],
      "auto_route": true,
      "strict_route": true,
      "stack": "mixed",
      "sniff": true
    }
  ],
  "outbounds": [
    { "type": "selector", "tag": "Proxy-HK", "outbounds": ["hk-01"] },
    { "type": "selector", "tag": "AI-Fixed-JP", "outbounds": ["jp-01"] },
    { "type": "direct", "tag": "DIRECT" }
  ],
  "route": {
    "rules": [
      { "action": "sniff" },
      { "protocol": "dns", "action": "hijack-dns" },
      { "domain_suffix": ["openai.com", "chatgpt.com"], "outbound": "AI-Fixed-JP" },
      { "rule_set": ["geosite-cn", "geoip-cn"], "outbound": "DIRECT" }
    ],
    "final": "Proxy-HK",
    "auto_detect_interface": true
  }
}
```

可以看到，JSON 虽然比 YAML 略显繁琐，但每一个流量动作（`sniff` 嗅探、`hijack-dns` 劫持、`detour` 嵌套出站）都在配置树上一目了然，几乎不会出现“搞不清某条 DNS 查询到底从哪个节点发出去”的隐式歧义。此外，在日常维护习惯上，Mihomo 借助客户端的 JavaScript 或 YAML 覆写脚本可以动态向机场下发的现成订阅里“打补丁”（例如保留机场不断更新的 60 个节点，只追加两个自定义 AI 分流策略组），而原生 sing-box JSON 往往需要由模板生成工具或支持本地转换的客户端（如 Karing、Hiddify）在更新订阅时整份重新拼装配置树。

## 三、规则集与 DNS 引擎差异：MRS vs SRS、Fake-IP 与 Sniffing 嗅探

在面对几万甚至十万条国内外分流域名规则时，早年加载巨型文本规则文件或全量 `geosite.dat` 数据库会导致老旧路由器瞬间耗尽内存甚至启动超时。为此，双内核不约而同地完成了二进制规则集架构升级，但在具体格式与 DNS 耦合方式上各有侧重：

- <strong>Mihomo `.mrs`（Meta Rule-Set）：</strong> 支持将成千上万条域名（`domain`）与 IP 网段（`ipcidr`）编译压缩为极小体积的二进制 `.mrs` 文件，加载速度控制在毫秒级且几乎不额外消耗内存；在配置中只需通过 `rule-providers` 声明远程或本地路径，内核会自动按 `interval` 定期更新。在 DNS 路由方面，Mihomo 通过 `nameserver-policy` 为不同域名组精确绑定国内阿里云/腾讯 DoH 或海外加密 DNS，再配合 `respect-rules: true`（让 DNS 上游查询本身也遵守分流规则走代理或直连）彻底消除解析侧泄漏。
- <strong>sing-box `.srs`（Source Rule-Set）：</strong> 同样采用高速二进制前缀树与基数树检索结构，但在功能覆盖上不仅包含域名和 IP，还可以直接编译进程名或端口条件，并与 `dns.rules` 和 `route.rules` 共享同一份 `rule_set` 引用，免去了“分流规则更新了、DNS 分流规则却忘了同步”的常见故障。
- <strong>域名嗅探（Sniffing）决定透明代理上限：</strong> 当局域网里的智能电视、游戏主机或电脑上的 Docker 容器绕过系统 DNS，直接拿着事先缓存好的 IP 地址向境外发起 HTTPS 或 QUIC 连接时，传统的基于域名规则会直接失效。Mihomo 的 `sniffer` 模块与 sing-box 的 `route.rules: [{ action: "sniff" }]` 均能在连接建立的第一个数据包阶段解析出明文 TLS SNI 域名或 HTTP Host 头，从而实时纠正分流方向；差异在于 sing-box 把嗅探作为路由流水线中的显式一环，规则顺序控制比 Mihomo 更直观。

## 四、内存占用、CPU 效率与终端平台适配（桌面 / iOS / 软路由）

在拥有 16GB 或 32GB 内存的 Windows、macOS 台式机与笔记本上，Mihomo 与 sing-box 的几十兆内存差距根本感知不到，此时决定选用哪个内核的主要是客户端交互界面顺手度与机场订阅兼容度；然而一旦进入内存高度受限的<strong>移动端扩展</strong>与<strong>嵌入式路由器</strong>，底层架构差异就会立刻放大：

- <strong>Apple iOS / iPadOS 极限内存约束：</strong> iOS 操作系统出于后台稳定性考量，规定所有 VPN 类型的 `Network Extension` 扩展进程可用内存红线仅有约 **50MB**。如果本地加载了庞大的非编译文本规则集、开启大量并发连接或者运行冗余模块，扩展进程会被系统直接杀掉（表现为“开关自动关闭断网”）。在此环境下，使用原生轻量级的 [sing-box for iOS](/clients/sing-box-ios/) 或高度优化的原生 iOS 客户端（如 [Shadowrocket](/clients/shadowrocket/)、[Stash](/clients/stash/)、[Surge 5](/clients/surge-ios/)）稳定性更高。
- <strong>OpenWrt / ImmortalWrt 软路由选型：</strong> 对于硬件内存 128MB 至 256MB 的紧凑型硬路由，部署 sing-box 生态的 [HomeProxy](/clients/homeproxy/)（面向 ImmortalWrt 等明确支持架构）或 [PassWall2](/clients/passwall2/) 通常能获得更充裕的剩余内存余量；而如果是 1GB 以上内存的 x86 软路由或 ARM64 盒式网关，选用基于 Mihomo 的 [OpenClash](/clients/openclash/) 或面向 OpenWrt 24.10 及以上版本与 `firewall4` 架构的 [Nikki](/clients/nikki/) 则能获得最直观的 Clash 面板体验与策略组管理能力。

结合本工作台 `data/clients.json` 28 款软件数据库，下面按平台与内核阵营清晰归类当前活跃可推荐客户端，并明确标注应避开的历史归档软件：

| 运行平台 | Mihomo（Clash Meta）活跃客户端 | sing-box 与多核心活跃客户端 | 已归档或停更（不建议新装） |
|---|---|---|---|
| <strong>Windows / macOS / Linux</strong> | [Clash Verge Rev](/clients/clash-verge-rev/)、[Clash Party](/clients/clash-party/)、[Clash Nyanpasu](/clients/clash-nyanpasu/)、[Clash Mi](/clients/clash-mi/) | [sing-box for Desktop](/clients/sing-box-desktop/)、[sing-box for macOS](/clients/sing-box-macos/)、[Hiddify](/clients/hiddify/)、[Karing](/clients/karing/)、[v2rayN](/clients/v2rayn/)、[Surge Mac](/clients/surge-mac/) | [FlClash](/clients/flclash/)（历史档案） |
| <strong>Android</strong> | [Clash Meta for Android](/clients/clash-meta-for-android/)、[Clash Mi](/clients/clash-mi/) | [sing-box for Android](/clients/sing-box-android/)、[Hiddify](/clients/hiddify/)、[Karing](/clients/karing/)、[v2rayNG](/clients/v2rayng/) | [NekoBox for Android](/clients/nekobox-android/)（仓库归档且存冒名警告） |
| <strong>iOS / iPadOS</strong> | [Stash](/clients/stash/)（兼容 Clash 风格）、[Clash Mi](/clients/clash-mi/) | [sing-box for iOS](/clients/sing-box-ios/)、[Hiddify](/clients/hiddify/)、[Karing](/clients/karing/)、[Shadowrocket](/clients/shadowrocket/)、[Streisand](/clients/streisand/)、[Surge 5](/clients/surge-ios/) | [Potatso](/clients/potatso/)（历史档案） |
| <strong>OpenWrt / Linux 网关</strong> | [OpenClash](/clients/openclash/)、[Nikki](/clients/nikki/) | [HomeProxy](/clients/homeproxy/)、[PassWall2](/clients/passwall2/)、[v2rayA](/clients/v2raya/) | 停用原版旧 Clash 内核（见迁移指南） |

## 五、机场订阅兼容现实与跨内核迁移实操方案

在中文机场订阅商业生态中，一个无法回避的现实是：<strong>超过九成开放第三方导入的机场，后台默认仅生成标准 Clash YAML 订阅（含 Mihomo 扩展字段），直接提供原生 sing-box JSON 订阅的商家依然是少数</strong>。如果你打算把原有 Clash 订阅无缝迁移到 sing-box 体系，或者同时在多平台混用客户端，建议采取以下安全合规路径：

1. <strong>优先使用内置本地解析引擎的跨平台客户端：</strong> 例如 [Karing](/clients/karing/) 与 [Hiddify](/clients/hiddify/) 均具备在本地设备内存中直接读取 Clash YAML 或 Base64 节点列表并转换为 sing-box JSON 的能力，整个转换过程完全不经过任何第三方中间服务器。
2. <strong>如需使用原生 sing-box 官方客户端，务必本地生成配置：</strong> 技术用户可利用开源本地 CLI 转换工具或自建受信任容器（配合本地 `subconverter` 模板）将节点列表合并进自己的 JSON 骨架中。
3. <strong>安全红线警告：</strong> 严禁将你花钱购买的带有个人 `token` 的机场订阅链接，直接复制粘贴到搜索引擎里搜出来的陌生“免费在线订阅转换网页”中——这等同于把账户密钥明文拱手送人，极易导致流量在几小时内被他人盗刷甚至触发多 IP 风控封号（参见 [退款与订阅 Token 安全规范](/risks/refund-privacy-policy/)）。

若你目前仍在使用多年前下载的旧版 Clash for Windows 或老旧 Clash for Android，请立即对照 [旧版 Clash 停止维护迁移指南](/clients/deprecated-clash-migration/) 完成平滑替换。同时需要注意的是，不同图形客户端对内核的打包与权限实现存在明显差异：例如桌面端的 [Clash Verge Rev](/clients/clash-verge-rev/)、[Clash Party](/clients/clash-party/) 与 [Clash Nyanpasu](/clients/clash-nyanpasu/) 虽然底层同样调用 Mihomo 内核，但在 Windows 安装系统服务（Service Mode）以开启 TUN 虚拟网卡、配置热重载速度、以及图形化覆写面板的易用性上各有长短；而 [v2rayN](/clients/v2rayn/) 与 [v2rayNG](/clients/v2rayng/) 则同时支持切换 Xray 与 sing-box 双核心，适合手里既有自建 VLESS-REALITY 节点又有第三方机场订阅的复合型玩家。

## 六、最终选型决策树：五类典型用户该选哪个内核？

不用纠结“哪个内核在跑分上强百分之五”，或者盲目跟风更换自己已经用顺手的工具，直接按你日常最常碰到的硬件设备、订阅来源与工作流做决定即可：

| 典型用户画像 | 推荐首选内核与软件组合 | 选择理由与配套参考教程 |
|---|---|---|
| <strong>1. 绝大多数电脑与安卓机场用户</strong> | <strong>Mihomo 内核</strong>（Clash Verge Rev / Clash Meta for Android） | 机场 YAML 原生零阻力导入、覆写生态极成熟，详见 [Clash 订阅导入教程](/guides/clash-subscription/) |
| <strong>2. iOS 与多平台轻量化极客</strong> | <strong>sing-box 内核</strong>（Karing / SFI / Hiddify）或 Shadowrocket | 抗 iOS 50MB 扩展内存限制能力强，一套逻辑贯穿手机与电脑 |
| <strong>3. 128MB–256MB 低配硬路由</strong> | <strong>sing-box 内核</strong>（HomeProxy / PassWall2） | 内存与闪存占用更低，减少路由 OOM 死机重启 |
| <strong>4. 高配 x86 / ARM64 软路由全屋代理</strong> | <strong>Mihomo 内核</strong>（OpenClash Meta / Nikki）或 HomeProxy | 策略组调试可视化程度高，详见 [OpenWrt 路由器代理教程](/guides/router-openwrt-proxy/) |
| <strong>5. 开发者与本地容器/AI 终端工作流</strong> | <strong>Mihomo / sing-box 任一开启 TUN + Sniffing</strong> | 重点不在哪个核心，而在务必启用 TUN 虚拟网卡接管 CLI 流量，详见 [TUN 与五策略组分流教程](/guides/tun-and-rules/) |
