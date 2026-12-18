---
title: 原版 Clash、Clash for Windows 与 ClashX 停更迁移指南
seoTitle: Clash for Windows 与 ClashX 停更后用什么替代？2026–2027 安全迁移教程
description: 针对仍在寻找 Clash for Windows、原版 ClashX 或原版 Clash for Android 的用户：完整梳理原版停更与部分客户端归档/更名现状，解析协议断代与钓鱼安装包风险，提供全平台一对一安全平替路线、YAML 迁移兼容边界与五步平滑切换教程。
schemaType: TechArticle
categoryLabel: 客户端专题 · 停更迁移
dataStatus: 安全迁移指南
reviewedAt: '2026-12-17'
datePublished: '2026-12-17'
dateModified: '2026-12-17'
sourceRef: 客户端知识库 V2.0（28款档案）
breadcrumbLabel: 旧版 Clash 停更迁移指南
faqItems:
  - q: 从旧版 Clash for Windows 迁移到 Clash Verge Rev，原来买的机场订阅要重新买吗？
    a: 完全不需要重新买订阅。机场订阅权限绑定在你的服务商账号与订阅链接上，与本地安装哪款客户端无关。只需登录原机场用户面板复制原有的 Clash 订阅链接，粘贴到新安装的 Clash Verge Rev 或 Clash Party 中重新导入，不仅原有流量与到期时间完全保留，还能立刻恢复对 VLESS、Hysteria 2 与 AnyTLS 等现代协议节点的支持。
  - q: 为什么旧版 Clash for Windows 以前能用，现在导入新机场订阅却报错或全部节点超时？
    a: 因为原版 Clash 内核早在 2023 年底便已归档停止更新，而 2025 至 2027 年主流机场已普遍部署 VLESS（REALITY）、Hysteria 2、Shadowsocks-2022 与 AnyTLS 等新型协议与传输参数。旧内核无法识别这些新字段，轻则在导入阶段直接抛出 YAML 解析报错，重则把不支持的节点静默忽略或全部超时。
  - q: 网上搜到的“Clash for Windows 2026 汉化最新版”可以下载吗？
    a: 绝对不要下载。原版 Clash for Windows 官方仓库早已删库归档，不存在任何官方发布的所谓 2025 或 2026 新版本。搜索引擎中大量高排名的中文下载站打包的“汉化最新版”极易夹带木马、窃取浏览器剪贴板或替换加密钱包地址，所有替代客户端必须仅从 GitHub 官方发布页或 App Store 正版页面获取。
  - q: 听说 Mihomo Party 停更了，现在桌面端还能用吗？
    a: 不能仅凭旧名称判断停更。根据客户端知识库核验，原 Mihomo Party 项目已正式更名为 Clash Party（官方仓库 github.com/mihomo-party-org/clash-party），仍在可见发布记录下演进；旧教程中的名称已作为别名保留，升级或迁移时从新仓库核对安装包并在操作前备份本地配置文件即可。
  - q: Android 端除了旧版 Clash for Android，现在推荐迁移到哪些活跃客户端？
    a: 如果偏好原汁原味的 Mihomo 规则体系，首选 Clash Meta for Android（官方包名 com.github.metacubex.clash.meta）或 Karing；如果想关注跨平台界面统一，也可参考已迁移至 concord-net/FlClash 仓库的 FlClash，但安装前务必核验迁移后发布页与安装包签名。同时切忌再将已于 2026-11-21 归档的 NekoBox for Android（且存在同名 Google Play 版本被第三方控制警告）列为首选。
  - q: 原版 Clash for Windows 里的本地覆写脚本和规则可以直接复制到 Clash Verge Rev 吗？
    a: 基础的 proxies、proxy-groups 与传统 DOMAIN/IP-CIDR 规则大多可以直接复用，但 CFW 专属的某些 UI 注入脚本（Parsers JS）语法与 Clash Verge Rev 的全局扩展配置（Merge YAML）或 JavaScript 覆写钩子签名并不完全相同，直接照搬往往无效甚至报错，建议只迁移核心策略组与分流规则，覆写逻辑按新客户端模板重写。
  - q: 卸载旧版 Clash for Windows 后为什么浏览器彻底打不开任何网页？
    a: 因为如果在旧版 Clash 开启系统代理的状态下直接卸载或强杀进程，Windows 注册表或 macOS 网络偏好中的本地 HTTP 代理地址（通常是 127.0.0.1 端口 7890）没有被清理复位。迁移卸载前应先关闭系统代理开关；若已出现断网，去系统网络设置里手动关闭手动代理开关即可恢复正常。
---

# 原版 Clash、Clash for Windows 与 ClashX 停更迁移指南

尽管原版 Clash 核心及其衍生的 <strong>Clash for Windows（CFW）</strong>、原版 <strong>ClashX</strong> 与原版 <strong>Clash for Android</strong> 已经停止维护多年，但至今仍有大量中文教程和网盘资源在分发这些过时安装包。继续死守已归档的旧版客户端，不仅意味着新机场订阅导入失败、高并发丢包，更会让你暴露在严峻的下载源供应链安全风险之下。

<strong>迁移核心结论（Answer-First）：</strong>原版 Clash 家族停更后的标准继承者是 <strong>Mihomo（原 Clash.Meta）内核生态</strong> 与 <strong>sing-box 多协议生态</strong>；你<strong>无需重新购买机场订阅</strong>，只需通过官方开源仓库或 App Store 换装对应平台的新一代客户端——桌面端首选 <strong>[Clash Verge Rev](/clients/clash-verge-rev/)</strong>、<strong>[Clash Party](/clients/clash-party/)</strong> 或 <strong>[Clash Nyanpasu](/clients/clash-nyanpasu/)</strong>，Android 端首选 <strong>[Clash Meta for Android](/clients/clash-meta-for-android/)</strong>，iOS 端首选 <strong>[Stash](/clients/stash/)</strong> 或 <strong>[Shadowrocket](/clients/shadowrocket/)</strong>，OpenWrt 路由端切换为 <strong>[OpenClash（Meta 核）](/clients/openclash/)</strong> 或 <strong>[Nikki](/clients/nikki/)</strong>，随后重新导入原有订阅链接即可平滑完成升级。

<InPageToc title="本文研究目录（点击快速跳转章节）" />

## 一、停更与归档客户端全清单：为什么继续使用存在双重大坑

在展开迁移操作前，先基于本站[客户端知识库 V2.0](/clients/)（28 款档案）把历史上最常见且目前已<strong>停更、归档或发生仓库/主体重大变更</strong>的软件一次性盘点清楚，避免刚逃出一个坑又跳进另一个停更项目：

1. <strong>已彻底停止维护的经典原版：</strong>包括原版 <strong>Clash 核心</strong>、Windows/macOS 桌面端 <strong>Clash for Windows（CFW）</strong>、macOS 端原版 <strong>ClashX</strong> 与 Android 端原版 <strong>Clash for Android</strong>。这四款软件的原始发布源均已下线，没有任何安全补丁更新。
2. <strong>知识库明确标注归档/变更风险的延伸档案：</strong>
   - <strong>[NekoBox for Android](/clients/nekobox-android/)：</strong>官方原项目已于 <strong>2026-11-21 归档</strong>，且原资料明确记录了其<strong>同名 Google Play 版本被第三方控制的严重安全警告</strong>，现在绝对不宜列为首选，应尽快迁移至 [v2rayNG](/clients/v2rayng/)、[sing-box for Android](/clients/sing-box-android/) 或 Clash Meta 生态。
   - <strong>[FlClash](/clients/flclash/)：</strong>原仓库 <code>chen08209/FlClash</code> 已跳转至 <code>concord-net/FlClash</code>，保留原地址仅供历史教程识别。跨仓库迁移后的版本务必严格核查发布者与安装包完整性，不可轻信任意镜像或同名安装包。
   - <strong>[Potatso](/clients/potatso/)：</strong>历史上以旧版 Shadowsocks 闻名并被列为偏历史变迁档案，当前 App Store 版本已转向兼容 Mihomo 与订阅制收费（月订阅/年订阅或一次性购买），购买与迁移前须重新核对最新条款。
   - <strong>项目更名而非停更的代表——[Clash Party](/clients/clash-party/)：</strong>许多旧教程称其为 Mihomo Party，本次核验已正式启用新名称 Clash Party，官方发布记录持续可见，不要把更名误判为跑路停更。

继续留在已停更软件上的两大硬伤无可回避：第一是<strong>协议断代</strong>，诸如 [光速云](/brands/guangsuyun/)、[一翻云](/brands/yifanyun/)、[二猫云](/brands/ermaoyun/)、[微风网络](/brands/breezenet/) 等机场已广泛采用 <strong>VLESS、Hysteria 2 与 AnyTLS</strong>，旧内核根本无法解析这些节点；第二是<strong>钓鱼投毒</strong>，搜索引擎里大量仿冒 CFW 官网或“ClashX Pro 汉化版”的站点往往捆绑了剪贴板劫持木马，危害远大于代理本身。

## 二、全平台一对一安全替代路线图（对照数据库 28 款档案）

下表严格对照 <code>data/clients.json</code> 中已核对官方入口的活跃维护项目，给出跨五大平台的精确一对一替代方案（点击客户端名称可直达对应档案查看官方 GitHub 或 App Store 入口）：

| 已停更 / 需迁移旧客户端 | 适用平台 | 2026–2027 首选替代（Clash / Mihomo 生态） | 跨生态替代（sing-box / Xray / 原生） | 迁移核心检查点 |
|---|---|---|---|---|
| <strong>Clash for Windows</strong> | Windows | [Clash Verge Rev](/clients/clash-verge-rev/) / [Clash Party](/clients/clash-party/) / [Clash Nyanpasu](/clients/clash-nyanpasu/) | [Hiddify](/clients/hiddify/) / [v2rayN](/clients/v2rayn/) / [Karing](/clients/karing/) | 区分安装版与便携版；先关旧版系统代理再卸载 |
| <strong>原版 ClashX / ClashX Pro</strong> | macOS | [Clash Verge Rev](/clients/clash-verge-rev/) / [Clash Party](/clients/clash-party/) / [Clash Mi](/clients/clash-mi/) | [Surge Mac](/clients/surge-mac/) / [sing-box for macOS](/clients/sing-box-macos/) | 注意 Apple Silicon（ARM64）与 Intel 芯片架构匹配；Surge Mac 非商店分发 |
| <strong>原版 Clash for Android</strong> | Android | [Clash Meta for Android](/clients/clash-meta-for-android/) / [Karing](/clients/karing/) / [Clash Mi](/clients/clash-mi/) | [v2rayNG](/clients/v2rayng/) / [sing-box for Android](/clients/sing-box-android/) | 认准包名 <code>com.github.metacubex.clash.meta</code>，勿装山寨同名包 |
| <strong>NekoBox for Android（归档）</strong> | Android | [Clash Meta for Android](/clients/clash-meta-for-android/) | [v2rayNG](/clients/v2rayng/) / [sing-box for Android](/clients/sing-box-android/) / [Hiddify](/clients/hiddify/) | 切勿从 Google Play 下载受控同名版本；重新核对机场订阅格式 |
| <strong>旧版 OpenClash 原版核</strong> | OpenWrt | [OpenClash](/clients/openclash/)（切换 Meta 核）/ [Nikki](/clients/nikki/) | [PassWall2](/clients/passwall2/) / [HomeProxy](/clients/homeproxy/) | Nikki 要求 <code>OpenWrt >= 24.10</code> + <code>firewall4</code>；HomeProxy 定位 ImmortalWrt ARM64/AMD64 |
| <strong>iOS 历史旧 Clash 系工具</strong> | iOS / iPadOS | [Stash](/clients/stash/) / [Clash Mi](/clients/clash-mi/) | [Shadowrocket](/clients/shadowrocket/) / [Quantumult X](/clients/quantumult-x/) / [Surge 5](/clients/surge-ios/) / [sing-box for iOS](/clients/sing-box-ios/) | 认准 App Store 开发者与商品 ID；sing-box Apple 端须从官方 Apple 文档核对分发名称 |

### 桌面端三大 Mihomo 继任者怎么选？
- <strong>[Clash Verge Rev](/clients/clash-verge-rev/)：</strong>目前社区用户基数最大、文档最齐全的桌面端接班人，采用 Tauri 架构内存占用较低，支持全局扩展配置（Merge）与 JavaScript 脚本覆写，适合绝大多数从 CFW 与 ClashX 迁移过来的日常及开发用户。
- <strong>[Clash Party](/clients/clash-party/)：</strong>前身为广受欢迎的 Mihomo Party，界面交互现代且内置了直观的可视化覆写编辑器与内置内核管理，对不太想手动折腾 YAML 缩进的新手相当友好。
- <strong>[Clash Nyanpasu](/clients/clash-nyanpasu/)：</strong>主打多内核切换（可按需对比不同版本内核表现）与桌面配置管理增强，适合熟悉 Clash 配置结构、希望精细掌控配置层的进阶玩家。

## 三、配置文件与覆写脚本兼容性边界：哪些能复用、哪些必须重写？

迁移时最常听到的误区是“只要把旧软件配置文件夹直接拷过去就能继续用”。根据客户端知识库对内核差异的核验，<strong>订阅内容、应用偏好、覆写脚本与内核设置属于四个完全不同的层次</strong>，必须分层迁移：

1. <strong>可以直接保留复用的部分：</strong>机场后台提供的<strong>远程订阅 URL</strong>（最安全推荐）、标准 <code>proxies</code> 节点段落、常规 <code>proxy-groups</code> 策略组名称，以及标准的 <code>DOMAIN-SUFFIX</code>、<code>DOMAIN-KEYWORD</code>、<code>IP-CIDR</code>、<code>GEOIP,CN</code> 分流规则。
2. <strong>需要检查或微调的部分：</strong>
   - <strong>DNS 与 TUN 配置段：</strong>旧版 Clash 与现代 Mihomo 在 <code>dns.enhanced-mode</code>（推荐 <code>fake-ip</code>）、<code>respect-rules</code>、<code>sniffer</code> 嗅探与 <code>tun.stack</code>（<code>system</code> / <code>gvisor</code> / <code>mixed</code>）字段上新增或变更了大量默认值，直接沿用几年前的旧 <code>tun</code> 段落容易导致 DNS 泄露或终端无法连通。
   - <strong>Parsers JS 覆写脚本：</strong>CFW 当年流行的预处理 <code>parsers</code> YAML 片段在 Clash Verge Rev 中并不原样执行，需要改写为 Verge Rev 的 <strong>全局扩展配置（Merge）</strong> 或 <strong>全局扩展脚本（Script <code>main(config)</code> 函数）</strong>；而在 Clash Party 中则对应其独立的覆写规则面板。
3. <strong>不能直接混用的部分：</strong>如果你从 Clash 系跨迁移到 <strong>sing-box</strong>（如 SFI / SFM / HomeProxy）或 <strong>v2rayN / Shadowrocket</strong>，请注意它们原生消费的是 JSON 配置或节点 URI 列表，不能直接丢入整份 Clash YAML，应回机场面板复制对应软件格式链接或使用支持多格式转换的客户端（如 Karing、Hiddify）。两种内核的底层差异可进一步阅读[Mihomo 与 sing-box 架构对比](/knowledge/mihomo-vs-singbox/)。

```yaml
# 迁移核对示例：将旧版 CFW 自定义规则片段规范化为现代 Mihomo 扩展覆写（Merge）
# 1. 仅保留你手动添加的补充规则，避免整段覆盖机场新下发的 proxies 与 dns 默认配置
prepend-rules:
  - DOMAIN-SUFFIX,openai.com,AI-OpenAI-Claude
  - DOMAIN-SUFFIX,gemini.google.com,AI-Gemini-SG
  - DOMAIN-SUFFIX,deepseek.com,DIRECT
# 2. 开启现代域名嗅探（Sniffer），替代旧版依赖固定 IP 判断的易失配行为
sniffer:
  enable: true
  parse-pure-ip: true
  sniff:
    TLS:
      ports: [443, 8443]
    HTTP:
      ports: [80, 8080-8880]
```

## 四、Windows 与 macOS 桌面端平滑迁移五步实操（以 Clash Verge Rev 为例）

为了防止“旧软件卸载后新软件还没连上、结果彻底断网无法下载”的尴尬局面，请严格按照<strong>先装新端确认可用 → 再清理旧端</strong>的逆序五步法执行：

1. <strong>第一步：备份旧配置与原订阅链接。</strong>打开仍能运行的旧版 CFW 或 ClashX，把常用订阅链接、自建自定义规则片段复制保存到一个纯文本笔记中；<strong>不要在此时卸载旧软件</strong>，先关闭旧软件的“开机自启”与“系统代理”，然后完全退出。
2. <strong>第二步：从官方仓库获取并验证新客户端。</strong>访问 [Clash Verge Rev 客户端档案](/clients/clash-verge-rev/) 核对官方 GitHub 发布页，根据系统选择安装包（Windows 常规选 <code>x64-setup.exe</code>，macOS 芯片区分 Apple Silicon <code>aarch64.dmg</code> 与 Intel <code>x64.dmg</code>），下载后核对校验和或系统签名。需注意部分开源客户端未支付高额商业签名证书费用，macOS 首次拖入应用程序打开若遇“无法验证开发者”，应在“系统设置 → 隐私与安全性”中确认来源为 GitHub 官方仓库后再点击“仍要打开”；Windows 端若触发 SmartScreen 蓝屏提示，同样须先核对文件名与官方 Release 页面完全一致再放行。
3. <strong>第三步：导入订阅并校验内核版本。</strong>打开 Clash Verge Rev，在<strong>设置 → Clash 内核</strong>确认当前激活的是最新稳定版 <strong>Mihomo（Clash Meta）</strong>；随后进入<strong>配置（Profiles）</strong>粘贴机场订阅链接点击导入，建议开启自动更新并把更新间隔设为 <code>720</code> 分钟。如果你发现个别机场返回的旧订阅链接里节点仍然沿用早期协议，Mihomo 内核依然保持向下兼容，无需担心旧协议无法使用。
4. <strong>第四步：开启规则模式与（按需）TUN 虚拟网卡。</strong>在<strong>代理</strong>页面确认模式为<strong>规则（Rule）</strong>而非全局，测试常用节点延迟绿字；普通浏览器用户在主面板打开<strong>系统代理</strong>即可；若需接管终端命令行、AI IDE 或 Steam 等全系统流量，则进入设置安装<strong>服务模式</strong>后开启 <strong>TUN 模式</strong>（此时保持系统代理关闭，防止浏览器流量重复绕行导致本地回环卡顿）。
5. <strong>第五步：彻底清理卸载旧版 Clash。</strong>确认新客户端已经稳定连网超过 10 分钟后，再卸载旧版 CFW 或把旧版 ClashX 移入废纸篓，并检查系统网络设置里是否残留老旧开机脚本或异常代理端口。

## 五、Android、iOS 与 OpenWrt 路由端迁移要点

不同操作系统的权限模型和存储机制差异很大，移动端与路由器端迁移尤其需要留意以下细节：

- <strong>Android 迁移要点：</strong>在卸载旧版 Clash for Android 或 NekoBox 前，先进入系统“设置 → VPN”取消旧软件的“始终开启的 VPN”锁定；安装 [Clash Meta for Android](/clients/clash-meta-for-android/) 时核对包名为 <code>com.github.metacubex.clash.meta</code>，导入后在配置栏开启定时自动更新，并在系统电池设置中放开后台自启限制。若之前在 NekoBox 里同时保存着非 Clash 的单个节点分享链接，建议同步安装 [v2rayNG](/clients/v2rayng/) 或直接转向支持多协议融合导入的 [Hiddify](/clients/hiddify/) / [Karing](/clients/karing/)。
- <strong>iOS / iPadOS 迁移要点：</strong>由于 Apple 生态的沙盒限制，老旧下架或已停更工具往往无法通过 iOS 新系统的 Network Extension 内存限制导致频繁断流。迁移至 [Shadowrocket](/clients/shadowrocket/) 或 [Stash](/clients/stash/) 时，请先在系统“设置 → VPN 与设备管理”删除旧工具残留的 VPN 描述文件，再在新 App 中导入订阅并授权建立新 VPN 配置；同时注意通过 App Store 产品 ID 核实官方开发者，切忌购买第三方网页的共享外区 Apple ID。
- <strong>OpenWrt 软路由迁移要点：</strong>路由器一旦配置失误可能导致全屋断网，动手前务必在 LuCI 后台“系统 → 备份与升级”生成完整配置备份！如果你当前使用的是旧版 OpenClash 原版核心，只需在插件内将运行核心切换为 Meta（Mihomo）并升级内核二进制文件，即可无缝支持 VLESS 与 Hysteria 2；若打算整体换用现代轻量架构 [Nikki](/clients/nikki/)，请先在系统概览页确认固件版本达到 <code>OpenWrt 24.10+</code>、内核 <code>5.13+</code> 且防火墙为 <code>firewall4</code>。

## 六、迁移后验证与假冒汉化包安全自查清单

迁移完成后，花三分钟对照下面五条清单做一次收尾安全体检，就能彻底告别旧版残留隐患：

1. <strong>假冒源与签名核对：</strong>确认桌面端、Android 与路由器插件全部来自 <code>github.com</code> 对应官方组织或 Apple App Store 正版页面，绝不留存任何网盘下载的“精简整合版”残留程序。
2. <strong>本地端口冲突排查：</strong>如果你在同一台电脑上同时保留了新旧两款代理工具用于过渡，请确认它们的混合代理端口（如默认 <code>7890</code> 或 <code>7897</code>）和外部控制端口（<code>9090</code> / <code>9097</code>）没有冲突，否则后启动的一方会内核启动失败（详见[客户端启动报错诊断](/troubleshooting/client-startup/)）。
3. <strong>关闭新端后的直连恢复测试：</strong>退出新客户端后打开国内常用网站，确认浏览器能正常直连打开，验证没有残留的假代理端口劫持系统网络。
4. <strong>AI 与核心节点定向测试：</strong>迁移到 Mihomo 内核后，原来在旧版里打不开的 VLESS/AnyTLS 节点应当全部恢复可用；如果发现特定 AI 工具报错，请对照[Clash 订阅与分流教程](/guides/clash-subscription/)检查规则组是否被错误匹配成国内直连或受限地区出口。
5. <strong>定期清理旧缓存目录：</strong>迁移稳定一周后，手动删除用户目录下旧版 CFW 遗留的配置备份文件夹（确认其中不含需要保留的自定义节点密钥），防止旧版明文订阅 URL 长期暴露在本地磁盘。
