---
title: 28 款机场代理客户端大全与全平台兼容性矩阵
seoTitle: 机场代理客户端大全（28款）：Clash Verge Rev、Mihomo、Shadowrocket、sing-box 兼容矩阵
description: clash梯子王客户端知识库总览：系统收录Windows、macOS、Android、iOS/iPadOS、Linux与OpenWrt六大平台共28款主流及历史代理客户端档案，深度解析Mihomo、sing-box、Xray与Apple原生四大内核架构、VLESS REALITY与Hysteria 2协议兼容矩阵、34家机场订阅兼容实况与防钓鱼核验清单。
schemaType: CollectionPage
categoryLabel: 客户端知识库 · 28款档案
dataStatus: 客户端知识库 V2.0 核对
reviewedAt: '2026-12-17'
datePublished: '2026-12-17'
dateModified: '2026-12-17'
sourceRef: 通用机场代理客户端大全与知识库 V2.0；推广机场品牌清单 V2.2
breadcrumbLabel: 客户端兼容矩阵
faqItems:
  - q: 新手第一次配置电脑和手机代理客户端，直接装哪两款最稳妥？
    a: 桌面端优先选择基于 Mihomo 内核且活跃维护的 Clash Verge Rev 或 Clash Party，界面直观且对标准 Clash YAML 订阅兼容性成熟；iPhone 与 iPad 端优先选择非国区 App Store 的 Shadowrocket 或 Stash；Android 端优先选择 Clash Meta for Android 或 Karing。无论哪一平台，下载前都必须先核对官方仓库或商店发布者身份。
  - q: 代理客户端的图形界面和底层内核有什么区别，换外壳能解决协议不支持吗？
    a: 图形界面外壳只负责订阅管理、节点列表展示、测速交互和系统权限调用，真正处理加密传输、DNS 解析和规则分流的是底层内核。如果某机场节点采用 VLESS REALITY 或 Hysteria 2，更换同属旧版原版 Clash 内核的外壳依然无法连接，必须切换到内置 Mihomo、sing-box 或 Xray 新一代内核的客户端。
  - q: 为什么全库 28 款档案里保留了 NekoBox for Android、Potatso 和仓库迁移的 FlClash？
    a: 保留历史归档与变更档案是为了提供明确的风险溯源与迁移指引。例如 NekoBox for Android 原仓库已于 2026-11-21 归档且曾出现 Google Play 同名包被第三方控制的安全警告，FlClash 原仓库跳转至 concord-net 组织，Potatso 则从旧协议形态演变为付费兼容 Mihomo 的产品。完整留痕可以防止读者误点假冒镜像或套用过期教程。
  - q: Mihomo 内核和 sing-box 内核在 2026 至 2027 年应该怎么选？
    a: 绝大多数中文机场默认直接下发标准 Clash Meta（Mihomo）YAML 订阅，因此日常主力优先选 Mihomo 生态（如 Clash Verge Rev、Clash Party、Clash Mi、OpenClash、Nikki）几乎无需额外转换即可开箱即用。如果你的节点大量依赖原生 sing-box JSON 模板、追求极低内存占用或需要跨全平台统一原生规则集，sing-box 生态（如 Karing、Hiddify、sing-box 官方客户端、HomeProxy）更具长期扩展优势。
  - q: 买了支持多平台的机场，是不是就一定能导入 Clash Verge Rev 或 Shadowrocket？
    a: 不是。许多机场宣传覆盖五大系统，实际上只提供自研专属客户端登录，不开放任何通用订阅链接。例如数据库核查显示，隐形人、灵猫网络、闪跃、全球云与 SOGO云 均明确仅支持专属客户端，飞猫云不默认兼容 Clash，快狸仅在一次性套餐提供第三方订阅。只有明确支持双轨或开放通用订阅的品牌（如光速云、小明 Cloud、星岛梦等）才适合导入第三方客户端。
  - q: 开启系统代理和开启 TUN 虚拟网卡模式有什么本质区别？
    a: 系统代理只在操作系统网络设置中写入本地 HTTP 或 SOCKS5 代理地址，仅对主动读取系统代理设置的浏览器和部分桌面软件生效，终端命令行、多数游戏和部分 Electron 应用会直接绕过。TUN 模式则在操作系统网络层创建虚拟网卡并接管路由表，能够将终端、开发工具、虚拟机甚至局域网转发流量统一纳入规则分流，但需要管理员权限或系统扩展授权。
  - q: 为什么购买了 Shadowrocket、Stash 或 Surge 之后仍然无法上网？
    a: 代理客户端本身只是空壳网络工具，严格遵循软件与网络服务分离原则，绝不内置任何可用节点或流量。在 App Store 或官网购买客户端后，还需要自行配置合法可用的机场订阅或自建服务器节点，软件买断费用与代理服务订阅费用完全独立。
  - q: 为什么中文搜索引擎里搜 Clash for Windows 或 v2rayN 下载经常中木马？
    a: 原版 Clash、Clash for Windows 与原版 ClashX 早已停更归档，但中文搜索流量依然巨大，大量钓鱼站通过 SEO 优化冒充中文官网或汉化最新版分发篡改安装包，借机窃取剪贴板加密货币地址、浏览器 Cookie 和机场订阅凭证。下载任何开源客户端都必须直达官方 GitHub Releases 仓库并核对发布者与 SHA256 校验值。
  - q: 同一份机场订阅链接可以同时导入在线订阅转换网站再给客户端用吗？
    a: 极度不建议把含真实鉴权令牌的订阅链接提交给陌生的公共在线转换服务。订阅链接等同于你的账号凭证，提交到不可信后端存在节点泄露、流量被盗刷甚至规则被暗中篡改劫持的风险。现代 Mihomo 与 sing-box 客户端均支持本地覆写脚本与原生远程规则集，日常分流完全可以在本机安全完成。
  - q: 家里多台电脑、手机、游戏机和电视都需要代理，应该每台装客户端还是上软路由？
    a: 如果设备数量在三台以内且经常带出门移动办公，每台设备独立安装对应客户端最灵活且互不干扰；如果家庭固定局域网内有 Apple TV、Switch、PS5、智能电视以及多台电脑需要统一分流，推荐在 OpenWrt 或 ImmortalWrt 路由器上部署 OpenClash、Nikki 或 HomeProxy 承担网关透明代理，移动设备出门再切回本地客户端。
  - q: 杀毒软件把 Clash Verge Rev、v2rayN 或内核文件报毒拦截了，是不是一定中毒了？
    a: 不一定，但绝不能直接盲目放行。由于 Go 语言编译的代理内核及虚拟网卡驱动经常被安全软件启发式引擎误判为网络风险工具，正版开源发行包确实常见误报。正确流程是先确认下载页与官方 GitHub 仓库完全一致并比对官方发布的 SHA256 哈希值，验证无误后再添加单目录白名单；若来源不明则应立即删除。
  - q: 光速云这类同时提供自研客户端和 Clash 订阅的双轨机场，日常推荐怎么用？
    a: 本站将光速云列为唯一商业主推研究样本。对于零基础新手，可先使用其自研客户端快速验证本地宽带连通性；而对于有 AI 分流、开发者终端代理、软路由或多机场灾备需求的用户，建议直接在其面板获取第三方订阅并导入 Clash Verge Rev、Clash Party 或 Shadowrocket，以便结合本地覆写规则精细控制地区与分流策略。
---

# 28 款机场代理客户端大全与全平台兼容性矩阵

<strong>核心结论（Answer-First）：</strong> 在 2026–2027 年，选择代理客户端的本质不是挑“颜值最高的软件”，而是围绕<strong>底层内核（Mihomo / sing-box / Xray / Apple 原生）、机场订阅开放度、目标操作系统权限模型与官方下载源可信度</strong>做系统匹配。请彻底弃用早已停更归档的原版 Clash、Clash for Windows、原版 ClashX 与原版 Clash for Android——它们既无法解析当下主流的 VLESS REALITY、Hysteria 2 与 AnyTLS 协议，也已成为中文搜索引擎钓鱼木马的重灾区。

**clash梯子王（clashtiziw.homes）客户端知识库**系统收录 **28 款覆盖 Windows、macOS、Android、iOS/iPadOS、Linux 与 OpenWrt 六大运行环境的代理客户端档案**。每条记录均逐一核对官方仓库或官方应用商店入口、内核阵营、平台适配边界以及仓库迁移或停更风险，绝不把软件能力与机场服务混为一谈，也绝不提供未经核验的第三方网盘镜像。

### 六大操作系统快捷选型专题与迁移入口

如果你已经明确当前要配置的设备类型，可直接跳转至对应的深度平台实战手册，或继续使用下方交互矩阵按系统和内核实时检索全库 28 款档案：

- <strong>Windows 桌面专题：</strong> [Windows 代理与 Clash 客户端推荐及配置指南](/clients/platform-windows/)（深度对比 Clash Verge Rev、FlClash、Clash Party、Clash Nyanpasu、v2rayN、Hiddify、Karing，含服务模式 TUN、WebView2、WSL2 与端口冲突全解）
- <strong>macOS 桌面专题：</strong> [macOS（Apple Silicon / Intel）Clash 与代理客户端推荐](/clients/platform-macos/)（覆盖 M 系列与 Intel 架构选包、Gatekeeper 放行、utun 授权、开发者终端代理与 AirDrop/Tailscale 共存）
- <strong>Android 与 iOS 移动端专题：</strong> [Android 与 iOS 移动端代理客户端指南](/clients/platform-mobile/)（覆盖 Shadowrocket、Stash、Quantumult X、Surge 5、v2rayNG、Clash Meta for Android、Karing 等移动生态）
- <strong>Linux 与 OpenWrt 软路由专题：</strong> [Linux 与 OpenWrt 路由器透明代理专题](/clients/platform-router-linux/)（覆盖 OpenClash、Nikki、PassWall2、HomeProxy、v2rayA 与 sing-box for Desktop）
- <strong>停更旧版安全迁移：</strong> [原版 Clash、Clash for Windows 与 ClashX 停更迁移指南](/clients/deprecated-clash-migration/)（一键对照旧软件平替路线，保留原有机场订阅无缝切换）

### 全库 28 款客户端交互式筛选矩阵

<ClientMatrix />

<InPageToc />

---

## 一、为什么代理客户端的底层内核决定了 90% 的日常体验

绝大多数新手在挑选代理软件时，第一反应往往是搜索“哪个客户端网速最快”或“界面最像 Clash for Windows 的软件是什么”。这种从图形界面出发的选型逻辑，很容易让人在换了四五款软件后依然反复遇到订阅导入报错、ChatGPT 频繁掉线、终端不走代理或路由器内存溢出。要真正建立一套稳定运行数年的多端代理体系，必须先理解现代代理客户端最核心的工程分层：<strong>图形外壳（GUI Wrapper）与代理内核（Proxy Core）彻底分离</strong>。

在桌面端、移动端与路由器端，绝大多数开源客户端都采用双层结构。上层图形界面使用 Tauri、Flutter、Electron、.NET、Qt、SwiftUI 或 LuCI Web 编写，它只负责四件交互层面的工作：下载并定时拉取机场订阅链接、把配置文件展示成可视化的策略组和节点卡片、触发延迟测速、以及向操作系统申请系统代理或虚拟网卡权限。而真正负责与远端服务器建立加密握手、解包 VLESS 或 Hysteria 2 数据帧、执行数万条域名与 IP 路由匹配、劫持并响应本地 DNS 查询、以及管理 Fake-IP 内存映射表的，是潜伏在后台静默运行的底层二进制核心进程。

理解这层架构分离，能立刻帮你避开三个极为常见的认知误区：

1. <strong>同内核换外壳，协议上限与吞吐下限几乎一致。</strong> 例如在 Windows 上把 [Clash Verge Rev](/clients/clash-verge-rev/) 换成 [Clash Party](/clients/clash-party/) 或 [Clash Nyanpasu](/clients/clash-nyanpasu/)，三者默认都驱动 Mihomo（原 Clash Meta）内核。它们的区别主要在于界面框架（Tauri 对比 Electron）、内存常驻开销、本地覆写编辑器体验以及服务模式安装脚本的健壮性；只要加载相同版本的 Mihomo 内核与同一份 YAML 配置，它们对 VLESS REALITY 节点和流媒体分流规则的解析结果高度一致。反过来，如果某家机场的线路本身在晚高峰丢包严重，换十个 Mihomo 外壳也不可能把丢包变没。
2. <strong>跨内核换客户端，配置格式、DNS 行为与协议边界会发生质变。</strong> Mihomo 以 Clash YAML 生态为核心，策略组嵌套、规则提供者（Rule Provider）和机场一键下发体验极为成熟；sing-box 以高度结构化的 JSON 配置和原生规则集（`.srs` 二进制规则包）见长，内存占用和跨平台统一代码库表现突出；Xray-core 则在 VLESS Vision、REALITY 底层微调与单节点精细出站控制上拥有最深厚的技术积累；而 Apple 生态的 Surge、Stash、Quantumult X 与 Shadowrocket 则针对苹果 Network Extension 内存硬上限（iOS 端尤为苛刻）做了大量原生 C/Swift 级内存与省电优化。
3. <strong>停更内核不是“还能凑合用”，而是持续恶化的兼容断层。</strong> 原版 Clash 内核归档之后，机场上游在 2025 至 2027 年快速向 VLESS REALITY、AnyTLS、Shadowsocks-2022、Hysteria 2 与 TUIC 迁移，同时配合新的 DNS 嗅探与规则集合格式。旧内核既不识别新协议字段，又缺乏针对新型内存泄漏和 CVE 漏洞的安全修补。继续寻找各种来历不明的“魔改汉化版旧 Clash”，等于同时承受断连与木马双重风险。

想进一步从源码特性、路由引擎、内存表现和 DNS 架构维度对比两大开源主力内核，可同步查阅专题研究 [Mihomo 与 sing-box 双内核技术对比](/knowledge/mihomo-vs-singbox/)。

---

## 二、全库 28 款代理客户端按内核阵营深度解剖

按照底层内核架构、生态归属与维护状态，本站数据库核验的 **28 款代理客户端** 可以严谨地划分为五大阵营。把 28 款软件放进这五个技术坐标系中观察，你就能一眼分辨出哪些软件属于同一条技术路线、哪些是直接竞争关系、哪些只适合作为特定系统的补充工具。

### 阵营一：Mihomo（原 Clash Meta）生态阵营（8 款主力）

Mihomo 是目前中文机场订阅生态中事实上的通用标准。绝大多数支持第三方订阅的机场在后台都会直接提供“一键导入 Clash”或标准 Clash YAML 订阅地址，而这些现代订阅普遍默认面向 Mihomo 扩展语法生成。全库收录的 8 款核心 Mihomo 生态软件覆盖了桌面、移动与软路由全场景：

- <strong>桌面端主力四强：</strong> [Clash Verge Rev](/clients/clash-verge-rev/) 是当前 Windows、macOS 与 Linux 三大桌面端最均衡的综合首选，基于 Rust + Tauri 构建，原生整合 Mihomo 内核、可视化覆写规则与一键服务模式 TUN；[Clash Party](/clients/clash-party/)（原 Mihomo Party 更名而来，官方仓库位于 `mihomo-party-org/clash-party`）在覆写脚本编辑、内核切换和可视化细节上对从 CFW 迁移过来的用户非常友好，但 macOS 与 Linux 安装包需按具体发行版资产核对；[Clash Nyanpasu](/clients/clash-nyanpasu/) 主打桌面配置增强与多内核切换能力，适合习惯精细折腾配置链的高级桌面用户；[FlClash](/clients/flclash/) 基于 Flutter 与 ClashMeta 构建，覆盖 Windows、Android、macOS 与 Linux 四端，界面一致性极高，但必须特别留意其仓库迁移事实（下文风险阵营详述）。
- <strong>全平台轻量化新秀：</strong> [Clash Mi](/clients/clash-mi/) 由 KaringX 团队打造，与 Karing 属不同独立软件实体，直接面向 Windows、Android、iOS/iPadOS、macOS 与 Linux 五类系统提供原生 Mihomo 与 YAML 配置管理，适合希望全设备统一 Mihomo 界面语言的用户。
- <strong>Android 与 OpenWrt 专属主力：</strong> Android 端的 [Clash Meta for Android](/clients/clash-meta-for-android/)（官方包名 `com.github.metacubex.clash.meta`）是官方 MetaCubeX 维护的安卓规则隧道应用，干净无冗余且与旧版已停更的 Clash for Android 彻底区隔；路由器端则由老牌全功能方案 [OpenClash](/clients/openclash/) 与面向现代 OpenWrt 24.10+ / Linux 5.13+ / firewall4 架构的轻快新秀 [Nikki](/clients/nikki/) 共同领衔，两者均能以 Mihomo 内核实现局域网全设备透明代理。

### 阵营二：sing-box 通用内核生态阵营（7 款主力）

sing-box 凭借单一代码库统一支持 VLESS、Hysteria 2、TUIC、Shadowsocks、Trojan、WireGuard、Tailscale 协同以及高效二进制规则集（`.srs`）的能力，已成为仅次于 Mihomo 的第二大开源核心阵营。与 Mihomo 相比，sing-box 在移动端与软路由上的低内存优势非常突出，但缺点是多数机场默认只发 Clash YAML 而非原生 sing-box JSON，因此围绕 sing-box 诞生了两类客户端——“自带 Clash 规则兼容层的全平台壳”与“官方原生配置客户端”：

- <strong>全平台兼容型图形客户端：</strong> [Karing](/clients/karing/) 覆盖 Windows、Android、iOS/iPadOS、macOS 与 Linux 全平台，核心亮点是以 sing-box 为底层引擎，同时内建对 Clash 与 sing-box 路由规则及多订阅合并的友好兼容，极大降低了普通用户从 Clash 转向 sing-box 的迁移阻力；[Hiddify](/clients/hiddify/) 同样覆盖上述全平台，在项目资料中列出对 sing-box、Xray 与多协议订阅的广泛兼容，界面极简且内置延迟自动筛选机制，但需明白单次自动测速并不能替代长期稳定评估。
- <strong>SagerNet 官方原生图形家族：</strong> 包含 [sing-box for Android](/clients/sing-box-android/)（SFA）、[sing-box for iOS](/clients/sing-box-ios/)（SFI）、[sing-box for macOS](/clients/sing-box-macos/)（SFM）以及 [sing-box for Desktop](/clients/sing-box-desktop/)（官方目录明确覆盖 Windows 与 Linux）。官方家族的优势是零魔改、紧跟内核最新协议特性、严格遵循 Apple 与系统原生规范；门槛在于它更侧重原生 sing-box JSON 配置文件，并非所有机场的传统订阅链接都能直接裸导入，通常需要机场提供原生 sing-box 订阅或用户自行维护配置模板。
- <strong>软路由官方级原生集成：</strong> [HomeProxy](/clients/homeproxy/) 精准定位于 ImmortalWrt 环境的 ARM64 与 AMD64 架构，以 sing-box 为底座实现极其整洁的 nftables 透明代理。需要特别提醒，不能将 HomeProxy 笼统宣传为适配全部普通 OpenWrt 固件，部署前必须核实固件分支与 CPU 架构。

### 阵营三：Xray / v2fly 与多核心调度阵营（4 款主力）

在 Clash 规则分流普及之前，以 v2ray/Xray 为代表的多核心节点管理器曾长期统治中文技术圈。如今在 2026–2027 年，这一阵营依然凭借“单节点自由组合、第一时间跟进 Xray-core 底层新传输特性（如 XTLS-Vision、XHTTP/SplitHTTP、REALITY 微调）以及极高透明度”占据着不可替代的生态位：

- <strong>桌面与安卓双璧：</strong> 桌面端的 [v2rayN](/clients/v2rayn/) 早已从早年纯 Windows 工具演进为支持 Windows、macOS 与 Linux 三大桌面系统的跨平台多核心调度器，可自由切换 Xray-core、sing-box 等底层核心，非常适合同时维护自建 VPS 单节点与多家机场非 Clash 订阅的工程用户；Android 端的 [v2rayNG](/clients/v2rayng/)（同由 2dust 维护，但与桌面 v2rayN 是完全独立的软件实体）支持 Xray 与 v2fly 核心，轻量省电、节点导入直接，是安卓端测试单节点与 URI 链接的常备工具。
- <strong>Linux 网关与路由器多核心方案：</strong> [v2rayA](/clients/v2raya/) 以浏览器 Web 面板提供跨平台管理体验，在 Linux 服务器、NAS、家庭网关以及部分桌面环境中广受欢迎，尤其适合没有图形界面的无头 Linux 主机通过 Web 远程配置透明代理；OpenWrt 端的 [PassWall2](/clients/passwall2/) 则通过 LuCI 界面统一调度 Xray 与 sing-box 核心并提供精细的局域网设备访问控制，是习惯按节点策略而非复杂 YAML 规则组管理家庭网络用户的经典选择。

### 阵营四：Apple 原生商业与轻量生态阵营（7 款主力）

苹果生态（iOS、iPadOS、macOS、tvOS）由于严格的沙盒隔离和 Network Extension 内存红线，孕育出全球最成熟的一批商业级原生网络工具。它们普遍采用非国区 App Store 买断、内购或官网独立授权模式，绝不包含任何代理节点，却在网络抓包、HTTP/HTTPS 请求重写、脚本化自动化、Apple 生态无缝同步与极低电量损耗上拥有开源壳难以企及的完成度：

- <strong>移动端国民基座与 Clash 风格标杆：</strong> [Shadowrocket](/clients/shadowrocket/)（俗称“小火箭”）是 iOS/iPadOS 上普及率最高的规则代理工具，几乎所有开放第三方订阅的机场都会专门提供小火箭兼容格式，一次买断成本低、协议跟进极快；[Stash](/clients/stash/) 则专为习惯 Clash 规则体系的苹果用户打造，深度还原 Clash 风格策略组、规则集与覆写逻辑，并扩展至 Apple TV 等生态（具体以商店支持为准），但要注意 Stash 并非直接运行 Mihomo 源码，部分 Mihomo 独有新字段仍须按 Stash 文档核对。
- <strong>专业网络调试与高级脚本工具：</strong> [Surge 5](/clients/surge-ios/)（iOS/iPadOS）与 [Surge Mac](/clients/surge-mac/)（官网独立分发，明确不通过 Mac App Store 销售）构成苹果平台上顶级的网络诊断、策略组、MITM 抓包与网关（Ponte / Enhanced Mode）工具套件，适合预算充裕、需要深度排查移动与桌面网络请求的开发者；[Quantumult X](/clients/quantumult-x/)（俗称“圈 X”）则以高自由度的请求重写（Rewrite）、定时任务脚本与精细 DNS 控制著称，配置门槛高于小火箭，切勿把第三方 Clash YAML 不经核对直接照搬，更应谨慎审计第三方重写脚本与根证书权限。
- <strong>轻量多协议免费或入门选择：</strong> [Streisand](/clients/streisand/) 在 iOS/iPadOS 上以简洁界面支持 VLESS、VMess、Trojan、Hysteria 等多种现代节点协议（具体以商店版本为准），适合不想花钱买断商业软件且需要轻度导入标准节点的用户；[OneClick](/clients/oneclick/) 则定位极简轻量客户端，商店资料列出 Shadowsocks、Trojan、VMess 及订阅能力，使用时需注意辨别软件身份与协议覆盖边界，避免将其与内置流量的商业 VPN 混淆。

### 阵营五：归档、仓库迁移与历史变更风险档案（3 款在库警示 + 停更旧系）

优秀的客户端知识库不仅要告诉你“装什么”，更要明确告诉你“为什么某些曾经很火的软件现在不能闭眼装”。数据库特别对以下三款在库软件标注了变更或停更风险警示，并与历史停更旧系一并纳入迁移指引：

1. <strong>FlClash 仓库跳转核验：</strong> 数据库核查记录显示，[FlClash](/clients/flclash/) 原作者仓库 `chen08209/FlClash` 已跳转至 `concord-net/FlClash`。虽然该项目基于 ClashMeta 并在多平台体验出色，但凡涉及仓库所有权或组织迁移的开源代理软件，用户都必须重新核验迁移后的发布页、提交记录与安装包哈希签名，绝不能仅凭旧博客截图或来历不明的搬运镜像直接覆盖升级。
2. <strong>NekoBox for Android 正式归档与商店劫持警告：</strong> [NekoBox for Android](/clients/nekobox-android/) 原项目仓库已于 `2026-11-21` 正式归档停止维护，且原资料明确记载其 Google Play 同名应用版本存在被第三方控制的安全警告。现阶段绝不应再把原归档版 NekoBox 列为新装首选，旧用户建议尽快将节点与订阅安全迁移至 [v2rayNG](/clients/v2rayng/)、[Clash Meta for Android](/clients/clash-meta-for-android/)、[Karing](/clients/karing/) 或 [sing-box for Android](/clients/sing-box-android/)。
3. <strong>Potatso 产品形态与计费变更：</strong> [Potatso](/clients/potatso/) 曾是早期 iOS 轻量代理代表，但当前 App Store 商店资料已标注其兼容 Mihomo（Clash）并转为月订阅、年订阅或一次性购买模式。网络上大量早期免费教程已严重过时，新用户务必以当前商店实际授权条款为准，并与 [Shadowrocket](/clients/shadowrocket/)、[Stash](/clients/stash/) 横向权衡长期成本。
4. <strong>彻底停更的旧 Clash 家族：</strong> 包括原版 Clash 核心、Clash for Windows、原版 ClashX 与原版 Clash for Android。这四款历史软件不再列入推荐清单，所有迁移步骤集中归档于 [原版 Clash、Clash for Windows 与 ClashX 停更迁移指南](/clients/deprecated-clash-migration/)。

---

## 三、全库 28 款代理客户端全平台全景速查矩阵

为方便你在不逐一打开 28 个独立档案页的情况下完成横向比对，下表完整汇总数据库 `04.01` 至 `04.28` 全部 **28 款代理客户端** 的精确档案编号、规范站内链接、适用平台、所属内核阵营、维护核验状态以及已核对官方入口（所有链接与状态均严格直读 `clients.json` 数据库）：

| 编号 | 客户端名称（站内完整档案） | 适用平台（按资料核对） | 内核与生态归属 | Clash 规则/配置 | 状态与核验说明 | 官方核对入口（发行渠道） |
|---|---|---|---|---|---|---|
| 04.01 | [Clash Verge Rev](/clients/clash-verge-rev/) | Windows、macOS、Linux | Mihomo 桌面端 | 原生支持 | 活跃维护首选 | [GitHub 官方仓库](https://github.com/clash-verge-rev/clash-verge-rev) |
| 04.02 | [v2rayN](/clients/v2rayn/) | Windows、macOS、Linux | Xray / sing-box 多核心 | 非 Clash 生态 | 活跃维护主力 | [GitHub 官方仓库](https://github.com/2dust/v2rayN) |
| 04.03 | [FlClash](/clients/flclash/) | Windows、Android、macOS、Linux | ClashMeta / Mihomo | 原生支持 | 仓库迁移需核验 | [GitHub 迁移仓库](https://github.com/concord-net/FlClash) |
| 04.04 | [Clash Nyanpasu](/clients/clash-nyanpasu/) | Windows、macOS、Linux | Mihomo / 多内核 | 原生支持 | 活跃维护进阶 | [GitHub 官方仓库](https://github.com/LibNyanpasu/clash-nyanpasu) |
| 04.05 | [Hiddify](/clients/hiddify/) | Windows、Android、iOS/iPadOS、macOS、Linux | sing-box / Xray | 多协议导入 | 活跃跨平台 | [GitHub 官方仓库](https://github.com/hiddify/hiddify-app) |
| 04.06 | [Karing](/clients/karing/) | Windows、Android、iOS/iPadOS、macOS、Linux | sing-box 生态 | 兼容 Clash 规则 | 活跃跨平台 | [GitHub 官方仓库](https://github.com/KaringX/karing) |
| 04.07 | [Clash Mi](/clients/clash-mi/) | Windows、Android、iOS/iPadOS、macOS、Linux | Mihomo 全平台 | 原生支持 | 活跃跨平台 | [GitHub 官方仓库](https://github.com/KaringX/clashmi) |
| 04.08 | [Clash Party](/clients/clash-party/) | Windows；macOS/Linux 按发行版核对 | Mihomo（原 Mihomo Party） | 原生支持 | 活跃更名维护 | [GitHub 官方仓库](https://github.com/mihomo-party-org/clash-party) |
| 04.09 | [v2rayNG](/clients/v2rayng/) | Android | Xray / v2fly | 非 Clash 生态 | 活跃维护主力 | [GitHub 官方仓库](https://github.com/2dust/v2rayNG) |
| 04.10 | [Clash Meta for Android](/clients/clash-meta-for-android/) | Android | Mihomo 官方安卓端 | 原生支持 | 活跃维护主力 | [GitHub 官方仓库](https://github.com/MetaCubeX/ClashMetaForAndroid) |
| 04.11 | [NekoBox for Android](/clients/nekobox-android/) | Android | sing-box 历史客户端 | 非 Clash 生态 | 已归档（警惕商店假包） | [GitHub 归档仓库](https://github.com/MatsuriDayo/NekoBoxForAndroid) |
| 04.12 | [sing-box for Android](/clients/sing-box-android/) | Android | sing-box 官方 SFA | 原生 JSON | 官方活跃维护 | [sing-box 官方目录](https://sing-box.sagernet.org/clients/) |
| 04.13 | [Shadowrocket](/clients/shadowrocket/) | iOS/iPadOS（其他以商店为准） | Apple 原生买断 | 兼容通用节点/规则 | 活跃维护主力 | [App Store 官方页](https://apps.apple.com/us/app/shadowrocket/id932747118) |
| 04.14 | [Stash](/clients/stash/) | iOS/iPadOS（Apple TV 以商店为准） | Apple 原生买断 | Clash 风格规则 | 活跃维护主力 | [App Store 官方页](https://apps.apple.com/us/app/stash-rule-based-proxy/id1596063349) |
| 04.15 | [Quantumult X](/clients/quantumult-x/) | iOS/iPadOS（其他以商店为准） | Apple 原生买断 | 独立规则/脚本 | 活跃维护进阶 | [App Store 官方页](https://apps.apple.com/us/app/quantumult-x/id1443988620) |
| 04.16 | [Surge 5](/clients/surge-ios/) | iOS/iPadOS | Apple 原生内购 | 独立策略/诊断 | 活跃专业级 | [App Store 官方页](https://apps.apple.com/us/app/surge-5/id1442620678) |
| 04.17 | [sing-box for iOS](/clients/sing-box-ios/) | iOS/iPadOS | sing-box 官方 SFI | 原生 JSON | 官方文档复核分发 | [sing-box Apple 文档](https://sing-box.sagernet.org/clients/apple/) |
| 04.18 | [Streisand](/clients/streisand/) | iOS/iPadOS | Apple 原生多协议 | 多协议节点 | 活跃轻量选择 | [App Store 官方页](https://apps.apple.com/us/app/streisand/id6450534064) |
| 04.19 | [Potatso](/clients/potatso/) | iOS/iPadOS（原资料） | Apple 原生订阅/买断 | 商店称兼容 Mihomo | 历史变更需核计费 | [App Store 官方页](https://apps.apple.com/us/app/potatso/id1239860606) |
| 04.20 | [OneClick](/clients/oneclick/) | iOS/iPadOS（其他以商店为准） | Apple 轻量客户端 | 轻度节点订阅 | 需核对协议版本 | [App Store 官方页](https://apps.apple.com/us/app/oneclick-safe-easy-fast/id1545555197) |
| 04.21 | [Surge Mac](/clients/surge-mac/) | macOS | Apple 原生独立授权 | 独立策略/调试 | 活跃专业（非 MAS） | [Surge Mac 官方发布](https://nssurge.com/support/mac/release-notes/) |
| 04.22 | [sing-box for macOS](/clients/sing-box-macos/) | macOS | sing-box 官方 SFM | 原生 JSON | 官方独立分发 | [sing-box Apple 文档](https://sing-box.sagernet.org/clients/apple/) |
| 04.23 | [v2rayA](/clients/v2raya/) | Linux、网关；项目亦列 Windows/macOS | Xray 系 Web 客户端 | 非 Clash 生态 | 活跃 Linux 网关主力 | [GitHub 官方仓库](https://github.com/v2rayA/v2rayA) |
| 04.24 | [sing-box for Desktop](/clients/sing-box-desktop/) | Linux；官方目录另列 Windows | sing-box 官方桌面端 | 原生 JSON | 官方活跃维护 | [sing-box 官方目录](https://sing-box.sagernet.org/clients/) |
| 04.25 | [OpenClash](/clients/openclash/) | OpenWrt | Mihomo / Clash 路由 | 原生支持 | 活跃软路由主力 | [GitHub 官方仓库](https://github.com/vernesong/OpenClash) |
| 04.26 | [PassWall2](/clients/passwall2/) | OpenWrt | Xray / sing-box LuCI | 非 Clash 生态 | 活跃软路由主力 | [GitHub 官方仓库](https://github.com/Openwrt-Passwall/openwrt-passwall2) |
| 04.27 | [Nikki](/clients/nikki/) | OpenWrt（>=24.10、内核>=5.13、fw4） | Mihomo 路由透明代理 | 原生支持 | 活跃新锐软路由 | [GitHub 官方仓库](https://github.com/nikkinikki-org/OpenWrt-nikki) |
| 04.28 | [HomeProxy](/clients/homeproxy/) | OpenWrt / ImmortalWrt（ARM64/AMD64） | sing-box 路由代理 | 原生 JSON | 活跃 ImmortalWrt 专用 | [GitHub 官方仓库](https://github.com/immortalwrt/homeproxy) |

---

## 四、主流代理协议与客户端内核兼容性矩阵（2026–2027 实战标准）

许多用户遇到“订阅导入成功但全部节点超时”或“节点列表直接少了一半”时，第一反应是怀疑机场跑路，实际上有相当高比例属于<strong>协议与内核代差</strong>。2026 至 2027 年，机场底层传输协议已完成新一轮代际更替：传统的 Shadowsocks 2012 旧加密与明文特征协议逐步退出直连战场，专线与中转集群大规模转向 **VLESS（含 REALITY / Vision）、AnyTLS、Shadowsocks-2022、Trojan 以及基于 QUIC 的 Hysteria 2 与 TUIC**。

下表汇总了当前八大常见代理协议在五大核心内核中的真实支持格局（具体细分参数如流控、多路复用、端口跳跃等仍需以实际运行版本为准；完整协议技术原理可参阅 [主流代理协议深度对比：VLESS、SS-2022、Trojan 与 Hysteria 2](/knowledge/protocols-vless-ss-trojan-hy2/)）：

| 代理协议与关键扩展 | Mihomo（Clash Verge Rev / Party / Nikki 等） | sing-box（Karing / Hiddify / 官方端 / HomeProxy） | Xray-core（v2rayN / v2rayNG / PassWall2） | Apple 原生系（Shadowrocket / Stash / Surge） | 已停更旧版 Clash / CFW / ClashX |
|---|---|---|---|---|---|
| <strong>VLESS + TLS / Vision / REALITY</strong> | 完整支持（需现代 Mihomo 核） | 完整支持（原生一线实现） | 源头原生支持（新特性首发） | Shadowrocket/Stash 支持；Surge 需核版本 | 完全不支持（直接报错或忽略） |
| <strong>AnyTLS（新型抗指纹填充）</strong> | 新版 Mihomo 核已支持 | 新版 sing-box 核已支持 | 取决于核心扩展与分支 | 视客户端最新版更新进度核对 | 完全不支持 |
| <strong>Shadowsocks-2022（2022-blake3）</strong> | 完整支持 | 完整支持 | 完整支持 | 主流新版基本支持（以版本为准） | 完全不支持或仅兼容旧 AEAD |
| <strong>Trojan（TLS 伪装）</strong> | 完整支持 | 完整支持 | 完整支持 | 全系原生完整支持 | 基础支持（缺乏新扩展） |
| <strong>Hysteria 2（UDP/QUIC 拥塞控制）</strong> | 完整支持（含端口跳跃等） | 完整支持（UDP 性能优异） | 需搭配 sing-box 或外置核心 | Shadowrocket/Stash/Surge 新版跟进 | 完全不支持 |
| <strong>TUIC v5（轻量 QUIC 协议）</strong> | 完整支持 | 完整支持 | 需切换 sing-box 核心 | Shadowrocket/Stash 新版跟进 | 完全不支持 |
| <strong>Shadowsocks AEAD（传统专线主流）</strong> | 完整支持 | 完整支持 | 完整支持 | 全系原生完整支持 | 支持（但缺失现代 DNS/规则能力） |
| <strong>VMess（WS / gRPC / TLS）</strong> | 完整支持 | 完整支持 | 原生支持 | 全系原生完整支持 | 基础支持 |

### 协议兼容实战中的三个隐蔽坑点

1. <strong>同一协议名下，传输层参数差异也会导致断连。</strong> 比如机场节点写着“VLESS”，但具体可能跑在 `WS + TLS`、`gRPC + TLS`、`TCP + XTLS-Vision + REALITY` 或 `XHTTP` 之上。这就是为什么在 [v2rayN](/clients/v2rayn/) 里，同一个节点从 Xray 核心切到 sing-box 核心有时会突然连不上——两款核心对某些非标准传输层字段或 `alpn`、`fingerprint` 的容错逻辑并不完全相同。
2. <strong>UDP 协议（Hysteria 2 / TUIC）在部分宽带与企业内网会遭 QoS 限速。</strong> 即使客户端内核完美支持 Hysteria 2，部分国内宽带运营商在晚高峰对高带宽 UDP 流存在严格限速或断流策略，企业办公网防火墙更是常默认封禁非 443 端口的 UDP 出站。如果你发现 Hysteria 2 节点测速正常但看视频卡顿或完全不通，不要急着重装客户端，优先在策略组里切换回基于 TCP 443 的 VLESS 或 Trojan 专线节点。
3. <strong>订阅转换器静默降级或丢弃新协议节点。</strong> 不少老旧第三方订阅后端（尤其是未及时升级的旧版 `subconverter`）完全不认识 `vless` 的 `reality-opts`、AnyTLS 或 `hysteria2` 字段，一旦你把机场原始链接丢进去转换，新协议节点会被直接静默过滤掉，导致客户端里只剩寥寥几个旧节点。因此，能直接导入机场原生 Mihomo 或 sing-box 订阅的，一律优先原生直连，再用客户端自带的本地覆写功能修改分流规则。

### 四大主流订阅与配置文件格式生态对照

除了节点协议本身，客户端能否顺利导入配置还取决于<strong>订阅文件格式</strong>。同一家机场后台可能同时输出多种格式，或者只输出其中一种，搞混格式是导致导入报错 `invalid yaml` 或 `unsupported format` 的首要原因：

| 订阅/配置格式 | 代表文件形态 | 原生支持的在库客户端 | 核心技术特点与局限 |
|---|---|---|---|
| <strong>Clash / Mihomo YAML</strong> | 完整结构化 YAML（含 proxies、proxy-groups、rules、dns） | Clash Verge Rev、Clash Party、Clash Nyanpasu、FlClash、Clash Mi、Clash Meta for Android、Stash（部分扩展需核对）、OpenClash、Nikki | 机场生态最普及，一套文件自带节点列表、测速策略组与分流规则；缺点是旧版 Clash 无法解析 Mihomo 新字段 |
| <strong>sing-box JSON</strong> | 严格 JSON（inbounds、outbounds、route、dns、experimental） | sing-box for Android/iOS/macOS/Desktop、HomeProxy、Karing、Hiddify、v2rayN（sing-box 核） | 结构清晰、与 `.srs` 二进制规则集配合内存占用极低；缺点是中文机场原生直出比例仍低于 Clash YAML，手写门槛较高 |
| <strong>通用节点 URI / Base64 列表</strong> | Base64 编码的多行 `vless://`、`ss://`、`trojan://`、`hy2://` 链接 | v2rayN、v2rayNG、Shadowrocket、Streisand、OneClick、Hiddify、Karing、PassWall2、v2rayA | 只包含服务器节点信息，不附带复杂分流规则，因此不同客户端需各自加载独立的路由规则文件（如 geosite/geoip） |
| <strong>Apple 专用 `.conf` 配置</strong> | INI 风格分段文本（General、Proxy、Proxy Group、Rule、MITM） | Surge 5、Surge Mac、Quantumult X（自有语法）、Shadowrocket（支持精简版） | 支持高度灵活的脚本改写、HTTP 请求重写与策略诊断；但各家语法细节互不完全通用，迁移时不可盲目互相粘贴 |

理解这四套格式边界后，你在机场面板选择导入方式时就有了明确准则：桌面与软路由优先选原生 Clash（Mihomo）订阅或原生 sing-box 订阅；iOS 端 [Shadowrocket](/clients/shadowrocket/) 可直接接收通用 Base64 订阅或专属小火箭链接，而 [Stash](/clients/stash/) 则可直接复用 Clash YAML；如果需要在 [v2rayN](/clients/v2rayn/) 或 [v2rayNG](/clients/v2rayng/) 中使用，直接复制通用节点订阅即可，无需再走一层 Clash 转换。

---

## 五、代理接管机制精解：系统代理、TUN 虚拟网卡与路由器透明代理

选对客户端与内核之后，决定日常使用是否“无感顺滑”的第二大核心技术变量，是<strong>流量接管模式</strong>。绝大多数“浏览器能上 Google 但终端 `git clone` 超时”、“开了代理但 Steam 联机掉线”或“打开梯子后公司内网 OA 和 AirDrop 全部失灵”的问题，根源都在没有正确理解三种流量接管机制的边界。

| 维度 | 系统代理（HTTP / SOCKS5 System Proxy） | 虚拟网卡模式（TUN / utun / Wintun） | 路由器透明代理（OpenWrt TProxy / Redirect / TUN） |
|---|---|---|---|
| <strong>工作网络层级</strong> | 应用层（L7，依赖软件读取系统设置） | 网络层（L3，接管系统路由表与 IP 数据包） | 网关层（局域网所有设备出站流量统一路由） |
| <strong>生效覆盖范围</strong> | 浏览器、部分遵守系统代理的桌面软件 | 几乎全部软件、终端 CLI、游戏、开发工具、部分虚拟机 | 局域网全部手机、电脑、电视、Switch、PS5、Apple TV |
| <strong>系统权限要求</strong> | 无需管理员权限，开箱即用 | Windows 需服务模式/管理员；macOS 需 Helper 或 Network Extension | 需要 OpenWrt / ImmortalWrt 路由权限与防火墙规则配置 |
| <strong>UDP 与游戏支持</strong> | 多数应用不走 HTTP 代理的 UDP，游戏支持极差 | 完整接管 TCP 与 UDP（配合 FullCone 节点可稳定联机） | 完整接管局域网 TCP/UDP，主机游戏加速体验最佳 |
| <strong>DNS 与防泄漏机制</strong> | 浏览器将域名交给代理端口远程解析，但终端易本地直查泄漏 | 强制劫持 53 端口 DNS 查询，常配合 Fake-IP 彻底防止 DNS 泄漏 | 网关统一接管局域网 DNS，需正确衔接 dnsmasq 与内核 DNS |
| <strong>常见副作用与冲突</strong> | 不干扰企业 VPN 或内网，但终端/CLI 需要额外配环境变量 | 易与企业 VPN、Tailscale、网游加速器、AirDrop 产生路由冲突 | 单点故障影响全屋上网，低性能硬路由易出现内存不足或 CPU 满载 |
| <strong>典型推荐场景</strong> | 仅日常网页浏览、笔记本追求极致省电、需频繁连公司内网 VPN | 开发者终端/AI IDE、Steam 联机、UWP 应用、追求全机无感分流 | 家庭多设备共享、无客户端能力的流媒体盒子与游戏主机 |

### Fake-IP 与 Redir-Host（Real-IP）的实用取舍

在开启 TUN 或路由器透明代理时，你一定会遇到 `enhanced-mode: fake-ip` 与 `redir-host` 两个选项。简单说，**Fake-IP** 在应用程序发起 DNS 查询的瞬间，立刻返回一个处于保留网段（默认 `198.18.0.1/16`）的虚拟 IP，省去了等待上游 DNS 往返解析的数十毫秒延迟，并且客户端内核在收到发往该虚拟 IP 的连接时已经精确知道对应域名，分流命中率最高、响应最快。它的唯一副作用是：某些依赖真实 IP 做连通性检测或本地局域网发现的程序（如部分企业 VPN、校园网认证页、iCloud/AirDrop/NTP 时间同步、局域网 NAS 域名、Tailscale 内网域名）收到 `198.18.x.x` 假地址后会异常。解决方法并非放弃 Fake-IP，而是维护一份干净的 `fake-ip-filter` 白名单，让这些特殊域名回落返回真实 IP。完整配置与防泄漏实测方法可参阅 [TUN 模式与规则分流深度教程](/guides/tun-and-rules/) 以及 [DNS 泄漏防护实战指南](/guides/dns-leak-prevention/)。

---

## 六、开放通用订阅与专属闭源客户端：34 家机场品牌兼容性全景核查

选代理客户端最容易犯的顺序错误，是“先在电脑和软路由上花一下午配好了 Clash Verge Rev 和 OpenClash，买完机场才发现对方根本不提供订阅链接”。本站对数据库内 **34 家机场品牌** 的客户端与订阅开放策略进行了逐条核查，结果显示整个行业清晰地分化为三大阵营：<strong>双轨兼容型、开放第三方订阅型、以及纯专属闭源限制型</strong>。

### 1. 双轨兼容型（同时提供自研客户端与第三方通用订阅）

这类服务商既照顾到零基础用户“下载即登录”的省心体验，又保留了对 Clash（Mihomo）、Shadowrocket 等开源/通用客户端的开放支持，是全平台与进阶用户容错率最高的选择。

- <strong>唯一商业主推双轨样本——光速云：</strong> [光速云](/brands/guangsuyun/) 是本站唯一商业主推品牌（特此透明披露商业合作关系，以下仅作双轨客户端兼容与计费结构样本核对，不代表对任意宽带的长期速率保证）。根据数据库记录，光速云自 2020 年运营，线路标注 IEPL、企业级内网专线及部分套餐 IPLC，协议采用 VLESS，使用方式明确覆盖<strong>自研客户端以及 Clash、Shadowrocket 第三方订阅</strong>（具体系统与套餐权限仍建议下单前在面板核实）。其四档基线方案完整覆盖了从月付试水到不限时灾备的典型周期：极速版 25 元/月 168GB/月（新人优惠码 `AMM`，详见 [光速云套餐与优惠码专页](/brands/guangsuyun/plans-coupon/)）、轻量版 99 元/年 69GB/月（年付总价 99 元，折合 8.25 元/月，不打折）、致敬斯诺克 147 永久套餐 147 元/次 247GB 总流量（一次性总量不过期，不打折）以及 680 元/月 500GB/月的独立定制版。如果你打算用 Clash Verge Rev、Clash Party 或 Shadowrocket 配合光速云配置本地分流，可直接对照实操手册 [光速云 Clash 与多端配置指南](/brands/guangsuyun/clash-setup/)。
- <strong>其他标注具备双轨资料的品牌：</strong> 数据库中 [大佬云](/brands/dalaoyun/)、[速界](/brands/speedworld/)、[光年梯](/brands/guangnianti/)、[极连云](/brands/jilianyun/)、[闪电鼠](/brands/shandianshu/)、[云界线](/brands/yunjiexian/)、[榴莲云](/brands/liulianyun/)、[神行加速](/brands/shenxing/)、[环球梯](/brands/huanqiuti/) 与 [梯子云](/brands/tiziyun/) 均在原始资料中记载了“自研客户端与第三方订阅”特征，但多数未细列具体兼容软件清单，建议首单只选月付并先在面板确认是否提供标准 Mihomo/Clash 订阅地址。

### 2. 开放第三方订阅型（直接面向 Clash / Shadowrocket 等通用客户端）

这类品牌不强绑专属外壳，直接通过订阅链接接入用户偏好的客户端：

- [小明 Cloud](/brands/xiaoming-cloud/) 资料明确列出支持 Clash、Shadowrocket 第三方订阅，协议标注 VLESS；
- [星岛梦](/brands/xingdaomeng/) 资料标注不限设备且含 Clash 支持记录，具体同时在线与订阅权限需在面板核对；
- [可信云](/brands/kexinyun/) 资料列出第三方客户端支持与 VLESS 协议，具体软件名单未细列。

### 3. 专属客户端受限型与订阅口径未确认型（Clash 与软路由用户务必提前核查）

如果你计划使用 Clash Verge Rev、v2rayN、Shadowrocket、Stash 或 OpenWrt 软路由，以下数据库的核查红线必须在付款前反复确认：

| 限制类别 | 涉及数据库收录品牌 | 客户端与订阅真实核查结论 | 购买前避坑建议 |
|---|---|---|---|
| <strong>明确无通用订阅链接（纯专属客户端）</strong> | [隐形人](/brands/invisible/)、[灵猫网络](/brands/civetnet/)、[闪跃](/brands/flashleap/)、[全球云](/brands/globalcloud/)、[SOGO云](/brands/sogoyun/) | 原文明确仅支持专属客户端下载登录，不提供通用第三方订阅链接（SOGO云虽列四大系统及主流软路由支持，但正文仍注明不提供订阅） | 软路由透明代理、Surge/Stash/Shadowrocket 与 Clash 玩家切勿误购 |
| <strong>专属端为主，第三方订阅受限或未明确</strong> | [飞猫云](/brands/flycat/)、[快狸](/brands/kuaili/) | 飞猫云主打专属客户端登录，第三方订阅政策未明确且不默认兼容 Clash；快狸主打自研客户端，Clash 与 Shadowrocket 仅限一次性订阅且当前数据库无对应一次性价表 | 切忌默认买飞猫云或快狸月付/年付去导入 Clash，下单前先问清客服 |
| <strong>资料存在历史口径冲突</strong> | [无忧链接](/brands/worryfree/)、[Firefly](/brands/firefly/)、[二猫云](/brands/ermaoyun/) | 详细正文或定制端说明与旧汇总中的“不限客户端/第三方订阅”描述不一致 | 务必以注册后官方用户面板的实际“一键订阅”按钮显示为准 |
| <strong>未明确列出具体兼容软件名单</strong> | [暮光加速](/brands/twilight/)、[微风网络](/brands/breezenet/)、[U1S1](/brands/u1s1/)、[唯兔云](/brands/weitu/)、[一翻云](/brands/yifanyun/)、[Roxi](/brands/roxi/) | 资料多只宣称全平台或多设备在线，未统一确认通用 Clash/Shadowrocket 订阅开放条款 | 切勿凭“支持 Windows/macOS/iOS”宣传语自动推断支持 Clash YAML |

---

## 七、官方下载核验、架构选包与防钓鱼安全清单

代理客户端运行在操作系统网络栈的咽喉位置，一旦被植入恶意代码，攻击者不仅可以直接窥探你的明文流量、劫持 DNS，还能瞬间窃取加密钱包助记词、交易所会话令牌和 SSH 密钥。过去两年中文互联网发生的代理软件安全事件中，超过九成并非官方开源代码本身有后门，而是用户从<strong>搜索引擎竞价广告、百度贴吧/知乎引流网盘、冒牌中文官网域名</strong>下载了被二次打包的钓鱼安装器。

请把以下五步安全核验清单固化为你每次安装或升级代理客户端前的标准动作：

1. <strong>第一步：死守唯一官方发行源，彻底拉黑中文仿冒官网。</strong> 开源客户端一律只从官方 GitHub 仓库的 `Releases` 页面或项目官方文档指向的发布页获取——例如 Clash Verge Rev 认准 `github.com/clash-verge-rev/clash-verge-rev`，v2rayN 认准 `github.com/2dust/v2rayN`，Clash Party 认准 `github.com/mihomo-party-org/clash-party`，sing-box 家族认准 `sing-box.sagernet.org/clients/`。凡是域名类似 `clashverge-cn.com`、`clashforwindows-download.net`、`v2rayn-official.org` 且页面堆满机场广告的中文站点，一律按高危钓鱼站处理。
2. <strong>第二步：核对 App Store 与 Google Play 的包名与开发者实体。</strong> iOS/iPadOS 端仅通过非国区官方 App Store 安装，并逐一核对应用 ID（如 Shadowrocket 为 `id932747118`、Stash 为 `id1596063349`、Quantumult X 为 `id1443988620`、Surge 5 为 `id1442620678`、Streisand 为 `id6450534064`），切勿安装任何名称相近的仿冒山寨工具，也不要使用来源不明的共享 Apple ID 登录 iCloud（只允许在 App Store 单独登录且用完即退，更推荐自建独立美区账号）。Android 端若从 GitHub 下载，核对官方包名（如 Clash Meta for Android 为 `com.github.metacubex.clash.meta`），并牢记 [NekoBox for Android](/clients/nekobox-android/) Google Play 同名包存在第三方控制警示。
3. <strong>第三步：精准匹配 CPU 架构，拒绝盲目下载第一个文件。</strong> Windows 主流电脑选 `x64`（`amd64`），高通骁龙笔记本选 `arm64`；Apple Silicon（M1/M2/M3/M4）Mac 必须选 `aarch64` 或 `arm64`，旧款 Intel Mac 选 `x64` 或 `x86_64`；主流安卓手机选 `arm64-v8a`（切勿装错成 `armeabi-v7a` 或 `x86_64`）；OpenWrt 软路由必须先通过 `uname -m` 确认是 `x86_64`、`aarch64` 还是 `mipsel` 再下载对应 `.ipk` 或 `.apk` 软件包。
4. <strong>第四步：核对校验和后再处理杀软误报或 Gatekeeper 拦截。</strong> 如果官方 Release 提供了 `SHA256SUMS` 或校验值文件，在 Windows PowerShell 运行 `Get-FileHash 文件名 -Algorithm SHA256`、在 macOS/Linux 运行 `shasum -a 256 文件名` 比对一致后，再按官方说明处理 Windows Defender 白名单或 macOS 隐私与安全性放行。<strong>切忌在未核实来源的前提下直接关闭实时防护或对陌生 DMG 执行解除隔离命令。</strong>
5. <strong>第五步：定期复核仓库迁移与归档公告。</strong> 开源代理生态变动迅速，例如 Mihomo Party 更名为 [Clash Party](/clients/clash-party/)、[FlClash](/clients/flclash/) 发生组织仓库跳转、[NekoBox for Android](/clients/nekobox-android/) 于 2026-11-21 归档。每次大版本更新前，花 30 秒看一眼官方仓库 README 与最近三个月的 Release 备注，能避开绝大多数供应链风险。

---

## 八、六类典型用户的全平台客户端组合方案（Client Stack）

面对 28 款软件，最省时间的选型方式不是逐一试用，而是直接对号入座你的真实使用画像。以下六套客户端组合均经过跨设备订阅兼容与日常维护成本权衡，可直接照搬落地：

### 组合一：零基础新手与学生党极简组合（最省心、低折腾）

- <strong>核心目标：</strong> 10 分钟内完成电脑与手机联网，不折腾复杂脚本，能够稳定查文献、逛 GitHub、用日常 AI 问答与看 1080P/4K 视频。
- <strong>推荐组合：</strong> Windows / macOS 使用 [Clash Verge Rev](/clients/clash-verge-rev/)；Android 使用 [Clash Meta for Android](/clients/clash-meta-for-android/) 或 [Karing](/clients/karing/)；iPhone 预算充足直接买断 [Shadowrocket](/clients/shadowrocket/)，暂时不想付费可先用免费轻量的 [Streisand](/clients/streisand/) 或 [Karing](/clients/karing/)。
- <strong>订阅搭配建议：</strong> 如果希望先一键体验又不丧失后期转 Clash 的自由，可选双轨机场（例如唯一商业主推样本 [光速云](/brands/guangsuyun/) 的轻量版 99 元/年 69GB/月，月均消耗低于 60GB 足够覆盖学术与日常办公）；首次测试新品牌则一律先从 20–25 元月付起步。配套上手路径可看 [新手第一次配置梯子完整教程](/guides/beginner-onboarding/)。

### 组合二：程序员、AI 重度办公与终端开发者组合（全栈代理无死角）

- <strong>核心目标：</strong> 同时满足浏览器、Cursor / VS Code、Claude Code / Gemini CLI、Git、Homebrew、Docker、WSL2、Python/Node 包管理器稳定走代理，并且按地区精准锁定 ChatGPT / Claude / Gemini 节点，避免频繁跨区跳变触发风控。
- <strong>推荐组合：</strong> Windows 11 主力 [Clash Verge Rev](/clients/clash-verge-rev/)（开启服务模式 TUN + 本地 Merge 规则，详见 [Windows 专题](/clients/platform-windows/)），备用 [v2rayN](/clients/v2rayn/) 管理自建测试节点；macOS 主力 [Clash Verge Rev](/clients/clash-verge-rev/) 或预算充裕直接上 [Surge Mac](/clients/surge-mac/)（含完善请求抓包与策略诊断，详见 [macOS 专题](/clients/platform-macos/)）；Linux 开发机或无头服务器部署 [v2rayA](/clients/v2raya/) 或 [sing-box for Desktop](/clients/sing-box-desktop/)。
- <strong>规则核心要点：</strong> 务必为 OpenAI、Anthropic、Google Gemini 分别建立固定地区策略组（优先新加坡、日本或美国纯净节点），同时把局域网网段、Docker 内部镜像源和 Tailscale 放进 `fake-ip-filter` 与直连白名单。完整规则模板见 [AI 办公与 ChatGPT/Claude 分流规则实战](/guides/ai-routing-rules/)。

### 组合三：苹果全家桶生态用户组合（Mac + iPhone + iPad + Apple TV）

- <strong>核心目标：</strong> 多台苹果设备共享一致的规则体验，极低电池消耗，且绝不能破坏 AirDrop、隔空播放、通用剪贴板、Apple Watch 解锁与 iCloud 同步。
- <strong>推荐组合：</strong> Clash 订阅习惯者首选 iOS/iPadOS/tvOS 端 [Stash](/clients/stash/) 搭配 Mac 端 [Clash Verge Rev](/clients/clash-verge-rev/)（或同生态 Stash）；追求全苹果生态最高抓包调试与 Ponte 远程回家能力的专业玩家，则选择 [Surge Mac](/clients/surge-mac/) + [Surge 5](/clients/surge-ios/) 黄金搭档；偏好开源原生 sing-box 生态的极客可选 [sing-box for macOS](/clients/sing-box-macos/) + [sing-box for iOS](/clients/sing-box-ios/)。

### 组合四：Android + Windows 跨端界面统一组合

- <strong>核心目标：</strong> 电脑端和安卓手机保持高度一致的界面逻辑、策略组视图和路由习惯，减少多端学习成本。
- <strong>推荐组合：</strong> 走 Mihomo 路线可选 [Clash Mi](/clients/clash-mi/)（Windows + Android 同源界面，或核验迁移仓后的 [FlClash](/clients/flclash/) 搭配 [Clash Party](/clients/clash-party/)）；走 sing-box 路线首选 [Karing](/clients/karing/) 全端通吃，一份多订阅规则结构直接复用到 Windows、Android 乃至 iOS/macOS。

### 组合五：家庭多设备与 OpenWrt 软路由透明代理组合

- <strong>核心目标：</strong> 客厅 Apple TV 看 Netflix/Disney+/YouTube 4K、Switch/PS5 联机加速、全家电脑手机连上 Wi-Fi 即自动分流，不消耗移动设备电量。
- <strong>推荐组合：</strong> OpenWrt 24.10+ 且基于 `firewall4` 的现代软路由首选轻量高效的 [Nikki](/clients/nikki/)；使用老版本 OpenWrt 或习惯图形面板功能最全的选 [OpenClash](/clients/openclash/)；采用 ImmortalWrt ARM64/AMD64 固件且偏好 sing-box 的首选 [HomeProxy](/clients/homeproxy/)；习惯单节点策略和分设备访问控制的选 [PassWall2](/clients/passwall2/)。手机外出脱离家庭 Wi-Fi 后，自动切换回 [Shadowrocket](/clients/shadowrocket/) 或 [Clash Meta for Android](/clients/clash-meta-for-android/)。详细旁路由与主路由接线方案见 [OpenWrt 软路由透明代理部署指南](/guides/router-openwrt-proxy/)。

### 组合六：多机场双活灾备与自建混合高可用组合

- <strong>核心目标：</strong> 跨境电商、远程外企会议或高频交易等“绝不能断网”的场景，同时接入主力月付专线与一次性不限时备用，甚至混合自建 VPS 节点，实现秒级故障自动切换。
- <strong>推荐组合：</strong> 桌面端用 [Clash Verge Rev](/clients/clash-verge-rev/) 或 [Clash Nyanpasu](/clients/clash-nyanpasu/) 的 `proxy-providers`（多订阅节点集聚合）+ `fallback`（故障转移策略组），或用 [Karing](/clients/karing/) 原生多订阅聚合；需要手工拼接链式代理（前置专线机场 + 落地自建原生住宅 IP）时，使用 Mihomo 的 `dialer-proxy` 字段或 [v2rayN](/clients/v2rayn/) 的出站路由链。在订阅组合上，典型稳健做法是“一家主力月付（如 25 元/168GB 档位）+ 一家不同架构的一次性不限时流量包（例如 [光速云](/brands/guangsuyun/) 致敬斯诺克 147 永久套餐 147 元/247GB 作为低频灾备）”双活冗余。

---

## 九、跨客户端配置迁移、订阅安全管理与长期维护守则

把客户端装上并连上网只是第一步，真正拉开“三天一修”和“半年不用管”差距的是后续的配置工程管理。无论你最终选择哪一平台的哪款软件，都建议遵守以下四条长期维护守则：

1. <strong>永远将“远端订阅”与“本地自定义规则”解耦。</strong> 千万不要直接去手动修改机场下载下来的原始 YAML 文件——因为只要触发一次订阅自动更新，你的所有手动修改都会被瞬间覆盖。在 [Clash Verge Rev](/clients/clash-verge-rev/)、[Clash Party](/clients/clash-party/) 与 [Clash Nyanpasu](/clients/clash-nyanpasu/) 中，务必使用官方内置的“全局覆写（Merge / Script）”机制，把你的 AI 专用规则、内网直连、`fake-ip-filter` 和自定义 DNS 单独保存为本地覆写脚本。这样既能每周自动同步机场新增节点，又能永久锁定自己的分流逻辑。详细写法可直接套用 [Clash 订阅导入与本地覆写配置教程](/guides/clash-subscription/)。
2. <strong>从停更软件迁移时，只需要迁移“原始订阅链接”与“自建覆写清单”。</strong> 很多老用户从 Clash for Windows 或原版 ClashX 迁移时，喜欢把旧软件整个配置目录直接复制进新客户端，结果把过时的 DNS 参数、冲突端口设置和失效的 GeoIP 数据库一并带了进去，引发莫名其妙的启动失败。正确做法是：只从机场面板复制最新的订阅链接导入新客户端，单独核对并重新写入你需要的自定义直连/代理规则。
3. <strong>给重要客户端开启可控更新，但升级前先留备份。</strong> 代理内核和客户端界面的迭代速度很快，偶尔会出现新版本在特定系统版本下引入 TUN 回归缺陷的情况。升级大版本或手动替换 Mihomo / sing-box 内核二进制前，先导出当前可用的配置文件与覆写脚本备份；一旦新版本异常，可在两分钟内回退到上一个稳定 Release。
4. <strong>多端配置同步只同步“规则与覆写”，切忌裸传明文订阅令牌。</strong> 很多跨 Windows、macOS、Android 与 iOS 的重度用户希望一处修改 AI 分流规则、四端同时生效。稳妥的工程做法是将自定义 `rule-providers` 规则文本或本地覆写脚本托管在私有 Git 仓库、可信 WebDAV（部分客户端如 Clash Verge Rev、Clash Party、Karing 原生支持加密 WebDAV 备份）或 Apple 生态的 iCloud Drive（如 Stash、Surge 均支持 iCloud 配置同步）中；切勿把包含真实机场订阅 token 的完整配置文件推送到任何公开 GitHub 仓库或公开 Gist，因为互联网存在大量自动化爬虫专门扫描公开仓库中的机场订阅链接并瞬间耗尽你的套餐流量。
5. <strong>建立分层排障思维，不再盲目重装软件。</strong> 当出现断网或变慢时，按“本地软件启动与端口监听 -> 订阅更新与节点握手 -> DNS 解析与 TUN 路由 -> 远端线路与目标风控”四层顺序逐段定位，效率远高于卸载重装十次。遇到具体故障时，可直接按症状进入对应排障手册：[客户端启动与端口冲突排障](/troubleshooting/client-startup/)、[订阅导入与更新失败排障](/troubleshooting/subscription-failed/)、[DNS 污染与 TUN 断网排障](/troubleshooting/dns-tun/)、[节点全红超时排障](/troubleshooting/node-timeout/) 以及 [晚高峰限速与掉速排查](/troubleshooting/speed-drop/)，也可搭配 [09 号客户端兼容性查询工具](/tools/) 快速核对设备与协议匹配度。
