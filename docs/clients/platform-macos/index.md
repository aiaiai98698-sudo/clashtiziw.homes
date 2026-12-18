---
title: macOS（Apple Silicon / Intel）Clash 与代理客户端推荐
seoTitle: macOS 梯子与 Clash 客户端推荐（2026–2027）：Clash Verge Rev、FlClash、Surge Mac、Stash
description: 面向 Mac（Apple Silicon M1/M2/M3/M4 与 Intel）用户的代理客户端完整指南：深度对比 Clash Verge Rev、FlClash、Clash Party、Clash Nyanpasu、v2rayN、sing-box for macOS、Surge Mac 与 Stash，系统解决 arm64/x86_64 架构选包、Gatekeeper 与 utun 权限授权、zsh/Homebrew/Git/Cursor/Docker 终端代理、iCloud/AirDrop/Tailscale 共存及休眠唤醒断网恢复。
schemaType: CollectionPage
categoryLabel: 客户端平台 · macOS
dataStatus: 客户端知识库 V2.0
reviewedAt: '2026-12-17'
datePublished: '2026-12-17'
dateModified: '2026-12-17'
sourceRef: 客户端知识库 V2.0；推广机场品牌清单 V2.2
breadcrumbLabel: macOS 客户端
faqItems:
  - q: Apple Silicon（M1 至 M4）和 Intel 芯片的 Mac 下载代理客户端时必须区分架构吗？
    a: 必须严格区分。M 系列 Mac 请务必下载文件名带 aarch64 或 arm64 的原生安装包，旧款 Intel Mac 则下载 x64 或 x86_64 版本。虽然部分软件能通过 Rosetta 2 转译运行，但代理内核常驻后台且涉及底层 utun 虚拟网卡与加密吞吐，跑在转译层不仅明显增加 MacBook 发热和掉电，还极易引发辅助工具授权失败或网络抖动。
  - q: macOS 打开从 GitHub 下载的开源代理客户端提示已损坏无法打开或无法验证开发者怎么办？
    a: 这是 macOS Gatekeeper 对未通过苹果公证的开源软件的常规安全拦截。切勿对陌生网站下载的包盲目解除限制。正确流程是先确认下载地址确为官方 GitHub Releases 并用 shasum -a 256 核对校验值，核实无误后在系统设置的隐私与安全性页面点击仍要打开，或在终端仅针对该已验证应用执行一次清除隔离属性命令。
  - q: macOS 上开源免费的 Clash Verge Rev 和付费买断的 Surge Mac、Stash 应该怎么选？
    a: 如果你的核心诉求是导入标准机场 Clash YAML 订阅、配合日常网页与终端分流，免费开源且基于 Mihomo 内核的 Clash Verge Rev 或 Clash Party 已经足够成熟好用；如果你需要专业级 HTTP/HTTPS 抓包调试、Ponte 远程访问家中设备、深度脚本重写与极低电量损耗的原生体验，预算充裕时可考虑官网独立发行的 Surge Mac，或者配合 iPhone/iPad/Apple TV 的 Stash。
  - q: 为什么在 Mac 的 Terminal 或 iTerm2 里执行 brew、git、curl 和 pip 时总是不走代理？
    a: 因为 macOS 系统的网络代理设置主要面向遵守系统配置框架的浏览器与图形应用，大多数命令行工具默认忽略系统代理。解决办法有两种：要么在客户端开启服务模式与 utun 虚拟网卡（增强模式）直接从网络层接管终端流量；要么在 ~/.zshrc 中配置 proxy_on 与 proxy_off 快捷函数按需注入 HTTP_PROXY 与 HTTPS_PROXY 环境变量。
  - q: Mac 开启 Clash TUN 模式后 AirDrop 隔空投送、通用剪贴板或 iPhone 镜像突然失灵怎么办？
    a: 这通常是由于 TUN 虚拟网卡劫持了苹果局域网 mDNS 服务发现，或把局域网与苹果探测域名错误返回了 Fake-IP 地址。只需在客户端的本地覆写配置中把 *.local、*.lan、*.icloud.com、*.apple.com 关键探测域及私有网段放进 fake-ip-filter 与直连规则，并将局域网路由排除在 TUN 接管之外即可恢复无缝协作。
  - q: macOS 上同时使用 Clash 客户端和 Tailscale 或公司企业 VPN 冲突怎么办？
    a: 两类工具都会创建 utun 虚拟接口并修改 macOS 路由表。与 Tailscale 共存时，应把 100.64.0.0/10 私有网段加入 Clash TUN 的路由排除列表，并把 *.ts.net 加入 fake-ip-filter；连接公司 Cisco 或 GlobalProtect 等全流量企业 VPN 时，建议临时关闭 Clash 的 TUN 模式，仅保留系统代理按域名白名单分流，避免双路由表互抢导致掉线。
  - q: MacBook 合盖休眠再打开后网页打不开、终端 DNS 解析超时怎么快速恢复？
    a: 合盖唤醒或切换 Wi-Fi 与手机热点时，macOS 的 mDNSResponder 缓存与旧 utun 路由状态可能短暂错位。可在终端执行 dscacheutil -flushcache && sudo killall -HUP mDNSResponder 刷新系统 DNS 缓存，同时确保 Mihomo 配置中的 default-nameserver 与 proxy-server-nameserver 填写了纯 IP 国内 DNS，避免唤醒后内核陷入解不开机场节点域名的死循环。
  - q: 原版 ClashX 在 macOS 上还能继续用吗，旧配置怎么迁移？
    a: 不建议继续使用。原版 ClashX 早已停更归档，无法解析当下机场主流的 VLESS REALITY、Hysteria 2 与 AnyTLS 协议，且中文搜索结果中混杂大量仿冒钓鱼 DMG 安装包。迁移不需要重新购买机场，只需到机场官网面板复制同一份最新订阅链接，导入活跃维护的 Clash Verge Rev、Clash Party 或 Stash 即可无缝切换。
  - q: Surge Mac 为什么在 Mac App Store 里搜不到，是不是下架了？
    a: 不是下架。Surge 官方网站的购买说明明确指出，Surge Mac 并非通过 Mac App Store 分发，而是通过官方网站提供独立安装包与独立授权许可，因为苹果 Mac App Store 沙盒政策会限制部分专业级系统网络扩展、抓包与增强网关功能。下载时请务必认准官方域名 nssurge.com。
  - q: 在 Mac 上使用 Cursor、VS Code、Claude Code 或 Docker Desktop 走代理有什么特别注意的？
    a: 命令行与 IDE 既可能依赖系统代理，也可能依赖终端环境变量或底层 utun。如果开启了 TUN 模式却发现 Cursor 对话断连，建议在设置中关闭 HTTP/2 并将 AI 域名锁定至新加坡、日本或美国节点；Docker Desktop for Mac 则需在 Settings 的 Resources -> Proxies 中填写本机代理端口，或在 OrbStack 环境下直接复用宿主机网络栈。
  - q: 光速云这类双轨机场在 macOS 上更推荐用自研客户端还是第三方 Clash 客户端？
    a: 光速云是本站唯一商业主推研究样本，资料明确列出同时支持自研客户端及 Clash、Shadowrocket 第三方订阅。如果不写代码、只刷网页和看流媒体，可先通过其自研 Mac 端快速上手；如果日常重度使用 Terminal、Homebrew、Git、Docker、Cursor 并希望精确隔离 AirDrop 与 AI 地区节点，建议在面板复制 Clash 订阅导入 Clash Verge Rev、Clash Party 或 Stash。
---

# macOS（Apple Silicon / Intel）Clash 与代理客户端推荐

<strong>核心结论（Answer-First）：</strong> 在 macOS（涵盖 Apple Silicon M1/M2/M3/M4 与旧款 Intel 机型）上部署代理客户端，第一原则是<strong>先核对 CPU 架构（M 系列必选 `arm64`/`aarch64`，Intel 选 `x64`/`x86_64`）并彻底卸载早已停更的原版 ClashX</strong>。结合稳定性、电池续航、协议前瞻性与开发者终端适配，macOS 平台 2026–2027 年最清晰的三条选型路线是：

1. <strong>开源免费主力（标准 Clash YAML / Mihomo 生态）：</strong> 首选 [Clash Verge Rev](/clients/clash-verge-rev/)（Rust + Tauri 原生轻快、支持 Apple Silicon 原生二进制、特权 Helper 与 `utun` 完善），备选 [Clash Party](/clients/clash-party/)（原 Mihomo Party 更名，覆写可视化丰富）或 [Clash Nyanpasu](/clients/clash-nyanpasu/)；追求多端极简统一可选 [Clash Mi](/clients/clash-mi/)。
2. <strong>开源多核心与 sing-box 原生生态：</strong> 需要精细管理 Xray 与 sing-box 单节点的开发者选 [v2rayN](/clients/v2rayn/)；追求多订阅合并跨端一致选 [Karing](/clients/karing/) 或 [Hiddify](/clients/hiddify/)；偏好零魔改 Apple 原生配置体验选官方 [sing-box for macOS](/clients/sing-box-macos/)（SFM）。
3. <strong>苹果原生商业专业工具：</strong> 预算充裕且需要顶级 HTTP/HTTPS 抓包、网络诊断、脚本改写与极低续航损耗的工程用户，认准官网独立发行的 [Surge Mac](/clients/surge-mac/)；已在 iPhone/iPad/Apple TV 使用 Clash 规则生态的用户可同步了解 [Stash](/clients/stash/)。

下方交互式矩阵已筛选出数据库收录的全部 **macOS 平台在库客户端档案**，方便你按内核归属与维护状态快速检索并查阅独立安装教程。

<ClientMatrix platform-filter="macOS" />

<InPageToc />

---

## 一、Apple Silicon（M1–M4）与 Intel Mac 架构识别及安装包防踩坑指南

macOS 与 Windows 最大的工程差异之一，在于近六年的 Mac 设备横跨了两套完全不同的底层指令集——**Apple Silicon（ARM64，即 M1/M2/M3/M4 全系芯片）** 与 **Intel（x86_64）**。尽管苹果提供了极为顺滑的 Rosetta 2 转译层，但把代理客户端误装成 Intel 版本跑在 M 系列 MacBook 上，是许多用户遇到发热异常、电池续航骤降、`utun` 虚拟网卡权限授权失败甚至高带宽下吞吐腰斩的隐蔽元凶。

### 1. 一秒精准确认本机芯片架构

打开系统自带的“终端（Terminal）”，运行下面一条命令即可零歧义核对当前系统指令集：

```bash
uname -m
# 输出 arm64  -> Apple Silicon（M1 / M2 / M3 / M4 系列），必须下载 arm64 / aarch64 / apple-silicon 包
# 输出 x86_64 -> Intel 处理器 Mac，必须下载 x64 / x86_64 / intel 包
```

在官方 GitHub Releases 资产列表中，各项目的命名略有差异，对照下表选包即可永不选错：
- <strong>Apple Silicon（`arm64`）常见命名后缀：</strong> `aarch64.dmg`、`arm64.dmg`、`macos-arm64`、`darwin-arm64` 或双架构合集 `universal.dmg`；
- <strong>Intel Mac（`x86_64`）常见命名后缀：</strong> `x64.dmg`、`x86_64.dmg`、`amd64.dmg`、`macos-intel` 或 `universal.dmg`。

如果你电脑里已经装了代理软件，不确定它是不是不小心装成了 Intel 转译版，可以打开系统自带的“活动监视器（Activity Monitor）”，在“CPU”标签页右上角搜索客户端名称或内核名（如 `mihomo`、`sing-box`、`xray`），查看“种类（Kind）”一列：显示为 **Apple** 代表原生运行；如果在 M1/M2/M3/M4 电脑上显示为 **Intel**，就说明你的核心正在通过 Rosetta 2 吃力转译，建议立刻备份订阅链接并替换为原生 `arm64` 安装包。

此外，macOS 从 Ventura、Sonoma 演进到 Sequoia 及更高版本后，苹果持续收紧了三项系统级管控：第一，后台常驻服务与特权 Helper 被统一纳入“系统设置 -> 通用 -> 登录项与扩展”管理，用户误关后台项会直接导致 TUN 瘫痪；第二，macOS Sequoia 引入了更频繁的“本地网络访问（Local Network）”隐私授权弹窗，客户端首次探测局域网或接管本地端口时必须点击“允许”，否则会出现局域网共享与本地面板连接失败；第三，未公证开源二进制的 Gatekeeper 拦截交互位置已从旧版弹窗移至“隐私与安全性”面板底部，因此千万不要再照搬五年前的老博客教程去盲目敲系统命令。

### 2. 为什么必须彻底告别原版 ClashX 与不明来源的魔改包

很多老 Mac 用户对早年的菜单栏小猫咪原版 **ClashX** 感情很深，觉得它体积小、不占 Dock 栏。但必须正视的现实是：原版 ClashX 早已停止维护归档，它内置的旧核完全无法解析当下主流机场广泛采用的 **VLESS REALITY、AnyTLS、Shadowsocks-2022 与 Hysteria 2** 协议；同时，在 macOS Sonoma、Sequoia 及更高版本中，旧版 ClashX 的特权辅助工具（`ProxyConfig` / Helper）经常因为签名与系统扩展策略变更而彻底罢工。更危险的是，中文搜索引擎排名靠前的“ClashX 中文官网”“ClashX Pro 免费破解版”几乎清一色是伪装成代理工具的 macOS 信息窃取木马（专门窃取 Chrome/Safari 密码、钥匙串与钱包扩展数据）。

从旧版 ClashX 迁移到 [Clash Verge Rev](/clients/clash-verge-rev/)、[Clash Party](/clients/clash-party/) 或 [Stash](/clients/stash/) 同样不需要重买机场套餐，只需重新从机场官方后台复制最新订阅链接导入即可。完整安全平替清单见 [原版 Clash、Clash for Windows 与 ClashX 停更迁移指南](/clients/deprecated-clash-migration/)。

---

## 二、macOS 在库代理客户端全景横评：开源免费系 vs 苹果原生付费系

本站数据库覆盖 macOS 环境的客户端横跨开源 Mihomo 阵营、sing-box 阵营、Xray 多核心阵营以及 Apple 原生商业软件。以下表格按真实工程指标（而非颜值口碑）全面拆解它们的差异，帮你一次选到位：

| 客户端（规范档案） | 底层内核 / 生态 | 分发与授权模式 | 流量接管与系统集成 | 续航与资源开销 | 核心优势与核验提醒 | 推荐画像 |
|---|---|---|---|---|---|---|
| [Clash Verge Rev](/clients/clash-verge-rev/) | Mihomo（Clash Meta） | GitHub 开源免费 | 系统代理 + 服务模式/特权 Helper `utun` | Rust + Tauri，使用 macOS 原生 WebKit，内存远低于 Electron | 综合最均衡；支持全局 Merge/Script 本地覆写与菜单栏快捷切换 | 绝大多数 Mac 日常办公与开发者首选 |
| [Clash Party](/clients/clash-party/) | Mihomo（原 Mihomo Party） | GitHub 开源免费 | 系统代理 + 增强 TUN 面板 | Electron 应用，内存略高于 Tauri | 已由 Mihomo Party 更名为 Clash Party；图形化覆写细粒度高，macOS 安装包按发布页资产核对 | 偏好完整可视化开关、懒得手改 YAML 者 |
| [Clash Nyanpasu](/clients/clash-nyanpasu/) | Mihomo / 多内核 | GitHub 开源免费 | 系统代理 + 服务模式 TUN | Tauri + 原生 WebKit，较轻量 | 配置链增强与多内核切换能力强，适合深度折腾玩家 | 进阶桌面配置控与内核测试用户 |
| [FlClash](/clients/flclash/) | ClashMeta / Mihomo | GitHub 开源免费 | 系统代理 + TUN（按版本核对） | Flutter 原生渲染，界面流畅 | 跨 Mac/Windows/Android 界面一致；数据库注明原仓库跳转至 `concord-net/FlClash`，务必核验发布页签名 | 看重多端统一体验且会核验哈希的用户 |
| [Clash Mi](/clients/clash-mi/) | Mihomo | GitHub / 官方渠道 | 跨平台 Mihomo 规则代理 | 轻量跨端架构 | KaringX 团队出品，与 Karing 为不同独立软件，面向五大系统原生 YAML 管理 | 希望全设备统一轻量化 Mihomo 界面者 |
| [v2rayN](/clients/v2rayn/) | Xray-core / sing-box | GitHub 开源免费 | 系统代理 + TUN（按核心配置） | 跨平台桌面框架，中等 | 对 Xray 新传输特性支持最快，适合管理自建单节点与多机场非 Clash 订阅 | 工程师、自建节点运维与多核心测试者 |
| [Karing](/clients/karing/) | sing-box 生态 | GitHub / 商店（按渠道核对） | 系统代理 + TUN，支持多订阅合并 | Flutter 跨平台，较省心 | 以 sing-box 引擎兼容 Clash 规则，非常适合把多家订阅融合成一套路由 | 多机场用户与苹果/安卓/Windows 混用家庭 |
| [Hiddify](/clients/hiddify/) | sing-box / Xray 多协议 | GitHub 开源免费 | 一键系统代理 / TUN | Flutter 跨平台 | 极简多协议自适应导入，新手零门槛；精细规则定制弱于 Mihomo 系 | 不想折腾配置、只想导入即连的轻度用户 |
| [sing-box for macOS](/clients/sing-box-macos/) | sing-box 官方 SFM | 官方独立分发 / Apple 文档复核 | 原生 Apple Network Extension | Swift 原生外壳 + sing-box 核心，极省电 | SagerNet 官方亲儿子，零魔改、紧跟新特性；侧重原生 JSON 配置而非普通机场订阅 | 精通 sing-box JSON 与追求极致原生简洁者 |
| [Surge Mac](/clients/surge-mac/) | Surge 独立原生引擎 | 官网独立授权付费（非 Mac App Store） | 顶级 Enhanced Mode 增强接管 + 局域网网关 | 纯原生开发，MacBook 续航表现标杆 | 支持 MITM 抓包、HTTP 重写、脚本、Ponte 回家与网络性能剖析；价格较高，需官网核对授权 | 专业 Mac 开发者、网络工程师与重度 Apple 玩家 |
| [v2rayA](/clients/v2raya/) | Xray 系核心 | GitHub 开源免费 | 浏览器 Web 面板管理 | 后台守护进程轻量运行 | 偏向 Linux 主机/网关定位，项目亦列 macOS 支持，适合纯浏览器管理偏好者 | 偏好 Web 控制台与命令行服务化管理者 |
| [Stash](/clients/stash/) | Apple 原生（Clash 风格） | 非国区 App Store 买断 | Apple Network Extension | 原生级省电与规则优化 | 深度兼容 Clash 风格策略组与覆写（需按版本核对 Mihomo 差异），适合配合 iPhone/iPad/Apple TV 生态使用 | 苹果全家桶且重度依赖 Clash 规则体系者 |

### 为什么 MacBook 选客户端特别看重“前端框架与电量消耗”？

在插电台式机上，Electron 客户端多占 300MB 内存和 3% 的后台 CPU 几乎无感；但在不插电移动办公的 MacBook Air / MacBook Pro 上，代理客户端是唯一一个从开机一直运行到关机的后台常驻程序。你会发现：
- 使用 macOS 原生框架编写的 [Surge Mac](/clients/surge-mac/)、[sing-box for macOS](/clients/sing-box-macos/) 以及采用系统内置 WebKit 的 Tauri 客户端（[Clash Verge Rev](/clients/clash-verge-rev/)、[Clash Nyanpasu](/clients/clash-nyanpasu/)），在日常合盖与轻度网页浏览时“活动监视器”中的能耗影响极低；
- 同时，开启高频率的自动延迟测速（例如每 30 秒对上百个节点全部发起一次 URL-Test）或把日志级别开在 `debug` 刷屏写入磁盘，才是导致笔记本发热掉电的常见隐形杀手——日常使用务必把测速间隔设为 `300` 秒以上，日志级别保持 `info` 或 `warning`。

### 逐款实战评估：macOS 主流客户端的真实边界与避坑细节

对比表格之外，结合长期在 Apple Silicon 与 Intel Mac 上实际运行的经验，以下是九款核心方案最值得提前了解的实战特性与短板边界：

1. <strong>[Clash Verge Rev](/clients/clash-verge-rev/)：</strong> 目前 macOS 开源阵营里综合完成度最高的主力选择。依托 Rust 与 macOS 系统原生 WebKit 渲染，窗口响应清脆、后台常驻内存控制极佳，且内置菜单栏快速切换模式（规则/全局/直连）与节点选择。需要注意的细节是：升级跨大版本时如果遇到服务模式状态异常，先在设置中卸载旧版服务模式、退出重开后再重新安装授权即可恢复。
2. <strong>[Clash Party](/clients/clash-party/)：</strong> 原 Mihomo Party 更名而来，官方仓库位于 `mihomo-party-org/clash-party`。如果你希望把 DNS、Sniffer、TUN 路由排除、Sub-Store 本地集成与覆写脚本全部通过可视化表单配置而少碰手写 YAML，它的上手体验非常直观；但因为底层是 Electron 框架，在 8GB 内存的 MacBook Air 上长期开着主窗口时内存占用明显高于 Tauri 客户端，建议配完规则后直接关闭主窗口仅保留菜单栏托盘，且每次下载前需按官方 Release 核对对应 macOS 架构安装包。
3. <strong>[Clash Nyanpasu](/clients/clash-nyanpasu/)：</strong> 同样采用 Tauri 轻量化路线，核心卖点在于对多内核切换与多层配置文件合并链（Merge Chain）的深度支持，适合习惯把多套通用规则库与自建节点进行精细编排的技术用户；纯新手日常使用不如 Clash Verge Rev 简洁。
4. <strong>[FlClash](/clients/flclash/) 与 [Clash Mi](/clients/clash-mi/)：</strong> 两款都是面向多平台统一体验的 Mihomo 客户端。[FlClash](/clients/flclash/) 界面现代且与安卓端高度统一，但务必牢记数据库核验事实——其原仓库 `chen08209/FlClash` 已跳转至 `concord-net/FlClash`，下载前必须自行复核新仓库发布者与文件校验和，绝不轻信搬运镜像；[Clash Mi](/clients/clash-mi/) 由 KaringX 团队独立维护（与 Karing 是不同软件实体），覆盖五大系统，适合希望用极简统一交互管理标准 Clash YAML 的用户。
5. <strong>[v2rayN](/clients/v2rayn/)：</strong> 早已不再是 Windows 专属工具，官方同样提供面向 macOS（含 Apple Silicon 与 Intel）的跨平台桌面版本，内置 Xray-core 与 sing-box 多核心调度能力。如果你的核心痛点是验证自建 VPS 的 VLESS REALITY / XHTTP 单节点，或者手头订阅以 Base64 通用节点链接为主，v2rayN 的透明度远高于黑盒工具；但若习惯标准 Clash 策略组自动分流，还是 Mihomo 系客户端更省心。
6. <strong>[Karing](/clients/karing/) 与 [Hiddify](/clients/hiddify/)：</strong> 均属于 sing-box 跨平台生态。[Karing](/clients/karing/) 的突出价值在于把多家不同机场的订阅自动聚合去重并兼容 Clash 路由规则，非常适合多订阅灾备用户；[Hiddify](/clients/hiddify/) 则胜在导入极简、对新手零压力，缺点是在复杂苹果生态排除项和精细 AI 分流规则的可控度上偏弱。
7. <strong>[sing-box for macOS](/clients/sing-box-macos/)（SFM）：</strong> SagerNet 官方苹果原生客户端家族中的 macOS 成员，直接调用苹果原生 Network Extension 框架，在省电、内存占用和紧跟 sing-box 最新协议（如 AnyTLS、Hysteria 2、TUIC v5、`.srs` 二进制规则集）方面堪称极客标杆。唯一的门槛是它更面向规范的原生 sing-box JSON 配置，普通机场的传统 Clash 链接往往无法裸导，需要配合原生 sing-box 订阅或自行维护配置模板，且分发入口应定期从官方文档复核。
8. <strong>[Surge Mac](/clients/surge-mac/)：</strong> 苹果生态中公认的专业级商业标杆，必须通过官方网站 `nssurge.com` 独立购买与下载（明确不走 Mac App Store 分发）。它不仅提供极低功耗的原生网络接管（Enhanced Mode）与局域网代理网关模式（可让家中 Apple TV、游戏机直接将 Mac 作为旁路由网关），还集成了工业级 HTTP/HTTPS MITM 抓包、请求改写、脚本调试、网络延迟剖析以及无需公网 IP 即可安全连回家中 Mac 的 Ponte 功能。如果你只是偶尔查资料看视频，它的授权价格确实偏高；但如果你是全职 Mac/iOS 开发者或重度网络工程师，它所节省的调试与排障时间往往远超软件本身的授权成本。
9. <strong>[Stash](/clients/stash/)：</strong> 专为苹果全家桶打造、深度兼容 Clash 风格规则与策略组的原生商业工具。对于已经在 iPhone、iPad 或 Apple TV 上使用 Stash 且依赖 iCloud 跨设备自动同步配置与覆写规则的用户而言，在支持的应用商店生态下保持统一配置语言极为舒适；但需要注意 Stash 采用自研原生实现而非直接套壳 Mihomo 二进制，涉及个别前沿 Mihomo 新语法时仍应查阅当前版本文档核对兼容度。

---

## 三、Gatekeeper 拦截、“已损坏”提示与特权辅助工具（Helper / utun）安全授权指南

macOS 的安全机制（Gatekeeper 与公证 Notarization）比 Windows 更加严格。绝大多数免费开源代理客户端的开发者不会每年花费资金去购买并维护随时可能被撤销的苹果开发者公证签名，因此你在 macOS Sonoma、Sequoia 及更新系统上第一次打开从 GitHub 下载的 `.dmg` 时，几乎百分之百会撞上两个经典弹窗：<strong>“无法打开 XXX，因为 Apple 无法检查其是否包含恶意软件”</strong>，或者更吓人的<strong>“XXX 已损坏，无法打开。你应该将它移到废纸篓”</strong>。

### 1. 解除 Gatekeeper 前的绝对红线：先核验官方源与 SHA256 哈希

看到“已损坏”三个字时，千万不要下意识复制网上教程里的 `xattr` 命令就往终端里贴！那条命令会彻底绕过苹果的隔离保护——如果你下载的是搜索引擎里的假冒钓鱼 DMG，执行它就等于亲手给木马打开大门。

正确的安全授权流程必须严格按以下三步执行：

```bash
# 第一步：确认你的下载链接精确来自官方 GitHub 仓库（如 github.com/clash-verge-rev/clash-verge-rev）
# 第二步：进入下载目录，计算本地 DMG 文件的 SHA256 值，与官方 Release 页面公布的校验值逐位比对
shasum -a 256 ~/Downloads/Clash.Verge_*.dmg

# 第三步：将应用拖入 /Applications（应用程序）文件夹。
# 优先通过图形界面放行：系统设置 -> 隐私与安全性 -> 向下滚动找到对应拦截提示 -> 点击“仍要打开”并输入指纹/密码。
# 仅当系统提示“已损坏”且图形界面没有“仍要打开”按钮、且你已 100% 核验完官方 SHA256 后，再执行单应用清除隔离属性：
xattr -dr com.apple.quarantine "/Applications/Clash Verge.app"
```

注意最后一个细节：<strong>永远只对 `/Applications/` 下单个你亲自校验过的 `.app` 执行 `xattr`</strong>，绝不要为了图省事去执行 `sudo spctl --master-disable` 永久关闭全系统“任何来源”安全门禁。

### 2. 特权辅助工具（Privileged Helper）与 Apple Network Extension 的区别

在 macOS 上开启增强模式或 TUN 虚拟网卡时，不同客户端采用两种截然不同的底层授权体系：
- <strong>特权辅助工具（`SMJobBless` / Service Mode）：</strong> [Clash Verge Rev](/clients/clash-verge-rev/)、[Clash Party](/clients/clash-party/) 等开源客户端采用此方案。首次安装服务模式或开启 TUN 时，系统会弹出管理员密码授权框，在 `/Library/PrivilegedHelperTools/` 与 `/Library/LaunchDaemons/` 注册一个高权限常驻守护进程，用于创建 `utun` 虚拟网卡并配置系统路由与 DNS。授权一次后，以后开机即可无感自动拉起 TUN，不再反复弹密码框。
- <strong>Apple Network Extension（`NEPacketTunnelProvider`）：</strong> [Surge Mac](/clients/surge-mac/)、[sing-box for macOS](/clients/sing-box-macos/) 与 [Stash](/clients/stash/) 等遵循苹果原生网络扩展规范的软件采用此方案。开启增强接管时，系统会在“系统设置 -> 通用 -> 登录项与扩展 -> 网络扩展”以及“网络 -> VPN 与过滤条件”中生成原生配置条目。如果升级 macOS 大版本后发现增强模式开关失效，第一时间去“系统设置 -> 隐私与安全性 / 网络扩展”检查是否需要重新点击“允许”。

### 3. 企业 MDM 受管 Mac（无管理员权限）的合规轻量化代理方案

许多在科技公司或外企工作的工程师使用的是由公司 IT 统一托管（Jamf / MDM）的 MacBook Pro，普通账户既无法输入管理员密码安装 `/Library/PrivilegedHelperTools`，也可能被安全基线禁止加载第三方 `utun` 网络扩展。在这种情况下，绝不要尝试绕过企业安全策略，而是采用<strong>纯用户态无特权三件套</strong>同样能顺畅完成开发与办公：
1. 将经过官方哈希核验的客户端放在个人主目录 `~/Applications` 下运行，仅启用应用层的<strong>系统代理模式</strong>（或连系统代理都不改，只监听本地 `127.0.0.1:7897`）；
2. 浏览器端使用 Chrome/Edge 配合 ZeroOmega 扩展按域名指向 `127.0.0.1:7897`，与公司内网 OA、邮箱和 SSO 登录页完全物理隔离；
3. 终端里按本文第五章配置 `~/.zshrc` 的 `proxy_on` 与 Git 专属 `github.com` 代理。整套流程零管理员权限、零修改系统路由表、零干扰企业 VPN 与安全审计。

---

## 四、macOS 系统代理与 TUN（utun）增强模式原理解析及混合配置策略

在 macOS 上，“该只开系统代理，还是常驻开 TUN（`utun`）？”是困扰很多 Mac 用户的老问题。把底层原理拆清之后，你会发现两者并非谁完全淘汰谁，而是各有最擅长的应用场景。

### 1. macOS 系统代理（`scutil --proxy`）的工作真相

当你在客户端打开“设置系统代理（Set as System Proxy）”时，客户端会调用 macOS 的 `networksetup` 接口，给当前活跃网络端口（如 `Wi-Fi` 或 `USB 10/100/1000 LAN`）写入 HTTP、HTTPS 和 SOCKS 代理地址。你可以在终端随时运行 `scutil --proxy` 查看到底有没有真正生效：

```bash
scutil --proxy
# 正常开启系统代理时，可以看到：
# HTTPEnable : 1, HTTPPort : 7897, HTTPProxy : 127.0.0.1
# HTTPSEnable : 1, HTTPSPort : 7897, HTTPSProxy : 127.0.0.1
# SOCKSEnable : 1, SOCKSPort : 7897, SOCKSProxy : 127.0.0.1
```

Safari、Chrome、Edge、Apple Mail 以及多数基于系统 `NSURLSession` 的原生 Mac 应用会自动读取这些参数。它的优点是<strong>极度省电、绝不碰系统路由表、完全不干扰 AirDrop、局域网共享与公司 VPN</strong>；缺点是 Terminal 里的 `curl`、`git`、`brew`、Python、Node、Go、Rust 工具链、Docker 容器以及几乎所有 UDP 流量默认都会无视 `scutil --proxy`。

### 2. TUN（`utun`）增强模式的优势与代价

开启 TUN 模式后，内核会在 macOS 中创建一个新的 `utunX` 虚拟网卡接口（可通过 `ifconfig | grep -A 3 utun` 观察），并向内核路由表注入覆盖默认流量的路由规则，同时将本机 DNS 指向代理内核监听地址。它的优势是<strong>真正的全系统透明接管</strong>——终端、脚本、IDE 插件、Steam 游戏、Discord 语音无需任何环境变量即可自动按规则分流，同时配合 Fake-IP 从根源阻断 DNS 泄漏。代价则是略微增加常驻电量消耗，且如果不配置好排除规则，容易与苹果局域网生态（AirDrop/Handoff）或企业 VPN 发生路由争抢。

### 3. 推荐给 Mac 用户的“双策略黄金用法”

- <strong>日常桌面插电开发 / 重度 AI 与终端工作流：</strong> 常驻开启 <strong>TUN（`utun`）模式</strong>，同时按本文第六章配置好完整的苹果生态 `fake-ip-filter` 与局域网路由排除清单；此时可以关闭“系统代理”开关，避免部分软件双重代理引发奇怪的 TLS 报错。
- <strong>外出咖啡馆用电池办公 / 需要频繁连公司企业 VPN：</strong> 关闭 TUN，仅开启<strong>系统代理</strong>满足浏览器和日常办公软件，在 Terminal 需要临时拉取 GitHub 代码或更新 Homebrew 时，敲一个快捷命令 `proxy_on` 开启当前标签页终端代理即可，省电与稳定性兼得。

### 4. 多网卡接口切换（雷电扩展坞有线网 / Wi-Fi / iPhone USB 共享）与 IPv6 泄漏细节

很多桌面固定工位的 MacBook 用户同时插着雷电扩展坞千兆网线并连着公司 Wi-Fi，或者出差时直接插 USB-C 线使用 iPhone 个人热点。macOS 的系统代理配置是<strong>按单个网络服务接口分别保存的</strong>！你可以运行 `networksetup -listallnetworkservices` 查看系统里所有的接口名称（例如 `Wi-Fi`、`USB 10/100/1000 LAN`、`Thunderbolt Bridge`、`iPhone USB`）。如果某款客户端只给 `Wi-Fi` 写入了系统代理，而你的扩展坞有线网卡在“系统设置 -> 网络 -> 设定服务顺序”中排在 Wi-Fi 之上，就会出现“明明客户端显示系统代理已开启，但网页全部直连翻不出去”的经典乌龙。

解决它有两个办法：要么开启 `utun` 增强模式并确保 `auto-detect-interface: true` 自动跟踪主出口；要么在使用系统代理时，先关闭客户端的系统代理开关再重新打开一次，让客户端把当前处于顶部活跃态的有线或 USB 网络服务一并刷新写入。

同样地，在国内广泛部署家庭双栈 IPv6 宽带的环境下，如果 Mac 获取了原生 IPv6 地址但所购机场节点仅支持 IPv4 转发，浏览器访问 Google、YouTube 或 Cloudflare 站点时可能因 macOS 优先尝试 IPv6 而出现卡顿或真实运营商地址侧漏。稳妥做法是在 Mihomo 全局覆写中明确设置 `ipv6: false`，让代理内核统一收敛至 IPv4 代理链路，而无需破坏本地宽带本身的 IPv6 连通性。

---

## 五、macOS 开发者终端全栈代理实战：zsh、Homebrew、Git、Python、Cursor 与 Docker Desktop

macOS 是绝大多数软件工程师与 AI 研究者的主力开发机。下面整理了一套经过长期实战验证、全部可直接复制粘贴的终端与工具链代理配置（端口以 [Clash Verge Rev](/clients/clash-verge-rev/) 默认 `7897` 为例；如果你使用 [Clash Party](/clients/clash-party/) 或 `7890` 端口、[Surge Mac](/clients/surge-mac/) `6152` 端口、[v2rayN](/clients/v2rayn/) `10808` 端口，只需修改函数默认端口数字即可）。

### 1. `~/.zshrc` 优雅快捷开关（不污染常态环境）

千万不要把 `export http_proxy=...` 裸写在 `~/.zshrc` 里永久全局生效！一旦哪天你没开客户端，或者运行依赖本地微服务通信的测试脚本，写死的代理变量会导致一堆莫名其妙的 `Connection refused`。最佳工程实践是写入三个轻量函数：

```zsh
# 追加到 ~/.zshrc 后运行 source ~/.zshrc 生效
proxy_on() {
  local port="${1:-7897}"
  export http_proxy="http://127.0.0.1:${port}"
  export https_proxy="http://127.0.0.1:${port}"
  export all_proxy="socks5://127.0.0.1:${port}"
  export HTTP_PROXY="$http_proxy"
  export HTTPS_PROXY="$https_proxy"
  export ALL_PROXY="$all_proxy"
  export no_proxy="localhost,127.0.0.1,::1,.local,.lan,10.0.0.0/8,172.16.0.0/12,192.168.0.0/16,100.64.0.0/10"
  export NO_PROXY="$no_proxy"
  echo "终端代理已开启 -> 127.0.0.1:${port}"
}

proxy_off() {
  unset http_proxy https_proxy all_proxy HTTP_PROXY HTTPS_PROXY ALL_PROXY no_proxy NO_PROXY
  echo "终端代理已关闭"
}

proxy_status() {
  echo "HTTP_PROXY=${HTTP_PROXY:-未设置}"
  echo "ALL_PROXY=${ALL_PROXY:-未设置}"
  curl -I -s --max-time 4 https://www.google.com | head -n 1 || echo "连通测试超时"
}
```

### 2. Homebrew、Git HTTPS 与 GitHub SSH-over-443

- <strong>Homebrew：</strong> `brew update` 与 `brew install` 底层依赖 `curl` 与 `git`，只要在终端执行 `proxy_on` 或已开启客户端 `utun` 模式，下载 GitHub Bottles 和 Formulae 即可立刻满速；切勿再混用过时的国内镜像环境变量导致新版本公式缺失。
- <strong>Git 按域名精准走代理（绝不拖慢公司内网 GitLab）：</strong>

```bash
# 仅让 github.com 走本机代理，公司私有 Git 与 Gitee 保持直连
git config --global http.https://github.com.proxy http://127.0.0.1:7897
git config --global https.https://github.com.proxy http://127.0.0.1:7897
```

- <strong>GitHub SSH 穿透（使用 macOS 自带 `nc`，免装额外工具）：</strong> 编辑 `~/.ssh/config` 加入以下片段，即可让 `git@github.com:...` 稳走 SOCKS5 代理且走 443 端口穿透严格办公网防火墙：

```text
Host github.com
  Hostname ssh.github.com
  Port 443
  User git
  ProxyCommand nc -X 5 -x 127.0.0.1:7897 %h %p
```

### 3. Python（`pip` / `uv`）、Node（`npm` / `pnpm`）、Go、Rust 与 AI CLI

- <strong>Python / `pip` / `uv` / `conda`：</strong> 全部原生遵循 `HTTP_PROXY`/`HTTPS_PROXY`。唯一需要注意的坑是：某些 Python 老版本 `requests` 或 `httpx` 遇到 `ALL_PROXY=socks5://...` 而本机没装 `pysocks` 包时会报错 `Missing dependencies for SOCKS support`。如果遇到该报错，执行 `unset ALL_PROXY all_proxy` 只保留 HTTP/HTTPS 代理，或安装 `pip install pysocks` 即可秒解。
- <strong>Cursor / VS Code / Claude Code / Gemini CLI：</strong> 终端型 AI 编程工具（如 Claude Code、Gemini CLI）高度依赖长连接 SSE 流式响应与纯净出口 IP。在 macOS 上务必将 `anthropic.com`、`claude.ai`、`openai.com`、`chatgpt.com`、`generativelanguage.googleapis.com` 与 `cursor.com` 强制分流至新加坡、日本或美国纯净节点，避开常被限制的香港出口；若 Cursor 仍频繁断流，在设置中关闭 HTTP/2。
- <strong>Docker Desktop for Mac / OrbStack / Colima：</strong>
  - 使用 <strong>Docker Desktop</strong> 时，打开顶部鲸鱼图标 -> `Settings -> Resources -> Proxies`，启用手动代理并填入 `http://127.0.0.1:7897`（注意新版 Docker Desktop 会自动把宿主机回环映射给内部 Linux 虚拟机）；
  - 使用 <strong>OrbStack</strong>（Apple Silicon Mac 极力推荐的轻量替代品）时，OrbStack 原生深度集成 macOS 网络栈，宿主机开启系统代理或 `utun` 后容器拉取镜像通常开箱即通，几乎无需手改 daemon JSON。

### 4. 移动开发与跨工具链专项：Xcode / SwiftPM / Gradle 与局域网真机代理共享

除了日常前端与后端命令行，Mac 上还有两类重度开发场景特别容易在代理环节卡住：

- <strong>Xcode Swift Package Manager、CocoaPods 与 Android Studio Gradle：</strong> SwiftPM 底层依赖系统的 `git` 与 `URLSession`，开启 `utun` 模式或配好前面 Git 的 `github.com` 代理即可解决拉包卡死；CocoaPods 若拉取 GitHub Specs 慢，同样直接受益于 `proxy_on` 或 `utun`；而 Android Studio 的 Gradle 构建运行在独立 JVM 进程中，有时会无视系统代理，建议在 `~/.gradle/gradle.properties` 中按需加入 `systemProp.http.proxyHost=127.0.0.1`、`systemProp.http.proxyPort=7897`（及对应的 `https` 条目），或在无需代理时注释掉。
- <strong>让局域网内的 iPhone / iPad / Apple TV 或 Xcode 模拟器共享 Mac 代理：</strong> 如果你正在用 Mac 调试移动端海外 API，或者客厅的 Apple TV 暂时没有装独立代理客户端，只需在 Mac 客户端设置中开启“允许局域网连接（Allow LAN）”，在终端运行 `ipconfig getifaddr en0`（有线网通常为 `en1` 或其他接口，可在网络设置查看）查到 Mac 局域网 IP（例如 `192.168.1.88`），再在局域网设备的 Wi-Fi HTTP 代理中填入 `192.168.1.88` 与端口 `7897` 即可共享分流。需要提醒的是：macOS 防火墙如果开启了“阻止所有传入连接”，会拦住局域网设备访问你的代理端口，需在“系统设置 -> 网络 -> 防火墙 -> 选项”中允许客户端接收传入连接；而且<strong>一旦带着 MacBook 离开家连入咖啡馆、酒店或机场公共 Wi-Fi，务必第一时间关闭“允许局域网连接”</strong>，防止陌生同网段设备扫描蹭网。

---

## 六、苹果生态共存与防冲突配置：iCloud、AirDrop、Handoff、Tailscale 与企业 VPN

这是 macOS 代理配置里<strong>含金量最高、也最容易被普通教程忽略的实战章节</strong>。苹果设备之间之所以丝滑，全靠底层密集的 mDNS 多播发现、点对点 AWDL 链路以及一系列苹果自有探测域名。一旦你照搬了粗放的 Windows 或软路由配置开启 `utun` + `fake-ip`，立刻就会出现“Mac 传不了照片给 iPhone”“Apple Watch 突然无法自动解锁 MacBook”“iPhone 镜像连不上”“Time Machine 找不到局域网 NAS”等一连串诡异故障。

### 1. macOS 专属 Mihomo 苹果生态护航覆写配置（直接复制可用）

在 [Clash Verge Rev](/clients/clash-verge-rev/) 或 [Clash Party](/clients/clash-party/) 的全局扩展覆写（Merge）中加入以下配置段，即可让 `utun` 增强模式与全部苹果生态服务、局域网 NAS 及 Tailscale 和平共处：

```yaml
# macOS 专属苹果生态与 Tailscale 共存覆写模板（Mihomo 内核）
dns:
  enable: true
  enhanced-mode: fake-ip
  fake-ip-range: 198.18.0.1/16
  # 引导 DNS 必须使用纯 IP，防止 Mac 休眠唤醒后陷入解析死循环
  default-nameserver:
    - 223.5.5.5
    - 119.29.29.29
  proxy-server-nameserver:
    - https://223.5.5.5/dns-query
    - https://119.29.29.29/dns-query
  fake-ip-filter:
    # 局域网与苹果 Bonjour / mDNS / AirDrop / HomeKit / Time Machine 核心放行
    - "*.lan"
    - "*.local"
    - "*.localdomain"
    - "*.home.arpa"
    - "localhost.ptlogin2.qq.com"
    - "time.*.com"
    - "time.*.gov"
    - "time.*.apple.com"
    - "ntp.*.com"
    - "+.stun.*.*"
    - "+.stun.*.*.*"
    - "+.stun.*.*.*.*"
    - "lens.l.google.com"
    - "*.push.apple.com"
    - "captive.apple.com"
    - "connectivitycheck.gstatic.com"
    # Tailscale 内网 MagicDNS 必须返回真实 100.x IP
    - "*.ts.net"

tun:
  enable: true
  stack: mixed
  auto-route: true
  auto-detect-interface: true
  dns-hijack:
    - any:53
  # 严格排除本地私有网段、多播网段与 Tailscale 100.64/10，保护 AirDrop / NAS / 组网
  route-exclude-address:
    - 192.168.0.0/16
    - 10.0.0.0/8
    - 172.16.0.0/12
    - 100.64.0.0/10
    - 169.254.0.0/16
    - 224.0.0.0/4
    - fe80::/10
    - fc00::/7

prepend-rules:
  # 苹果云上贵州核心直连与局域网设备直连，避免 iCloud 备份刷爆机场流量
  - IP-CIDR,100.64.0.0/10,DIRECT,no-resolve
  - DOMAIN-SUFFIX,icloud.com.cn,DIRECT
  - DOMAIN-SUFFIX,icloud-content.com,DIRECT
  - DOMAIN-SUFFIX,apple-cloudkit.com,DIRECT
  - DOMAIN-SUFFIX,mzstatic.com,DIRECT
  - DOMAIN-SUFFIX,tailscale.com,DIRECT
  - DOMAIN-SUFFIX,ts.net,DIRECT
```

### 2. iCloud 专用代理（Private Relay）与企业 VPN 避坑说明

- <strong>iCloud+ 专用代理（Private Relay）：</strong> 苹果 iCloud 专用代理本质上是 Safari 浏览器内建的双跳加密隧道。当它与 Clash / Surge / sing-box 同时开启时，Safari 流量会出现双重加密绕路、地区分流完全失效、网页加载极其缓慢甚至直接白屏。<strong>只要在 Mac 上使用第三方代理客户端，强烈建议前往“系统设置 -> Apple 账号 -> iCloud -> 专用代理”将其关闭</strong>（或至少在当前 Wi-Fi 详情中关闭“限制 IP 地址跟踪”）。
- <strong>公司企业 VPN（Cisco AnyConnect / GlobalProtect / WireGuard / EasyConnect）：</strong> 企业级全隧道 VPN 接入后会强行接管 macOS 默认路由并下发公司内网私有 DNS。遇到必须连公司 VPN 办公的场景，最稳妥的做法是：<strong>关闭 Clash 的 TUN 模式，仅开启系统代理</strong>，并在规则中把公司内网域名后缀与私有 IP 段全部设为 `DIRECT`；或者使用支持高级分流网关与路由排除的 [Surge Mac](/clients/surge-mac/) 精细隔离内网与公网流量。

### 3. HomePod、隔空播放（AirPlay）、Time Machine 与第三方出站防火墙协同

除了 AirDrop 与 Tailscale，重度苹果生态家庭与安全意识较强的 Mac 极客还常遇到两类极具迷惑性的隐形冲突：

- <strong>AirPlay 投屏、随航（Sidecar）与连续互通相机掉帧或找不到设备：</strong> 这三项苹果跨屏协同功能均依赖局域网点对点直连与组播广播。如果你发现打开 TUN 后 iPad 随航频繁断连或 HomePod 隔空播放无响应，除了核实上文 `route-exclude-address` 已包含 `169.254.0.0/16`（链路本地地址，苹果无线直连常使用该网段）与 `224.0.0.0/4`（组播地址）外，还应确认 Mihomo 配置中的 `skip-proxy` 或系统代理忽略列表完整保留了 `127.0.0.1`、`localhost`、`*.local` 与 `169.254/16`，防止系统把局域网直连握手包错误送入本地代理回环。
- <strong>Time Machine 时间机器局域网 SMB 备份异常与系统大更新省流技巧：</strong> 家庭使用群晖、威联通或 TrueNAS 挂载 SMB 共享给 MacBook 做 Time Machine 自动备份时，一旦局域网域名（如 `nas.local`）被 Fake-IP 接管，轻则备份失败、重则局域网流量绕一圈内核白白消耗 CPU。通过上述 `*.local` 放行与私有网段路由排除，SMB 备份可以保持满速物理直连；同时建议在 `prepend-rules` 中把苹果系统固件与开发工具大体积镜像域名（如 `swcdn.apple.com`、`updates.cdn-apple.com`、`download.developer.apple.com`）设为 `DIRECT`，避免一次 14GB 的 macOS 大版本更新或 10GB 的 Xcode 升级瞬间耗光你的机场月度流量配额。
- <strong>第三方出站防火墙（Little Snitch / LuLu）与代理内核并存：</strong> 许多注重隐私的 Mac 开发者同时装了 Little Snitch 或开源防火墙 LuLu。开启代理后，你会发现几乎所有浏览器与终端的出站连接在防火墙监控里都归到了 `mihomo`、`sing-box` 或 `Surge` 单一进程名下，这属于正常代理转发原理。切忌在出站防火墙里误拦代理内核进程本身访问外网的 443 或 UDP 端口，否则会表现为“客户端状态全绿但全机无法发出任何数据包”。

---

## 七、MacBook 合盖休眠唤醒断网、DNS 缓存污染与网络切换自愈指南

MacBook 用户在办公室 Wi-Fi、回家 Wi-Fi、iPhone 个人热点以及桌面扩展坞有线网卡之间每天会切换多次，外加频繁合盖休眠。相比固定插网线的台式机，Mac 代理客户端最常出现的顽疾就是<strong>“合盖一小时再打开，Wi-Fi 显示满格，但网页全部转圈卡死，重启软件才恢复”</strong>。

### 1. 休眠唤醒断网的三层技术成因

1. <strong>半开 TCP 连接未及时清理：</strong> 合盖休眠期间，本地代理核心与远端机场入口之间原本建立的长连接已被运营商 NAT 超时回收，但系统唤醒瞬间浏览器依然试图复用这些死连接。
2. <strong>macOS `mDNSResponder` 缓存了过时的 Fake-IP 或旧网络 DNS：</strong> 切换网络接口后，系统 DNS 守护进程可能仍把域名指向旧路由表下的虚拟地址或已失效的上游 DNS。
3. <strong>DNS 引导死锁（Bootstrap Deadlock）：</strong> 许多用户的配置里把解析机场节点服务器域名所用的 DNS 写成了境外 DoH（例如 `https://dns.google/dns-query`），而节点域名本身在刚唤醒时需要直连解析才能连上代理，于是陷入“连代理要先解析域名，解析域名又要走代理”的死锁。

### 2. 根治与一键自愈方案

防患于未然的治本方法，就是上一章 YAML 中已经写明的 <strong>`default-nameserver` 与 `proxy-server-nameserver` 强制配置纯 IP 国内公共 DNS（`223.5.5.5` / `119.29.29.29`）</strong>，并确保 `auto-detect-interface: true` 已开启，这样无论你从公司 Wi-Fi 切到手机热点还是插上雷电扩展坞网线，Mihomo 都能毫秒级感知物理出口变化并重新绑定出站网卡。

如果偶发遇到唤醒后卡死或 DNS 解析错乱，直接在终端执行以下诊断与自愈三连（可将其保存为 `.zshrc` 里的 `net_fix` 别名一键调用）：

```zsh
# 1. 立即清空 macOS DNS 缓存并重载 mDNSResponder
sudo dscacheutil -flushcache && sudo killall -HUP mDNSResponder

# 2. 检查当前活跃 DNS 服务器与代理状态是否正常（排查是否有残留坏 DNS）
scutil --dns | grep -E "nameserver|domain" | head -n 20
scutil --proxy

# 3. 核查 utun 路由表是否还残留已关闭客户端的幽灵路由
netstat -rn -f inet | grep utun | head -n 10
```

如想进一步系统学习如何验证本机是否存在 DNS 泄漏及 WebRTC IP 暴露，建议阅读专题教程 [DNS 泄漏防护与精准分流测试指南](/guides/dns-leak-prevention/)。

### 3. 出差连酒店、咖啡馆与机场 Wi-Fi 弹不出认证登录页（Captive Portal）怎么办？

经常带着 MacBook 出差或在高校校园网、星巴克、酒店 Wi-Fi 办公的用户，一定遇到过“连上了免费 Wi-Fi，但浏览器死活弹不出手机号验证码登录页面”的窘境。根本原因在于 macOS 依赖访问 `captive.apple.com` 触发系统 Captive Network Assistant 认证弹窗，而在本地网络尚未完成登录放行前，如果你一直开着代理的 `utun` 或系统代理，这个探测请求被强行送进了无法连通外网的代理隧道，导致认证页彻底卡死。

彻底化解这个痛点只需养成两个习惯：第一，如本文第六章所示，始终把 `captive.apple.com` 保留在 `fake-ip-filter` 与 `DIRECT` 规则中，确保它永远不被 Fake-IP 劫持；第二，当连入需要网页认证的新公共热点时，先在 Mac 菜单栏把代理客户端临时切换为“直连”或暂停 TUN 开关，用 Safari 打开任意 HTTP 探测页完成 Wi-Fi 认证放行，确认能正常打开国内网页后再重新恢复规则模式与代理接管。整个过程不超过十秒，绝不会再陷入连不上网又弹不出认证页的死胡同。

---

## 八、机场订阅与 Mac 客户端兼容落地（含光速云双轨与 Surge/Stash 转换避坑）

macOS 生态用户对软件质感与规则自由度要求极高，但很多人在买完机场后才发现踩了“封闭客户端”或“格式转换泄密”的大坑。结合本站 34 家机场品牌数据库的实况核查，Mac 用户选择订阅时应牢牢把握三条原则：

### 1. 优先确认是否开放通用 Clash / Shadowrocket / Surge 订阅

- <strong>双轨兼容样本（透明商业主推披露）：</strong> 本站唯一商业主推品牌 [光速云](/brands/guangsuyun/)（特此透明披露商业合作关系，以下仅作 macOS 双轨兼容与套餐周期核对，不构成对任意网络环境的速率承诺）在数据库记录中明确支持<strong>自研客户端以及 Clash、Shadowrocket 第三方订阅</strong>，协议采用 VLESS，线路资料涵盖 IEPL、企业级内网专线与部分套餐 IPLC。对于 Mac 用户而言，双轨支持意味着你可以在刚入手 MacBook 时先用自研端快速验证连通，随时无痛把同一订阅导入 [Clash Verge Rev](/clients/clash-verge-rev/)、[Clash Party](/clients/clash-party/) 或 [Stash](/clients/stash/)，享受终端 `utun`、AirDrop 共存和 AI 固定地区分流（具体系统与套餐权限请以官方用户面板为准）。其核心基线档位覆盖了月付、百元内年付与不限时灾备：极速版 25 元/月 168GB/月（新人优惠码 `AMM`，详见 [光速云套餐与优惠码专页](/brands/guangsuyun/plans-coupon/)）、轻量版 99 元/年 69GB/月（年付总价 99 元，不打折）以及致敬斯诺克 147 永久套餐 147 元/次 247GB 总流量（一次性总量不过期，不打折），Mac 端详细导入流程见 [光速云 Clash 与多端配置教程](/brands/guangsuyun/clash-setup/)。
- <strong>必须提前规避的专属闭源限制品牌：</strong> 数据库核查显示，[隐形人](/brands/invisible/)、[灵猫网络](/brands/civetnet/)、[闪跃](/brands/flashleap/)、[全球云](/brands/globalcloud/) 与 [SOGO云](/brands/sogoyun/) 均明确仅限专属客户端登录且不提供通用订阅链接；[飞猫云](/brands/flycat/) 主打专属客户端且不默认兼容 Clash；[快狸](/brands/kuaili/) 虽有自研端，但 Clash 与 Shadowrocket 订阅仅限一次性套餐且数据库当前无对应一次性价表。如果你购买了 [Surge Mac](/clients/surge-mac/)、[Stash](/clients/stash/) 或打算在 Mac 上用 [Clash Verge Rev](/clients/clash-verge-rev/) 深度定制开发代理，付款前务必核实机场面板是否明确提供标准第三方订阅地址。

### 2. Surge Mac 与 Stash 订阅转换的安全红线

绝大多数中文机场默认优先输出标准 Clash Meta（Mihomo）YAML 订阅，只有部分厂商同时原生提供 Surge `.conf` 订阅链接。
- 如果你使用 [Stash](/clients/stash/)：因为 Stash 原生设计即为兼容 Clash 风格配置，大多数规范的机场 Clash YAML 可直接导入使用，再通过 Stash 的本地覆写（Override）叠加你的苹果生态与 AI 规则（仅需留意个别 Mihomo 极新扩展字段在当前 Stash 版本中的支持度）。
- 如果你使用 [Surge Mac](/clients/surge-mac/) 而机场没有原生 Surge 链接：<strong>绝对不要把包含真实用户 Token 的订阅地址直接贴到搜索引擎里随便找的陌生在线订阅转换网站！</strong> 这等同于把账号密码拱手送给第三方服务器。安全做法是：要么使用机场官方后台自己托管的 Surge 转换入口，要么在本地 Mac 或自己的私有 VPS 上部署开源 `sub-store` / `subconverter` 进行完全离线或私有化转换。

### 3. Mac 多机场双活策略组与分场景流量治理实战

对于把 Mac 作为核心生产工具的开发者、跨境业务人员和科研用户而言，只依赖单一订阅存在天然单点风险——一旦某天恰逢重要海外视频会议或模型 API 联调，主力机场入口出现临时维护或晚高峰抖动，手忙脚乱再去找备用方案往往来不及。利用 [Clash Verge Rev](/clients/clash-verge-rev/)、[Clash Party](/clients/clash-party/)、[Karing](/clients/karing/) 或 [Surge Mac](/clients/surge-mac/) 原生的多订阅整合能力，可以在 Mac 上搭建一套极其稳健的四层分场景策略架构：

1. <strong>AI 与海外研发核心组（锁定纯净固定区）：</strong> 专门服务于 ChatGPT、Claude、Gemini、Cursor、GitHub 与海外云控制台，手动锁定新加坡、日本或美国低风控节点，严禁放进每分钟自动切换地区的测速组，防止账号因出口 IP 频繁跨国跳变触发强制登出或降级风控。
2. <strong>日常网页与流媒体高速组（自动择优或区域分组）：</strong> 优先选择香港、台湾、新加坡、日本低延迟专线节点，用于日常查文献、YouTube 4K、Netflix 与跨国会议，兼顾网页首屏打开速度与高带宽吞吐。
3. <strong>灾备故障转移组（主力月付 + 一次性不限时双活）：</strong> 将主力月付订阅（例如 25 元/168GB 档位）作为首选，把另一家不同线路架构或一次性不限时流量包（例如 [光速云](/brands/guangsuyun/) 的致敬斯诺克 147 永久套餐 147 元/247GB）设为 `fallback` 备用组。平时零消耗，仅当主力节点连续健康检查失败时才自动接管，彻底消除断网焦虑。
4. <strong>国内服务与大体积文件直连白名单（严控流量倍率损耗）：</strong> 将国内网银、微信、飞书、阿里云/腾讯云、iCloud 云上贵州、macOS 系统更新与 Steam/Xcode 大体积下载牢牢锁死在 `DIRECT` 规则，既保证内网速度，又能让每月 60GB 至 168GB 的常规流量配额游刃有余地支撑全月高强度开发与办公。

---

## 九、macOS 客户端高频故障排查矩阵与隐私清理清单

下面这张 macOS 专属排障矩阵汇总了 Apple Silicon 与 Intel Mac 上最常见的九类疑难杂症及终端一线命令，建议随用随查：

| 故障现象 | 常见根因 | macOS 精准定位与修复方案 | 延伸排障手册 |
|---|---|---|---|
| <strong>打开 DMG 应用提示“已损坏”或无法验证</strong> | macOS Gatekeeper 拦截未公证开源二进制 | 先 `shasum -a 256` 核验官方 GitHub 原包，再到“隐私与安全性”点击仍要打开，或仅对该 `.app` 执行 `xattr -dr com.apple.quarantine` | [客户端启动排障](/troubleshooting/client-startup/) |
| <strong>开启 TUN 时提示 Helper 安装失败或无响应</strong> | 架构选错（M 芯片装了 x64）、未从 `/Applications` 启动或系统登录项禁用扩展 | 确认应用已拖入 `/Applications` 目录、下载了 `arm64` 原生包，并在“系统设置 -> 通用 -> 登录项与扩展”允许对应后台项 | [DNS 与 TUN 排障](/troubleshooting/dns-tun/) |
| <strong>AirDrop / Handoff / iPhone 镜像 / Apple Watch 解锁失效</strong> | TUN 劫持局域网路由或 `*.local` 被返回 Fake-IP | 应用本文第六章 `fake-ip-filter` 与 `route-exclude-address` 覆写配置，并关闭 iCloud 专用代理 | [TUN 与规则教程](/guides/tun-and-rules/) |
| <strong>Safari 正常翻墙，但 Terminal / Homebrew / Git 超时</strong> | 仅开系统代理未开 `utun`，CLI 工具不读 `scutil --proxy` | 开启 `utun` 增强模式，或在 `~/.zshrc` 运行 `proxy_on` 并为 Git 配置 `github.com` 代理与 SSH 443 | [TUN 与规则教程](/guides/tun-and-rules/) |
| <strong>合盖休眠唤醒或换 Wi-Fi 后网页全部转圈</strong> | `mDNSResponder` 缓存错位或 DNS 引导死锁 | 终端执行 `sudo dscacheutil -flushcache && sudo killall -HUP mDNSResponder`，检查 `default-nameserver` 是否为纯 IP | [节点超时排障](/troubleshooting/node-timeout/) |
| <strong>退出代理客户端后 Safari / Chrome 彻底断网</strong> | 异常崩溃导致系统网络代理残留未自动关闭 | 进入“系统设置 -> 网络 -> Wi-Fi -> 详细信息 -> 代理”，关闭全部代理开关，或终端核查 `scutil --proxy` | [客户端启动排障](/troubleshooting/client-startup/) |
| <strong>开启代理后活动监视器显示能耗极高、机身发烫</strong> | M 芯片误跑 Intel 转译版、测速间隔过短或开启 `debug` 日志 | 替换为原生 `arm64` 客户端，将自动测速间隔调至 `300` 秒以上，日志级别改为 `info` 或 `warning` | [掉速与性能排查](/troubleshooting/speed-drop/) |
| <strong>导入机场订阅报解析错误或缺失一半节点</strong> | 仍在使用停更原版 ClashX，或误复制了非 Clash 格式订阅 | 卸载原版 ClashX 切换至 Clash Verge Rev / Clash Party / Stash，确认复制了 Clash Meta 订阅地址 | [订阅导入排障](/troubleshooting/subscription-failed/) |
| <strong>同时开 Tailscale 或公司 VPN 导致内网失联</strong> | 双 `utun` 路由表与 DNS 互相覆盖 | Tailscale 排除 `100.64.0.0/10` 与 `*.ts.net`；连公司全隧道 VPN 时关闭 Clash TUN 改用系统代理 | [DNS 与 TUN 排障](/troubleshooting/dns-tun/) |

### 卸载旧版或切换 Mac 客户端时的彻底清理清单

在 macOS 上，单纯把 `/Applications` 里的 `.app` 拖进废纸篓，并不会自动卸载它曾经注册过的特权辅助服务（`PrivilegedHelperTools`）和开机守护配置（`LaunchDaemons`）。如果你正准备从停更的原版 ClashX 迁移，或在多款客户端之间切换，建议按以下四步做一次干净的收尾，避免旧版后台残留服务偷偷占口或干扰新客户端的 `utun`：

1. <strong>先在旧客户端内部关闭 TUN 与系统代理，并点击“卸载服务模式 / Uninstall Helper”</strong>，然后再完全退出程序；
2. 把旧应用本体移至废纸篓后，在终端核查 `ls /Library/PrivilegedHelperTools` 与 `ls /Library/LaunchDaemons`，确认是否还有旧版代理软件残留的守护 plist 文件，按对应官方卸载文档清理；
3. 检查 `~/Library/Application Support/` 与 `~/Library/Preferences/` 中旧软件遗留的配置文件（如仍包含旧机场订阅链接，清理前务必先确认新客户端已接管完毕，再安全删除防止明文凭证留存磁盘）；
4. 最后运行一次 `scutil --proxy` 确认无残留代理配置，再启动全新安装的客户端导入订阅。

### macOS 系统大版本升级后的代理客户端例行健康检查四步法

每年秋季或系统安全更新后，不少 Mac 用户会遇到“升级系统前好好的，重启完代理突然全线不通”的突发状况。完成任何一次 macOS 大版本升级后，花两分钟依次执行以下四项核查即可快速恢复满血状态：

1. <strong>复查登录项与网络扩展权限：</strong> 打开“系统设置 -> 通用 -> 登录项与扩展”，确认代理客户端的后台运行开关、特权辅助工具或网络扩展未被系统升级默认复位关闭；如遇灰显失效，在客户端内先卸载再重装一次服务模式即可刷新授权签名。
2. <strong>确认本地网络与防火墙放行状态：</strong> 进入“系统设置 -> 隐私与安全性 -> 本地网络”，核对当前主力客户端处于开启状态，确保局域网设备探测、本机控制面板通信与 AirDrop 放行正常运作。
3. <strong>更新代理核心与规则数据库：</strong> 系统升级往往伴随底层网络框架变动，前往对应客户端官方 GitHub Releases 或官网核对最新适配版本，并在软件内同步更新一次 Mihomo / sing-box 内核与 GeoIP / GeoSite 规则数据库。
4. <strong>验证 DNS 缓存与出站纯净度：</strong> 在终端运行 `scutil --dns` 与 `proxy_status`，确认没有残留过期的异常 DNS 地址，并核实 AI 专用策略组出口地区仍稳定锁定在你设定的纯净节点之上。

如果你的使用环境还覆盖 Windows 台式机、Android/iOS 手机或 OpenWrt 家庭软路由，欢迎继续查看同系列平台专题：[Windows 代理与 Clash 客户端推荐及配置指南](/clients/platform-windows/)、[Android 与 iOS 移动端代理客户端专题](/clients/platform-mobile/)、[Linux 与 OpenWrt 软路由透明代理指南](/clients/platform-router-linux/)，或返回 [28 款全平台代理客户端总览矩阵](/clients/) 完成跨设备全局规划。
