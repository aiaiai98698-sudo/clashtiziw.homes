---
title: 新手零基础从选购机场到成功连网完整上手指南
seoTitle: 机场与 Clash 梯子新手零基础上手教程（2026–2027）：选套餐、装软件、导订阅
description: 面向首次接触网络订阅的新手编写：拆解“客户端软件 + 机场订阅”双组件模型、月流量评估与月付试水铁律、Windows/macOS/iOS/Android 正版官方客户端获取与哈希校验、Clash 订阅安全导入及本地覆写起步配置、规则模式（Rule）切换与终端验收全流程 SOP。
schemaType: TechArticle
categoryLabel: 使用教程 · 新手零基础
dataStatus: 实操教程
reviewedAt: '2026-12-17'
datePublished: '2026-12-17'
dateModified: '2026-12-17'
sourceRef: 客户端官方资料、光速云实测样本与消费安全规范
breadcrumbLabel: 新手零基础上手指南
faqItems:
  - q: 机场和代理客户端是不是买一个就行了？
    a: 不是，必须两者配合才能正常连网。代理客户端（如 Clash Verge Rev、FlClash、Shadowrocket）是装在你设备上的免费开源或商店买断制空壳软件，本身不带任何境外节点；机场订阅才是提供境外服务器线路和流量的网络服务。部分机场（如光速云、飞猫云）虽然提供自家封装客户端，但底层依然需要有效付费套餐才能连接。
  - q: 新手第一单为什么绝对不要直接买年付或两年、三年付套餐？
    a: 因为跨境代理体验高度受你所在省份宽带运营商（电信、移动、联通）、晚高峰路由拥堵和本地设备环境影响。即使某家机场在别人电脑上很快，在你家宽带下也可能出现延迟偏高或特定服务不可用。首月坚持月付试水（例如 20 至 30 元月付档），用 3 到 7 天晚高峰真实使用验证后再决定是否续费或升级长周期，可以把试错成本控制在最低。
  - q: 为什么有些标着“折合 8.25 元/月”的轻量套餐下单时要付 99 元？
    a: 这是订阅行业常见的营销折算口径。例如光速云轻量版官方标注 99 元/年、每月 69GB 流量，按 12 个月平摊折合约 8.25 元/月，但实际结账时必须一次性支付 99 元全年费用，并不支持按月扣款，且部分特价年付档不参与额外折扣。下单前务必核对实际付款周期与总金额，不要把年付折算价误当成月付入门价。
  - q: 在百度或搜索引擎里直接搜“Clash 官网下载”为什么危险？
    a: 因为 Clash 系开源桌面客户端主要在 GitHub 官方代码仓库发布，国内搜索引擎前排充斥着大量高仿假冒网站，下载到的安装包往往被捆绑了远控木马、挖矿程序或窃密插件。下载任何开源代理软件都应认准项目唯一官方 GitHub Releases 页面或官方 App Store 应用页，并在安装前核对文件哈希值与发布者签名。
  - q: iPhone 买小火箭（Shadowrocket）需要用外区 Apple ID，能去网上买共享账号直接登录系统设置吗？
    a: 绝对不要在手机系统的 iCloud 设置里登录来历不明的共享 Apple ID，否则对方极易通过“查找我的 iPhone”远程锁死整台手机进行勒索。正确做法是自己注册一个合规的非大陆区个人 Apple ID，或仅在极其必要且确认安全的前提下临时只登录 App Store 商店下载后立即退出，且绝不触碰系统的 iCloud 主账号设置。
  - q: 开启代理后，微信、淘宝、支付宝和国内视频网站会不会也一起走国外流量？
    a: 只要把客户端代理模式保持在“规则模式（Rule）”，就不会发生这种情况。规则模式会自动对照内置的中国大陆域名库与 IP 库，将国内网站、网银、微信与局域网流量全部设为直连（DIRECT），只把访问 Google、GitHub、ChatGPT 或海外流媒体的请求转发至境外节点，既省套餐流量又保证国内应用保持原有极速。
  - q: 订阅链接导入成功了，为什么点测速全部显示红色 Timeout 超时？
    a: 最常见的原因有四个：第一，电脑或手机的系统时间与网络时间偏差超过 60 秒，导致 TLS 加密握手被服务端直接拒绝；第二，客户端使用了早已停更的老旧内核，无法识别机场的 VLESS 或 Hysteria 2 新协议；第三，本机同时开着其他 VPN 或游戏加速器抢占了路由；第四，套餐未激活或已过期。按顺序校准时间与升级客户端即可快速解决。
---

# 新手零基础从选购机场到成功连网完整上手指南

## 核心原则与上手路径（Answer-First）

第一次接触跨境网络订阅时，最容易走弯路的并不是软件操作有多难，而是被网上碎片化的过时教程误导：比如把“代理软件”当成自带节点的免费 VPN、在搜索引擎误下带毒山寨安装包、首购直接买两年付却发现自家宽带不兼容、或者把私人订阅链接贴进陌生在线转换网站导致流量被盗刷。

把整个上手过程拆解清楚，其实只需要守住一条<strong>“双组件、五步骤”标准路径</strong>：

1. <strong>分清软件与服务：</strong> 代理客户端（例如桌面端 <a href="/clients/clash-verge-rev/">Clash Verge Rev</a>、手机端 <a href="/clients/shadowrocket/">Shadowrocket</a>）只是安装在本机上的“空壳调度器”；机场（网络订阅服务）才提供境外节点与流量额度，两者配合才能连网。
2. <strong>先算流量、月付试水：</strong> 先用本地工具估算自己每月真正需要多少 GB，首购务必选择月付小额试水，连续体验 3 天晚高峰确认本地宽带兼容后再谈长期续费。
3. <strong>认准官方正版渠道：</strong> 桌面端与 Android 仅从项目官方 GitHub Releases 下载并核对校验码；iOS 仅通过正版 App Store 购买或下载。
4. <strong>安全导入并锁定规则模式：</strong> 在机场后台复制对应格式的订阅链接，导入客户端后开启 <strong>规则模式（Rule）</strong>，确保国内直连、海外走代理。
5. <strong>地区分流与基础验收：</strong> 日常网页浏览优先香港/台湾低延迟节点，AI 工具（ChatGPT / Claude / Gemini）则避开香港切至日本或新加坡节点，再用浏览器和终端命令做一次验收即可安心长期使用。

<InPageToc />

## 一、理清“客户端 + 订阅”双组件模型与避坑红线

可以把这套机制类比成<strong>“手机与电话卡”</strong>：代理客户端软件就是手机硬件，机场订阅链接就是插进去的电话卡。只买手机不插卡上不了网，只买了电话卡没有手机也用不了。理解了这个模型，你就能一眼看穿市面上各种产品宣传的话术边界：

| 组件类型 | 核心作用 | 常见代表与获取方式 | 付费性质 | 新手常见误解与红线 |
| :--- | :--- | :--- | :--- | :--- |
| <strong>第三方开源/通用客户端</strong> | 运行代理内核（如 Mihomo、sing-box），读取规则并接管系统流量 | [Clash Verge Rev](/clients/clash-verge-rev/)、[Clash Party](/clients/clash-party/)、[FlClash](/clients/flclash/)、[Shadowrocket](/clients/shadowrocket/) | 桌面/Android 开源免费；iOS 商店通常一次性买断 | 下载软件后发现里面没有任何节点，误以为软件坏了或被骗 |
| <strong>开放订阅型机场服务</strong> | 提供多地区境外节点、跨境专线及标准 Clash / 通用订阅链接 | [光速云](/brands/guangsuyun/) 等支持第三方客户端导入的服务商 | 按月、按年或按一次性流量包付费 | 把私人订阅 URL 当普通网址分享到群聊或上传至陌生在线转换站 |
| <strong>专属客户端绑定型机场</strong> | 提供一键登录的自家封装客户端，无需手动配置订阅 | [飞猫云](/brands/flycat/)、[隐形人](/brands/invisible/) 等 | 按套餐周期或流量付费 | 误以为所有机场都能导进 Clash 或软路由（部分专属型不支持第三方订阅） |
| <strong>免费公共 VPN / 破解版软件</strong> | 宣称永久免费、安装即连的来历不明软件 | 各大网盘、贴吧或仿冒官网流传的“永久免费梯子” | 表面免费，实则高风险 | 极易记录明文浏览数据、劫持账号或夹带木马（详见 [免费机场与 VPN 风险剖析](/risks/free-airport-vpn-risks/)） |

<strong>新手第一条选型决策：</strong> 如果你希望在电脑、手机甚至未来的家用路由器上统一使用、追求更好的隐私控制与 AI 分流自由度，建议从一开始就选择<strong>“明确开放第三方 Clash 订阅的机场 + 主流开源正版客户端”</strong>这条标准路线；如果完全不想接触任何订阅概念、只在单台手机或电脑上偶尔轻量使用，才考虑自带专属客户端的品牌，但同时也要接受无法自定义精细分流规则和无法部署到 OpenWrt 软路由的限制。

## 二、第一步：计算月流量需求并坚持首购月付试水

选机场之前，千万不要一上来就被“1000GB 不限时”“折合几块钱一个月”的标语牵着走。先花两分钟算清自己的真实需求，再按三个消费安全原则下单：

### 1. 按使用习惯估算月流量配额

你可以直接打开本站的 [消费决策与流量计算工具](/tools/) 精确估算，也可以对照下面这套典型经验区间快速定档：
- <strong>轻度文档与 AI 对话（每月 30GB–60GB）：</strong> 平时主要查资料、收发邮件、用 ChatGPT/Claude 写代码或润色文案，偶尔看几十分钟标清视频。选 60GB–100GB 月度额度绰绰有余。
- <strong>全职开发与日常 1080P/4K 流媒体（每月 120GB–250GB）：</strong> 每天高频使用 GitHub、Docker、AI IDE 代码补全，下班后还会刷 YouTube、Netflix 4K 视频。建议从 150GB/月以上起步。
- <strong>家庭多设备共享或大文件下载（每月 400GB+）：</strong> 多台手机电脑同时挂载，经常拉取开源模型权重、海外系统镜像或 4K 原盘资源，应单独规划高配额套餐或做流量池分层。

### 2. 守住“首购月付试水”与口径核对三原则

1. <strong>首购必须月付试水，拒绝盲目长付：</strong> 无论某家机场评测写得多好，不同省份的电信、移动、联通宽带到达同一节点的效果差异巨大。在本站 [光速云三网实测样本](/performance/guangsuyun-lab/) 中就清晰记录过：同一批节点在广西移动和长沙电信下均速 40–53MB/s、延迟 20ms 左右，但在河北联通下部分节点 HTTPS 延迟却跃升至 1000ms 以上。因此首购一定挑支持月付的入门档（比如 [综合机场排行榜](/ranking/) 中 20–30 元月付试水档，例如主推参考 [光速云](/brands/guangsuyun/) 的极速版 25 元/月 168GB/月），实测三五天完全满意再考虑长期计划。
2. <strong>看清“年付折算价”与“一次性流量包”的真实付款条件：</strong> 某些套餐写着“折合 8.25 元/月”（如光速云轻量版 99 元/年、每月重置 69GB），实际结算时是一次性付 99 元全年，不支持按月支付；而“一次性总流量包”（如 147 元 247GB 总流量，原文称不过期但并非无限流量或永久运营保证）适合平时当备用线，如果拿来天天高强度看 4K 视频反而很快耗尽，单价也高于月付主力。下单前可在 [套餐价格数据库](/plans/) 拉齐真实每月花费与流量单价对比。
3. <strong>准备独立常用邮箱注册，留存订单凭证：</strong> 不要用临时一次性接码邮箱注册主力机场，否则日后忘记密码或需要收售后通知时无法找回账号。也不要轻易从二手平台购买来源不明的“拼车合租账号”。

## 三、第二步：按操作系统选择并核验正版官方客户端

买好月付试水套餐后，接下来就是为你的设备安装正版客户端。目前桌面与移动端的主流生态已经全面转向维护活跃的 <strong>Mihomo（原 Clash Meta）</strong> 与 <strong>sing-box</strong> 内核，千万不要去下载那些早在前几年就已停更归档的旧软件（如原版 Clash for Windows、原版 ClashX 或已于 2026-11-21 归档的 NekoBox for Android）。

| 操作系统 | 首选推荐客户端 | 次选/高阶替代 | 唯一官方获取渠道（请勿使用第三方网盘） | 关键安全与版本注意事项 |
| :--- | :--- | :--- | :--- | :--- |
| <strong>Windows</strong>（10/11） | [Clash Verge Rev](/clients/clash-verge-rev/) | [Clash Party](/clients/clash-party/)、[FlClash](/clients/flclash/)、[v2rayN](/clients/v2rayn/) | 项目 GitHub 官方 Releases（`clash-verge-rev/clash-verge-rev`） | 安装后确认启用 Mihomo 内核；开启 TUN 模式需安装 Service Mode 服务 |
| <strong>macOS</strong>（Apple Silicon / Intel） | [Clash Verge Rev](/clients/clash-verge-rev/) | [Clash Party](/clients/clash-party/)、[Surge Mac](/clients/surge-mac/) | 项目 GitHub 官方 Releases（认准 `aarch64`/`arm64` 或 `x64` 对应芯片） | 切勿误下旧版 ClashX；M 系列芯片 Mac 请选 Apple Silicon 专属包 |
| <strong>iOS / iPadOS</strong> | [Shadowrocket](/clients/shadowrocket/) | [Stash](/clients/stash/)、[Quantumult X](/clients/quantumult-x/)、[Streisand](/clients/streisand/) | 非大陆区 App Store 官方商店页面正版购买下载 | 切勿在系统 iCloud 登录共享账号；Shadowrocket 价格亲民最通用，Stash 完整兼容 Clash 规则 |
| <strong>Android</strong> | [Clash Meta for Android](/clients/clash-meta-for-android/) | [FlClash](/clients/flclash/)、[Karing](/clients/karing/)、[v2rayNG](/clients/v2rayng/) | 官方 GitHub Releases（认准包名 `com.github.metacubex.clash.meta`） | 避开已在 Google Play 被第三方控制的同名 NekoBox 仿冒包；FlClash 注意仓库已迁移至 `concord-net/FlClash` |
| <strong>Linux 桌面 / 软路由</strong> | [Clash Verge Rev](/clients/clash-verge-rev/) | [v2rayA](/clients/v2raya/)、[OpenClash](/clients/openclash/)、[Nikki](/clients/nikki/) | GitHub 官方 Releases 或 OpenWrt 对应插件仓库 | 新手建议先在电脑/手机跑通全部流程，再进阶折腾路由器透明代理 |

### 下载后必做的 10 秒安全验真命令

从 GitHub Releases 下载桌面端或 Android APK 安装包后，建议对照发布页面公布的 `SHA256SUMS` 校验文件完整性，防止下载过程损坏或误下篡改包：

```bash
# macOS / Linux 终端计算安装包 SHA-256 哈希值，对照 GitHub Releases 页面比对
shasum -a 256 ~/Downloads/Clash.Verge_*.dmg

# Windows PowerShell 计算安装程序 SHA-256 哈希值
Get-FileHash "$env:USERPROFILE\Downloads\Clash.Verge_*_x64-setup.exe" -Algorithm SHA256
```

如果计算出的 64 位十六进制哈希值与官方 Releases 页面完全一致，即可放心双击安装。更多分系统下载排雷细节可查阅 [Windows 客户端选型指南](/clients/platform-windows/) 与 [移动端客户端配置指南](/clients/platform-mobile/)。

## 四、第三步：安全导入订阅与首次连接操作 SOP

软件装好后，下一步就是把机场后台的“订阅链接”安全地放进客户端。整个流程只需 2 分钟，核心是<strong>“认准格式、勾选自动更新、不碰外部转换站”</strong>：

### 1. 桌面端（以 Clash Verge Rev 为例）

1. 登录机场官网用户中心，找到“我的订阅”或“快速导入”区域，点击<strong>“复制 Clash 订阅链接”</strong>（如果机场有“一键导入 Clash”按钮也可直接点击拉起客户端，但新手更建议先复制链接手工粘贴，顺便熟悉订阅位置）。
2. 打开 [Clash Verge Rev](/clients/clash-verge-rev/)，点击左侧边栏的<strong>“设置（Settings）”</strong>，确认 Clash 内核选定的是 <strong>Mihomo</strong>。
3. 切到左侧<strong>“订阅（Profiles）”</strong>页面，把刚才复制的 URL 粘贴到顶部输入框，点击右侧<strong>“导入（Import）”</strong>。
4. 导入成功后会出现一张机场配置卡片，<strong>务必鼠标左键单击该卡片选中它（左侧出现高亮竖条即代表已激活）</strong>。
5. 右键点击该卡片 → 选择<strong>“编辑信息（Edit Info）”</strong>，把“更新间隔（Update Interval）”设为 `720`（12 小时）或 `1440`（24 小时）分钟，切勿设成几分钟刷一次以免被机场防火墙封禁。

### 2. 手机端（以 iOS Shadowrocket 与 Android Clash Meta for Android 为例）

- <strong>iPhone / iPad（Shadowrocket）：</strong> 打开软件，点击右上角 <strong>`+`</strong> → 类型选 <strong>Subscribe</strong> → 把订阅链接贴入 URL 栏并填写机场名称 → 点右上角“完成”即可拉取节点列表。随后进入底部“设置 → 订阅”，打开“打开时更新”，并在首页确保“全局路由”处于<strong>“配置（Config）”</strong>状态。
- <strong>Android（Clash Meta for Android）：</strong> 进入“配置” → 点击右上角 <strong>`+`</strong> → 选“从 URL 导入” → 填入名称与订阅地址，自动更新设为 `1440` 分钟后点击右上角保存。回到配置列表，<strong>必须手动点选该配置左侧的单选圆点</strong>激活配置，再切回首页点顶部横条“已停止”启动系统 VPN 权限。

### 3. 新手零风险安全红线与本地起步覆写

<strong>严禁把私人订阅链接贴到网上陌生的“在线订阅转换网站”。</strong> 订阅链接末尾携带的随机字符等同于你的账号免密钥匙，一旦交给第三方网站，对方就能直接盗刷流量甚至篡改分流规则。如果你只想补充几条自定义直连或固定 AI 规则，只需在 Clash Verge Rev 右键订阅 → <strong>“编辑覆写规则（Merge）”</strong>，粘贴下面这段最小安全起步模板即可本机离线生效：

```yaml
# 新手最小安全本地 Merge 起步模板（本机离线合并，刷新订阅不丢失）
prepend-rules:
  # 保障局域网打印机、路由器管理页与内网直连
  - DOMAIN-SUFFIX,local,DIRECT
  - DOMAIN-SUFFIX,lan,DIRECT
  - IP-CIDR,192.168.0.0/16,DIRECT,no-resolve
  - IP-CIDR,10.0.0.0/8,DIRECT,no-resolve
  # 保障常用国内金融、政务与即时通信绝不误走代理
  - DOMAIN-SUFFIX,12306.cn,DIRECT
  - DOMAIN-SUFFIX,alipay.com,DIRECT
  - DOMAIN-SUFFIX,weixin.qq.com,DIRECT
```

## 五、第四步：选节点、开规则模式与四项连通性验收

配置激活后，切记不要急着把界面切成“全局模式”。选对代理模式与节点地区，体验能直接提升一个档次。

### 1. 代理模式怎么选？一张表分清 Rule / Global / Direct

| 代理模式 | 流量调度逻辑 | 对国内网站与网银的影响 | 流量消耗 | 适用场景 |
| :--- | :--- | :--- | :--- | :--- |
| <strong>规则模式（Rule，强烈推荐默认）</strong> | 严格按规则列表匹配：国内域名/IP 走 `DIRECT`，海外常见站点走 `PROXY` | 零影响，微信、淘宝、B站保持国内直连满速 | <strong>最省流量</strong> | 99% 日常办公、学习、AI 开发与流媒体浏览 |
| <strong>全局模式（Global）</strong> | 除少数强制跳过外，所有浏览器/应用请求全部转发给当前选定节点 | 国内网站会绕去香港/美国再回来，极慢且易触发网银风控 | <strong>极费流量</strong> | 仅用于临时排查规则是否漏判，测完立刻切回 Rule |
| <strong>直连模式（Direct）</strong> | 全部流量直接由本地宽带发出，不经过任何境外节点 | 与没开客户端完全相同 | 零消耗 | 临时需要完全关闭代理又不想退出客户端时使用 |

### 2. 新手第一次怎么挑节点？按用途对号入座

在客户端的<strong>“代理（Proxies）”</strong>页面点击右上角的延迟测速按钮（闪电或 Wi-Fi 图标），先确认哪些节点有绿色或黄色数字延迟（如果全红 `Timeout` 请先看第六章排障）。选节点记住两条实用经验：
- <strong>查资料、GitHub 与日常网页：</strong> 首选物理距离最近的<strong>香港</strong>或<strong>台湾</strong>节点（例如本站 [光速云 2026-08-19 实测](/performance/guangsuyun-lab/) 中华南电信/移动接入香港专线延迟仅 20–23ms），网页秒开手感最好。
- <strong>访问 ChatGPT、Claude 或 Gemini：</strong> <strong>不要用香港节点！</strong> 香港 IP 长期受主流 AI 平台封锁（实测中香港专线对 OpenAI 往往仅限手机 APP 或直接拦截网页版，Gemini 则全线失败）。访问 ChatGPT / Claude 请切到<strong>日本、新加坡或美国</strong>节点；访问 Google Gemini 则优先固定在实测通过率最高的<strong>新加坡</strong>节点。

### 3. 开启开关并执行四项连通性验收

回到 Clash Verge Rev 主页（或概览页），打开 <strong>“系统代理（System Proxy）”</strong> 开关（若后续希望终端 Git/npm 或 Cursor 也走代理，再按 [TUN 模式与精细分流指南](/guides/tun-and-rules/) 开启 TUN 虚拟网卡）。用浏览器或终端做一次快速验收：

```bash
# 1. 验证国内网站是否保持直连（应快速返回 HTTP 200 且延迟极低）
curl -I -s -o /dev/null -w "国内直连状态: %{http_code} | 总耗时: %{time_total}s\n" https://www.baidu.com

# 2. 通过客户端本地默认混合代理端口（7890/7897）验证海外出口是否连通及当前出口 IP 归属
curl -x http://127.0.0.1:7897 -s https://ipinfo.io/json
```

注意：Clash Verge Rev 新版默认混合端口通常为 `7897`（部分老版本或默认模板为 `7890`，可在客户端设置页查看“混合端口”数字并对应替换）。只要 `ipinfo.io` 返回的 `country` 与你所选节点地区一致（例如 `HK`、`JP` 或 `SG`），同时百度直连耗时正常，就代表你已经成功搭建起一套安全可用的现代代理网络。

## 六、新手首周高频故障急救速查表与进阶路线

刚刚上手的第一周，最容易碰到以下几个“看似吓人、其实三秒解决”的小插曲。先对照下表自查，不要动辄卸载重装：

| 新手遇到的现象 | 最常见真实原因 | 一步到位解决动作 | 延伸排障手册 |
| :--- | :--- | :--- | :--- |
| 打开客户端点测速，所有节点全是红色 `Timeout` | 电脑时间快慢超过 1 分钟；或仍在使用停更旧软件无法解析 VLESS | 开启系统“自动同步网络时间”；升级到内置 Mihomo 内核的 Clash Verge Rev | [节点全部超时排障手册](/troubleshooting/node-timeout/) |
| 粘贴订阅点导入时报错 `timeout`、`EOF` 或 `YAML parse error` | 宽带直连订阅域名受阻；或复制了通用 Base64 链接而非 Clash 格式 | 在机场面板找备用订阅域名，或核对按钮复制 Clash 专用链接 | [订阅导入失败修复指南](/troubleshooting/subscription-failed/) |
| 节点有绿色延迟，但 Chrome 提示“无法访问此网站” | 忘了开启“系统代理”总开关；或 Chrome 装有 SwitchyOmega 残留冲突 | 确认“系统代理”已打开；把浏览器代理插件切回“使用系统代理” | [代理开着打不开网页排障](/troubleshooting/dns-tun/) |
| 明明切了日本/新加坡节点，ChatGPT 或 Gemini 仍报错地区不支持 | 浏览器保留了先前直连或香港时的旧 Cookie，或原生 IPv6 绕路直连 | 开浏览器无痕窗口重登；按 [AI 分流规则教程](/guides/ai-routing-rules/) 拆分节点组 | [AI 工具专属分流教程](/guides/ai-routing-rules/) |
| 只看了一部高清视频，机场流量却扣了平时两倍甚至三倍 | 误选了名称带 `×2`、`×3` 高倍率的稀缺专线节点 | 回节点列表改选标注 `×1` 或未标高倍率的常规主力节点 | [机场流量倍率计费解析](/knowledge/traffic-multiplier-billing/) |

当你顺利跑通单台电脑或手机的基础连网后，可以按顺序阅读后续三篇进阶手册，彻底补齐生产力与安全短板：
- <strong>管理进阶：</strong> [Clash 订阅导入、JS 本地覆写与双活容灾实战](/guides/clash-subscription/)
- <strong>规则与 AI 专项：</strong> [TUN 虚拟网卡模式与五组精细分流](/guides/tun-and-rules/) ｜ [ChatGPT / Claude / Gemini 防风控分流配置](/guides/ai-routing-rules/)
- <strong>隐私与全家桶：</strong> [DNS 防污染与 Fake-IP 防泄漏教程](/guides/dns-leak-prevention/) ｜ [OpenWrt 软路由透明代理部署指南](/guides/router-openwrt-proxy/)
