---
title: Clash 梯子推荐与订阅兼容性技术全解（2026–2027）
seoTitle: Clash 梯子推荐与订阅兼容指南（2026–2027）：Mihomo内核、YAML分流、TUN与34家机场审计
description: clash梯子王 Clash 专题支柱页：全面解析 2026–2027 Clash 梯子选购标准、原版 Clash 停更后的 Mihomo 与 sing-box 架构对比、全站 34 家机场第三方订阅兼容性真实审计、生产级五组分流与双活容灾 YAML 模板、TUN 与系统代理原理及六大操作系统 28 款客户端配置全指南。
schemaType: TechArticle
categoryLabel: Clash 支柱 · 技术与选型
dataStatus: 统一数据库 + 28款客户端档案
reviewedAt: '2026-12-17'
datePublished: '2026-12-17'
dateModified: '2026-12-17'
sourceRef: 客户端知识库 V2.0；全站 34 家品牌数据库；24 张原始实测截图档案
breadcrumbLabel: Clash 梯子推荐
faqItems:
  - q: 2026–2027 年还能继续用老版 Clash for Windows 或 ClashX 吗？
    a: 强烈不建议继续使用。原版 Clash 核心、Clash for Windows 与原版 ClashX 均已停止维护，无法解析如今机场广泛采用的 VLESS、REALITY、Hysteria 2、AnyTLS 与 Shadowsocks-2022 协议，同时存在历史安全漏洞且不再获得补丁。桌面端应迁移至基于 Mihomo 内核的 Clash Verge Rev、Clash Party 或 Clash Nyanpasu。
  - q: 怎么判断一家机场是不是真正的 Clash 梯子？
    a: 核心核查四点：第一，后台是否直接提供标准 Clash 或 Mihomo YAML 订阅链接，允许导出给第三方客户端而非绑定单一闭源软件；第二，下发节点协议是否与新版 Mihomo 内核原生兼容；第三，节点地区命名是否规范、适合正则表达式自动分组；第四，是否无需把私人订阅交给陌生在线转换站即可直接导入刷新。
  - q: 为什么有些机场的订阅导入 Clash 后全部节点报错或无法连接？
    a: 最常见原因有四个：一是客户端仍停留在已归档的旧版原版 Clash 内核，遇到机场下发的 VLESS、Hysteria 2 或 AnyTLS 字段直接解析失败；二是复制错了格式，把通用 Base64 或 sing-box JSON 链接当成 Clash YAML 导入；三是设备本地系统时间误差超过 60 秒导致 TLS 握手失败；四是系统代理、旧 VPN 或防火墙拦截了订阅拉取请求。
  - q: 光速云支持 Clash Verge Rev 和 Shadowrocket 第三方订阅吗？
    a: 根据本站收录的品牌资料，光速云同时提供自研客户端与 Clash、Shadowrocket 等第三方订阅导入。结合 2026-08-19 实测截图中出现的 Shadowsocks、VLESS 与 AnyTLS 协议，建议桌面端使用内置新版 Mihomo 内核的 Clash Verge Rev 或 Clash Party，移动端使用 Shadowrocket、Stash 或 Clash Meta for Android。
  - q: 飞猫云、快狸、灵猫网络、隐形人等品牌为什么在 Clash 兼容性核查中需要特别注意？
    a: 因为全站数据库核查显示它们存在明确的客户端限制：飞猫云主打专属客户端下载登录且不默认兼容 Clash；快狸资料明确注明 Clash 与 Shadowrocket 仅限一次性订阅，月付不支持且当前无一次性价表；隐形人、灵猫网络、闪跃、全球云与 SOGO云的原文均注明专属客户端且不提供订阅链接。依赖 Clash 或软路由的用户下单前必须先核实。
  - q: Mihomo（Clash Meta）内核与 sing-box 内核有什么本质区别，普通用户怎么选？
    a: 两者都全面支持 VLESS、Hysteria 2、TUIC、Shadowsocks-2022 等现代协议。Mihomo 向下兼容经典 Clash YAML 生态，规则覆写、策略组语法与国内机场订阅对接最成熟，桌面与 OpenClash 用户上手成本最低；sing-box 采用纯 JSON 结构、内存占用更低，在 Hiddify、Karing、SFI、SFA 与 HomeProxy 等新一代跨平台客户端中表现优异。
  - q: Clash 里的规则模式（Rule）和全局模式（Global）应该怎么选？
    a: 日常 99% 的场景都应坚持规则模式（Rule）。规则模式会自动让国内站点、微信、支付宝、网银与局域网走直连（DIRECT），仅将海外站点、AI 工具与流媒体通过代理节点转发；全局模式不仅拖慢国内访问，还会让国内视频、网盘和系统更新迅速刷光月度流量，甚至触发银行或国内软件的风控提示。
  - q: 桌面端开启系统代理和开启 TUN 虚拟网卡有什么区别，什么时候必须开 TUN？
    a: 系统代理只在应用层设置 HTTP/SOCKS5 端口，浏览器会自动读取，但 Git、curl、Python pip、npm、Docker、部分 IDE 插件与 UDP 语音客户端往往无视系统代理。TUN 模式会在操作系统内核创建虚拟网卡，接管三层 IP 与四层 TCP/UDP 流量。凡是遇到浏览器能上外网但命令行终端不通，就应开启服务模式加 TUN。
  - q: 使用 Mihomo 的 Fake-IP 模式时，为什么企业内网 VPN、网游或 NAS 会出现连接异常？
    a: 因为 Fake-IP 会为未命中的域名立即返回 198.18.0.0/16 保留网段的虚拟 IP，企业内网域名、部分网游反作弊校验、STUN 打洞或局域网 mDNS 发现机制在收到虚拟 IP 后可能判定网络环境异常。把对应内网后缀、Windows 连通性探测域名、Apple 推送域名及游戏校验域名加入 fake-ip-filter 即可彻底解决。
  - q: 如何用 Clash 的 proxy-providers 把主力机场和备用一次性流量包合并为自动双活配置？
    a: 在 Mihomo 覆写配置中分别定义主力月付与备用一次性包两个 proxy-providers，将两者各自通过正则筛出高速测速组，再放进同一个 type 为 fallback 的主代理组中（主力排第一、备用排第二）。日常流量百分百走主力月付，只有主力健康检查连续超时时才会自动切换至备用包，故障恢复后自动切回。
  - q: 把机场订阅链接粘贴到第三方在线订阅转换网站有什么安全隐患？
    a: 你的订阅链接通常附带唯一账户 Token，等同于明文密码。陌生第三方在线转换后端可能记录并留存你的订阅 URL，轻则导致流量被盗刷、出口 IP 异常触发风控，重则导致账号被封禁。现代 Clash Verge Rev、Clash Party 与 Stash 均内置本地覆写（Merge 与 Script）功能，完全无需将订阅交给任何外部网站转换。
---

# Clash 梯子推荐与订阅兼容性技术全解（2026–2027）

## 核心结论：2026–2027 年合格的“Clash 梯子”四项工程标准（Answer-First）

中文搜索中高频出现的“Clash 梯子”“Clash 机场推荐”，本质上包含两个完全独立、绝不能混为一谈的实体：<strong>第一是运行在你设备上的开源或商业代理客户端软件</strong>（如今已从已归档的原版 Clash 全面演进为 <strong>Mihomo / Clash Meta</strong> 与 <strong>sing-box</strong> 双核生态）；<strong>第二是提供跨境节点与标准 Clash YAML 订阅链接的网络服务商（机场）</strong>。本站不冒充任何 Clash 官方项目，也不分发未经核验的第三方魔改安装包，所有客户端入口均指向经核对的官方开源仓库或应用商店页面。

2026–2027 年选购真正兼容 Clash 生态的机场订阅，核心不是寻找一个“名字里带 Clash 的站点”，而是严格检验以下四项工程兼容性标准：

1. <strong>真正开放第三方标准订阅链接：</strong> 服务商允许用户直接导出标准 Clash / Mihomo YAML 订阅链接，自由导入 Clash Verge Rev、Clash Party、Stash、Shadowrocket、Clash Meta for Android 或 OpenWrt 软路由的 OpenClash/Nikki，而不强制绑定闭源专属 App。
2. <strong>下发协议与现代 Mihomo 内核原生对齐：</strong> 节点协议透明声明（主流为 VLESS Vision/REALITY、Shadowsocks/SS-2022、Trojan、Hysteria 2 或 AnyTLS），能够被新版 Mihomo 内核开箱解析，不需要把私人订阅交给陌生第三方在线转换网站做二次转换。
3. <strong>节点地区命名规范、支持正则自动策略分流：</strong> 节点名包含清晰的地区与线路标识（如香港、台湾、日本、新加坡、美国），便于本地覆写配置通过正则表达式自动拆分为低延迟日常组、OpenAI/Claude 稳定组、Gemini 定向组与流媒体解锁组。
4. <strong>计费口径透明、具备实测或月付试水门槛：</strong> 优先核查资料库中套餐梯度完整、留存原始实测截图并支持 15–27 元月付试水的品牌，先在本地宽带与目标客户端上跑通 14 天，再决定是否长期续费或搭配一次性备用包。

下方首先提供“支持 Clash / 第三方订阅的机场筛选榜”与“28 款全平台客户端速查矩阵”两大交互工作台，随后通过页内目录系统展开内核演进、全站 34 家机场订阅审计、可直接复制的生产级 Mihomo YAML 模板、TUN 原理及六大操作系统配置实战。

## 支持 Clash / 第三方订阅的机场筛选榜

下方工作台自动从全站 34 家品牌数据库中筛出资料标注含 Clash 或第三方订阅相关记录的服务商（商业主推 [光速云](/brands/guangsuyun/) 居首，你可以按已知月付/年付起步价或档位数重排，并务必结合下文第五章的“逐家兼容性审计表”核对是否存在口径冲突）：

<RankingDirectory initial-filter="clash" />

## 全平台 Clash / Mihomo 生态客户端速查矩阵

下方矩阵直接联动本站 28 款客户端档案数据库，默认筛出 Clash / Mihomo 规则生态软件（你也可以点击顶部平台标签或取消勾选查看全部 28 款涵盖 sing-box 与 Xray 生态的客户端）：

<ClientMatrix :only-clash="true" />

<InPageToc />

## 底层内核演进全解：已归档原版 Clash vs Mihomo（Clash Meta）vs sing-box

很多新手在搜索引擎中输入“Clash 下载”时，依然会被大量过时搬运站引向早已停更的 Clash for Windows（CFW）或原版 ClashX，结果不仅在导入现代机场订阅时满屏报错，还可能误下被植入木马的仿冒安装程序。理清 2026–2027 年代理软件的“内核层（Core）”与“界面层（GUI）”分工，能一次性解决八成以上的兼容性与安全问题。

在代理软件工程架构中，<strong>图形界面（GUI）只是一层壳</strong>，负责展示节点延迟、流量进度条和开关按钮；真正负责加密握手、DNS 解析、规则匹配与 TUN 虚拟网卡转发的是底层<strong>代理内核（Core）</strong>。自原版 Clash 核心于 2023 年底归档停更后，整个开源代理生态已经完成了向 <strong>Mihomo（原 Clash Meta）</strong> 与 <strong>sing-box</strong> 的全面代际切换：

| 技术对比维度 | 已归档原版 Clash（CFW / 原版 ClashX） | Mihomo（原 Clash Meta） | sing-box |
| :--- | :--- | :--- | :--- |
| 当前维护状态 | 已彻底停止维护与安全更新，严禁新装 | 开源社区高频活跃维护，现代 Clash 事实标准 | 开源社区高频活跃维护，新一代跨平台通用核心 |
| 主流配置文件格式 | 旧版 Clash YAML（字段受限） | 现代 Clash/Mihomo YAML（向下兼容旧版） | 纯 JSON 结构（严格模式校验） |
| 现代协议覆盖能力 | 仅 SS / VMess / Trojan 等旧协议 | 完整支持 VLESS（Vision/REALITY）、Hysteria 2、TUIC、SS-2022、AnyTLS、WireGuard | 完整支持 VLESS（Vision/REALITY）、Hysteria 2、TUIC、SS-2022、AnyTLS、WireGuard |
| 规则集性能架构 | 依赖体积庞大的明文文本规则，内存占用高 | 原生支持 `.mrs` 二进制规则集与 GeoSite/GeoIP，匹配极快 | 原生支持 `.srs` 二进制规则集，启动极快、内存占用极低 |
| 域名嗅探（Sniffer） | 不支持或能力残缺 | 成熟支持 TLS SNI / HTTP Host / QUIC 嗅探，防 IP 直连漏分流 | 成熟支持多协议嗅探，路由管线高度模块化 |
| 代表性客户端矩阵 | Clash for Windows、原版 ClashX（已淘汰） | Clash Verge Rev、Clash Party、Clash Nyanpasu、FlClash、Clash Mi、Clash Meta for Android、OpenClash(Meta)、Nikki | Hiddify、Karing、SFA/SFI/SFM/SFD、HomeProxy |
| 国内机场订阅开箱度 | 极差（导入现代 VLESS/Hy2 订阅直接报错） | <strong>最高</strong>（国内绝大部分开放第三方订阅的机场默认下发 Clash Meta YAML） | 良好（部分机场已直接下发 sing-box JSON，Karing 亦支持解析 Clash 规则） |

### 为什么老版 Clash 客户端绝对不能继续凑合用？

从本站 24 张原始实测截图的协议统计即可直观看出原因：如今包括 [光速云](/brands/guangsuyun/)、[微风网络](/brands/breezenet/)、[无忧链接](/brands/worryfree/)、[快狸](/brands/kuaili/)、[宇宙云](/brands/yuzoucloud/) 在内的大量节点批次已全面采用 <strong>VLESS</strong> 甚至 <strong>AnyTLS</strong> 协议，[一翻云](/brands/yifanyun/) 还引入了 <strong>Hysteria 2</strong>。如果你电脑上依然停留在老版 Clash for Windows 或原版 ClashX，导入这些现代订阅时会出现三种典型灾难：要么整个 YAML 直接报 `unsupported proxy type: vless` 拒绝加载；要么悄悄丢弃所有 VLESS/AnyTLS 节点导致列表里只剩零星几个老节点；要么因缺乏安全补丁暴露在已知历史远程代码执行与配置注入风险之下。如果你当前仍在使用停更旧端，请按本站 [停更旧版 Clash 迁移指南](/clients/deprecated-clash-migration/) 尽快平滑切换。关于两大现代内核更深入的架构比较，可延伸阅读 [Mihomo 与 sing-box 深度技术对比](/knowledge/mihomo-vs-singbox/)。

## 全站 34 家机场 Clash 订阅兼容性真实审计（开放订阅 vs 专属客户端限制）

这是很多代理榜单最不敢如实披露的“深水区”：不少品牌宣传页写着“支持 Windows / macOS / iOS / Android / Linux 全平台”，新手便理所当然地以为它支持导入 Clash Verge Rev 或 OpenClash 软路由，付完款才发现后台根本没有订阅链接，只能下载对方自己打包的闭源客户端登录。

我们逐条核查了本站 34 家品牌数据库中的 `supportsClash`、`hasProprietaryClient`、`protocols`、`clientNotes` 与 `limitsNotes` 原始字段，将全部 34 家品牌划分为四类完全透明的兼容审计层级：

### 第一层级：资料明确支持 Clash / Shadowrocket 第三方订阅（含明确协议与完整多档资料）

| 品牌档案 | 客户端与第三方订阅实录 | 资料协议 / 实测协议 | 兼容性工程建议 |
| :--- | :--- | :--- | :--- |
| [光速云](/brands/guangsuyun/) | 明确同时提供自研客户端与 <strong>Clash、Shadowrocket 第三方订阅导入</strong> | 资料列 VLESS；2026-08-19 实测含 Shadowsocks、VLESS、AnyTLS | 桌面端首选 Clash Verge Rev / Clash Party（Mihomo 内核），iOS 选 Shadowrocket 或 Stash，软路由选 OpenClash(Meta) 或 Nikki |
| [小明 Cloud](/brands/xiaoming-cloud/) | 资料明确列明 <strong>Clash、Shadowrocket 第三方订阅</strong> | VLESS 协议（5–16 元超大流量月付池，无本站实测图） | 适合在 Mihomo `proxy-providers` 中作为非关键大文件补充池隔离使用，下单前注意 365 天 600G/2000G 为全年总额而非每月重置 |

### 第二层级：资料提及支持第三方/通用订阅，但具体兼容软件名单或全档资料仍需下单前核验

这一层级共收录 13 家品牌，它们在原资料中提及开放第三方订阅或通用订阅，但缺少明确列举具体兼容软件名称、或当前仅收录单一入门档资料，建议一律遵循“先买最低月付档验证真实 YAML 下发格式”的原则：
- <strong>具备多档价格表的 3 家：</strong> [星岛梦](/brands/xingdaomeng/)（2020 年档，称不限设备，具体同时在线与第三方订阅条件需在面板核对）、[二猫云](/brands/ermaoyun/)（2023 年档，VLESS，主打定制客户端，具体通用订阅范围需核对）、[Roxi](/brands/roxi/)（VIP 限 3 台 / SVIP 限 5 台同时在线，协议与具体客户端格式未给出）。
- <strong>仅收录入门档基础资料的 10 家：</strong> [大佬云](/brands/dalaoyun/)（VLESS）、[速界](/brands/speedworld/)（VLESS）、[光年梯](/brands/guangnianti/)（VLESS）、[闪电鼠](/brands/shandianshu/)（VLESS）、[云界线](/brands/yunjiexian/)（VLESS）、[榴莲云](/brands/liulianyun/)、[神行加速](/brands/shenxing/)（VLESS）、[环球梯](/brands/huanqiuti/)（VLESS）、[梯子云](/brands/tiziyun/)（VLESS）以及 [可信云](/brands/kexinyun/)（VLESS，资料列第三方客户端支持，软件名单未给）。

### 第三层级：明确存在专属客户端绑定、无订阅链接或资料口径冲突（Clash / 软路由用户高危避坑区）

如果你是重度 Clash、Stash 或 OpenWrt 软路由用户，以下 9 家品牌的限制条件必须逐一睁大眼睛核查，切勿误买：

| 品牌档案 | 数据库实录限制条件（原文核查） | 对 Clash / 软路由用户的实际影响 |
| :--- | :--- | :--- |
| [飞猫云](/brands/flycat/) | 专属客户端下载登录；第三方订阅政策未明确；资料明确警示<strong>不默认兼容 Clash</strong> | 仅适合不想手动配置的新手直接用专属 App，不适合 Clash 覆写与软路由 |
| [快狸](/brands/kuaili/) | 自研客户端；资料明确注明 <strong>Clash 与 Shadowrocket 仅限一次性订阅</strong>，且当前资料库无对应一次性价格表 | 所有月付 50GB–1TB 档与年付档均不可默认按 Clash 订阅购买 |
| [隐形人](/brands/invisible/) | 原文明确<strong>专属客户端，不提供订阅链接</strong>（尽管基础索引曾关联第三方标签，但以原文严格口径为准） | 无法导入 Clash Verge Rev、OpenClash 或 Shadowrocket |
| [灵猫网络](/brands/civetnet/) | 原文明确<strong>专属客户端登录，不提供订阅链接</strong> | 无法导入任何第三方 Clash / sing-box 客户端 |
| [闪跃](/brands/flashleap/) | 原文明确<strong>专属客户端登录，不提供订阅链接</strong> | 无法导入第三方 Clash 客户端或家庭软路由 |
| [全球云](/brands/globalcloud/) | 原文明确<strong>专属客户端，无订阅链接</strong>（虽然协议资料写 Shadowsocks/Trojan，但协议名称不等于开放订阅） | 典型“标了协议却不给订阅”的误区案例，软路由用户勿买 |
| [SOGO云](/brands/sogoyun/) | 自研客户端，虽然宣传列四大系统及主流软路由，但<strong>正文明确注明不提供订阅</strong> | 路由器具体部署方式未知，不可直接假设支持标准 OpenClash 导入 |
| [无忧链接](/brands/worryfree/) | <strong>存在资料口径冲突：</strong> 详细正文标注为专属客户端，旧汇总提及第三方订阅 | 下单前务必先发工单确认当前面板是否开放标准 Mihomo 订阅链接 |
| [Firefly](/brands/firefly/) | <strong>存在资料口径冲突：</strong> 正文注明专属客户端且无订阅，其他宣传称不限客户端 | 同样不可盲赌，必须先向客服核实实际后台权限 |

### 第四层级：全平台宣传或协议已知，但第三方订阅口径未确认（含 4 家历史归档）

- <strong>现行在录 6 家：</strong> [暮光加速](/brands/twilight/)（列五大桌面/移动系统，第三方订阅未确认）、[微风网络](/brands/breezenet/)（50 节点 VLESS 实测，原清单未统一给出兼容客户端名单）、[U1S1](/brands/u1s1/)（称不限设备，客户端与协议未明确）、[唯兔云](/brands/weitu/)（Trojan 协议，具体客户端兼容名单未给出）、[一翻云](/brands/yifanyun/)（VLESS/SS/Hysteria 2，具体订阅格式与客户端清单未给出）、[极连云](/brands/jilianyun/)（列自研与第三方客户端资料，具体软件未明确）。对于这 6 家，如果看重其某档大流量或低价套餐，切记用最低月付档先验证后台实际导出的订阅类型。
- <strong>历史归档 4 家：</strong> [宇宙云](/brands/yuzoucloud/)、[灵动云](/brands/lingdongcloud/)、[浪网](/brands/wavenet/)、[边缘节点](/brands/edgenova/) 当前客户端与在售状态均属历史记录，不纳入现行 Clash 推荐范围。

## 生产级 Mihomo YAML 覆写配置实战：五组精细分流与双机场容灾模板

很多人把机场订阅链接直接粘贴进 Clash 就草草了事，结果每天饱受四个顽疾折磨：一是默认规则粗糙，经常把国内网盘或银行绕道海外耗光流量；二是 `url-test` 把 ChatGPT/Claude/Gemini 塞在同一个自动测速组里，每 5 分钟跨国切换出口 IP 导致 AI 账号频繁跳验证码甚至被降智封号；三是遇到香港节点 OpenAI 标仅 APP、或者某些地区 Gemini 受限（如 [光速云](/brands/guangsuyun/) 2026-08-19 实测中新加坡/马来西亚/土耳其通过 Gemini 而美日港台失败）时，必须手动切全局来回折腾；四是主力机场偶尔维护 15 分钟就全盘断网。

下面提供一套经过生产环境反复打磨的 <strong>Mihomo（Clash Meta）五组精细分流 + 双机场自动容灾（Primary Monthly + Backup One-Time）+ 防污染 DNS 完整覆写模板</strong>。它直接采用 Mihomo 原生 `.mrs` 二进制规则集与 `proxy-providers`，内存占用极低，你可以直接在 [Clash Verge Rev](/clients/clash-verge-rev/)、[Clash Party](/clients/clash-party/)、[Stash](/clients/stash/) 或 OpenWrt [OpenClash](/clients/openclash/) 中使用。

### 模板一：五组策略分流与双机场容灾完整配置（可直接复用）

```yaml
mixed-port: 7897
allow-lan: false
mode: rule
log-level: warning
ipv6: false
unified-delay: true
tcp-concurrent: true
find-process-mode: strict
global-client-fingerprint: chrome

geodata-mode: true
geox-url:
  geoip: "https://testingcf.jsdelivr.net/gh/MetaCubeX/meta-rules-dat@release/geoip.dat"
  geosite: "https://testingcf.jsdelivr.net/gh/MetaCubeX/meta-rules-dat@release/geosite.dat"
  mmdb: "https://testingcf.jsdelivr.net/gh/MetaCubeX/meta-rules-dat@release/country.mmdb"

sniffer:
  enable: true
  force-dns-mapping: true
  parse-pure-ip: true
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

tun:
  enable: true
  stack: mixed
  dns-hijack:
    - "any:53"
    - "tcp://any:53"
  auto-route: true
  auto-detect-interface: true
  strict-route: true
  route-exclude-address:
    - 192.168.0.0/16
    - 10.0.0.0/8
    - 172.16.0.0/12
    - 100.64.0.0/10

dns:
  enable: true
  listen: 0.0.0.0:1053
  enhanced-mode: fake-ip
  fake-ip-range: 198.18.0.1/16
  use-hosts: true
  respect-rules: true
  default-nameserver:
    - 223.5.5.5
    - 119.29.29.29
  nameserver:
    - https://doh.pub/dns-query
    - https://dns.alidns.com/dns-query
  proxy-server-nameserver:
    - https://doh.pub/dns-query
    - https://dns.alidns.com/dns-query
  nameserver-policy:
    "geosite:cn,private":
      - https://doh.pub/dns-query
      - https://dns.alidns.com/dns-query
    "geosite:geolocation-!cn":
      - "https://1.1.1.1/dns-query#HK-Fast"
      - "https://dns.google/dns-query#HK-Fast"
  fake-ip-filter:
    - "*.lan"
    - "*.local"
    - "*.localdomain"
    - "localhost.ptlogin2.qq.com"
    - "dns.msftncsi.com"
    - "www.msftncsi.com"
    - "www.msftconnecttest.com"
    - "+.msftconnecttest.com"
    - "+.msftncsi.com"
    - "time.*.com"
    - "ntp.*.com"
    - "+.stun.*.*"
    - "+.stun.*.*.*"
    - "+.battlenet.com.cn"
    - "+.wotgame.cn"
    - "+.wggames.cn"
    - "+.wowsgame.cn"
    - "+.push.apple.com"
    - "+.internal.company.example"

proxy-providers:
  primary_airport:
    type: http
    url: "替换为主力月付机场的Clash订阅链接"
    interval: 86400
    path: ./providers/primary.yaml
    header:
      User-Agent:
        - "clash-verge/v2.0"
    health-check:
      enable: true
      url: https://www.gstatic.com/generate_204
      interval: 240

  backup_onetime:
    type: http
    url: "替换为备用一次性流量包如光速云147元的Clash订阅链接"
    interval: 86400
    path: ./providers/backup.yaml
    header:
      User-Agent:
        - "clash-verge/v2.0"
    health-check:
      enable: true
      url: https://www.gstatic.com/generate_204
      interval: 600

proxy-groups:
  # 第一组：香港低延迟常规代理（主力优先，异常自动切备用）
  - name: "HK-Fast"
    type: fallback
    proxies:
      - "HK-Primary-Auto"
      - "Backup-Emergency"
    url: https://www.gstatic.com/generate_204
    interval: 120

  - name: "HK-Primary-Auto"
    type: url-test
    use:
      - primary_airport
    filter: "(?i)(香港|HK|Hong)"
    exclude-filter: "(?i)(2x|3x|倍率|过期|剩余)"
    url: https://www.gstatic.com/generate_204
    interval: 300
    tolerance: 50

  # 第二组：OpenAI / Claude 固定稳定地区组（手选+粘性，严防频繁跨国跳IP）
  - name: "AI-OpenAI-Claude"
    type: select
    proxies:
      - "AI-JP-SG-US-Fallback"
      - "Backup-SG-Direct"
    use:
      - primary_airport
    filter: "(?i)(日本|新加坡|美国|JP|SG|US|Japan|Singapore|America)"
    exclude-filter: "(?i)(香港|HK|2x|3x|过期|剩余)"

  - name: "AI-JP-SG-US-Fallback"
    type: fallback
    use:
      - primary_airport
    filter: "(?i)(日本|新加坡|美国|JP|SG|US)"
    exclude-filter: "(?i)(2x|3x|过期|剩余)"
    url: https://www.gstatic.com/generate_204
    interval: 600

  # 第三组：Gemini 专属定向组（依据实测优先新加坡/马来西亚/支持地区）
  - name: "AI-Gemini-SG"
    type: select
    proxies:
      - "Backup-SG-Direct"
    use:
      - primary_airport
      - backup_onetime
    filter: "(?i)(新加坡|SG|Singapore|马来|MY|土耳其|TR)"
    exclude-filter: "(?i)(过期|剩余)"

  # 第四组：流媒体影音解锁组（只走主力月付，绝不误烧备用一次性流量）
  - name: "Streaming"
    type: select
    use:
      - primary_airport
    filter: "(?i)(香港|台湾|新加坡|日本|美国|HK|TW|SG|JP|US)"
    exclude-filter: "(?i)(2x|3x|倍率|过期|剩余)"

  # 备用应急节点池（仅当主力故障或定向兜底时触发）
  - name: "Backup-Emergency"
    type: url-test
    use:
      - backup_onetime
    filter: "(?i)(香港|新加坡|日本|HK|SG|JP)"
    exclude-filter: "(?i)(2x|3x|过期|剩余)"
    url: https://www.gstatic.com/generate_204
    interval: 600
    tolerance: 80

  - name: "Backup-SG-Direct"
    type: fallback
    use:
      - backup_onetime
    filter: "(?i)(新加坡|SG|Singapore)"
    url: https://www.gstatic.com/generate_204
    interval: 600

rule-providers:
  openai:
    type: http
    behavior: domain
    format: mrs
    url: "https://testingcf.jsdelivr.net/gh/MetaCubeX/meta-rules-dat@meta/geo/geosite/openai.mrs"
    path: ./ruleset/openai.mrs
    interval: 86400
  anthropic:
    type: http
    behavior: domain
    format: mrs
    url: "https://testingcf.jsdelivr.net/gh/MetaCubeX/meta-rules-dat@meta/geo/geosite/anthropic.mrs"
    path: ./ruleset/anthropic.mrs
    interval: 86400
  google_gemini:
    type: http
    behavior: domain
    format: mrs
    url: "https://testingcf.jsdelivr.net/gh/MetaCubeX/meta-rules-dat@meta/geo/geosite/google-gemini.mrs"
    path: ./ruleset/google-gemini.mrs
    interval: 86400
  streaming_netflix:
    type: http
    behavior: domain
    format: mrs
    url: "https://testingcf.jsdelivr.net/gh/MetaCubeX/meta-rules-dat@meta/geo/geosite/netflix.mrs"
    path: ./ruleset/netflix.mrs
    interval: 86400
  streaming_disney:
    type: http
    behavior: domain
    format: mrs
    url: "https://testingcf.jsdelivr.net/gh/MetaCubeX/meta-rules-dat@meta/geo/geosite/disney.mrs"
    path: ./ruleset/disney.mrs
    interval: 86400
  streaming_youtube:
    type: http
    behavior: domain
    format: mrs
    url: "https://testingcf.jsdelivr.net/gh/MetaCubeX/meta-rules-dat@meta/geo/geosite/youtube.mrs"
    path: ./ruleset/youtube.mrs
    interval: 86400
  cn_domain:
    type: http
    behavior: domain
    format: mrs
    url: "https://testingcf.jsdelivr.net/gh/MetaCubeX/meta-rules-dat@meta/geo/geosite/cn.mrs"
    path: ./ruleset/cn.mrs
    interval: 86400
  cn_ip:
    type: http
    behavior: ipcidr
    format: mrs
    url: "https://testingcf.jsdelivr.net/gh/MetaCubeX/meta-rules-dat@meta/geo/geoip/cn.mrs"
    path: ./ruleset/cn-ip.mrs
    interval: 86400

rules:
  # 防 P2P / BT 下载误走代理导致机房 DMCA 封号
  - PROCESS-NAME,qbittorrent.exe,DIRECT
  - PROCESS-NAME,qbittorrent,DIRECT
  - PROCESS-NAME,Transmission,DIRECT
  - PROCESS-NAME,Thunder.exe,DIRECT
  - PROCESS-NAME,aria2c,DIRECT
  # 私有局域网与企业内网直连
  - IP-CIDR,127.0.0.0/8,DIRECT,no-resolve
  - IP-CIDR,10.0.0.0/8,DIRECT,no-resolve
  - IP-CIDR,172.16.0.0/12,DIRECT,no-resolve
  - IP-CIDR,192.168.0.0/16,DIRECT,no-resolve
  # AI 生产力分层定向分流
  - RULE-SET,openai,AI-OpenAI-Claude
  - RULE-SET,anthropic,AI-OpenAI-Claude
  - DOMAIN-SUFFIX,cursor.sh,AI-OpenAI-Claude
  - DOMAIN-SUFFIX,cursor.com,AI-OpenAI-Claude
  - RULE-SET,google_gemini,AI-Gemini-SG
  - DOMAIN-SUFFIX,aistudio.google.com,AI-Gemini-SG
  - DOMAIN-SUFFIX,generativelanguage.googleapis.com,AI-Gemini-SG
  # 流媒体影音独立分流（仅走主力大流量池）
  - RULE-SET,streaming_netflix,Streaming
  - RULE-SET,streaming_disney,Streaming
  - RULE-SET,streaming_youtube,Streaming
  # 国内域名与 IP 强制直连（第五组 DIRECT 层）
  - RULE-SET,cn_domain,DIRECT
  - RULE-SET,cn_ip,DIRECT,no-resolve
  # 兜底规则：未命中海外站点走 HK-Fast 双活组
  - MATCH,HK-Fast
```

### 这套生产模板背后的五项关键调优原理

不要只是盲目复制代码，理解下面五处参数设计后，你就能随心改造成适合自己宽带与订阅的专属规则：

1. <strong>为什么 `AI-OpenAI-Claude` 坚持用 `select` + `fallback` 而不是 `url-test`？</strong> 如果你把 AI 组设成 `url-test` 且间隔 60 秒，每次日本节点延迟比新加坡慢 4 毫秒，Mihomo 就会把你的会话切到另一个国家。OpenAI、Anthropic 与 Google 的风控引擎最痛恨“同一个登录 Token 在 10 分钟内于东京、新加坡、洛杉矶之间反复瞬移”，极易触发人机质询甚至直接封号。改用 `fallback`（按顺序锁定第一个可用节点，只要不断连就死守同一出口 IP）配合 `select` 手动置顶最稳节点，能把账号风控风险降到最低。
2. <strong>为什么把 `AI-Gemini-SG` 从通用 AI 组里单独剥离？</strong> 根据本站 [光速云 2026-08-19 实测实验室记录](/performance/guangsuyun-lab/)，在当次 62 节点检测中，OpenAI 在美/日/新/台广泛通过，而 Gemini 仅在新加坡、马来西亚与土耳其节点通过。把 Gemini 与 Google AI Studio 单独拆组后，你的 ChatGPT/Claude 可以留在美日低延迟节点，Gemini 则自动精准落到新加坡验证节点，两者互不干扰（更多 AI 域名明细可参阅 [AI 办公分流规则实战教程](/guides/ai-routing-rules/)）。
3. <strong>为什么 `Streaming` 组严禁引入 `backup_onetime`？</strong> 这是双活架构最关键的财务阀门。如果你在主力月付故障的瞬间把 4K 流媒体也切到了备用一次性流量包（如 147 元 247GB），看一晚上剧就会烧掉 20GB 宝贵的应急存量流量。将 `Streaming` 严格绑定在 `primary_airport` 上，确保只有核心办公与网页查询（`HK-Fast`）和极省流量的 AI 文本（`AI-Gemini-SG`）才能动用备用包。
4. <strong>为什么必须启用 `exclude-filter: "(?i)(2x|3x|倍率|过期|剩余)"`？</strong> 一方面剔除机场订阅里常见的“剩余流量：128GB”“套餐到期：2027-01”这类纯文字公告伪节点，防止 `url-test` 对伪节点反复报错；另一方面将高倍率专线挡在自动测速组之外，杜绝流量被悄悄翻倍扣除。
5. <strong>在 Clash Verge Rev 中如何做“本地覆写”而不破坏原订阅更新？</strong> 如果你只用单一机场且不想手动写 `proxy-providers`，只需在 Clash Verge Rev 的“订阅”页面正常导入机场原链接，然后右键点击该订阅选择“编辑扩展覆写配置（Merge）”或“全局扩展脚本（Script）”，将上述 `dns`、`sniffer` 与 `rules` 追加在原配置之上即可。这样每次机场新增或更换节点，你点击刷新就能实时同步，同时永久保留你的本地五组分流逻辑，全程零第三方在线转换站接触你的私人订阅 Token。

## 系统代理（System Proxy）与 TUN 虚拟网卡深度对比与路由原理

在所有 Clash 故障咨询中，排名第一的困惑永远是：“我电脑右下角明明打开了系统代理，Chrome 浏览器上 Google 和 YouTube 飞快，为什么我在终端里运行 `git clone`、`pip install`、`docker pull`、`curl` 或者打开 Cursor / Claude Code / Telegram 语音时却一直提示连接超时？”答案就藏在<strong>应用层系统代理</strong>与<strong>内核层 TUN 虚拟网卡</strong>的本质区别里。

### 一、L7 应用层系统代理（System Proxy）的工作机制与天然盲区

当你打开 Clash Verge Rev 或 Clash Party 的“系统代理”开关时，客户端会在本机回环地址 `127.0.0.1` 监听一个混合端口（例如 `7897` 或 `7890`），随后调用操作系统 API，把该端口写入 Windows 注册表（Internet Settings）或 macOS 网络偏好设置中。

- <strong>哪些程序会听话？</strong> Chrome、Edge、Safari、Firefox 等现代浏览器，以及部分遵循系统代理规范的桌面应用，在发起 HTTP/HTTPS 请求前会主动去读系统代理设置，把请求交给 `127.0.0.1:7897`。
- <strong>哪些程序完全无视它？</strong>
  1. <strong>命令行与开发工具链：</strong> Windows PowerShell、CMD、WSL2、macOS Terminal、Git、curl、wget、npm、pip、Cargo、Go modules、Docker Daemon 默认不读取图形界面的系统代理，除非你手动在环境变量中逐个配置 `HTTP_PROXY` / `HTTPS_PROXY` / `ALL_PROXY`。
  2. <strong>UDP 与非 HTTP 协议应用：</strong> 游戏联机客户端、Discord/Telegram 实时语音通话、QUIC/HTTP3 底层连接、部分远程桌面与数据库直连客户端。
  3. <strong>自带网络栈的跨平台框架应用：</strong> 许多 Electron 或自研二进制桌面客户端（含部分 AI 编程 IDE 底层语言服务器）不会完整继承系统代理设置，经常出现“登录界面能打开，核心模型调用却超时”的半残状态。

### 二、L3/L4 内核层 TUN 虚拟网卡的工作原理与协议栈选择

开启 TUN 模式后，Mihomo 内核会在你的操作系统网络栈中注册一张真实的虚拟网卡（Windows 上基于 WinTun 驱动，macOS 上创建 `utun` 接口，Linux 上创建 `tun` 设备），并自动写入更高优先级的路由表规则。此时，本机所有发出的 IP 数据包（无论来自浏览器、终端、Docker 还是游戏进程，无论是 TCP 还是 UDP）都会在离开物理网卡前被强制拦截进这张虚拟网卡，由 Mihomo 的规则引擎逐条判定：命中 `DIRECT` 的直接发往本地物理网关，命中代理规则的则封装进 VLESS/SS/Trojan/Hy2 隧道发往海外节点。

在配置 Mihomo TUN 时，有三个进阶参数直接决定吞吐性能与稳定性：
- <strong>协议栈（`stack`）选型：</strong> Mihomo 提供 `system`、`gvisor` 和 `mixed` 三种协议栈。`system` 借助系统原生 TCP/IP 协议栈，千兆下载时 CPU 占用最低但偶尔与部分杀毒软件防火墙冲突；`gvisor` 为纯用户态协议栈，兼容性极强但在高吞吐场景下 CPU 占用显著偏高；<strong>2026–2027 年绝大多数桌面用户的首选是 `mixed`（TCP 走 system 栈保证高速低占用，UDP 走 gvisor 栈保证 FullCone 兼容与稳定）</strong>。
- <strong>服务模式（Service Mode）权限：</strong> 创建虚拟网卡和修改系统路由表必须具备管理员（Administrator / root）权限。在 Clash Verge Rev 中点击“设置 → 服务模式 → 安装”，即可让底层守护进程安全持有权限，日常无需每次都右键“以管理员身份运行”主界面。
- <strong>与企业 VPN / 局域网共存的 `route-exclude-address`：</strong> 如果你在家需要同时连接公司的 Cisco AnyConnect、OpenVPN、Tailscale 或 WireGuard 内网办公，切忌直接让 TUN 接管全部路由，否则两套虚拟网卡会互相抢夺默认路由导致彻底断网。正确做法是在 `tun` 字段下把公司内网 CIDR 与 Tailscale 的 `100.64.0.0/10` 网段加入 `route-exclude-address`（如前文模板所示），并在 `fake-ip-filter` 中排除公司内部域名后缀。关于 TUN 与 DNS 冲突的更细颗粒度排障，可查阅 [TUN 模式与分流规则精细化教程](/guides/tun-and-rules/) 与 [DNS 防污染与防泄漏指南](/guides/dns-leak-prevention/)。

## 六大操作系统 Clash / Mihomo 与 sing-box 客户端实战配置全指南

为了确保你在每个设备上都能选到<strong>当前仍在维护、源头可追溯且与现代 Mihomo/sing-box 协议完全对齐</strong>的客户端，本节依据本站 28 款客户端档案数据库，按六大操作系统给出精准选型与核心配置要点（所有内链均严格对应经核验的客户端档案页）。

### 1. Windows 桌面端（首选 Mihomo 生态，兼顾多核心备选）

- <strong>首选主力：[Clash Verge Rev](/clients/clash-verge-rev/)</strong> —— 采用轻量级 Tauri 架构、内存占用远低于老旧 Electron 壳，原生内置 Mihomo 内核，支持一键安装服务模式开启 TUN、可视化编辑全局扩展覆写（Merge / Script），是目前 Windows 平台综合体验最稳健的 Clash 现代继任者。
- <strong>高颜值活跃替代：[Clash Party](/clients/clash-party/)</strong> —— 由原 Mihomo Party 更名而来，界面现代、内置配置覆写商店与精细化的分流管理体验，升级旧版本前注意备份原配置目录。
- <strong>极客多内核备选：[Clash Nyanpasu](/clients/clash-nyanpasu/)</strong> —— 支持桌面配置增强与多内核切换；若偏好跨端统一界面且需要兼顾 Android，可关注 <strong>[FlClash](/clients/flclash/)</strong>（注意其开源仓库已由原地址跳转迁移至新组织，下载前务必核验官方 Release 发布者与校验和）。
- <strong>非 Clash / 多核心生态：</strong> 如果你的机场只提供节点 URI 或你需要同时使用 Xray 与 sing-box 核心，首选老牌多核心神器 <strong>[v2rayN](/clients/v2rayn/)</strong>；追求全平台统一免费方案可选 <strong>[Karing](/clients/karing/)</strong>（sing-box 内核且兼容 Clash 路由规则）或 <strong>[Hiddify](/clients/hiddify/)</strong>；如果只需要轻量跨端 Mihomo 界面也可评估 <strong>[Clash Mi](/clients/clash-mi/)</strong>。

### 2. macOS 桌面端（Apple Silicon 与 Intel 通用）

- <strong>免费开源首选：[Clash Verge Rev](/clients/clash-verge-rev/)</strong> 与 <strong>[Clash Party](/clients/clash-party/)</strong> —— 均提供原生 Apple Silicon（M1/M2/M3/M4）构建包，避免 Rosetta 转译带来的额外能耗。首次开启 TUN 模式时按弹窗授予系统辅助权限，即可让 macOS 终端、Homebrew、Xcode、Docker Desktop 与 Cursor 全部无缝走规则分流。
- <strong>跨端轻量化选项：[Clash Mi](/clients/clash-mi/)</strong> 与 <strong>[Karing](/clients/karing/)</strong> —— 界面简洁、适合同时拥有 Mac、iPhone 与 iPad 且希望配置文件高度一致的用户；偏好原生 sing-box JSON 架构的开发者可选官方 <strong>[sing-box for macOS](/clients/sing-box-macos/)</strong>。
- <strong>商业高阶专业端：[Surge Mac](/clients/surge-mac/)</strong> —— 面向愿意付费购买顶级网络调试能力的 macOS 重度开发者，集规则代理、HTTP/HTTPS 抓包改写、网关接管与性能诊断于一体，注意它使用独立的 Surge 配置语法，与 Clash YAML 不完全通用。

### 3. iOS / iPadOS 移动端（需非中国大陆区 Apple ID 下载）

必须先提醒新手一个高频误区：<strong>App Store 里下载的客户端软件本身不包含任何节点或代理服务</strong>，购买客户端（一次性买断）与购买机场订阅是两笔完全独立的支出。
- <strong>原汁原味 Clash YAML 生态首选：[Stash](/clients/stash/)</strong> —— 深度还原 Clash 规则语法、策略组与覆写机制，在 iOS、iPadOS 乃至 Apple TV（以商店页面最新支持为准）上都能优雅复用你的 Mihomo 思路，适合深度 Clash 用户。
- <strong>最高性价比全协议主力：[Shadowrocket](/clients/shadowrocket/)</strong> —— 俗称“小火箭”，协议覆盖极全（SS/VLESS/Trojan/Hysteria 2/AnyTLS 等随版本高频更新），几乎所有开放第三方订阅的机场（如光速云、小明 Cloud 等）都提供专门适配小火箭的一键导入格式，买断门槛低，是 iOS 装机量最大的稳妥之选。
- <strong>高阶规则重写与脚本阵营：[Quantumult X](/clients/quantumult-x/)</strong> 与 <strong>[Surge 5](/clients/surge-ios/)</strong> —— 适合熟悉自定义分流、请求重写与 MITM 调试的进阶玩家。
- <strong>免费 / sing-box / 跨平台阵营：</strong> <strong>[Karing](/clients/karing/)</strong>（支持 Clash 规则与多订阅合并）、<strong>[Clash Mi](/clients/clash-mi/)</strong>（原生 Mihomo 生态）、<strong>[sing-box for iOS](/clients/sing-box-ios/)</strong>、<strong>[Streisand](/clients/streisand/)</strong> 以及 <strong>[OneClick](/clients/oneclick/)</strong>。注意老旧的 <strong>[Potatso](/clients/potatso/)</strong> 在资料库中已标记为历史停滞/旧生态软件，不建议新用户继续作为主力首选。

### 4. Android 移动端（善用分应用代理绕过国内 App）

Android 相比 iOS 的一大天然优势是支持精细的<strong>分应用代理（Per-App Proxy）</strong>：把微信、支付宝、美团、抖音与各大银行 App 加入“绕过列表（黑名单）”，哪怕开着全局排查或复杂规则，国内软件依然 100% 走本地直连零卡顿。
- <strong>Clash / Mihomo 原生首选：[Clash Meta for Android](/clients/clash-meta-for-android/)</strong> —— MetaCubeX 官方维护的 Android 规则隧道应用（务必核对官方包名 `com.github.metacubex.clash.meta`，切勿与早已停更的旧版 Clash for Android 混同）。
- <strong>跨端统一体验：[FlClash](/clients/flclash/)</strong> 与 <strong>[Clash Mi](/clients/clash-mi/)</strong> —— 与桌面端操作逻辑保持一致，适合习惯多设备同一界面的用户。
- <strong>sing-box 与 Xray 多协议主力：[v2rayNG](/clients/v2rayng/)</strong>（Xray/v2fly 核心，注意与桌面 v2rayN 区分）、<strong>[Karing](/clients/karing/)</strong>、<strong>[Hiddify](/clients/hiddify/)</strong> 与官方 <strong>[sing-box for Android](/clients/sing-box-android/)</strong>。
- <strong>安全避坑预警：[NekoBox for Android](/clients/nekobox-android/)</strong> —— 根据本站档案核查，其原 GitHub 项目已于 2026-11-21 正式归档，且原资料记录其 Google Play 同名版本存在被第三方控制的安全警告，现有老用户应尽快迁移至 Clash Meta for Android、v2rayNG 或 Karing。

### 5. Linux 桌面端与服务器网关

- <strong>桌面发行版（Ubuntu / Arch / Fedora）：</strong> 首选 <strong>[Clash Verge Rev](/clients/clash-verge-rev/)</strong>（提供 `.deb`、`.rpm` 与 AppImage 包）或 <strong>[Clash Party](/clients/clash-party/)</strong>，通过授权 `cap_net_admin` 启用原生 TUN 虚拟网卡。
- <strong>无界面服务器 / Web 面板网关：</strong> 首选 <strong>[v2rayA](/clients/v2raya/)</strong>（提供清爽的浏览器 Web 管理控制台，适合局域网 Linux 旁路由与开发机）或官方 <strong>[sing-box for Desktop](/clients/sing-box-desktop/)</strong> 搭配命令行 systemd 服务运行。

### 6. OpenWrt / ImmortalWrt 软路由透明代理

- <strong>生态最全首选：[OpenClash](/clients/openclash/)</strong> —— OpenWrt 平台最具影响力的 Clash 透明代理插件，部署后的第一件必做大事就是进入设置切换并更新至 <strong>Meta（Mihomo）内核</strong>，同时开启二进制 Rule-Set 与 Fake-IP 模式，避免老内核无法解析 VLESS/Hy2 节点。
- <strong>新一代轻量之选：[Nikki](/clients/nikki/)</strong> —— 专为现代 OpenWrt nftables 与 Mihomo 内核设计的轻量化透明代理封装，配置层级更直观、资源开销低于传统重型插件。
- <strong>sing-box / Xray 路线：[HomeProxy](/clients/homeproxy/)</strong>（适配 ImmortalWrt/OpenWrt 原生 sing-box 透明代理）与 <strong>[PassWall2](/clients/passwall2/)</strong>（适合偏好多节点分流与 Xray/sing-box 混合调度的路由器玩家）。

（各平台详细图文选型还可延伸浏览：[Windows 客户端专题](/clients/platform-windows/)、[macOS 客户端专题](/clients/platform-macos/)、[移动端专题](/clients/platform-mobile/) 与 [路由器与 Linux 专题](/clients/platform-router-linux/)。）

## Clash 订阅链接解析机制、User-Agent 协商与本地覆写脚本实战

很多用户在使用 Clash 生态时只停留在“复制链接、粘贴导入”的表面操作，一旦遇到“明明同一条链接，朋友的 Clash Verge Rev 导入出来有 70 个 VLESS 节点，我导入出来却报错或者只有 20 个旧节点”“面板明明还有 120GB 流量，客户端左侧却不显示剩余流量条”这类问题，往往束手无策。理解机场订阅后端与客户端之间的 HTTP 协商协议，能让你彻底掌握排障与定制的主动权。

### 一、同一条订阅链接为何在不同客户端里“变脸”？揭秘 User-Agent 协商

现代机场后端（如常见的 Xboard、V2Board 或自研面板）通常只向用户提供一个统一的“通用订阅地址”，但不同客户端要求的配置文件语法天差地别：Mihomo 需要 YAML、sing-box 需要 JSON、Shadowrocket 与 v2rayN 需要 Base64 编码的节点 URI 列表。面板服务器识别客户端身份的核心依据，就是客户端拉取订阅时在 HTTP 请求头里发送的 <strong>`User-Agent`（简称 UA）字段</strong>：

- <strong>当客户端发送 `clash.meta`、`mihomo` 或 `clash-verge` UA 时：</strong> 机场后端会判定你的内核具备现代协议解析能力，于是下发包含 VLESS、Hysteria 2、AnyTLS、Shadowsocks-2022 等全部新协议节点的完整 Clash Meta YAML 文件。
- <strong>当旧客户端发送老式 `ClashforWindows` 或未带 Meta 标识的 UA 时：</strong> 许多机场为了兼容旧版软件，会自动过滤掉所有 VLESS 与 Hysteria 2 节点，只下发少量残留的 Shadowsocks 或 Trojan 节点；更糟的情况是后端没有做降级过滤，直接把 VLESS 字段下发给了旧内核，导致导入瞬间崩溃报错。
- <strong>当你直接在 Chrome 浏览器地址栏打开订阅链接时：</strong> 浏览器发送的是 `Mozilla/5.0` UA，后端通常会返回一串看不懂的 Base64 乱码文本或直接返回 `403 Forbidden`。因此，<strong>千万不要把浏览器直接打开订阅链接看到的“乱码”误认为订阅失效</strong>，也不要把浏览器另存为的 Base64 文本强行改后缀为 `.yaml` 塞进 Clash。

### 二、流量进度条与到期日从何而来？读懂 `subscription-userinfo` 响应头

在 [Clash Verge Rev](/clients/clash-verge-rev/)、[Clash Party](/clients/clash-party/)、[Stash](/clients/stash/) 与 [OpenClash](/clients/openclash/) 的订阅卡片上，通常会直观显示“已用 42.3GB / 总计 168GB · 到期 2027-01-17”。这些数字并不是写在 YAML 正文节点里的，而是机场服务器在返回订阅文件的 HTTP 响应头（Response Header）中附带的 <strong>`subscription-userinfo`</strong> 字段，标准格式包含四个键值：`upload`（已用上行字节数）、`download`（已用下行字节数）、`total`（套餐总字节数）以及 `expire`（Unix 秒级到期时间戳）。

明白了这个机制，你就能秒懂两个常见现象：第一，如果你购买的是<strong>一次性不限时流量包</strong>（如 [光速云](/brands/guangsuyun/) 147 元 247GB 永久套餐），后端返回的 `expire` 字段通常为空或为 `0`，因此客户端界面显示“无限期 / 长期有效”属于正常现象；第二，如果你使用了第三方在线转换站或者手动复制了本地静态 YAML 文件，由于丢失了原始服务器的 HTTP 响应头，客户端上的剩余流量与到期日就会彻底消失或停止刷新。

### 三、零泄露进阶玩法：在 Clash Verge Rev 中用本地扩展脚本动态覆写任意订阅

如果你不想手动维护两套 `proxy-providers`，而是希望直接导入任意开放第三方订阅的机场链接，并在每次点击“刷新订阅”后自动把你的五组分流（`HK-Fast`、`AI-OpenAI-Claude`、`AI-Gemini-SG`、`Streaming`、`DIRECT`）和防污染 DNS 注入进去，最佳实践是使用 Clash Verge Rev 或 Clash Party 内置的<strong>本地全局扩展脚本（JavaScript Script）</strong>。

它的运行完全发生在你自己的电脑内存里，订阅链接与 Token 永远不会离开本机，且哪怕机场明天新增了 10 个新加坡新节点，脚本也会在刷新订阅的瞬间通过正则表达式自动把新节点纳入对应的 AI 与流媒体策略组。核心逻辑分为四步：第一步，保留机场原配置中的 `proxies` 全部节点数组；第二步，在脚本内通过正则筛出不含高倍率（`2x`/`3x`）与文字提示（`剩余`/`到期`）的干净节点列表；第三步，覆盖写入标准化的 `dns`（含 `fake-ip-filter`）与 `sniffer` 域名嗅探参数；第四步，按严格优先级顺序重建 `proxy-groups` 与基于 `.mrs` 二进制规则集的 `rules` 数组，把 BT/PT 进程、局域网与国内域名置于最前直连，把 OpenAI/Claude 与 Gemini 分离定向，把流媒体独立归组。这样无论你将来更换哪一家支持 Clash 订阅的机场，只需要替换一条订阅链接，三秒钟即可完全复现自己打磨好的企业级网络环境。

## 现代代理协议与 Mihomo 内核的传输层适配全景（VLESS / AnyTLS / Hysteria 2 / SS-2022 / Trojan）

翻阅本站 34 家品牌数据库与 24 张原始实测截图会发现，2026–2027 年的机场底层传输协议已经彻底告别了过去“清一色 Shadowsocks 或 VMess”的单一时代，全面进入多协议并存的精细化阶段。不同协议对 Clash 内核版本、系统时间精度、本地运营商 UDP 限速以及设备 CPU 算力的敏感度差异极大，摸清它们的底层脾气能帮你少走无数弯路（延伸协议密码学原理可查阅 [现代代理协议深度百科](/knowledge/protocols-vless-ss-trojan-hy2/)）。

### 1. VLESS（含 Vision 流控与 REALITY 伪装）

- <strong>数据库实录代表：</strong> [光速云](/brands/guangsuyun/)（2026-08-19 70 节点实测）、[微风网络](/brands/breezenet/)（2026-07-19 50 节点实测）、[无忧链接](/brands/worryfree/)（2026-07-18 50 节点实测）、[二猫云](/brands/ermaoyun/)、[快狸](/brands/kuaili/)、[一翻云](/brands/yifanyun/)、[小明 Cloud](/brands/xiaoming-cloud/)、[SOGO云](/brands/sogoyun/)、[Firefly](/brands/firefly/) 等全库过半数已披露协议的品牌均已部署 VLESS。
- <strong>技术特性与 Clash 适配要点：</strong> VLESS 移除了早期 VMess 中冗余的协议层双重加密，将安全完全交给外层 TLS 1.3 或 REALITY 握手，因此在千兆宽带与软路由场景下 CPU 占用显著更低、单线程吞吐表现突出（例如光速云 2026-08-19 珠海联通 9Gbps 单线程快照中香港节点平均达到 424MB/s 级别）。在 Mihomo 配置中，务必保持 `global-client-fingerprint: chrome` 或与节点一致的 uTLS 指纹模拟，并确保客户端核心处于较新 Mihomo 版本，老版 Clash 核心完全无法解析 VLESS 节点。

### 2. AnyTLS 新兴抗特征传输协议

- <strong>数据库实录代表：</strong> 在本站归档的 [光速云](/brands/guangsuyun/) 2026-08-19 珠海联通 70 节点深度流媒体检测截图中，已明确出现 10 个电信线路采用 <strong>AnyTLS</strong> 协议。
- <strong>技术特性与 Clash 适配要点：</strong> AnyTLS 旨在缓解传统代理协议在 TLS 嵌套传输中暴露的包长与时序特征。由于该协议出现时间较晚，<strong>早期 2024 年或更早编译的老版 Clash Meta / 旧版 OpenClash / 老旧 Shadowrocket 版本极易无法识别 AnyTLS 节点</strong>。如果你在导入含 AnyTLS 的订阅后发现对应电信优化节点无法选中或报未知协议类型，第一时间更新客户端内置 Mihomo 内核至最新稳定版即可彻底解决。

### 3. Shadowsocks 与 Shadowsocks-2022（SS-2022）

- <strong>数据库实录代表：</strong> [光速云](/brands/guangsuyun/) 2026-08-19 电信/移动/联通三网 62 节点测速批次、[一翻云](/brands/yifanyun/)、[全球云](/brands/globalcloud/)，以及 2026-08-11 批次多达十余家品牌的原始测速截图均大量使用 Shadowsocks 架构。
- <strong>技术特性与 Clash 适配要点：</strong> 在国内 IEPL/IPLC 跨境内网专线场景下，由于流量不经过公网国际出口审查，轻量级的 Shadowsocks（尤其是采用 `2022-blake3-aes-128-gcm` 等现代 AEAD-2022 套件的版本）依然是延迟最低、加密开销最小的黄金搭档。需要特别注意：SS-2022 对客户端与服务器之间的系统时钟偏差有着严格的防重放校验窗口（通常容忍上限仅数十秒），电脑主板电池亏电或虚拟机休眠唤醒后时间不同步，是导致 SS-2022 节点突然全灭的头号隐形杀手。

### 4. Trojan 与 TLS 伪装体系

- <strong>数据库实录代表：</strong> [唯兔云](/brands/weitu/)（IPLC/Trojan）、[全球云](/brands/globalcloud/) 与历史档案 [灵动云](/brands/lingdongcloud/)。
- <strong>技术特性与 Clash 适配要点：</strong> Trojan 将代理流量伪装为标准 HTTPS（TLS 443 端口）流量，对常见企业防火墙与校园网端口封锁有着极好的穿透能力。配置时切勿在客户端随意开启“全局跳过证书验证（skip-cert-verify）”以免降低传输安全，仅按机场订阅原始参数运行即可。

### 5. Hysteria 2（基于 QUIC/UDP 的高速抗丢包协议）

- <strong>数据库实录代表：</strong> [一翻云](/brands/yifanyun/) 资料明确列出支持 Hysteria 2。
- <strong>技术特性与 Clash 适配要点：</strong> Hysteria 2 运行在 UDP/QUIC 之上，在跨洋高延迟、轻度丢包的普通公网线路上能通过 Brutal 拥塞控制榨出远超传统 TCP 的下载吞吐。但在国内实际部署时必须留意两点：第一，部分省份运营商或企业 Wi-Fi 对大流量长连接 UDP 存在激进的 QoS 限速或直接断流，若发现 Hysteria 2 在手机 5G 或晚高峰断断续续，应及时在 Clash 策略组切回 VLESS/SS 等 TCP 专线节点；第二，在 Mihomo 中使用 Hysteria 2 时切忌胡乱调高 `up`/`down` 带宽声明值（建议不超过你本地真实宽带上下行上限），否则过度发包反而会诱发运营商网关丢包。

### 6. UDP FullCone 实务：游戏联机、实时语音与 QUIC 加速的关键

在 [光速云](/brands/guangsuyun/) 2026-08-19 珠海联通单线程实测截图中，绝大多数 VLESS 节点的 UDP 映射类型均显示为 <strong>FullCone（NAT 1 完全圆锥型）</strong>。对于需要在 PC、Switch、PS5 上联机海外对战服务器，或者日常高频使用 Discord、Telegram 语音、Zoom/Google Meet 跨国会议的用户而言，光靠机场节点支持 FullCone 还不够，客户端侧必须同时打通三道关卡：第一，节点参数中 `udp: true` 必须保持开启；第二，桌面端必须开启 <strong>TUN 模式（而非仅开 HTTP 系统代理）</strong>，且协议栈选 `mixed` 或 `gvisor` 以完整承接三层 UDP 数据报；第三，确认规则列表中没有误把 STUN 探测或游戏语音服务器丢进低质量节点。更多游戏联机与 NAT 类型原理，可延伸阅读 [UDP FullCone 与海外游戏加速百科](/knowledge/udp-fullcone-gaming/)。

## 订阅安全红线、协议排障手册与异常定位决策树

一套配置得当的 Clash 体系可以稳定服役数年；反之，只要触碰了订阅安全红线或用错了排障顺序，轻则流量被盗刷、重则中木马丢账号。本节将安全底线与七大高频故障浓缩为可直接照单执行的运维手册。

### 一、四条绝对不可逾越的 Clash 安全红线

1. <strong>绝不把私人订阅 URL 粘贴到陌生第三方“在线订阅转换”网站：</strong> 你的订阅链接后缀里的 `token=` 或随机 UUID 就是你的明文访问凭证。许多打着免费旗号的在线转换站后台会直接记录访问日志，轻则把你的订阅塞进公开免费节点池供几百人盗刷流量，重则触发机场异地滥用封号。需要修改规则或合并双机场，请一律在本地客户端用 `proxy-providers` 或 Merge/Script 覆写完成。
2. <strong>绝不从搜索引擎竞价广告或网盘群下载“汉化一键破解版 Clash”：</strong> 历史上曾多次爆发伪装成 Clash for Windows 或 Clash Verge 官网的钓鱼域名，安装包内被捆绑窃密木马（专偷浏览器 Cookie、加密货币助记词与 SSH 私钥）。请始终通过本站 [客户端档案库](/clients/) 核对后的官方 GitHub Release 或苹果官方 App Store 获取软件。
3. <strong>绝不将包含私人订阅链接的 YAML 配置文件上传至公开 GitHub / Gitee 仓库或截图发群：</strong> 分享规则配置时务必将 `url:` 字段替换为占位符，且避免把本地 `providers/` 缓存目录提交进版本控制。
4. <strong>谨慎开启 `allow-lan: true`（局域网共享端口）：</strong> 在家庭受信任 Wi-Fi 下给手机或游戏机临时共享代理时可以开启；但一旦带笔记本去咖啡厅、酒店或机场连接公共 Wi-Fi，务必关闭 `allow-lan` 或为代理端口设置认证密码，防止同局域网陌生人扫描并蹭用你的代理端口与流量。

### 二、七大高频故障快速定位决策表

当你的 Clash 客户端突然连不上外网或部分网站异常时，按以下现象逐条排查，95% 的故障都能在 3 分钟内精准定位根因：

| 故障现象 | 最高概率根因（按优先级排序） | 3 分钟工程排查与修复步骤 |
| :--- | :--- | :--- |
| 导入订阅直接报错、解析失败或节点列表为空 | ① 客户端仍是旧版原版 Clash 内核不支持 VLESS/Hy2/AnyTLS；② 复制了 Base64 通用链接而非 Clash YAML 链接；③ 订阅拉取被本地旧代理或网络拦截 | ① 升级至 Clash Verge Rev / Clash Party 最新版并确认内核为 Mihomo；② 核对后台是否选错“Clash 专用订阅”；③ 临时关闭系统代理与 TUN 后再点更新，必要时勾选“通过代理更新”或检查套餐是否过期 |
| 导入成功但全部节点测速均显示 Timeout 超时 | ① 设备本地系统时间误差超过 60 秒（导致 VLESS/TLS/Trojan 鉴权失败）；② 机场套餐已到期或流量归零；③ 防火墙或杀毒软件拦截了内核进程 | ① 在系统设置中强制开启“自动同步网络时间”；② 登录机场官网核对剩余流量与到期日；③ 将 `mihomo.exe` 加入系统防火墙白名单并尝试切换节点 |
| 节点延迟正常（30–60ms）但网页打不开或极慢 | ① DNS 污染或 DNS 配置缺失；② 代理模式误切为 `DIRECT` 直连；③ 同时开启了另一款 VPN、游戏加速器或浏览器代理插件导致端口抢占 | ① 核对配置是否开启 `dns.enable: true` 与 `enhanced-mode: fake-ip`；② 确认顶部模式处于 `Rule` 规则模式；③ 彻底退出其他代理软件与 Chrome SwitchyOmega 插件 |
| 浏览器上外网正常，但终端 Git / pip / Docker / Cursor 连不上 | 仅开启了应用层系统代理，命令行与非浏览器进程无视系统代理设置 | 安装并开启客户端的 <strong>服务模式 + TUN 虚拟网卡</strong>（或临时在终端执行 `export HTTPS_PROXY=http://127.0.0.1:7897`） |
| 访问 ChatGPT / Claude / Gemini 提示地区不支持或跳风控 | ① 流量落在了香港等不支持地区；② 策略组设成短周期 `url-test` 导致出口 IP 跨国乱跳；③ Gemini 落在不支持的节点地区 | ① 将 AI 域名强制分流至日/新/美稳定节点（参考前文五组模板）；② 把 AI 组改为 `select` 或 `fallback` 锁定固定 IP；③ 将 Gemini 单独指向实测验证通过的新加坡等地区节点 |
| YouTube 推荐变中文或提示非会员无法后台播放（送中 CN） | 节点出口 IP 被 Google 地理库标记为中国大陆（如实测截图曾记录个别港/新/台节点出现送中） | 打开 `Streaming` 流媒体策略组，手动切换至其他未送中的香港、台湾、日本或新加坡节点，并刷新浏览器页面 |
| 开启 TUN 后公司内网 VPN、网游或局域网 NAS 无法访问 | Fake-IP 虚拟网段与企业内网/游戏校验冲突，或默认路由覆盖了公司内网段 | 将内网域名后缀、游戏校验域名写入 `fake-ip-filter`，并将企业内网 CIDR 与局域网段写入 `tun.route-exclude-address` |

（若遇到顽固异常，可直接查阅本站专项排障手册：[节点全部超时排查](/troubleshooting/node-timeout/)、[订阅导入更新失败修复](/troubleshooting/subscription-failed/)、[DNS 与 TUN 冲突诊断](/troubleshooting/dns-tun/) 与 [网速骤降定位](/troubleshooting/speed-drop/)。）

## 不同预算与技术背景的 Clash 订阅搭配策略与延伸资源

结合全站 34 家品牌数据库、251 条套餐价格表与 24 张原始实测截图，我们为五类核心 Clash 用户总结了透明、可核验的搭配路线图（价格均以 2026-12-17 数据库口径为准，不替代你下单前自行复核官网最新面板）：

1. <strong>新手第一套标准 Clash 订阅（追求资料完整、多端易上手、可月付试水）：</strong> 优先评估本站唯一主推品牌 <strong>[光速云](/brands/guangsuyun/)</strong> 的极速版（25 元/月、168GB/月，资料标注全节点 ×1 倍率、IEPL/IPLC 专线与 VLESS 协议，且明确开放 Clash 与 Shadowrocket 第三方订阅，拥有 6 张三网及单线程实测图）。电脑装 [Clash Verge Rev](/clients/clash-verge-rev/)、iOS 装 [Shadowrocket](/clients/shadowrocket/) 或 [Stash](/clients/stash/)、Android 装 [Clash Meta for Android](/clients/clash-meta-for-android/)，先月付验证本地宽带 14 天再决定是否切轻量年付或加配一次性包。
2. <strong>学生与低预算轻度 Clash 用户（月耗 30GB–65GB）：</strong> 重点比较明确支持第三方订阅的 <strong>[光速云轻量版](/brands/guangsuyun/)</strong>（99 元/年、69GB/月，折合 8.25 元/月，0.1196 元/GB），并可在先期核验第三方订阅权限的前提下横向对照 [星岛梦](/brands/xingdaomeng/)（96 元/年 60GB/月）、[二猫云](/brands/ermaoyun/)（89 元/年 60GB/月）及 18 元月付入门档的 [光年梯](/brands/guangnianti/)（110GB/月，VLESS 第三方订阅资料）。
3. <strong>远程开发与 AI 生产力双活容灾（防断网、防 AI 风控）：</strong> 采用前文“模板一”的 `proxy-providers` + `fallback` 架构——主力按月采购 150GB–568GB 专线档位（如光速云极速版 25 元 / 流光版 34 元 / 量子版 68 元，或核验订阅后的 [微风网络](/brands/breezenet/) 27 元 200GB / 57 元 500GB），副线叠加一套 <strong>[光速云](/brands/guangsuyun/) 147 元 247GB 一次性不限时永久套餐</strong>（0.5951 元/GB，月均灾备消耗 8GB 可用超过两年半），实现日常省钱与关键时刻零中断兼得。
4. <strong>家庭 OpenWrt 软路由与大流量 4K 观影中心（月耗 500GB–1500GB）：</strong> 严守“先核实标准 Mihomo 订阅再下单”铁律，彻底避开飞猫云、隐形人、全球云、SOGO云、闪跃、灵猫网络等专属客户端品牌；重点围绕 [光速云](/brands/guangsuyun/) 量子版 568GB（68 元）/ 无界版 900GB（138 元），以及经首月验证开放第三方订阅的 [微风网络](/brands/breezenet/)、[星岛梦](/brands/xingdaomeng/)、[唯兔云](/brands/weitu/) 大流量档位构建 [OpenClash](/clients/openclash/) 或 [Nikki](/clients/nikki/) 全屋透明代理（详见 [大流量套餐与老牌机场研究档案](/ranking/high-traffic/)）。
5. <strong>极低预算大文件下载分离池（预算 5–16 元）：</strong> 利用 Mihomo 多策略组能力，将日常核心工作与 AI 流量留在主力专线，同时把 [小明 Cloud](/brands/xiaoming-cloud/) 的 `月付-600G`（5 元）或 `月付-1500G`（7.9 元，明确支持 Clash/Shadowrocket）挂进单独的“非关键大文件下载组”，实现极低成本的流量卸载而不污染主力线路与账号安全。

### 延伸实操教程、诊断工具与知识库导航

- <strong>手把手实操教程：</strong> [Clash 订阅导入、更新与规则管理教程](/guides/clash-subscription/) ｜ [TUN 模式与分流规则精细化配置](/guides/tun-and-rules/) ｜ [DNS 防污染与防泄漏实操指南](/guides/dns-leak-prevention/) ｜ [AI 工具定向分流规则手册](/guides/ai-routing-rules/) ｜ [OpenWrt OpenClash / Nikki 软路由部署](/guides/router-openwrt-proxy/)
- <strong>客户端与底层百科：</strong> [28 款全平台客户端档案总库](/clients/) ｜ [停更旧版 Clash 安全迁移指南](/clients/deprecated-clash-migration/) ｜ [Mihomo vs sing-box 深度对比](/knowledge/mihomo-vs-singbox/) ｜ [VLESS / Shadowsocks / Trojan / Hysteria 2 协议全解](/knowledge/protocols-vless-ss-trojan-hy2/)
- <strong>故障排查与交互工具：</strong> [节点全部超时排查手册](/troubleshooting/node-timeout/) ｜ [订阅导入或更新失败修复](/troubleshooting/subscription-failed/) ｜ [DNS 与 TUN 冲突排查](/troubleshooting/dns-tun/) ｜ [09 号客户端兼容性查询与 11 号故障诊断助手](/tools/)
