---
title: 机场订阅与 Clash 使用教程中心
seoTitle: 机场订阅与 Clash 配置使用教程中心（2026–2027）：新手上手、分流规则、TUN 与软路由
description: clash梯子王系统化实操教程总纲：串联六大实战专题，提供四类人群分级学习路线、全平台正版客户端核验矩阵、端口/模式/TUN/Fake-IP/Rule-Set 配置速查手册、开发者终端与 Docker 代理指南、OpenWrt 软路由架构规划、上线前安全卫生清单与十大高频错配审计。
schemaType: CollectionPage
categoryLabel: 使用教程总览
dataStatus: 实操知识体系
reviewedAt: '2026-12-17'
datePublished: '2026-12-17'
dateModified: '2026-12-17'
sourceRef: Mihomo / sing-box / OpenClash / Nikki 官方文档与全平台实操研究
breadcrumbLabel: 使用教程中心
faqItems:
  - q: 第一次买机场订阅完全不懂技术，从哪篇教程开始看最高效？
    a: 建议严格按顺序精读两篇即可独立连网：先阅读《新手零基础从选购机场到成功连网完整上手指南》，分清软件与订阅的区别并从官方渠道装好客户端；再阅读《Clash / Mihomo 订阅导入、更新与配置管理实操教程》，完成订阅拉取、规则模式切换与常用地区节点选定，全程约十五分钟。
  - q: 代理客户端软件和机场订阅服务需要分别购买吗？
    a: 是的，两者属于完全不同的环节。Clash Verge Rev、Clash Party、Clash Meta for Android、Hiddify、Karing 等开源客户端软件本身免费，Shadowrocket、Stash、Surge 等 Apple 商店应用为一次性买断或订阅制工具软件，但均不附送境外服务器节点；你必须另行购买合法可用的网络订阅服务导入使用。部分双轨制品牌（如光速云）同时提供自研登录客户端与 Clash/Shadowrocket 第三方订阅，但底层依然需要有效套餐。
  - q: 桌面端开启系统代理和开启 TUN 虚拟网卡模式有什么区别，可以同时打开吗？
    a: 系统代理仅通过修改操作系统的 HTTP/SOCKS 代理注册表或偏好设置，引导遵循系统设置的浏览器和常规应用走代理；TUN 虚拟网卡则在操作系统网络栈底层创建一块虚拟网卡，能够强制接管终端命令（git、curl、pip）、游戏客户端、Electron 与 AI 编程工具的 TCP/UDP 流量。正常情况下开启 TUN 后无需再同时开启系统代理，避免多余的本地回环排查复杂度。
  - q: 为什么不能直接手动修改机场下发的原始 YAML 配置文件来加分流规则？
    a: 因为当你点击“更新订阅”或客户端每 12 至 24 小时自动刷新订阅时，从机场服务器拉取的最新 YAML 文件会直接覆盖本地原始配置，你手动写进去的所有规则和策略组都会瞬间清空。正确做法是使用客户端内置的本地覆写（Merge 合并配置或 JavaScript 覆写脚本），将自定义分流规则与机场节点列表彻底解耦。
  - q: 为什么不能把 ChatGPT、Claude 或 Gemini 放到 Clash 的“自动选择（url-test）”分组里？
    a: 自动测速分组会每隔几分钟按延迟波动自动在新加坡、日本、香港、美国之间切换出口 IP。对于 AI 平台的风控系统而言，同一个账号十分钟内跨越多个国家发起请求属于典型高危异常行为，极易触发频繁人机验证、会话降智甚至直接封号。正确配置是为 OpenAI、Claude 与 Gemini 建立独立策略组，并手动固定单一低风控地区节点。
  - q: 开启代理后浏览器依然打不开海外网站，或者显示地区仍在中国大陆，最常见的原因是什么？
    a: 除了节点本身超时之外，最常见的隐藏诱因是浏览器内置的“安全 DNS（DoH）”功能绕过了客户端的分流与 Fake-IP 映射，直接把域名查询发给了国内或冲突的第三方 DNS；另一个常见原因是操作系统开启了 IPv6 而代理配置未处理 IPv6 流量，导致请求经由本地直连 IPv6 泄漏。关闭浏览器自定义安全 DNS 并按教程核验 Fake-IP 配置通常可立刻解决。
  - q: 在终端运行 git clone、npm install、pip 或 Docker 拉镜像时为什么明明开了代理还是超时？
    a: 因为绝大多数命令行工具、包管理器以及 Docker 守护进程默认不会主动读取 Windows 或 macOS 的系统代理开关。你有两种标准解法：一是在 Clash Verge Rev 等桌面客户端中安装服务模式并开启 TUN 虚拟网卡接管全局底层流量；二是在终端会话或工具配置文件中显式声明 HTTP_PROXY、HTTPS_PROXY 与 NO_PROXY 环境变量，或为 SSH 配置 ProxyCommand 经由本地 7890 端口转发。
  - q: 为什么在公用咖啡馆 Wi-Fi 或公司内网环境下一定要关闭“允许局域网连接（allow-lan）”？
    a: 开启 allow-lan 会让代理客户端在本地 0.0.0.0 全网卡上监听 7890 等代理端口。在家庭可信私网中这方便同屋手机或电视共享代理，但在公共 Wi-Fi 或公司大型局域网内，同一网段的其他陌生设备可以直接扫描并蹭用你的代理端口，不仅盗刷你的套餐流量，还会让你承担陌生人访问行为的连带风险。公网环境务必关闭 allow-lan 并为外部控制端口 9090 设置强密码 secret。
  - q: 机场提供的订阅链接可以随便发给朋友测试，或者粘贴到网上免费的在线订阅转换站吗？
    a: 绝对不可以。机场订阅链接中直接包含了你的账号鉴权令牌（Token），谁拿到这条链接就能完整拉取你名下的全部节点并消耗你的流量，等同于泄露了账号密码。第三方未知来源的在线订阅转换网站同样存在后台静默记录并窃取你订阅令牌的风险；优先使用客户端原生支持的订阅格式，确需转换时仅使用机场官方内置转换或本地自建 Subconverter 服务。
  - q: 家庭全屋多设备想用 OpenWrt 软路由透明代理，选主路由模式还是旁路由模式更安全？
    a: 对于希望兼顾稳定性与极低排障焦虑的家庭环境，旁路由（单臂网关）模式容错率远高于主路由模式。你可以在主路由器保持原厂固件稳定的前提下，仅把 Apple TV、游戏主机或个人办公电脑的默认网关手动指向旁路由，即便软路由升级内核、重启或配置出错，全家日常 Wi-Fi、网课与国内宽带依然零中断；待熟悉排障与回滚后再考虑主路由全屋接管。
  - q: 为什么旧版 Clash for Windows 或原版 Clash 导入现在的新机场订阅经常直接报错失败？
    a: 因为原版 Clash 内核早已停止维护，完全无法解析当前机场广泛部署的 VLESS、REALITY、Hysteria 2、SS-2022 以及 AnyTLS 等现代协议字段，也缺乏对二进制规则集（mrs）的支持。请彻底卸载已停更的原版旧客户端，迁移至持续维护的 Mihomo 内核客户端（如 Clash Verge Rev、Clash Party、Clash Meta for Android）或 sing-box 系客户端（如 Hiddify、Karing）。
  - q: 配置完成之后如何快速自检是否存在 DNS 泄漏、规则错配或回环死循环？
    a: 执行三步上线前验证即可：第一，打开客户端“连接（Connections）”实时日志，分别访问国内常用站点与海外目标站点，确认国内命中 DIRECT、海外命中对应地区策略组；第二，访问外部 IP 与 DNS 检测页面确认出口国家与 DNS 解析地区一致且不出现中国大陆运营商 DNS；第三，确保客户端中“代理模式”处于 Rule 而非 Global，且系统代理与 TUN 未发生路由冲突。
---

# 机场订阅与 Clash 使用教程中心

## 核心导航：把复杂配置拆成可按需取用的模块化实操体系（Answer-First）

绝大多数用户在配置代理客户端时之所以感到挫败，是因为网上的教程要么把零基础新手直接扔进几百行 OpenWrt 防火墙规则里劝退，要么把已经停更归档的原版 Clash 旧截图原样搬运，导致用户在 2026 至 2027 年面对 **VLESS、Hysteria 2、AnyTLS、Mihomo 内核、二进制 Rule-Set 与 Fake-IP** 时处处报错。

本教程中心采用<strong>“严格分层 + 场景按需进入”</strong>的课程设计，完整串联全站六大实操专题：无论你是第一次接触机场订阅、只想十分钟顺畅打开网页与 AI 对话的新手，还是希望为 ChatGPT、Claude、Gemini 建立零风控独立策略组的办公主力，亦或是饱受 `git`、`Docker`、`Cursor` 不走代理困扰的程序员，甚至计划为客厅 Apple TV 与游戏主机部署 OpenWrt 软路由透明代理的进阶玩家，都可以在本页找到精准对应的学习路径、参数速查表、安全卫生清单与十大高频错配审计表。

> <strong>开始任何配置前必须先确立的一条底线认知：</strong> 代理客户端软件（例如 [Clash Verge Rev](/clients/clash-verge-rev/)、[Shadowrocket](/clients/shadowrocket/)、[Hiddify](/clients/hiddify/)、[OpenClash](/clients/openclash/)）只是装在你本地设备上的<strong>路由引擎空壳</strong>，本身不包含境外服务器节点；你使用的节点通道与流量配额来自独立的机场订阅服务。排查任何故障时，必须始终分清是<strong>本地客户端配置错误</strong>，还是<strong>订阅节点线路本身异常</strong>。

## 全站六大实战教程核心课程总表

| 课程阶段 | 专题名称 | 解决的核心实操任务 | 适用人群与难度 | 预计耗时 | 深度实操直达 |
|---|---|---|---|---|---|
| **模块一** | 零基础起步上手 | 流量评估、月付试水、全平台正版客户端核验安装、首次订阅导入与规则连网 | 零经验新手（入门） | 10–15 分钟 | [新手零基础完整上手指南](/guides/beginner-onboarding/) |
| **模块二** | 订阅与本地覆写 | Clash/Mihomo 订阅规范导入、定时自动刷新、Merge/Script 本地覆写与令牌防泄 | 日常用户（入门–进阶） | 15–20 分钟 | [Clash 订阅导入与配置教程](/guides/clash-subscription/) |
| **模块三** | AI 精细分流 | 为 OpenAI、Claude、Gemini、Perplexity 建立独立固定地区策略组，根治跳区降智与地区报错 | AI 办公与科研主力（进阶） | 15 分钟 | [AI 精细分流规则教程](/guides/ai-routing-rules/) |
| **模块四** | TUN 与五组分流 | 系统代理 vs TUN 虚拟网卡深度切换、命令行与 AI IDE 接管、五策略组生产分流架构 | 开发者与重度桌面用户（进阶） | 20 分钟 | [TUN 模式与分流规则精细配置](/guides/tun-and-rules/) |
| **模块五** | DNS 防污染防泄漏 | 落地 Fake-IP 与 Redir-Host 架构、配置 DoH/DoT 与 `fake-ip-filter`、消除浏览器安全 DNS 冲突 | 全员进阶防护（进阶） | 20 分钟 | [DNS 防污染与防泄漏实操](/guides/dns-leak-prevention/) |
| **模块六** | OpenWrt 软路由 | 主路由与旁路由拓扑取舍、OpenClash（Meta 内核）与 Nikki/HomeProxy 部署及断网熔断设计 | 家庭多设备与极客（专业） | 45–60 分钟 | [OpenWrt 软路由透明代理部署](/guides/router-openwrt-proxy/) |

<InPageToc title="实战教程总纲与配置速查手册目录（点击跳转章节）" />

## 一、四类人群分级学习路线图：零基础新手、AI 办公主力、开发者终端与软路由玩家

不要试图一口气把六篇教程全部看完再动手。请先根据你当前最核心的使用目标对号入座，按下方推荐的最小闭环路径推进，每完成一步验证可用后再进入下一阶段。

### 路线 A：零基础新手与学生党（目标：15 分钟安全连网，不踩盗版与年付坑）

- <strong>核心诉求：</strong> 查资料、上 GitHub/Google Scholar、看 YouTube 公开课、日常使用 ChatGPT，不想折腾代码与复杂规则。
- <strong>推荐客户端组合：</strong> Windows/macOS 首选开源免费的 [Clash Verge Rev](/clients/clash-verge-rev/)（或支持更直观图形界面的 [Clash Party](/clients/clash-party/)）；Android 选用 [Clash Meta for Android](/clients/clash-meta-for-android/) 或 [Hiddify](/clients/hiddify/)；iOS/iPadOS 选用美区 App Store 正版 [Shadowrocket](/clients/shadowrocket/)。
- <strong>必修阅读顺序：</strong> 先读 [新手零基础从选购到连网完整上手指南](/guides/beginner-onboarding/) → 再读 [Clash 订阅导入与配置管理教程](/guides/clash-subscription/)；若想控制预算可同步参考 [学生与新手低成本选型指南](/scenarios/beginner-student/)。
- <strong>关键避坑铁律：</strong> 绝对不要在搜索引擎广告位下载来路不明的中文打包客户端；新接触任何机场一律先月付试水；连网后立刻确认处于 **Rule（规则模式）** 而非 Global 全局模式，避免国内软件变慢或白白烧掉套餐流量。

### 路线 B：AI 办公与内容创作主力（目标：ChatGPT、Claude、Gemini 长期稳连零降智）

- <strong>核心诉求：</strong> 每天高强度使用 ChatGPT Plus/Pro、Claude、Google Gemini、Perplexity 与 Notion/Figma，最怕对话中途弹人机验证、账号触发风控降智或跨区报错。
- <strong>推荐客户端组合：</strong> 桌面端 [Clash Verge Rev](/clients/clash-verge-rev/) / [Clash Party](/clients/clash-party/)（macOS 高阶用户亦可选买断制的 [Surge Mac](/clients/surge-mac/)），iOS 端选用原生兼容 Clash 策略组与覆写的 [Stash](/clients/stash/) 或 [Shadowrocket](/clients/shadowrocket/)。
- <strong>必修阅读顺序：</strong> [Clash 订阅导入与配置管理教程](/guides/clash-subscription/)（掌握本地覆写防丢失） → [AI 精细分流规则教程](/guides/ai-routing-rules/)（拆出 OpenAI、Claude、Gemini 独立策略组并禁用 `url-test` 自动跳线） → [DNS 防污染与防泄漏实操](/guides/dns-leak-prevention/)（关闭 Chrome/Edge 安全 DNS 冲突，消除地区错判）；同步可查阅 [AI 办公与生产力选型专题](/scenarios/ai-office/)。
- <strong>核心验收标准：</strong> 香港专线跑日常网页与 GitHub，AI 独立组手动锁定单一低风控新加坡或美西节点，连续一周对话零地区报错、零意外跨国跳转。

### 路线 C：开发者、工程师与 CLI/Docker 重度用户（目标：终端、Git、包管理器与 AI IDE 零障碍接管）

- <strong>核心诉求：</strong> 日常频繁执行 `git clone/push`、`npm/pnpm/pip/go/cargo` 依赖安装、`docker pull`、`Homebrew` 更新以及使用 Cursor / Claude Code / VS Code Copilot，痛点是浏览器能通但终端与 IDE 始终连接超时。
- <strong>推荐客户端组合：</strong> Windows/macOS/Linux 统一采用 [Clash Verge Rev](/clients/clash-verge-rev/)（安装系统服务模式以启用稳定 TUN）或 [Clash Nyanpasu](/clients/clash-nyanpasu/)；Linux 纯命令行工作站亦可考虑 [sing-box for Desktop](/clients/sing-box-desktop/) 或 [v2rayA](/clients/v2raya/)。
- <strong>必修阅读顺序：</strong> [TUN 模式与分流规则精细配置](/guides/tun-and-rules/) → [DNS 防污染与防泄漏实操](/guides/dns-leak-prevention/) → 精读本页第七章《开发者与命令行环境代理实战》。
- <strong>核心验收标准：</strong> 清晰掌握“日常开 TUN 一键全接管”与“需同时连公司内网 VPN 时关 TUN + 切局部终端环境变量”两套无冲突工作模式，且能精准配置 `NO_PROXY` 防止内网 GitLab 与 `localhost` 调试服务误入代理。

### 路线 D：家庭多设备与 OpenWrt 软路由架构师（目标：Apple TV、主机、全屋设备零客户端透明代理）

- <strong>核心诉求：</strong> 客厅 Apple TV 看 4K Netflix/Disney+/YouTube、Switch/PS5 海外联机需要 FullCone NAT、家中手机与平板无需逐台折腾客户端，同时要求父母或家人的国内视频与宽带绝对稳定不掉线。
- <strong>推荐客户端组合：</strong> OpenWrt / ImmortalWrt 软路由部署 [OpenClash](/clients/openclash/)（务必切换至 Mihomo/Meta 内核）、轻量现代的 [Nikki](/clients/nikki/)，或面向低内存设备的 sing-box 原生插件 [HomeProxy](/clients/homeproxy/) 与多核心 [PassWall2](/clients/passwall2/)。
- <strong>必修阅读顺序：</strong> 先在电脑端吃透 [TUN 模式与分流规则](/guides/tun-and-rules/) 与 [DNS 防污染与防泄漏](/guides/dns-leak-prevention/) 的底层原理 → 再精读 [OpenWrt 软路由透明代理部署指南](/guides/router-openwrt-proxy/)；配合 [多设备家庭与全屋方案指南](/scenarios/multi-device-family/) 与 [UDP 转发与 FullCone NAT 百科](/knowledge/udp-fullcone-gaming/) 规划拓扑。
- <strong>核心验收标准：</strong> 优先以旁路由（单臂网关）起步建立可秒级回退的隔离边界，明确划分直连设备段与透明代理设备段，开启二进制规则集严防低内存软路由 OOM 重启。

## 二、客户端与订阅的边界治理：自研客户端、第三方通用订阅与双轨模式抉择

在挑选机场并准备动手配置前，你首先会遇到一个分岔路口：市面上有的机场只发专属自研客户端（下载账号密码一键登录），有的机场只提供第三方通用订阅链接（配合 Clash / Shadowrocket / sing-box 客户端），还有一部分成熟品牌同时提供<strong>双轨模式（既提供自研客户端，又开放标准第三方订阅导入）</strong>。三种形态的工程利弊与适用边界对比如下：

| 接入形态 | 代表工作方式 | 核心优势 | 潜在风险与工程短板 | 最适合哪类用户 |
|---|---|---|---|---|
| **纯自研专属客户端** | 官网下载品牌封装软件，账号登录即可选节点连接 | 零学习成本，新手无需理解 YAML、订阅链接与内核版本 | 规则高度黑盒，无法自定义 AI 独立分流、难以配置开发者 TUN 或导入 OpenWrt 软路由；换机场必须重换软件 | 仅限完全不想碰配置文件的轻度单设备新手 |
| **纯第三方通用订阅** | 机场后台提供标准 Mihomo / sing-box / URI 订阅链接，自由导入开源客户端 | **可控性最高**：规则透明、可本地 Merge 覆写、可跨多个机场热切换备用订阅、支持全平台与软路由 | 首次上手需自己从官方渠道下载正版开源客户端并花 10 分钟学习导入与模式切换 | AI 办公主力、开发者、多机场双备份用户与软路由玩家 |
| **双轨兼容模式** | 同时提供开箱即用的自研客户端 + 标准第三方 Clash / Shadowrocket 订阅 | 兼顾“手机/临时设备 1 分钟救急”与“主力电脑/软路由精细化定制”两重需求 | 不同套餐或不同设备平台对自研端与第三方订阅的权限偶尔存在细微差异，购买前需核实对应套餐条款 | 希望先快速连网、后续再平滑升级精细分流与多端同步的绝大多数用户 |

以本工作台品牌库中核验归档的双轨制案例 [光速云](/brands/guangsuyun/) 为例（详见其专属配置说明 [光速云 Clash 与多端订阅配置指南](/brands/guangsuyun/clash-setup/)）：该品牌资料同时记载了自研客户端与第三方 Clash、Shadowrocket 订阅支持，底层包含 VLESS 及部分电信 AnyTLS 节点。这类双轨架构的典型正确用法是：<strong>如果你是第一天上手，可以先用官方客户端快速完成连通性核验；一旦进入日常高频 AI 办公、编程或家庭路由器场景，强烈建议切换回开源透明的 Clash Verge Rev（Mihomo 内核）或 Stash 导入第三方订阅</strong>，这样你才能完全掌控分流策略组、本地覆写规则与 DNS 防泄漏行为。

> <strong>关于“订阅 User-Agent 自动适配”的实用技巧：</strong> 很多机场后台只展示一条统一订阅链接，但它会根据请求时客户端携带的 HTTP `User-Agent` 头自动返回不同格式——例如 `clash.meta` / `mihomo` 请求时下发包含 VLESS/Hysteria 2/AnyTLS 的完整 Mihomo YAML 配置，而普通浏览器直接打开链接时可能只返回 Base64 节点文本。因此，在 Clash Verge Rev 等客户端导入订阅失败或节点缺失新协议时，先检查订阅设置中的 `User-Agent` 是否为默认值（如 `clash.meta` 或 `clash-verge`），切勿手动改成普通浏览器 UA。

### 2.1 订阅定时更新、用量回显与“主备双机场”热切换工作流

把订阅导入客户端只是第一步，长期省心运行还依赖规范的订阅维护习惯。首先，绝大多数机场会在订阅 HTTP 响应头里附带 `subscription-userinfo` 字段，客户端据此在配置卡片上直接渲染你的已用流量、总流量配额与到期时间戳；建议将自动更新周期设置为 **12 小时或 24 小时**，这样机场更换入口 IP 或新增低负载节点时你能自动同步，同时不会因更新频率过高触发订阅接口风控限流。

其次，如果你依赖海外工具开展日常办公、科研或远程开发，强烈建议在客户端的“配置（Profiles）”面板中实施<strong>主备双订阅隔离管理</strong>：主力订阅选择日常晚高峰稳健的月付专线套餐，备用订阅选择一份成本低廉的小额一次性不限时流量包，两者各自挂载同一套本地 Merge/Script 覆写模板。一旦主力订阅因上游机房维护出现短时全线超时，你无需重新下载软件或重写任何规则，只需在配置列表里双击切换至备用配置，三秒内即可恢复全套 AI 分流与开发工作流。此外，当某家机场订阅域名临时抽风返回空白或错误页面时，现代客户端会在校验 YAML 语法失败后自动保留上一次可用的本地缓存，切记不要在报错后慌忙删除原配置重新导入，应先勾选“通过代理更新订阅（Use Proxy）”或联系官方核实备用订阅域。

## 三、全平台客户端选型与安全下载核验矩阵（Windows / macOS / iOS / Android / Linux / OpenWrt）

装错盗版客户端（内置木马或窃取剪贴板加密货币地址）或继续使用已停更归档的旧客户端，是代理圈最常见的安全与故障源头。下表严格基于本工作台核验的 `data/clients.json` 28 款客户端官方档案整理，覆盖全部六大操作系统平台。完整档案与官方项目地址核对见 [全平台 28 款代理客户端数据库](/clients/)。

| 操作系统平台 | 首选活跃客户端（Mihomo / Clash 系） | 首选活跃客户端（sing-box / 多核系） | 官方核验渠道与平台关键注意点 | 平台专页直达 |
|---|---|---|---|---|
| **Windows 10 / 11** | [Clash Verge Rev](/clients/clash-verge-rev/)、[Clash Party](/clients/clash-party/)、[Clash Nyanpasu](/clients/clash-nyanpasu/) | [v2rayN](/clients/v2rayn/)、[Hiddify](/clients/hiddify/)、[Karing](/clients/karing/) | 仅从 GitHub Releases 下载并核对发布者仓库名；开启 TUN 必须先在设置中安装并启动系统服务模式（Service Mode）；首次运行遇 SmartScreen 弹窗需确认 SHA-256 哈希后再放行 | [Windows 客户端选型指南](/clients/platform-windows/) |
| **macOS（Apple Silicon / Intel）** | [Clash Verge Rev](/clients/clash-verge-rev/)、[Clash Party](/clients/clash-party/)、[Clash Mi](/clients/clash-mi/) | [sing-box for macOS](/clients/sing-box-macos/)、[Surge Mac](/clients/surge-mac/)（付费专业）、[Hiddify](/clients/hiddify/) | 严格区分 `aarch64`（M 系列芯片）与 `x64`（Intel）安装包；未公证开源构建首次打开需在“隐私与安全性”点击仍要打开；开启 TUN 需授予系统网络扩展或管理员授权 | [macOS 客户端选型指南](/clients/platform-macos/) |
| **iOS / iPadOS** | [Stash](/clients/stash/)（付费买断，原生兼容 Clash YAML）、[Clash Mi](/clients/clash-mi/) | [Shadowrocket](/clients/shadowrocket/)（高性价比买断）、[Surge 5](/clients/surge-ios/)、[Quantumult X](/clients/quantumult-x/)、[sing-box for iOS](/clients/sing-box-ios/)、[Karing](/clients/karing/) | 必须使用非中国大陆区 Apple ID 在官方 App Store 下载，**严禁在陌生网页登录共享 Apple ID 到 iCloud 主设置**（仅可在 App Store 内登录，更推荐自注册海外区账号） | [iOS 与 Android 移动端指南](/clients/platform-mobile/) |
| **Android / 鸿蒙兼容** | [Clash Meta for Android](/clients/clash-meta-for-android/)（核对包名 `com.github.metacubex.clash.meta`）、[Clash Mi](/clients/clash-mi/) | [v2rayNG](/clients/v2rayng/)、[sing-box for Android](/clients/sing-box-android/)、[Hiddify](/clients/hiddify/)、[Karing](/clients/karing/) | 优先从 GitHub Releases 选择匹配架构的 `arm64-v8a` APK；**警惕 Google Play 商店中大量同名仿冒或被第三方接管的山寨壳包**；后台需关闭电池优化并锁定任务防止断流 | [iOS 与 Android 移动端指南](/clients/platform-mobile/) |
| **Linux 桌面与服务器** | [Clash Verge Rev](/clients/clash-verge-rev/)（`.deb`/`.rpm`/AppImage）、[Clash Nyanpasu](/clients/clash-nyanpasu/) | [sing-box for Desktop](/clients/sing-box-desktop/)、[v2rayA](/clients/v2raya/)（Web UI 极适合服务器与网关） | 桌面端推荐开启 Systemd 服务接管 TUN；无桌面环境的服务器可直接用 `mihomo` 或 `sing-box` 二进制配合 `systemd` 运行 | [Linux 与软路由客户端指南](/clients/platform-router-linux/) |
| **OpenWrt / ImmortalWrt** | [OpenClash](/clients/openclash/)（切 Mihomo/Meta 内核）、[Nikki](/clients/nikki/)（原生专注 Mihomo） | [HomeProxy](/clients/homeproxy/)（官方 sing-box 生态）、[PassWall2](/clients/passwall2/) | 部署前核对固件内核版本（`nftables` / `firewall4` vs 旧版 `iptables`）与剩余 RAM/Flash 空间，严禁同时启用两款透明代理插件抢占防火墙链 | [Linux 与软路由客户端指南](/clients/platform-router-linux/) |

### 3.1 必须立即淘汰或谨慎核验的历史归档客户端清单

根据 `data/clients.json` 维护状态监控，以下历史客户端已停更、归档或存在已知迁移风险，**切勿继续作为新装首选**（完整迁移步骤请见 [已停更原版 Clash 与旧客户端迁移指南](/clients/deprecated-clash-migration/)）：

- <strong>原版 Clash / Clash for Windows（CFW）/ 旧版 Clash for Android（CFA）：</strong> 仓库早已删除归档，不支持 VLESS、REALITY、Hysteria 2 与 AnyTLS，且网络上流传的所谓“新版破解汉化包”充斥木马投毒风险。
- <strong>[NekoBox for Android](/clients/nekobox-android/)：</strong> 原项目已正式归档，且历史资料记录其同名 Google Play 商店页面存在被第三方控制的安全警告，原用户建议平稳迁移至 [v2rayNG](/clients/v2rayng/)、[Clash Meta for Android](/clients/clash-meta-for-android/) 或 [sing-box for Android](/clients/sing-box-android/)。
- <strong>[Potatso](/clients/potatso/)：</strong> iOS 早期历史工具，现代协议与规则维护滞后，建议切换至 Shadowrocket、Stash 或 Karing。
- <strong>[FlClash](/clients/flclash/) 仓库迁移核验提醒：</strong> 原仓库已跳转迁移，旧教程里的历史直链可能失效或指向非官方镜像，若需使用务必重新核实当前有效发布源与安装包签名，或直接使用活跃度极高的 Clash Verge Rev / Clash Meta for Android。

## 四、核心配置参数速查手册：端口体系、运行模式、系统代理与 TUN 虚拟网卡对照

打开任何一款 Mihomo（Clash Meta）桌面客户端或软路由配置面板，你都会面对一堆端口、模式与虚拟网卡开关。本节将最核心的参数浓缩为一张工程速查手册，遇到看不懂的开关随时回来对照即可。更详尽的桌面端实战演示可查阅 [系统代理、TUN 虚拟网卡模式与分流规则精细化配置](/guides/tun-and-rules/)。

### 4.1 端口体系与管理接口速查表

| 核心配置字段 | 默认常见值 | 工程作用与适用场景 | 安全与排障注意事项 |
|---|---|---|---|
| `mixed-port` | `7890` | **现代首选混合端口**：同时在同一端口接收 HTTP 代理与 SOCKS5 代理请求 | 最省心，配置终端环境变量或浏览器插件时统一填 `127.0.0.1:7890` 即可 |
| `port` / `socks-port` | `7890` / `7891` | 传统独立 HTTP 端口与独立 SOCKS5 端口 | 若已设置 `mixed-port`，通常无需再重复占用额外端口，避免与其他软件端口冲突 |
| `redir-port` / `tproxy-port` | `7892` / `7893` | 专供 Linux / OpenWrt 软路由防火墙（iptables/nftables）重定向与透明代理（TProxy 支持 UDP）使用 | 普通 Windows / macOS 桌面用户**完全无需启用** |
| `allow-lan` | `false`（推荐默认关闭） | 控制是否允许局域网内其他设备通过本机 IP 连接你的代理端口 | 仅在家庭私有 Wi-Fi 需要给手机/Switch 共享代理时临时开启；**公共 Wi-Fi 务必保持 `false`** |
| `bind-address` | `127.0.0.1` 或 `*` | 指定代理监听网卡地址 | 仅本机使用时保持 `127.0.0.1` 最安全 |
| `external-controller` | `127.0.0.1:9090` | 提供 RESTful API 供 Metacubexd / Yacd 等面板控制节点与查看实时连接日志 | 若需在局域网远程管理软路由，必须同时配置强随机字符串 `secret`，严禁裸奔暴露至公网 |

### 4.2 三种代理运行模式（Mode）决策对照

- <strong>`Rule`（规则模式 · 99% 日常场景唯一推荐）：</strong> 严格按配置文件里的分流规则执行——国内网站、银行、微信、国内游戏直连（`DIRECT`），境外目标按地区或平台进入指定节点组（`PROXY` / `AI` / `Streaming`），广告与恶意追踪域名拦截（`REJECT`）。既省流量、又不拖慢国内速度。
- <strong>`Global`（全局模式 · 仅限短时排障验证）：</strong> 强制所有流量无差别全部发往 `GLOBAL` 策略组选定的单一节点。<strong>切忌日常长期开启全局模式</strong>：不仅会导致淘宝、微信、网盘绕道海外严重变慢且巨额消耗套餐流量，还可能触发国内银行或政务软件的异地风控拦截。它仅用于临时排查“是不是因为某条分流规则漏写了才打不开某海外网站”。
- <strong>`Direct`（直连模式 · 快速暂停代理）：</strong> 内核继续运行但所有请求均直连本机宽带，适合需要临时测试自家原始宽带速度或排查本地网络故障时使用。

### 4.3 系统代理（System Proxy）与 TUN 虚拟网卡核心对照

| 对比维度 | 系统代理（System Proxy） | TUN 虚拟网卡模式（Virtual Interface） |
|---|---|---|
| **接管工作层级** | 应用层（L7）：改写系统代理设置，告知软件“请把请求发给 `127.0.0.1:7890`” | 网络层（L3）：创建虚拟网卡并接管操作系统默认路由表，强行捕获底层全部 IP 报文 |
| **覆盖软件范围** | 绝大多数浏览器（Chrome/Edge/Safari/Firefox）与遵循系统代理的常规桌面软件 | **几乎全覆盖**：终端命令（git/curl/ssh/pip/npm）、Docker、Cursor、游戏客户端、无视系统设置的独立客户端 |
| **UDP 与游戏语音支持** | 弱（常规 HTTP 系统代理不支持 UDP 转发） | **完整支持 TCP 与 UDP**（含 ICMP 模拟响应） |
| **权限与内核栈参数** | 普通用户权限即开即用，无需管理员提权 | Windows 需安装服务模式（WinTUN），macOS/Linux 需提权授权；Mihomo `tun.stack` 推荐 `mixed`（TCP 走 `system` 高吞吐、UDP 走 `gvisor` 强兼容）或纯 `system`，同时开启 `auto-route: true` 与 `auto-detect-interface: true` |
| **常见冲突与最佳搭配** | 几乎零冲突，与公司内网 VPN 共存最省心 | 与企业 VPN、部分网银控件或虚拟机网卡易争抢路由；**开启 TUN 时建议关闭系统代理开关**，防止出现冗余转发或排查混淆 |

### 4.4 规则匹配优先级、`no-resolve` 参数与流量嗅探（Sniffer）工作原理

在 Mihomo 与 sing-box 的路由引擎中，分流规则表严格遵循<strong>自上而下、首次命中即止（First-Match Wins）</strong>的执行原则。理解这条铁律，你就能自己看懂任何一份规则配置为什么生效或失效：

1. <strong>精确规则永远写在泛化规则之前：</strong> 典型排序为局域网与进程名白名单（`PROCESS-NAME`、`IP-CIDR` 私有段）→ 自定义屏蔽或特例域名（`DOMAIN`、`DOMAIN-SUFFIX`）→ 平台专用规则集（`RULE-SET,openai`、`RULE-SET,gemini`、`RULE-SET,netflix`）→ 国内直连域名集（`RULE-SET,cn`）→ 国内 IP 段兜底（`GEOIP,CN,DIRECT,no-resolve`）→ 最终默认兜底（`MATCH,主力策略组`）。如果你把宽泛的 `google` 规则集放在了 `gemini` 专属域名之上，发往 Gemini 的请求就会提前被 `google` 截胡送进香港低延迟组，导致永远无法生效。
2. <strong>为什么 `GEOIP,CN,DIRECT,no-resolve` 末尾的 `no-resolve` 至关重要：</strong> 当一条请求以域名形式进入内核，如果尚未命中前面的域名规则而落到了 IP 类规则（如 `GEOIP` 或 `IP-CIDR`）时，默认情况下内核会被迫暂停转发、先在本地向 DNS 查询该域名对应的真实 IP 才能继续判断，这正是很多用户莫名遭遇本地 DNS 泄漏和延迟飙升的隐蔽元凶。加上 `no-resolve` 修饰符后，IP 规则仅对本来就以纯 IP 发起的连接生效，域名请求则跳过本地解析直接交由后续 `MATCH` 规则发给远端代理节点解析，既快又干净。
3. <strong>域名嗅探（Sniffer）如何拯救纯 IP 连接与 QUIC 流量：</strong> 许多手机 App、桌面软件或游戏客户端在开启 TUN 模式或透明代理时，会自己先缓存好目标 IP 直接发起连接，导致内核只看到一串数字 IP 而看不到域名，所有基于域名的分流规则随之失效。开启 Mihomo 的 `sniffer` 模块后，内核能够在数据包经过时轻量解析 TLS 握手中的 SNI（Server Name Indication）字段、HTTP 请求的 Host 头以及 QUIC 初始包中的目标主机名，将真实的域名还原出来并重新放回规则引擎精准分流，对软路由透明代理与移动端应用分流效果尤为显著。

## 五、现代分流规则与本地覆写（Merge / Script）工程指南：GeoSite、Rule-Set 与 AI 独立分组

分流规则是 Clash/Mihomo 与 sing-box 的灵魂。很多新手连上网之后就止步于“默认规则能用就行”，结果用不到三天就开始遭遇 ChatGPT 频繁报错、YouTube 突然弹香港广告、国内网盘跑光机场流量等问题。要彻底掌握现代规则工程，只需要吃透三个核心概念。

### 5.1 为什么必须采用“本地覆写（Merge / Script）”而非直接编辑订阅

每一次机场维护更新节点 IP 或调整套餐名称，你都需要在客户端里点击“更新订阅”。如果你直接打开机场下载下来的原始 YAML 文件修改了 `rules` 或 `proxy-groups`，下次一更新，你的全部心血都会被远端新文件无情覆盖。

现代客户端（Clash Verge Rev、Clash Party、Stash、OpenClash）均提供<strong>非破坏性本地覆写机制</strong>：

- <strong>Merge（YAML 合并覆写）：</strong> 专门用于追加或替换 `dns`、`tun`、`sniffer` 等静态配置块，写法简洁直观；
- <strong>JavaScript 扩展脚本（Script Override）：</strong> 在内存加载订阅时动态读取 `config.proxies` 里的最新节点名称（按正则自动筛选出“新加坡”“日本”“美国”“香港”等地区组），再动态注入你自定义的 `proxy-groups`、`rule-providers` 与前置 `rules`。这样即便机场明天把节点从 50 个调整到 70 个，你的精细分流规则依然自动生效、一劳永逸。具体脚本模板可直接套用 [Clash 订阅导入与本地覆写实操教程](/guides/clash-subscription/)。

### 5.2 二进制 Rule-Set（`.mrs` / `.srs`）为何全面取代传统 GeoSite 与手工长列表

早年间的分流配置动辄在 YAML 里硬编码三五千条 `DOMAIN-SUFFIX` 规则，或者加载数十兆体积的传统文本版 `geosite.dat` / `geoip.dat`。这不仅导致客户端启动缓慢、内存占用飙升（极易把 iOS 与低配路由器撑爆），而且规则更新滞后。

2026 至 2027 年的现代最佳实践是全面拥抱<strong>按需拉取的二进制规则集（Mihomo 使用 `format: mrs`，sing-box 使用 `.srs`）</strong>：每个平台（如 `openai`、`anthropic`、`google`、`netflix`、`cn`、`private`）都是独立编译好的轻量二进制文件，由社区每日自动同步更新。客户端只需声明 `rule-providers` 指向对应规则集并设定每 24 小时增量更新，内存占用立降 60% 以上，匹配速度提升至微秒级。

### 5.3 生产级“五策略组”黄金分流架构

对于绝大多数同时兼顾国内日常、海外检索、AI 深度工作与 4K 流媒体的用户，强烈建议用本地覆写构建以下五组分流骨架（完整规则清单详见 [ChatGPT、Claude 与 Gemini 精细分流规则教程](/guides/ai-routing-rules/) 与 [TUN 模式与分流规则精细配置](/guides/tun-and-rules/)）：

| 策略组名称 | 组类型选择 | 推荐绑定的目标流量 | 选节点核心原则与严禁事项 |
|---|---|---|---|
| **1. 国内与私有直连（DIRECT）** | 内置直连动作 | 局域网私有 IP（`10.0.0.0/8`、`192.168.0.0/16`）、国内域名集（`cn`）、中国大陆 IP 段（`GEOIP,CN`） | 必须置于规则靠前或合理优先级，确保网银、微信、国内音视频零绕路；DNS 需配合国内直连上游 |
| **2. 日常低延迟主力组** | 手动选择（`select`）或带较大容差 `tolerance: 80` 的故障转移 | Google 搜索、GitHub、YouTube、维基百科、日常海外资讯与常规下载 | 优先选择物理距离最近的香港或台湾低延迟 IEPL 专线（TLS RTT 20–55ms），网页秒开体感最佳 |
| **3. OpenAI / Claude 独立固定组** | **强制手动选择（`select`）** | `openai`、`chatgpt`、`anthropic`、`claude`、`perplexity`、`cursor` 等 AI 规则集 | **绝对禁止绑定 `url-test` 自动测速组**；手动锁定单一干净的新加坡、日本或美国节点，彻底杜绝香港地区报错与跨国瞬移风控 |
| **4. Google Gemini 独立固定组** | **强制手动选择（`select`）** | `gemini.google.com`、`aistudio.google.com`、`generativelanguage.googleapis.com` 等专项域名 | Gemini 对送中与机房 IP 敏感度远高于 OpenAI，独立分组可避免为了迁就 Gemini 而拖慢全局 Google 与 YouTube 速度 |
| **5. 流媒体专享组（Netflix / Disney+ / TikTok）** | 手动选择（`select`） | Netflix、Disney+、HBO Max、TikTok、动画疯、Abema 等按版权区域区分的影音平台 | 按你想看的片库区域（如台湾看动画疯与中文字幕剧、日本看动漫新番、美区看全量片库）随时手动切换，互不干扰 AI 办公组 |

## 六、DNS 架构与防泄漏实操速查：Fake-IP、Redir-Host、fake-ip-filter 与浏览器 DoH 冲突

如果说分流规则决定了“去哪条路”，那么 DNS 配置就决定了“导航地图准不准”。绝大多数“规则明明写对了却还是打不开”或“挂着美国节点却提示所在地区不支持”的灵异故障，源头都藏在 DNS 层。深入原理解析请参考 [Fake-IP、Redir-Host 与 DNS 防污染/防泄漏实操教程](/guides/dns-leak-prevention/)，此处汇总上线必检的四大实操速查要点。

### 6.1 推荐的 Mihomo DNS 生产配置骨架

在桌面端 TUN 模式与软路由透明代理环境下，最稳妥通用的配置是开启 <strong>`enhanced-mode: fake-ip`</strong>，并严格拆分 `proxy-server-nameserver`（解析节点自身域名）、`default-nameserver`（纯 IP 引导解析加密 DNS 域名）、`nameserver`（国内直连加密 DNS）与 `nameserver-policy` / 远端解析：

```yaml
dns:
  enable: true
  ipv6: false
  listen: 0.0.0.0:1053
  enhanced-mode: fake-ip
  fake-ip-range: 198.18.0.1/16
  default-nameserver:
    - 223.5.5.5
    - 119.29.29.29
  proxy-server-nameserver:
    - https://dns.alidns.com/dns-query
    - https://doh.pub/dns-query
  nameserver:
    - https://dns.alidns.com/dns-query
    - https://doh.pub/dns-query
  fake-ip-filter:
    - "+.lan"
    - "+.local"
    - "time.*.com"
    - "ntp.*.com"
    - "+.stun.*.*"
    - "dns.msftncsi.com"
    - "captive.apple.com"
    - "localhost.ptlogin2.qq.com"
    - "+.market.xiaomi.com"
```

### 6.2 必须写进 `fake-ip-filter` 的六类白名单域名

开启 Fake-IP 模式后，内核会把几乎所有域名解析成 `198.18.x.x` 虚拟地址，但以下六类特殊服务必须拿到真实 IP 才能正常工作，务必加入 `fake-ip-filter` 跳过虚拟映射：

1. <strong>局域网与 mDNS 本地域名：</strong> `+.lan`、`+.local`、`+.home.arpa`，防止 NAS、打印机、AirPlay 与局域网设备失联；
2. <strong>操作系统联网探测（Captive Portal / NCSI）：</strong> `dns.msftncsi.com`、`www.msftconnecttest.com`、`captive.apple.com`，防止 Windows 任务栏出现黄色小地球“无互联网连接”误报，或酒店/机场认证页弹不出来；
3. <strong>网络时间同步（NTP）：</strong> `time.*.com`、`ntp.*.com`、`pool.ntp.org`，因为 TLS 证书与 SS-2022 强依赖准确系统时间（误差超过 30 秒即可导致全部节点握手失败）；
4. <strong>STUN 与 P2P 语音/联机探测：</strong> `+.stun.*.*`、`stun.*.*`，保证游戏主机 NAT 检测与 WebRTC 语音正常工作；
5. <strong>国内特定快速登录与网盘直连回调：</strong> 例如 `localhost.ptlogin2.qq.com` 等本地回环回调域名；
6. <strong>异地组网与零信任工具：</strong> 如 Tailscale、ZeroTier、WireGuard 的控制面域名，避免与虚拟网卡路由打架。

### 6.3 两大隐形 DNS 泄漏杀手：浏览器内置安全 DNS 与本地 IPv6

- <strong>杀手一：Chrome / Edge / Firefox 的“使用安全 DNS（DoH）”。</strong> 现代浏览器默认开启内置 DoH 后，会直接通过 443 端口向 Google、Cloudflare 或国内默认 DoH 发加密查询，完全绕过操作系统 DNS 与 Clash 的 Fake-IP 模块！症状表现为：国内网站变慢、某些规则突然失效、或者频繁弹出地区不匹配。<strong>标准操作：</strong> 进入浏览器“隐私和安全 → 安全 → 使用安全 DNS”，将其明确关闭（交由代理内核统一接管加密 DNS）。
- <strong>杀手二：本地宽带 IPv6 泄漏。</strong> 如今中国三大运营商家庭宽带普遍默认下发公网 IPv6 地址，而相当一部分商业机场节点只转发 IPv4 流量。如果你的客户端未关闭 IPv6 或未在规则中妥善拦截境外 AAAA 解析，浏览器会优先尝试直连 IPv6 访问海外站点，导致加载卡顿十秒才回退 IPv4，或者在检测站暴露真实国内 IPv6 地址。在无刚性境外 IPv6 需求时，在 `dns.ipv6: false` 保持关闭是最稳妥的日常方案。

## 七、开发者与命令行环境代理实战：Shell、Git、SSH、Node/Python、Docker 与 AI IDE

程序员是代理配置报错最集中的群体，核心矛盾在于<strong>终端工具、构建系统与容器引擎并不统一遵循操作系统图形界面的代理开关</strong>。当你在公司电脑无法安装系统服务开启 TUN，或者需要精准控制哪些开发流量走代理、哪些内网仓库直连时，下方这套命令行速查方案可以直接保存复用。

### 7.1 Shell 环境变量与 `NO_PROXY` 防内网误伤标准配置

在 macOS/Linux 的 `~/.zshrc` 或 `~/.bashrc` 中添加快捷开关函数（假设混合端口为 `7890`），既能按需秒开秒关，又能确保 `localhost` 与公司私网绝对不绕代理：

```bash
proxy_on() {
  export HTTP_PROXY="http://127.0.0.1:7890"
  export HTTPS_PROXY="http://127.0.0.1:7890"
  export ALL_PROXY="socks5h://127.0.0.1:7890"
  export http_proxy="$HTTP_PROXY"
  export https_proxy="$HTTPS_PROXY"
  export all_proxy="$ALL_PROXY"
  export NO_PROXY="localhost,127.0.0.1,::1,10.0.0.0/8,172.16.0.0/12,192.168.0.0/16,.local,.cn"
  export no_proxy="$NO_PROXY"
}

proxy_off() {
  unset HTTP_PROXY HTTPS_PROXY ALL_PROXY http_proxy https_proxy all_proxy NO_PROXY no_proxy
}
```

注意上面 `ALL_PROXY` 里使用的是 <strong>`socks5h://` 而不是 `socks5://`</strong>：多出来的这个字母 `h` 表示“让代理服务器端解析目标域名（Remote DNS Resolution）”，能彻底防止 `curl`、`pip` 等工具先在本地明文解析境外域名造成 DNS 污染。

### 7.2 Git（HTTPS 与 SSH 协议）独立精准代理

不要全局粗暴配置 `git config --global http.proxy` 导致拉取公司内部 GitLab 或国内 Gitee 仓库也被迫走代理，最优雅的做法是按域名定向生效：

```bash
# 仅针对 github.com 的 HTTPS 仓库走本地代理
git config --global http.https://github.com.proxy http://127.0.0.1:7890
```

如果你习惯使用 `git@github.com:...` 的 SSH 方式推拉代码，单纯设置 `HTTP_PROXY` 对 SSH 完全无效，需要在 `~/.ssh/config` 中为 GitHub 显式配置 SOCKS5 转发（甚至在企业防火墙封禁 22 端口时切换至 443 端口）：

```text
Host github.com
  HostName ssh.github.com
  Port 443
  User git
  ProxyCommand nc -X 5 -x 127.0.0.1:7890 %h %p
```

### 7.3 语言包管理器与构建工具（npm / pip / uv / Go / Cargo / Homebrew）代理与镜像源决策表

开发者每天消耗在依赖安装上的流量往往远超网页浏览。如果把几百兆的 Python 科学计算轮子或 Go 依赖全走高倍率跨境节点，既烧套餐流量又未必比国内优质镜像站快；而某些前沿 AI SDK、刚发布十分钟的新版本包或私有 Registry 又必须在镜像同步前直连官方海外源。合理搭配“国内高速镜像 + 按需本地代理”才是最高效的工程习惯：

| 开发工具与生态 | 走国内镜像站直连（省流量） | 走本地代理直连官方源（保最新） | 典型实操排障提醒 |
|---|---|---|---|
| **Node.js（npm / pnpm / yarn）** | 常规基础依赖可配国内镜像，并在规则中保持镜像域 `DIRECT` | 拉取最新 AI SDK、执行 `npx` 官方脚本或发布包到 npmjs | 注意 `npm config set proxy` 会写入 `~/.npmrc`，关掉代理软件后若忘记删除会导致 `npm install` 持续报 `ECONNREFUSED` |
| **Python（pip / uv / conda）** | 安装 PyTorch、CUDA 等数 GB 超大二进制包强烈建议直连国内高校/云商镜像 | 安装刚发布的小体量海外工具或访问 Hugging Face 模型卡片 | 现代 `uv` 工具完整尊重 `HTTPS_PROXY` 与 `NO_PROXY`；下载数十 GB 开源大模型权重前务必先核对机场套餐余量与节点倍率 |
| **Go / Rust（go / cargo）** | 日常公共依赖配合国内 `GOPROXY` 或 `crates.io` 镜像速度极快 | 拉取私有 GitHub 仓库模块或执行 `go install` 官方最新工具 | 配置 `GOPRIVATE` 配合 `HTTPS_PROXY` 可确保私有仓库不经过第三方公共代理缓存服务器 |
| **macOS Homebrew（brew）** | 常规瓶装二进制包（Bottles）可借助官方或国内镜像加速 | 安装冷门 Formulae、Cask 桌面软件或从 GitHub Releases 直接拉取源码 | `brew` 底层调用 `curl` 与 `git`，在终端执行 `proxy_on` 后即可让单次 `brew install` 直接走代理，关掉终端即自动还原 |

### 7.4 Docker、WSL2 与 AI 编程 IDE（Cursor / VS Code / Claude Code）避坑要点

- <strong>Docker 守护进程拉取镜像：</strong> `docker pull` 是由后台 `dockerd` 守护进程执行的，它完全看不到你当前终端里的 `export HTTPS_PROXY`。在 macOS/Windows 的 Docker Desktop 中，应前往 `Settings → Resources → Proxies` 手动填入 `http://127.0.0.1:7890`；在 Linux 服务器上，需通过 `systemctl edit docker` 为守护进程写入 `Environment="HTTPS_PROXY=http://127.0.0.1:7890"` 并重载生效。容器构建阶段（`docker build`）若需拉取海外依赖，则需额外通过 `--build-arg HTTPS_PROXY=...` 注入。
- <strong>Windows WSL2 子系统互联：</strong> 传统 NAT 模式下的 WSL2 拥有独立虚拟网段，无法直接访问 Windows 宿主机上的 `127.0.0.1:7890`。在 Windows 11 新版本中，最省心的解法是在用户目录的 `.wslconfig` 中开启 `networkingMode=mirrored`（镜像网络模式）并启用 `autoProxy=true`，WSL2 即可直接共享宿主机回环地址与代理状态，无需再费力获取宿主机动态网关 IP 或放行防火墙入站规则。
- <strong>Cursor / VS Code / Claude Code 静默绕过：</strong> 现代 AI 编程工具内部同时混合了 Electron 渲染进程、Node.js 插件宿主与独立的 Rust/Go/Python 本地后端进程，部分子进程经常无视系统代理设置导致对话报错或登录跳转失败。在个人开发机上，<strong>开启 Clash Verge Rev 的 TUN 虚拟网卡模式 + AI 独立固定地区策略组</strong>是解决 AI IDE 各种离奇断连最彻底的一站式方案。

## 八、OpenWrt 软路由透明代理架构规划：主路由 vs 旁路由、内核选型与防断网熔断设计

当你家里拥有 Apple TV、PlayStation 5、Nintendo Switch、智能电视以及多部手机电脑，不想每台设备都反复维护订阅和客户端时，在家庭网络边界部署一台 OpenWrt / ImmortalWrt 软路由是终极形态。本节为你梳理架构决策框架，具体命令行与界面配置步骤请严格按照 [OpenWrt 软路由透明代理部署指南](/guides/router-openwrt-proxy/) 执行。

### 8.1 硬件选型底线与性能瓶颈估算

代理加密运算（AES-GCM / ChaCha20 / TLS 1.3）与高并发规则匹配高度依赖路由器 CPU 单核性能与加密指令集（AES-NI / ARMv8 Crypto）：

| 家庭宽带与需求档位 | 推荐硬件架构与内存底线 | 实测代理吞吐承载参考 | 内核与插件架构建议 |
|---|---|---|---|
| **百兆至 300M 轻量家用** | ARM64 四核（如 MT7981 / MT7986 / RK3528）+ ≥ 512MB RAM | 150 – 450 Mbps | 优先轻量高效的 [Nikki](/clients/nikki/) 或 [HomeProxy](/clients/homeproxy/)，开启二进制规则集严控内存 |
| **500M 至千兆重度 4K 与多端并发** | 高性能 ARM64（如 RK3568/RK3588）或低功耗 x86 软路由（N100 / N5105 / J4125）+ ≥ 2GB RAM | 800 Mbps – 2.5 Gbps（轻松跑满千兆家宽） | [OpenClash](/clients/openclash/)（切换 Mihomo/Meta 内核）或 [Nikki](/clients/nikki/)，完整支持复杂覆写与全量日志面板 |

### 8.2 主路由拓扑 vs 旁路由（单臂网关）拓扑的爆炸半径对比

在决定拓扑之前，先问自己一个现实问题：<strong>“如果今晚我折腾升级软路由插件导致系统死机，全家人的 Wi-Fi、智能家居和电视能不能断网？”</strong>

- <strong>旁路由模式（强烈推荐绝大多数家庭首选）：</strong> 保留你原本极其稳定的品牌无线主路由器负责光猫拨号、DHCP 分配和全屋 Wi-Fi；软路由仅用一根网线接在主路由 LAN 口上，关闭软路由自身 DHCP 服务，关闭 IPv6 干扰。平时全屋设备默认走主路由直连国内宽带，<strong>零风险、零延迟损耗</strong>；只有需要科学访问的 Apple TV、游戏主机或个人电脑，在各自网络设置里手动将“网关”和“DNS”指向旁路由的局域网 IP（例如 `192.168.1.2`）。万一旁路由故障断电，只需在主设备把网关改回自动获取，十秒恢复全网，爆炸半径接近于零。
- <strong>主路由模式（适合网络基础扎实的极客家庭）：</strong> 软路由直接接管光猫桥接拨号（PPPoE）并作为全屋唯一网关，无线路由器仅作纯 AP（有线中继）发射 Wi-Fi。优点是架构纯粹、无需手动配置每台终端网关、更容易在软路由上利用 LAN IP 列表精准实现“客厅电视走台湾流媒体节点、书房电脑走新加坡 AI 节点、父母手机全程不经代理引擎”；缺点是软路由一旦宕机或防火墙规则错配，全家立即断网。

### 8.3 OpenWrt 四大主流代理插件取舍与防断网熔断设计

在 [OpenClash](/clients/openclash/)、[Nikki](/clients/nikki/)、[HomeProxy](/clients/homeproxy/) 与 [PassWall2](/clients/passwall2/) 之间选型时，遵循以下工程直觉即可：需要完整图形化兼容现有 Clash/Mihomo 订阅与丰富社区教程选 **OpenClash（务必确认内核已切至 Meta/Mihomo）**；追求基于 OpenWrt 新版 `nftables`（firewall4）更干净简洁的 Mihomo 原生体验选 **Nikki**；偏爱极低内存占用的 sing-box 原生生态选 **HomeProxy**；习惯传统节点列表分流与 Xray/sing-box 混合节点管理选 **PassWall2**。无论选哪一款，上线前务必在 OpenWrt 后台执行一次完整配置备份（`系统 → 备份与升级 → 生成备份`），并在软路由上保留一个独立物理管理口或直连 IP，确保配置出错时无需捅复位键重刷固件。

## 九、上线前安全卫生检查清单与十大高频错误配置审计

完成全部配置并成功打开外网后，别急着关掉教程窗口。请花两分钟对照下方的<strong>六项安全卫生红线</strong>做一次上线终检，并收藏<strong>十大高频错误配置审计表</strong>以备日后快速排障。

### 9.1 六项上线前安全卫生红线清单

1. <strong>核实安装包来源与签名：</strong> 所有客户端均来自官方 GitHub Releases 或正版 App Store，绝不安装第三方网盘、贴吧或广告站提供的“绿色免配置破解版”。
2. <strong>严守订阅链接机密性：</strong> 订阅 URL 等同于账号私钥，绝不截图发朋友圈、绝不上传至公开 GitHub 仓库、绝不粘贴到不明来源的免费在线订阅转换网页；一旦怀疑泄露，第一时间去机场用户面板点击“重置订阅链接”。
3. <strong>关闭非必要局域网与控制口暴露：</strong> 笔记本带出家门连公共 Wi-Fi 时，`allow-lan` 必须为 `false`；任何绑定在非 `127.0.0.1` 上的 `external-controller`（默认 9090 端口）必须配置高强度随机 `secret` 密码。
4. <strong>审慎启用第三方脚本与 MITM 证书：</strong> 在 Stash、Quantumult X 或 Surge 等高级客户端中，切勿为了“去广告”或“解锁某功能”盲目导入来历不明的 JavaScript 重写脚本与自签 HTTPS 解密根证书（MITM），防止明文窃取登录 Cookie 与金融密码。
5. <strong>禁用高危明文金融/核心账号混用：</strong> 国内网银、证券交易、政务服务始终保持 `DIRECT` 直连；高价值海外银行与跨境电商店铺严禁在多人共享的普通机场节点上登录操作。
6. <strong>建立配置备份与双订阅冗余思维：</strong> 将自己调教好的本地 Merge/Script 覆写脚本去除敏感令牌后离线备份；若外网工具直接关系到核心工作或科研产出，建议保留一份小额不限时或月付低价备用订阅作为断网应急备份。

### 9.2 十大高频错误配置与症状速查审计表

| 高频故障症状 | 最常见的底层错配根因 | 标准工程修复动作 | 深度排障专页直达 |
|---|---|---|---|
| **1. 客户端双击打不开、白屏或服务启动失败** | 杀毒软件误杀内核可执行文件、端口 `7890/9090` 被旧进程占用、Windows 缺失运行库或权限不足 | 检查任务管理器结束残留 `mihomo.exe`，将客户端安装目录加入杀软白名单，以管理员身份重装服务模式 | [客户端启动与内核报错排障](/troubleshooting/client-startup/) |
| **2. 导入订阅提示超时、TLS 错误或解析失败** | 机场订阅域名直连受阻、使用了旧版不兼容内核、或订阅链接被误截断/带空格 | 更换机场后台提供的备用订阅域名；升级至最新 Mihomo/sing-box 客户端；已有备用节点时勾选“通过代理更新订阅” | [订阅导入与更新失败排障](/troubleshooting/subscription-failed/) |
| **3. 面板延迟测出来全是超时（Timeout）** | 本机系统时间误差过大（触发 TLS/SS-2022 拒绝）、套餐已到期或流量耗尽、订阅久未更新节点已换 IP | 立即同步操作系统网络时间（误差控制在 5 秒内）；登录机场后台核对套餐余量并手动刷新一次订阅 | [节点全部超时与连不上排障](/troubleshooting/node-timeout/) |
| **4. 网页能开但 `git`/`curl`/`Cursor` 全部超时** | 仅开启了系统代理，命令行与独立后端进程未读取系统代理 | 开启客户端 TUN 虚拟网卡模式，或在终端中按本页第七章配置 `HTTP_PROXY` / `ALL_PROXY` 及 SSH `ProxyCommand` | [TUN 与 DNS 异常深度排障](/troubleshooting/dns-tun/) |
| **5. 连着美国/新加坡节点，ChatGPT 或 Gemini 仍报地区不支持** | 挂载了 `url-test` 跳到了香港节点、浏览器内置安全 DNS 绕过代理导致 DNS 泄漏，或该出口 IP 遭送中/风控 | 将 AI 划入独立手动策略组固定单一纯净地区节点，关闭浏览器安全 DNS 并开启 Fake-IP，清空站点 Cookie 后重试 | [AI 精细分流规则教程](/guides/ai-routing-rules/) |
| **6. 开启代理后淘宝、微信、国内视频突然卡慢** | 误将代理模式切到了 `Global` 全局模式，或国内域名规则缺失/DNS 错配成海外 DNS 解析导致命中海外 CDN | 立刻切回 `Rule` 规则模式；确保国内域名走阿里/腾讯 DoH 直连解析且 `GEOIP,CN,DIRECT` 规则正常生效 | [DNS 防污染与防泄漏实操](/guides/dns-leak-prevention/) |
| **7. 开启 TUN 后局域网打印机、NAS 或公司内网打不开** | 私有网段或企业内网域名被 TUN 强行劫持进了境外节点，或 Fake-IP 拦截了局域网域名 | 在 `fake-ip-filter` 加入 `+.lan`、`+.local` 及公司内网后缀，确保私有网段规则位于分流表最顶部并设为 `DIRECT` | [TUN 与 DNS 异常深度排障](/troubleshooting/dns-tun/) |
| **8. 白天看 4K 秒开，晚高峰测速掉速严重或缓冲转圈** | 线路晚高峰公网拥堵/超售导致高丢包击穿单流 TCP，或浏览器强制走 UDP HTTP/3（QUIC）遭运营商 QoS 限速 | 尝试切换同订阅其他专线/低负载地区节点；添加拦截 `UDP 443` 规则强制回落 TCP；按七日自测法核实线路本身是否超售 | [速度暴跌与晚高峰卡顿排障](/troubleshooting/speed-drop/) |
| **9. 套餐流量消耗速度莫名比平时快两三倍** | 无意中选用了 `2×` 或 `3×` 高倍率节点、处于全局模式让国内大流量走代理，或开启 `allow-lan` 遭他人蹭网 | 在节点名称核对流量倍率并切回 `1×` 节点；确认处于 `Rule` 模式并关闭公网 `allow-lan`；检查后台流量日志 | [流量倍率与计费条款解读](/knowledge/traffic-multiplier-billing/) |
| **10. OpenWrt 软路由运行几小时后自动重启或全屋断网** | 低内存路由器加载庞大文本规则集触发 OOM 内存溢出，或同时开启两款代理插件导致防火墙规则环路 | 卸载多余代理插件只留其一；开启二进制规则集精简内存占用；先改用旁路由模式隔离家庭基础网络 | [OpenWrt 软路由透明代理部署](/guides/router-openwrt-proxy/) |

---

### 下一步排障与全站联动入口

如果在实操配置过程中遇到任何未覆盖的报错，欢迎直接使用本站的互动排障与研究工作台：

- <strong>按症状精准排查：</strong> [网络故障诊断中心总览](/troubleshooting/) 与 [11 合一智能决策与排障工具箱](/tools/)。
- <strong>补齐底层网络原理：</strong> [七层代理网络技术百科全书](/knowledge/) 与 [机场网络性能测速方法论](/performance/methodology/)。
- <strong>核验品牌与实测证据：</strong> [34 家机场品牌总库](/brands/) 与 [24 张原始实测截图证据库](/performance/)。
