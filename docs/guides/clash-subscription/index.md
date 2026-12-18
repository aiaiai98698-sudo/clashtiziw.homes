---
title: Clash / Mihomo 订阅导入、更新与配置管理实操教程
seoTitle: Clash Verge Rev / Mihomo 订阅导入、定时更新与本地规则覆写教程
description: 详解现代 Clash（Mihomo 内核）订阅全生命周期管理：对比 YAML、Base64 与 sing-box JSON 格式及 User-Agent 协商机制，提供 Clash Verge Rev、FlClash、Stash、Shadowrocket 与 OpenClash 导入与自动更新步骤、生产级本地 Merge 与 JavaScript 脚本覆写模板、多机场 proxy-providers 双活容灾配置、subscription-userinfo 流量头解析及订阅 Token 泄露应急重置 SOP。
schemaType: TechArticle
categoryLabel: 使用教程 · Clash 订阅
dataStatus: 实操教程
reviewedAt: '2026-12-17'
datePublished: '2026-12-17'
dateModified: '2026-12-17'
sourceRef: Mihomo / Clash Verge Rev 官方机制；全站品牌与客户端数据库
breadcrumbLabel: Clash 订阅导入教程
faqItems:
  - q: 机场更新了新节点或更换了入口 IP，我需要重新买软件或重新粘贴链接吗？
    a: 不需要。只要订阅链接本身未重置，只需在 Clash Verge Rev、FlClash、Stash、Shadowrocket 或 OpenClash 的配置列表点击刷新按钮，或提前开启 12 至 24 小时的定时自动更新，客户端就会自动同步机场最新的节点列表、入口 IP 与剩余流量统计。
  - q: 订阅导入时报错 TLS handshake timeout、EOF 或一直转圈无法下载怎么办？
    a: 常见原因是当前国内直连网络访问机场默认订阅域名受阻。应先查看机场面板是否提供备用订阅域名，或者在已有至少一个可用节点（哪怕是备用包节点）的条件下，于客户端订阅设置中勾选通过代理更新订阅（Use Proxy），同时核对本机系统时间误差不超过 60 秒。
  - q: 为什么在电脑浏览器直接打开机场的 Clash 订阅链接，看到的是一堆乱码字母而不是 YAML 配置？
    a: 这是机场面板基于 HTTP 请求头 User-Agent 动态识别客户端的正常机制。当使用普通浏览器打开链接时，面板无法识别 Clash 身份，往往默认下发 Base64 编码的通用节点文本；只有当 Clash Verge Rev、Stash 或 Mihomo 携带对应 User-Agent 请求该链接（或在链接末尾附加面板约定的 flag 参数）时，服务器才会返回标准 YAML 配置文件。
  - q: 把私人订阅链接贴到网上免费的在线订阅转换网站有什么安全风险？
    a: 风险极高。订阅链接末尾携带的唯一 Token 等同于账号明文密码，陌生第三方在线转换后端完全可以静默记录你的订阅地址并盗刷流量、转卖共享，甚至在返回的配置文件中篡改 DNS 或植入恶意分流规则。现代客户端均已内置本地 Merge 与 JavaScript 覆写引擎，完全不必把订阅交给任何外部网站转换。
  - q: 本地 Merge 覆写和 JavaScript 脚本覆写（Script Override）有什么区别，该选哪一个？
    a: Merge 覆写采用纯 YAML 声明式语法，特别适合在机场原配置顶部插入几条自定义直连或 AI 分流规则（prepend-rules）以及补充 fake-ip-filter，零编程门槛且不易出错；JavaScript 脚本覆写则具备完整的编程能力，适合按正则表达式批量重组多地区节点组、过滤无用提示节点、自动构建 AI 排除香港策略组及注入二进制规则集。
  - q: 机场刷新订阅后，我手动在配置文件里加的 Gemini 或公司内网直连规则为什么消失了？
    a: 因为每次执行订阅更新时，客户端都会用机场远端拉取的新 YAML 完整覆盖本地原订阅文件。任何直接修改原订阅 YAML 的改动都会在下一次刷新时被清空；正确的持久化方式是将自定义规则写入全局扩展覆写（Global Merge）或该订阅绑定的独立覆写脚本中，让内核在每次刷新后自动重新合并。
  - q: 客户端订阅自动更新间隔（Update Interval）设得越短越好吗？
    a: 不是。将更新间隔设成 5 分钟或 30 分钟不但毫无必要，还会因为高频请求触发机场 Cloudflare 防护或面板 WAF 限流，返回 HTTP 429 或 403 导致订阅彻底拉取失败。桌面端与手机端推荐设为 720 分钟（12 小时）或 1440 分钟（24 小时），软路由推荐每天凌晨低峰期定时更新一次。
  - q: 如何用 proxy-providers 把主力月付机场和光速云 147 元一次性备用包做成自动故障转移？
    a: 可以在本地新建一份 Mihomo 托管配置文件，在 proxy-providers 字段下分别填写主力月付和备用一次性包的订阅链接与定时拉取周期，然后用一个 type 为 fallback 的主代理组把主力节点组排在第一位、备用节点组排在第二位。日常流量全部消耗主力月付，仅当主力健康检查连续超时时才自动切至备用包，恢复后再切回。
  - q: 为什么客户端卡片上显示的剩余流量和机场官网后台不一致，或者刷了 1GB 视频扣了 2GB？
    a: 客户端展示的流量进度条完全来自拉取订阅时服务器返回的 HTTP 响应头 subscription-userinfo，属于刷新瞬间的静态快照，不会每秒实时同步；此外，若所选专线或特殊解锁节点标有 2 倍或 3 倍流量倍率，后台统计的 download 与 upload 字节数会按倍率放大结算，最终余额一切以机场官网实时面板为准。
  - q: 怀疑自己的 Clash 订阅链接不小心泄露了（比如误传 GitHub 或用过陌生转换站），怎么紧急止损？
    a: 应立即执行五步应急重置 SOP：第一时间登录机场官网后台点击重置订阅链接或撤销旧 Token，让旧链接即刻作废；紧接着修改机场账户登录密码并开启两步验证；随后核对面板流量消耗与设备日志；再将新生成的订阅链接同步更新到自己的桌面、手机与软路由客户端；最后清理浏览器历史与终端记录中残存的旧链接。
  - q: 导入现代机场订阅时，客户端报错 unsupported proxy type vless、hysteria2 或 anytls 是什么原因？
    a: 这说明客户端正在运行早已停止维护的原版 Clash 旧内核，或者 Mihomo 内核版本过于陈旧，无法识别现代加密协议字段。桌面端应切换至最新版 Clash Verge Rev、Clash Party 或 Clash Nyanpasu 并确认激活 Mihomo 稳定核心，OpenWrt 软路由则必须在 OpenClash 设置中切换并更新为 Meta 内核。
  - q: 机场订阅拉取成功了，但代理组里显示空的或只剩下“剩余流量”“官网地址”等提示条目怎么办？
    a: 最常见原因有两个：一是本地覆写脚本里的正则表达式过滤条件写得过严，把机场真实节点全筛掉了（例如机场用英文缩写 HK/JP 而正则只匹配汉字“香港/日本”）；二是套餐已过期或流量已耗尽，机场面板仅在订阅中下发了用于提醒续费的占位节点。应先在客户端查看原始订阅明文确认真实节点名称。
---

# Clash / Mihomo 订阅导入、更新与配置管理实操教程

## 核心原则与速查导航（Answer-First）

如果把代理客户端比作一台高性能汽车，那么<strong>订阅配置（Subscription Profile）</strong>就是驱动它的导航地图与燃油补给线。在 2026–2027 年的现代代理生态中，绝大多数“节点突然连不上”“AI 服务被锁区”“公司内网打不开”甚至“机场流量莫名被盗刷”的事故，根源都不在客户端软件本身，而在于<strong>订阅格式混用、更新周期失当、将私人链接上传至陌生在线转换站，或直接在原订阅文件里手改规则导致刷新后被清空</strong>。

掌握现代 Clash（Mihomo 内核）订阅全生命周期管理，核心只需守住四条工程铁律：

1. <strong>格式对口，认准原生下发：</strong> 在机场后台准确复制“Clash / Mihomo 订阅链接”，并确保客户端运行最新稳定版 <strong>Mihomo（Clash Meta）</strong> 内核（或明确兼容的 Stash/Karing/sing-box 体系），避免把 V2Ray Base64 与 Clash YAML 张冠李戴。
2. <strong>本地覆写，拒绝第三方转换：</strong> 一切个性化需求（如强制 `gemini.google.com` 走新加坡、强制公司内网域名直连、过滤信息节点）全部通过客户端内置的<strong>本地 Merge 或 JavaScript Script 覆写</strong>在本机内存完成，私人订阅 Token 永不离开自己的设备。
3. <strong>克制刷新，开启代理拉取：</strong> 将自动更新间隔设定在合理的 <strong>12 至 24 小时</strong>（`720`–`1440` 分钟），避免高频刷接口触发机场防火墙限流；当直连订阅域名超时，及时善用“通过代理更新（Use Proxy）”或备用域名。
4. <strong>双活容灾，重视 Token 资产安全：</strong> 重要工作与长期使用场景可利用 `proxy-providers` 组合“主力月付 + 不限时一次性备用包”实现无感故障转移；同时把订阅链接视同银行卡密码严加保管，一旦疑似外泄立刻执行后台重置。

下方通过页内目录，系统拆解从底层协议格式、全平台逐端导入、可直接复制的生产级 Merge / JS 覆写模板、多机场容灾配置到流量头解析与泄露止损的完整实操手册。

<InPageToc />

## 订阅格式底层协议全景：Clash YAML vs V2Ray Base64 vs sing-box JSON 与 User-Agent 协商机制

很多新手第一次去机场面板点击“复制订阅”，发现页面上并排摆着“一键导入 Clash”“复制通用订阅”“复制 Shadowrocket 订阅”“复制 sing-box 订阅”好几个按钮，更困惑的是，有些机场干脆只给了一个唯一的订阅 URL，却宣称“所有客户端通用”。这背后的核心技术原理，就是<strong>三大订阅载体格式</strong>与 <strong>HTTP `User-Agent` 头部动态协商机制</strong>。

### 三大主流订阅格式技术对照

| 对比维度 | Clash / Mihomo YAML | V2Ray / 通用 Base64 | sing-box JSON |
| :--- | :--- | :--- | :--- |
| 数据结构与可读性 | 缩进敏感的结构化 YAML 文本，人类易读易修改 | 将多行 `vless://`、`ss://`、`trojan://`、`hysteria2://` URI 拼接后做 Base64 编码 | 严格遵循 RFC 8259 的嵌套 JSON 对象，对逗号与引号零容忍 |
| 携带信息完整度 | <strong>极高</strong>：同时包含全部节点、DNS 架构、多级策略组、规则集与完整分流规则 | <strong>最低</strong>：仅包含纯节点连接参数，不含任何分流规则、策略组或 DNS 策略 | <strong>极高</strong>：完整包含 `inbounds`、`outbounds`、`route`、`dns` 与 `.srs` 二进制规则引用 |
| 典型支持客户端 | [Clash Verge Rev](/clients/clash-verge-rev/)、[Clash Party](/clients/clash-party/)、[Clash Nyanpasu](/clients/clash-nyanpasu/)、[FlClash](/clients/flclash/)、[Clash Meta for Android](/clients/clash-meta-for-android/)、[Stash](/clients/stash/)、[OpenClash](/clients/openclash/)、[Nikki](/clients/nikki/) | [v2rayN](/clients/v2rayn/)、[v2rayNG](/clients/v2rayng/)、[Shadowrocket](/clients/shadowrocket/)、[Streisand](/clients/streisand/)、[PassWall2](/clients/passwall2/) | [sing-box for Desktop](/clients/sing-box-desktop/)、[sing-box for iOS](/clients/sing-box-ios/)、[sing-box for Android](/clients/sing-box-android/)、[HomeProxy](/clients/homeproxy/)、[Hiddify](/clients/hiddify/)、[Karing](/clients/karing/) |
| 常见误用翻车现象 | 误导入已停更的老版 CFW/ClashX 报 `unsupported proxy type`；手改缩进少一个空格致整份失效 | 误把 Base64 链接直接塞进 Clash Verge Rev，报错“不是合法的 YAML 配置文件” | 误把 Clash YAML 导入官方 SFA/SFI 报 JSON 解析失败 |

### 看懂 User-Agent 动态协商：为什么“同一个链接”在不同软件里结果不同？

如今绝大多数基于 V2Board、XBoard 或定制面板构建的现代机场，都会采用“单 URL + `User-Agent` 智能下发”机制。当客户端向订阅服务器发出 HTTP GET 请求时，会在请求头中亮明自己的身份标识：

- 当服务器检测到 `User-Agent` 包含 `clash-verge`、`ClashMeta`、`mihomo`、`Clash.Meta` 或 `Stash` 时，后端模板引擎会自动渲染并返回包含 VLESS、Hysteria 2、AnyTLS 等完整扩展字段的<strong>现代 Mihomo YAML</strong> 配置文件。
- 当服务器检测到 `User-Agent` 为 `Shadowrocket` 时，往往返回适配小火箭特性的 Base64 节点列表或带规则注释的专用清单。
- 当服务器检测到 `User-Agent` 包含 `sing-box` 或 `SFA` / `SFI` 时，部分现代化机场后端会直接输出原生 <strong>sing-box JSON</strong> 配置。
- 当你随手把订阅链接粘贴进 Chrome、Edge 或 Safari 浏览器地址栏按下回车时，浏览器发送的是 `Mozilla/5.0 ...` 请求头。机场面板认不出代理客户端身份，通常会回退下发一长串像乱码一样的 Base64 文本（甚至出于防爬虫策略直接返回空白或 403）。

<strong>排查与强制指定格式技巧：</strong> 如果你在某个较新或较冷门的 Mihomo 客户端（如某些版本的 FlClash 或 Clash Mi）里导入“统一订阅链接”时报错不是 YAML 格式，大概率是机场面板的正则识别规则尚未收录该客户端的新 `User-Agent`。解决办法极其简单：在客户端的“订阅编辑信息”里，将自定义 `User-Agent` 手动改为 `clash-verge/v2.2.0` 或 `ClashMeta` 后重新刷新；或者查看机场帮助文档，在订阅链接末尾追加面板支持的参数（常见为 `&flag=clash` 或 `&flag=meta`，具体参数名以机场后台为准）。

### 不借助任何外部网站：在本机一眼验明订阅返回格式

遇到订阅导入报错却拿不准到底是“机场发错了格式”还是“客户端配置写错了”时，开发者和进阶用户可以直接在自己电脑终端用 `curl` 模拟客户端请求头做一次纯本地离线体检（切记把 URL 放在单引号内防止 `&` 被 Shell 截断，且测试完及时清理终端历史）：

- <strong>第一步查响应头：</strong> 执行 `curl -sI -A "clash-verge/v2.2.0" '你的订阅链接'`，重点看三行信息：HTTP 状态码是不是 `200 OK`（若返回 `403`/`503` 则是 Cloudflare 拦截，返回 `301`/`302` 需加 `-L` 跟随跳转）；`content-type` 是否为文本或 YAML（若是 `text/html` 往往说明链接过期跳转到了登录页）；以及是否存在标准的 `subscription-userinfo` 流量响应头。
- <strong>第二步看正文前十行：</strong> 执行 `curl -sL -A "clash-verge/v2.2.0" '你的订阅链接' | head -n 15`。如果开头出现 `port:`、`mixed-port:`、`proxies:` 等缩进键值，说明服务器正确下发了标准 Clash YAML；如果开头是 `{` 且包含 `"outbounds"`，说明下发的是 sing-box JSON；如果是一整段没有任何换行或空格的纯英文字母数字串，则说明返回的是 Base64 节点列表，此时应检查是否漏传了客户端识别参数或复制错了面板按钮。

## 全平台主流客户端订阅导入与自动更新逐端实操指南

不同操作系统的客户端在菜单命名、代理拉取选项和自动更新逻辑上各有细微差别。下面按 2026–2027 年装机量最高的五大代表性客户端给出精准落地步骤。

### 1. 桌面端主力：Clash Verge Rev 与 Clash Party（Windows / macOS / Linux）

以目前跨桌面生态最成熟的 [Clash Verge Rev](/clients/clash-verge-rev/) 为例（[Clash Party](/clients/clash-party/) 与 [Clash Nyanpasu](/clients/clash-nyanpasu/) 逻辑高度一致）：

1. <strong>确认内核版本：</strong> 导入前先点击左侧 <strong>设置（Settings） → Clash 内核（Clash Core）</strong>，确保当前激活的是 <strong>Mihomo</strong>（稳定版或 Alpha 版），绝不回退旧版内核。
2. <strong>粘贴导入与超时兜底：</strong> 点击左侧 <strong>订阅（Profiles）</strong> → 将机场 Clash 订阅链接粘贴到顶部输入框 → 点击右侧 <strong>导入（Import）</strong>。如果当前宽带直连订阅域名超时，点击“新建（New）”手动创建 Remote 类型配置，在弹窗中勾选 <strong>使用代理更新（Use Proxy）</strong>（需已有其他可用节点或系统代理）或填写机场备用订阅域名。
3. <strong>配置合理的自动更新周期：</strong> 右键已导入成功的订阅卡片 → 选择 <strong>编辑信息（Edit Info）</strong> → 将 <strong>更新间隔（Update Interval）</strong> 设置为 `720`（12 小时）或 `1440`（24 小时）分钟。如果遇到面板未识别 UA，在同一弹窗的 `User-Agent` 栏填入 `ClashMeta` 即可。
4. <strong>激活与模式核对：</strong> 单击该订阅卡片使其左侧高亮生效，切到 <strong>代理（Proxies）</strong> 页面确认顶部处于 <strong>规则（Rule）</strong> 模式，然后执行一次延迟测试确认节点连通。

### 2. Android 移动端：FlClash 与 Clash Meta for Android

- <strong>[Clash Meta for Android](/clients/clash-meta-for-android/)：</strong> 首页点击 <strong>配置（Profiles） → 右上角 `+` → 从 URL 导入（URL）</strong>，填入名称与订阅链接，将 <strong>自动更新（Auto Update）</strong> 设为 `720` 或 `1440` 分钟后点击右上角保存图标等待拉取完成。导入成功后返回配置页<strong>务必手动点选该配置左侧的单选圆点</strong>激活它，再回首页点击“已停止”启动隧道。
- <strong>[FlClash](/clients/flclash/)（请认准迁移后官方仓库并核验签名）：</strong> 左侧或底部导航进入 <strong>配置 → 右下角 `+` → 通过 URL 添加</strong>。如需防止刷新覆盖自定义分流，可在对应配置详情中关联本地覆写或全局覆写，并将自动更新间隔控制在 12–24 小时。

### 3. iOS Clash 生态主力：Stash

在 iPhone 或 iPad 上打开正版 [Stash](/clients/stash/)：
1. 点击首页顶部的当前配置文件栏进入 <strong>配置文件列表 → 从 URL 下载</strong>，粘贴机场 Clash 订阅链接并命名保存。
2. 点击已导入配置右侧的信息图标，开启 <strong>自动更新</strong> 并将周期设为 24 小时；如果开启了 iCloud 同步，你在 iPhone 上添加的订阅与本地覆写可以自动同步到同 Apple ID 下的 iPad 上，避免重复操作。
3. 若机场节点更新后出现异常，可在配置列表向左滑动该订阅，优先检查是否触发了 iOS 50MB 内存上限（详见 [移动端客户端优化指南](/clients/platform-mobile/)）。

### 4. iOS 通用普及王者：Shadowrocket（小火箭）

打开正版 [Shadowrocket](/clients/shadowrocket/)：
1. 首页点击右上角 <strong>`+` → 类型选择“Subscribe（订阅）”</strong> → 在 URL 栏粘贴机场提供的 Shadowrocket 或通用订阅链接 → 备注填写机场名称 → 点击右上角“完成”即可拉取全部节点。
2. <strong>必改关键设置：</strong> 进入底部 <strong>设置 → 订阅</strong>，打开 <strong>打开时更新</strong> 或开启 <strong>后台自动更新</strong>（切记不要在首页忘记检查“全局路由”，务必保持为 <strong>配置（Config）</strong> 而非“代理”，并确保已应用一份精简活跃的分流规则文件）。
3. <strong>防拉取失败技巧：</strong> 在“设置 → 订阅”中可开启“通过代理更新”（在当前节点仍然连通时极为好用），并开启“更新时解析流量信息”以在订阅分组标题上直观显示剩余额度与到期日期。

### 5. OpenWrt 软路由端：OpenClash 与 Nikki

在家庭软路由上，订阅更新稳定性直接关系全屋断网与否，切记多做一层保护：
- <strong>[OpenClash](/clients/openclash/)：</strong> 进入 <strong>配置订阅 → 添加</strong>，填入机场 Clash 订阅链接，勾选 <strong>启用</strong>；自动更新周期设为 <strong>每天一次（推荐凌晨 04:00–05:00）</strong>；切记开启“下载订阅失败时不覆盖原有配置”以及“Meta 内核”，并将自定义规则写在“覆写设置”的规则附加区，绝不要直接手改 `/etc/openclash/config/` 下的订阅原文件。
- <strong>[Nikki](/clients/nikki/)（需 OpenWrt 24.10+ 与 firewall4）：</strong> 在 <strong>订阅管理</strong> 中新增订阅 URL 并设置每日定时更新，个性化规则全部通过 <strong>混入（Mixin）</strong> 功能注入，保持机场原订阅与个人规则彻底解耦。

### 6. 跨平台新锐客户端与多端配置同步避坑

对于同时拥有 Windows 台式机、MacBook、iPhone 和 Android 手机的多设备用户，除了在各平台分别安装上述旗舰软件外，也可以考察全平台界面高度一致的 [Karing](/clients/karing/)、[Clash Mi](/clients/clash-mi/) 与 [Hiddify](/clients/hiddify/)。在跨设备管理同一套订阅与本地覆写规则时，务必遵循三条同步卫生规范：

1. <strong>仅同步“覆写模板”，按需隔离真实订阅链接：</strong> 使用 Clash Verge Rev 或 Stash 内置的 WebDAV / iCloud 备份同步功能时，优先选择你完全可控的加密私有 WebDAV（如自建坚果云独立应用密码或私有 NAS）与开启高级数据保护的 iCloud，绝不把包含真实订阅 Token 的明文 YAML 丢进任何公开可分享链接的网盘目录。
2. <strong>错开多台设备的自动更新窗口：</strong> 如果你手里有五台设备同时把更新间隔设为 1 小时并频繁同时请求机场订阅接口，极易在家庭同一出口 IP 下触发机场 WAF 的短时并发限流。将手机设为“打开时按需手动刷新”或 24 小时更新、电脑设为 12 至 24 小时更新、软路由固定在凌晨低峰期每日更新一次，既保证节点新鲜又零风控干扰。
3. <strong>手机端与电脑端覆写规则注意内存分层：</strong> 电脑与 x86 软路由拥有数 GB 内存，可以挂载完整的 `.mrs` 规则集与复杂脚本；但如果同步给 iPhone 上的 Stash，请务必剔除超大体积的明文广告拦截列表与冗余 GeoIP 全库，避免触及 iOS 50MB 扩展内存上限引发后台闪退。

## 远离陌生“在线订阅转换”：本地覆写（Merge 与 JavaScript Script）安全工程体系

在搜索引擎里查“Clash 怎么给 ChatGPT 单独分组”或“怎么把 V2Ray 订阅转成 Clash”，大量过时博客依然在推荐各种开源搭建的“免费在线订阅转换后端（Subconverter Web）”。在 2026–2027 年，<strong>把自己的私人机场订阅链接贴进陌生人的在线转换网站，已经是最危险、也最没有必要的坏习惯</strong>。

### 为什么在线订阅转换是严重的隐私与资产黑洞？

当你点击“生成转换链接”时，你的客户端不再直接访问机场，而是把包含你完整身份 Token 的原始订阅链接作为查询参数明文发给一个陌生的中转服务器。这个中转服务器的运维者拥有对你该订阅的绝对可见性与篡改权：

1. <strong>明文凭证直接落盘与流量盗刷：</strong> 陌生后端只需在 Nginx 访问日志里保留 `url=` 参数，就能收集成千上万份现成的付费机场订阅链接，轻则拿去拼车转卖导致你的流量在几天内被异地 IP 刷空，重则触发机场多设备共享风控直接永久封号。
2. <strong>配置投毒与恶意流量劫持：</strong> 转换后端完全有能力在返回的 YAML 里悄悄塞入几条高优先级规则，把特定电商、交易所、加密钱包或登录接口流量重定向到其自控的恶意外发节点或篡改 DNS 解析，普通用户从外观上根本看不出任何异样。
3. <strong>单点可用性灾难：</strong> 免费公益转换后端随时可能宕机、更换域名或被墙。一旦它挂掉，哪怕你花大价钱买的 IEPL 专线机场完全正常，你的客户端也因为拉不到转换后的配置而彻底失联。

### 现代客户端本地覆写引擎：Merge vs Script 工程对比

如今 [Clash Verge Rev](/clients/clash-verge-rev/)、[Clash Party](/clients/clash-party/)、[Clash Nyanpasu](/clients/clash-nyanpasu/)、[FlClash](/clients/flclash/) 与 [Stash](/clients/stash/) 全部内置了纯本地执行的覆写管线（Profile Enhancement Pipeline）：客户端直接从机场原址拉取 YAML 到本机内存，再在<strong>零外发、100% 离线</strong>的前提下自动叠加你本地编写的规则或脚本。

| 对比维度 | 本地 Merge 覆写（YAML 声明式） | 本地 JavaScript 脚本覆写（Script Override） |
| :--- | :--- | :--- |
| 技术门槛 | <strong>极低</strong>：会复制粘贴 YAML 缩进即可上手 | <strong>中等</strong>：需要基础 JavaScript 对象与正则表达式理解 |
| 擅长核心场景 | 顶部追加/尾部追加少量精准规则（`prepend-rules`）、补充 `fake-ip-filter`、统一调整 DNS 或开启域名嗅探 | 彻底重构机场杂乱的策略组、按正则动态拆出香港/日本/新加坡/美国与“AI 洁净组”、剔除广告/过期占位节点、动态注入 `.mrs` 二进制规则集 |
| 维护稳定性 | 极高，几乎不受机场节点增减或命名微调影响 | 高度灵活，但正则规则需写好防空数组兜底，防止匹配不到节点时策略组报错 |
| 作用域灵活性 | 支持设为“全局扩展覆写”（对所有机场同时生效）或绑定单个订阅 | 同样支持全局或单订阅绑定，且可按顺序串联执行（先 Merge 后 Script 或反之） |

<strong>选型建议：</strong> 如果你的机场自带策略组已经足够清晰，你只想额外把 Gemini、Claude、公司内网域名和几个常用工具固定路由，直接用下一章的<strong>本地 Merge 模板</strong>最省心；如果机场节点命名杂乱、没有专门拆出 AI/流媒体分组、或者你想把不同机场的订阅统一格式化为同一套极简界面，直接上第五章的<strong>本地 JavaScript 脚本覆写</strong>一步到位。

## 生产级本地 Merge 覆写模板：AI、Gemini、流媒体与内网直连开箱配置

在 Clash Verge Rev 中，点击左侧 <strong>订阅（Profiles） → 找到右侧或顶部的“全局扩展覆写配置（Global Merge）”右键选择“编辑文件”</strong>（若只对某一家机场生效，则右键该机场卡片 → 编辑覆写）。将下方经过实战验证的 YAML 粘贴保存后，点击激活的订阅卡片右上角刷新按钮即可立即生效。

```yaml
# ==========================================================
# Clash Verge Rev / Mihomo 生产级全局 Merge 覆写模板
# 特点：不覆盖机场原有节点，刷新订阅后所有定制永久保留
# ==========================================================

# 1. 开启现代域名嗅探（防止部分 App 或 Apple TV 按 IP 直连绕过域名规则）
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

# 2. 补充 Fake-IP 跳过列表（保护企业内网、NTP、系统检测与微信语音）
dns:
  fake-ip-filter-mode: blacklist
  fake-ip-filter:
    - "*.lan"
    - "*.local"
    - "+.msftconnecttest.com"
    - "+.msftncsi.com"
    - "time.*.com"
    - "ntp.*.com"
    - "+.push.apple.com"
    - "+.weixin.qq.com"
    - "stun.*.*"
    - "stun.*.*.*"
    - "+.corp.example.internal"

# 3. 顶部前置最高优先级规则（prepend-rules 会插在机场全部原规则之前！）
# 注意：下方策略组名称（如 PROXY / AI / Streaming）请替换为你的机场订阅中实际存在的策略组名
prepend-rules:
  # --- A. 局域网与企业内网强制直连（绝不经过代理） ---
  - DOMAIN-SUFFIX,local,DIRECT
  - DOMAIN-SUFFIX,lan,DIRECT
  - DOMAIN-SUFFIX,corp.example.internal,DIRECT
  - IP-CIDR,192.168.0.0/16,DIRECT,no-resolve
  - IP-CIDR,10.0.0.0/8,DIRECT,no-resolve
  - IP-CIDR,172.16.0.0/12,DIRECT,no-resolve

  # --- B. 高敏感金融、政务与国内通信兜底直连 ---
  - DOMAIN-SUFFIX,12306.cn,DIRECT
  - DOMAIN-SUFFIX,unionpay.com,DIRECT
  - DOMAIN-SUFFIX,alipay.com,DIRECT
  - DOMAIN-SUFFIX,weixin.qq.com,DIRECT
  - DOMAIN-SUFFIX,wechat.com,DIRECT

  # --- C. AI 核心服务定向分流（避免误走香港节点触发地区封锁） ---
  # 请将下方 "AI" 改为你订阅里对应新加坡/日本/美国的分组名，或用第五章 JS 脚本自动生成
  - DOMAIN-SUFFIX,openai.com,AI
  - DOMAIN-SUFFIX,chatgpt.com,AI
  - DOMAIN-SUFFIX,oaistatic.com,AI
  - DOMAIN-SUFFIX,oaiusercontent.com,AI
  - DOMAIN-SUFFIX,anthropic.com,AI
  - DOMAIN-SUFFIX,claude.ai,AI
  - DOMAIN-SUFFIX,gemini.google.com,AI
  - DOMAIN-SUFFIX,generativelanguage.googleapis.com,AI
  - DOMAIN-SUFFIX,aistudio.google.com,AI
  - DOMAIN-SUFFIX,deepmind.com,AI
  - DOMAIN-SUFFIX,cursor.sh,AI
  - DOMAIN-SUFFIX,cursor.com,AI

  # --- D. 开发者高频代码与包源强制走高速代理 ---
  - DOMAIN-SUFFIX,github.com,PROXY
  - DOMAIN-SUFFIX,githubusercontent.com,PROXY
  - DOMAIN-SUFFIX,docker.io,PROXY
  - DOMAIN-SUFFIX,npmjs.org,PROXY
  - DOMAIN-SUFFIX,pypi.org,PROXY
```

### Merge 模板避坑三要点

1. <strong>策略组名称必须严格一致：</strong> `prepend-rules` 末尾指定的策略组名称（如上面示例中的 `AI` 或 `PROXY`）必须在你当前激活的机场订阅 `proxy-groups` 列表里真实存在（大小写、空格和 Emoji 都必须一字不差），否则 Mihomo 内核会在校验配置时报错 `rule target not found` 并拒绝加载。如果你机场原订阅压根没有 `AI` 分组，可先改成机场实际存在的“新加坡”或“美国”分组名，或者直接采用下一章的 JavaScript 脚本由代码自动创建 `AI` 分组。
2. <strong>牢记 `no-resolve` 参数：</strong> 凡是针对 IP 网段（`IP-CIDR` / `IP-CIDR6` / `GEOIP`）的规则，如果不需要先在本地发起一次 DNS 查询（比如局域网内网段），务必在末尾加上 `,no-resolve`，否则每访问一个海外域名都会触发一次无意义的本地 DNS 反查，显著拖慢网页打开速度甚至引发 DNS 泄漏。
3. <strong>`prepend-rules` 与 `append-rules` 的执行顺序：</strong> Mihomo 规则匹配遵循严格的自上而下首次命中原则。你写的 `prepend-rules` 享有绝对最高优先级，而机场自带的 `MATCH` 兜底规则永远位于末尾；千万不要把个性化直连或 AI 定向规则写到 `append-rules` 里，否则在到达它们之前流量早已被机场自带规则截走了。

### 实战验证：如何确认你的本地 Merge 规则真正生效？

写完 Merge 覆写并点击刷新订阅后，千万不要盲目以为“没报错就等于生效了”。花 30 秒通过以下三步核验，能把 99% 的配置乌龙消灭在萌芽状态：

1. <strong>查看合并后的最终运行时配置（Runtime Config）：</strong> 在 Clash Verge Rev 中，右键已激活的订阅卡片选择 <strong>查看运行配置（Runtime Config）</strong>（或在 Clash Party 中查看最终生成配置），直接在文件里搜索你刚写入的 `gemini.google.com` 或内网域名，确认它们确实稳稳排在 `rules:` 列表最前面，且没有被奇怪的 YAML 缩进错位吞掉。
2. <strong>打开实时连接面板（Connections）抓现行：</strong> 切到左侧 <strong>连接（Connections）</strong> 页面，在顶部搜索框输入 `gemini`、`openai` 或你的公司内网域名，随后用浏览器访问对应网页。观察新出现的连接条目中的 <strong>规则（Rule）</strong> 列与 <strong>链路（Chains）</strong> 列——如果你看到 `Rule` 显示为你写的 `DOMAIN-SUFFIX,gemini.google.com`，且 `Chains` 显示为 `AI → 新加坡节点`，说明本地覆写已 100% 精准接管。
3. <strong>清理旧长连接避免验证误判：</strong> 浏览器对 HTTPS/HTTP3 站点会保持数分钟的 TCP/QUIC 连接复用。修改完覆写规则并刷新后，记得在“连接”页面点击右上角 <strong>关闭全部连接（Close All）</strong>，让浏览器重新发起握手，否则你看到的依然是修改规则之前建立的旧通道出口 IP。

## 高阶 JavaScript 脚本覆写（Script Override）实战：自动正则分组与策略重构

当你的主力机场把几十个节点乱糟糟地堆在一个默认列表里，或者你同时订阅了两三家风格迥异的机场，希望在 [Clash Verge Rev](/clients/clash-verge-rev/) 或 [Clash Party](/clients/clash-party/) 里无论切哪家都能拥有完全统一、干净利落的五组策略架构（日常主选择、自动测速优选、AI 洁净组自动剔除香港、流媒体解锁组、以及按地区拆分的小组），<strong>全局扩展脚本（Global Script）</strong>就是终极武器。

以下这份生产级 JavaScript 覆写脚本专为现代 Mihomo 内核编写，内建了完善的<strong>防空组容错保护</strong>（即使某家机场没有台湾或新加坡节点也不会报 YAML 错误），并采用体积极小的 `.mrs` 二进制规则集大幅压低内存占用：

```javascript
// =========================================================================
// Mihomo / Clash Verge Rev 生产级全局 JavaScript 覆写脚本
// 功能：过滤信息占位节点 + 自动正则地区分组 + 构建 AI 洁净组（自动排除香港）
// =========================================================================

function main(config) {
  if (!config || !Array.isArray(config.proxies) || config.proxies.length === 0) {
    return config;
  }

  // 1. 过滤机场下发的非可用信息节点（剩余流量、过期时间、官网提示等）
  const junkRegex = /剩余|流量|过期|重置|到期|官网|网址|订阅|套餐|群组|通知|测试|到期时间|Traffic|Expire|Website/i;
  const validProxies = config.proxies.filter((p) => p && p.name && !junkRegex.test(p.name));
  if (validProxies.length === 0) {
    return config;
  }
  config.proxies = validProxies;
  const allNames = validProxies.map((p) => p.name);

  // 2. 按地区正则表达式自动提取节点（兼容中文与常见英文缩写）
  const pickByRegex = (regex) => allNames.filter((name) => regex.test(name));

  const hkNodes = pickByRegex(/香港|港|HK|Hong\s?Kong/i);
  const twNodes = pickByRegex(/台湾|台|TW|Taiwan/i);
  const jpNodes = pickByRegex(/日本|日|JP|Japan|东京|大阪/i);
  const sgNodes = pickByRegex(/新加坡|狮城|坡|SG|Singapore/i);
  const usNodes = pickByRegex(/美国|美|US|United\s?States|America|洛杉矶|圣何塞|硅谷/i);

  // AI 洁净候选池：明确排除香港、澳门与中国大陆字样，优先汇聚新/日/美/台节点
  const aiExcludeRegex = /香港|港|HK|Hong\s?Kong|澳门|MO|中国|CN|回国/i;
  const aiCandidates = [...new Set([...sgNodes, ...jpNodes, ...usNodes, ...twNodes])];
  const aiNodes = aiCandidates.length > 0
    ? aiCandidates
    : allNames.filter((name) => !aiExcludeRegex.test(name));

  // 3. 安全构造策略组辅助函数（防止某地区无节点时生成空 proxies 数组报错）
  const makeGroup = (name, type, list, extra = {}) => {
    const clean = list.filter(Boolean);
    if (clean.length === 0) return null;
    return { name, type, proxies: clean, ...extra };
  };

  const regionGroups = [
    makeGroup("香港节点", "url-test", hkNodes, { url: "https://www.gstatic.com/generate_204", interval: 600, tolerance: 50 }),
    makeGroup("新加坡节点", "url-test", sgNodes, { url: "https://www.gstatic.com/generate_204", interval: 600, tolerance: 50 }),
    makeGroup("日本节点", "url-test", jpNodes, { url: "https://www.gstatic.com/generate_204", interval: 600, tolerance: 50 }),
    makeGroup("美国节点", "url-test", usNodes, { url: "https://www.gstatic.com/generate_204", interval: 600, tolerance: 80 }),
    makeGroup("台湾节点", "url-test", twNodes, { url: "https://www.gstatic.com/generate_204", interval: 600, tolerance: 50 }),
  ].filter(Boolean);

  const regionGroupNames = regionGroups.map((g) => g.name);

  // 4. 组装核心策略组树
  const coreGroups = [
    {
      name: "日常代理",
      type: "select",
      proxies: ["自动优选", ...regionGroupNames, "DIRECT", ...allNames],
    },
    {
      name: "自动优选",
      type: "url-test",
      url: "https://www.gstatic.com/generate_204",
      interval: 600,
      tolerance: 50,
      proxies: allNames,
    },
    {
      name: "AI 专用",
      type: "select",
      proxies: [
        ...(sgNodes.length ? ["新加坡节点"] : []),
        ...(jpNodes.length ? ["日本节点"] : []),
        ...(usNodes.length ? ["美国节点"] : []),
        ...(twNodes.length ? ["台湾节点"] : []),
        ...(aiNodes.length ? aiNodes : allNames),
      ],
    },
    {
      name: "流媒体解锁",
      type: "select",
      proxies: [...regionGroupNames, "日常代理", ...allNames],
    },
    ...regionGroups,
  ];

  config["proxy-groups"] = coreGroups;

  // 5. 注入 Mihomo 高性能 .mrs 二进制规则集（低内存、秒级加载）
  const mrsCommon = { type: "http", behavior: "domain", format: "mrs", interval: 86400 };
  config["rule-providers"] = {
    private: { ...mrsCommon, url: "https://fastly.jsdelivr.net/gh/MetaCubeX/meta-rules-dat@meta/geo/geosite/private.mrs" },
    cn_domain: { ...mrsCommon, url: "https://fastly.jsdelivr.net/gh/MetaCubeX/meta-rules-dat@meta/geo/geosite/cn.mrs" },
    ai_domain: { ...mrsCommon, url: "https://fastly.jsdelivr.net/gh/MetaCubeX/meta-rules-dat@meta/geo/geosite/category-ai-!cn.mrs" },
    streaming_domain: { ...mrsCommon, url: "https://fastly.jsdelivr.net/gh/MetaCubeX/meta-rules-dat@meta/geo/geosite/netflix.mrs" },
    cn_ip: {
      type: "http",
      behavior: "ipcidr",
      format: "mrs",
      interval: 86400,
      url: "https://fastly.jsdelivr.net/gh/MetaCubeX/meta-rules-dat@meta/geo/geoip/cn.mrs",
    },
  };

  // 6. 写入结构清晰的分流规则链
  config.rules = [
    "RULE-SET,private,DIRECT",
    "DOMAIN-SUFFIX,gemini.google.com,AI 专用",
    "DOMAIN-SUFFIX,aistudio.google.com,AI 专用",
    "DOMAIN-SUFFIX,claude.ai,AI 专用",
    "DOMAIN-SUFFIX,openai.com,AI 专用",
    "DOMAIN-SUFFIX,chatgpt.com,AI 专用",
    "RULE-SET,ai_domain,AI 专用",
    "RULE-SET,streaming_domain,流媒体解锁",
    "RULE-SET,cn_domain,DIRECT",
    "RULE-SET,cn_ip,DIRECT,no-resolve",
    "MATCH,日常代理",
  ];

  return config;
}
```

<strong>工程细节说明：</strong> 请留意脚本中 `url-test` 的 `interval` 被克制地设定为 `600` 秒（10 分钟）并配合 `tolerance: 50` 毫秒容差——这能有效避免两个延迟只差 5 毫秒的节点每隔几十秒来回跳变，防止你正在写代码调用 AI API、开视频会议或刷银行风控页面时因为出口 IP 频繁抖动而被强制踢下线。关于 AI 服务（OpenAI / Claude / Gemini / Cursor）更细粒度的防风控与地区锁定规则，可延伸阅读 [AI 工具专属分流规则实战](/guides/ai-routing-rules/)。

## 多机场高可用容灾架构：proxy-providers 双活配置与流量池分层实战

对于远程办公工程师、跨境电商运营、全天候高频使用 AI IDE 的用户或家庭软路由维护者来说，哪怕是最贵的单一家专线机场，在极端网络波动、海缆维修或面板维护时也存在短暂不可用的概率。<strong>真正的生产级稳定，从来不是赌某一家机场 365 天 100% 不掉线，而是靠 Mihomo 原生的 `proxy-providers` 架构建立“主力月付 + 不限时一次性备用包”自动故障转移体系</strong>。

### 为什么推荐“月付主力 + 一次性不限时备用包”架构？

- <strong>成本最优解：</strong> 如果同时买两家月付主力，每月都要交双份月租，副线路 95% 的时间都在闲置白白浪费；而买一份高性价比的<strong>一次性总流量包</strong>充当热备池，平时完全不消耗流量，只有在主力机场偶发故障、或者临时需要切换不同地区原生解锁节点时才按实际用量扣减，一包往往能稳稳用上大半年甚至更久。
- <strong>服务商兼容前置核验：</strong> 能够纳入 `proxy-providers` 双活编排的机场，<strong>必须明确支持标准第三方 Clash YAML 订阅链接</strong>（像仅限专属客户端登录的 [飞猫云](/brands/flycat/)、[隐形人](/brands/invisible/) 等无法接入此类配置）。

> <strong>商业合作透明披露与备用池参考：</strong> 在本站资料库核验的开放第三方订阅服务商中，商业主推品牌 <strong>[光速云](/brands/guangsuyun/)</strong>（资料记载自 2020 年运营）明确支持 <strong>Clash 与 Shadowrocket 第三方订阅导入</strong>，协议涵盖 VLESS（2026-08-19 实测覆盖 Shadowsocks、VLESS 与 AnyTLS），标称不限设备数量，覆盖香港、台湾、日本、新加坡、美国等多地区节点。其套餐梯度既包含 <strong>25 元/月 168GB/月</strong>的极速版月付、<strong>99 元/年 69GB/月</strong>的轻量版年付（折合 8.25 元/月，注意为年付一次性支付），也特别提供 <strong>147 元一次性 247GB 总流量</strong>的致敬斯诺克 147 套餐（原文称不过期，非无限流量或永久运营保证；新人优惠码资料为 `AMM`，实际折扣与在售状态以官方实时页为准）。将这类开放标准 Clash 订阅的 247GB 一次性包接入下方 `proxy-providers` 的 `backup-pool`，正是极为典型的高可用热备组合。

### 可直接新建使用的双活容灾 Mihomo YAML 模板

在 Clash Verge Rev、Clash Party、OpenClash 或 Nikki 中新建一个 <strong>Local（本地）</strong> 配置文件，将下方模板中的两个占位 URL 分别替换为你自己的主力月付订阅链接与备用一次性包订阅链接（注意全程在本地填写，切勿上传到任何网站）：

```yaml
mixed-port: 7890
allow-lan: false
mode: rule
log-level: warning
unified-delay: true
tcp-concurrent: true

# 1. 定义双机场远程节点池（本地定期拉取，自动过滤无效提示节点）
proxy-providers:
  primary-monthly:
    type: http
    url: "https://你的主力月付机场订阅链接"
    interval: 43200
    path: ./providers/primary.yaml
    exclude-filter: "剩余|流量|过期|官网|套餐|重置|Traffic|Expire"
    health-check:
      enable: true
      url: https://www.gstatic.com/generate_204
      interval: 600
      timeout: 3000

  backup-onetime:
    type: http
    url: "https://你的备用一次性包订阅链接（例如光速云147元247GB）"
    interval: 86400
    path: ./providers/backup.yaml
    exclude-filter: "剩余|流量|过期|官网|套餐|重置|Traffic|Expire"
    health-check:
      enable: true
      url: https://www.gstatic.com/generate_204
      interval: 1200
      timeout: 3000

# 2. 构建主备分级故障转移策略组（日常 100% 走主力，主力宕机毫秒级切备用）
proxy-groups:
  - name: "主备容灾总入口"
    type: select
    proxies:
      - "自动故障转移"
      - "主力高速组"
      - "备用应急组"
      - "DIRECT"

  - name: "自动故障转移"
    type: fallback
    url: https://www.gstatic.com/generate_204
    interval: 300
    proxies:
      - "主力高速组"
      - "备用应急组"

  - name: "主力高速组"
    type: url-test
    url: https://www.gstatic.com/generate_204
    interval: 600
    tolerance: 60
    use:
      - primary-monthly

  - name: "备用应急组"
    type: url-test
    url: https://www.gstatic.com/generate_204
    interval: 1200
    tolerance: 80
    use:
      - backup-onetime

  - name: "AI 洁净组"
    type: fallback
    url: https://www.gstatic.com/generate_204
    interval: 600
    proxies:
      - "主力非港组"
      - "备用非港组"

  - name: "主力非港组"
    type: url-test
    filter: "新加坡|日本|美国|台湾|SG|JP|US|TW"
    url: https://www.gstatic.com/generate_204
    interval: 600
    use:
      - primary-monthly

  - name: "备用非港组"
    type: url-test
    filter: "新加坡|日本|美国|台湾|SG|JP|US|TW"
    url: https://www.gstatic.com/generate_204
    interval: 1200
    use:
      - backup-onetime

rules:
  - DOMAIN-SUFFIX,openai.com,AI 洁净组
  - DOMAIN-SUFFIX,chatgpt.com,AI 洁净组
  - DOMAIN-SUFFIX,claude.ai,AI 洁净组
  - DOMAIN-SUFFIX,gemini.google.com,AI 洁净组
  - GEOSITE,private,DIRECT
  - GEOSITE,cn,DIRECT
  - GEOIP,CN,DIRECT,no-resolve
  - MATCH,主备容灾总入口
```

这套架构精妙之处在于：<strong>`backup-onetime` 的健康检查间隔刻意拉长到了 1200 秒（20 分钟）</strong>，每月探测开销几乎为零；同时 `type: fallback` 严格按顺序优先使用列表第一项（主力高速组），只要主力组内哪怕还有一个健康节点在线，备用包的流量连 1MB 都不会动用；一旦主力机场全线超时，300 秒内（或你手动一点）即可无感无缝切换到备用池继续手头的线上会议和代码提交，等主力恢复后又会自动切回。

### 进阶流量池分层思路：高稳专线工作池与大流量下载池物理隔离

如果你除了日常办公、AI 编码和跨国会议之外，还经常需要下载数十 GB 的开源大模型权重、Docker 基础镜像、4K 流媒体片源或海外软件安装包，把这些极度消耗流量的纯带宽任务与核心工作混用同一份高单价 IEPL 专线套餐显然不够划算。借助 `proxy-providers` 的多订阅能力，你可以非常优雅地实施<strong>双池分层路由</strong>：

- <strong>核心生产池（高稳定、低延迟专线主力 + 一次性不限时备用）：</strong> 承载浏览器日常访问、AI 对话与 API、SSH 远程开发、邮件与实时会议，确保 99.9% 的低抖动与零掉线率。
- <strong>大流量下载池（可选低单价大流量月付订阅，如资料收录支持 Clash 第三方订阅的大流量池 [小明 Cloud](/brands/xiaoming-cloud/) 等）：</strong> 在 `proxy-providers` 中以第三个 `download-pool` 独立引入，专门挂在 `大文件下载` 策略组下，仅把 `huggingface.co`、`cdn-lfs.hf.co`、`releases.githubusercontent.com`、`googlevideo.com` 等纯大流量下载域名指向该分组。由于各家订阅在规则层完全隔离，哪怕下载池在晚高峰偶发波动，也丝毫不会影响你的主力 AI 开发与视频会议链路，每个月还能省下一大笔超额流量续费开支。

需要再次提醒的是：并非全站所有机场都能像上述方案这样接入 `proxy-providers`。下单组建双活池之前，务必核查服务商是否明确开放第三方 Clash YAML 订阅——例如 [飞猫云](/brands/flycat/)（主打专属客户端、不默认兼容 Clash）、[隐形人](/brands/invisible/)、[灵猫网络](/brands/civetnet/) 以及 [快狸](/brands/kuaili/)（月付不支持第三方订阅）均无法直接填入 `proxy-providers`，完整全站 34 家机场兼容审计可对照查阅 [Clash 梯子推荐与订阅兼容全解](/clash/)。

## 订阅流量响应头解析（subscription-userinfo）与倍率计费对账

许多用户非常好奇：Clash Verge Rev、FlClash、Stash 和 Shadowrocket 的订阅卡片上，那个精确到小数点后两位的“已用 42.35 GB / 总计 168.00 GB · 到期日 2027-01-17”进度条到底是从哪来的？为什么有时刚看完一部 4K 电影，进度条却纹丝不动，或者一下扣了双倍流量？

### 拆解标准 HTTP 响应头 `subscription-userinfo`

客户端获取流量与到期信息并不是靠解析 YAML 正文，而是直接读取机场服务器返回订阅文件时附带的 <strong>HTTP 响应头（Response Headers）</strong>。最核心的三个标准扩展头如下：

```http
HTTP/2 200 OK
content-type: text/plain; charset=utf-8
content-disposition: attachment; filename*=UTF-8''ExampleAirport.yaml
profile-update-interval: 24
subscription-userinfo: upload=10737418240; download=34735548006; total=180388626432; expire=1799884800
```

逐项解码这四个以分号分隔的字段含义：
1. <strong>`upload`（已用上行字节数）：</strong> 单位为字节（Byte）。例如 `10737418240` 除以 $1024^3$（即 `1073741824`）正好等于 `10.00 GiB`。
2. <strong>`download`（已用下行字节数）：</strong> 单位同样为字节。客户端界面展示的“已用流量”严格等于 `(upload + download) / 1024^3`（部分客户端按十进制 `1000^3` 换算为 GB，因此不同软件间可能存在约 7% 的 GiB 与 GB 口径视觉差异）。
3. <strong>`total`（套餐周期总配额字节数）：</strong> 例如 168 GiB 对应 `168 × 1073741824 = 180388626432`。
4. <strong>`expire`（套餐到期 Unix 时间戳）：</strong> 以秒为单位的 UTC 时间戳。如果不限时一次性流量包没有固定过期时间，机场通常会省略 `expire` 字段或设为 `0`，客户端据此显示为“永久 / 不过期”。
5. <strong>`profile-update-interval`：</strong> 机场向客户端建议的默认自动刷新小时数（如 `24` 小时），许多客户端初次导入若未手动修改更新间隔，就会采用此值。

### 为什么客户端流量条会“滞后”或“跳涨”？对账三原则

- <strong>流量条是“刷新瞬间的静态快照”：</strong> 只要你没有重新点击刷新订阅，客户端界面上的已用流量数字就会永远停留在上一次拉取订阅的那一刻。看实时余额务必以手动刷新一次订阅或直接登录机场官网面板为准。
- <strong>倍率扣费直接体现在 `upload` 与 `download` 中：</strong> 如果你选择了标注 `×2`、`×3` 或 `×5` 的高倍率稀缺节点（如部分冷门原生住宅 IP 或高峰专线），机场后端计费守护进程会在统计流量时直接把你实际消耗的字节数乘以对应倍率写入数据库，因此下一次拉取 `subscription-userinfo` 时就会发现扣减速度明显快于单倍率节点。关于流量倍率与计费陷阱的完整拆解，请延伸阅读 [机场流量倍率与计费机制深度解析](/knowledge/traffic-multiplier-billing/)。
- <strong>警惕伪装在节点列表里的“占位流量行”：</strong> 有些不支持自定义响应头的旧面板或轻量客户端，会额外生成两条假节点名叫 `剩余流量：120 GB` 和 `套餐到期：2027-01-17`。记住在本地脚本或 `proxy-providers` 中用 `exclude-filter` 过滤掉它们，避免自动测速或故障转移误选中这些根本不通的占位条目。
- <strong>为什么用 `proxy-providers` 本地合成配置后，订阅主卡片不再显示流量进度条？</strong> 这是很多高阶玩家切换到第六章双活模板后都会遇到的正常现象：因为你激活的是一份本地 `Local` 文件而非单一远程 URL，主卡片本身没有对应的远端 HTTP `subscription-userinfo` 响应头。要查看主力月付与备用一次性包各自的真实剩余流量，只需切到客户端的 <strong>代理（Proxies） → 代理提供者（Proxy Providers）</strong> 折叠栏（或在 Metacubexd / Yacd 面板的“代理集合”页），就能分别看到 `primary-monthly` 与 `backup-onetime` 各自独立的已用流量、总配额、到期日期以及一键单独刷新按钮，多机场对账反而比单卡片更加一目了然。

## 订阅链接（Token）安全管理与泄露应急重置 SOP

在日常代理使用中，很多人给电脑设了复杂开机密码、给邮箱开了硬件密钥两步验证，却把自己的<strong>机场订阅链接（本质是一串携带高权限随机 Token 的免密凭证 URL）</strong>随手发在聊天记录里、贴在公开问答区求助排障、或者提交给陌生在线转换网站。一旦订阅 Token 泄露，相当于把已充值的长期套餐钥匙丢在了大街上。

### 日常 Token 资产保护“五不准”红线

1. <strong>不准提交给未经审计的第三方在线订阅转换站：</strong> 始终使用客户端内置本地 Merge/Script 覆写；确需复杂转换的开发者仅使用在自己本机 `127.0.0.1` 运行的离线开源容器或脚本。
2. <strong>不准在公开社区、GitHub Issue 或截图里暴露完整 URL：</strong> 向群友或客服求助排查配置文件问题时，务必把 `token=xxxx` 或路径中的随机字符串彻底打码替换为 `REDACTED`。
3. <strong>不准将含真实订阅链接的 YAML 提交到公开 Git 仓库或云端公开 Gist：</strong> 哪怕是“私人仓库”也建议用环境变量或独立 `.gitignore` 文件隔离真实订阅 URL，防止日后误切公开仓库瞬间被自动化爬虫秒扫盗刷。
4. <strong>不准在公共网吧、临时测试机或陌生共享路由器中遗留自动更新配置：</strong> 临时使用结束后不仅要关闭客户端，更要彻底删除本地 `profiles` 目录中缓存的配置文件。
5. <strong>不准轻信“买拼车共享订阅”：</strong> 多人共用同一个 Token 不但极易触发同时在线 IP 超限被封号，且同车任何一人把链接传给陌生转换站都会连累全车人一起遭殃。

### 怀疑订阅泄露？5 步应急重置止损 SOP

如果你突然发现<strong>半夜没开机却平白少了几十 GB 流量、面板日志出现大量陌生省份或海外 IP 并发连接、或者曾经不小心把链接发给了陌生网站</strong>，请不要犹豫，立刻在 5 分钟内按顺序执行以下五步标准止损流程：

1. <strong>第一步：立即在机场后台“重置订阅链接（Reset Subscription Token）”。</strong> 登录机场官网用户中心，找到“重置订阅信息 / 刷新订阅令牌”按钮并确认执行。这一步会瞬间吊销旧 Token，任何持有旧链接的盗刷者或第三方转换后端都会立刻收到 HTTP 401/403 拒绝访问，且其已缓存节点的认证 UUID/密码也会随后台同步失效。
2. <strong>第二步：修改机场账户登录密码并检查绑定邮箱。</strong> 防止对方是通过撞库或钓鱼拿到了你的面板账号密码，而不仅仅是窃取了订阅链接；若面板支持 2FA（TOTP 动态验证码），立刻启用。
3. <strong>第三步：核查流量消耗明细与工单报备。</strong> 截屏保存异常消耗时间段的后台日志；若账号因被盗刷触发了风控限速或告警，主动向官方客服提交工单说明已主动重置订阅与密码，争取解除误伤标记。
4. <strong>第四步：逐台更新你名下所有合法终端的新订阅链接。</strong> 按顺序把新生成的订阅 URL 更新到桌面端（Clash Verge Rev / Clash Party）、手机端（Shadowrocket / Stash / FlClash / Clash Meta for Android）以及家庭软路由（OpenClash / Nikki），同时彻底删除旧的订阅卡片。
5. <strong>第五步：清理本地残留痕迹。</strong> 清空浏览器历史记录与剪贴板历史里残存的旧订阅链接，检查终端 `~/.zsh_history` 或 `~/.bash_history` 中是否曾用 `curl` 调试过明文订阅地址并予以清除。

### 本地配置版本备份与客户端换代迁移习惯

良好的订阅管理习惯不仅体现在“防泄露”，更体现在“随时能无痛回滚”。无论是在 Clash Verge Rev 升级大版本，还是从 Windows 换机到 macOS 或新建 OpenWrt 软路由时，都建议建立一个只存放在本机加密目录（例如苹果钥匙串安全备忘录或 KeePass / 1Password 离线库）里的配置档案夹：其中<strong>将“机场原始订阅链接”与“脱敏后的本地 Merge / JS 覆写模板”分开存档</strong>。每当你调整 `prepend-rules`、重构正则分组或修改 `proxy-providers` 容灾策略前，先给当前能稳定跑通的本地脚本保存一份带日期后缀的历史副本；一旦新改的覆写出现语法笔误或导致某些常用办公网站误走代理，三秒内切回上一版稳定快照即可恢复正常工作，不必对着几十行报错日志手忙脚乱地从头排查。

## 订阅导入、刷新与解析全场景排障排查手册

订阅拉取失败或导入后节点无法连通时，切忌病急乱投医地反复卸载重装软件。绝大多数报错都会在客户端弹窗或运行日志里留下极其明确的线索，对照下方全场景排障矩阵即可精准对症下药。

| 报错信息或故障表象 | 最可能的底层根因 | 一步到位的精准排查与修复方案 |
| :--- | :--- | :--- |
| `TLS handshake timeout`、`EOF` 或 `connection reset by peer` | 当前本地宽带直连机场主订阅域名受阻，或运营商对目标端口做了 SNI 阻断 | 先尝试机场后台提供的备用订阅域名；若电脑上已有其他可用节点（如备用包），在客户端中勾选“通过代理更新订阅（Use Proxy）”拉取；手机端可临时切 5G 流量试拉 |
| HTTP `403 Forbidden` 或 `429 Too Many Requests` | 自动更新间隔设得太短触发机场 Cloudflare / WAF 频率限制，或使用了被风控拦截的出口节点去拉取订阅 | 将更新间隔回调至 720–1440 分钟；取消代理尝试直连拉取（或切换另一个干净地区节点再拉）；核对自定义 `User-Agent` 未被设成空白或异常爬虫标识 |
| `unsupported proxy type: vless / hysteria2 / anytls` | 仍在使用已停更的老版原版 Clash（CFW/原版 ClashX）或过旧内核 | 桌面端立刻升级至最新版 [Clash Verge Rev](/clients/clash-verge-rev/) / [Clash Party](/clients/clash-party/) 并确认启用 Mihomo 核心；OpenWrt 软路由在 OpenClash 设置中切换并更新为 Meta 内核 |
| `yaml: line XX: did not find expected key` 或 `mapping values are not allowed` | 机场返回的不是 YAML（而是 HTML 报错页/Base64 文本），或者用户本地 Merge 覆写缩进多/少了一个空格 | 第一时间关闭本地 Merge/Script 覆写再试以二分定位问题源；若关闭后正常则检查自己覆写文件的 2 空格缩进与英文冒号；若仍报错则把订阅 UA 改为 `ClashMeta` 重试 |
| `rule target "AI" not found` 或策略组校验失败 | 本地 `prepend-rules` 引用的策略组名称在当前订阅 `proxy-groups` 中不存在或拼写/Emoji 不一致 | 打开机场原始订阅 YAML 核对真实策略组全称并精确替换，或改用本文第五章的 JS 脚本自动生成统一策略组名称 |
| 订阅更新成功，但节点列表为空或全显示超时（Timeout） | 套餐已到期或流量归零、本地正则过滤把有效节点全删光、或设备系统时间误差超过 60 秒 | 登录机场官网确认套餐有效且有剩余流量；检查 `exclude-filter` 与正则脚本；开启操作系统“自动同步网络时间”校准时钟 |
| 开启“规则模式”后，自定义写入的新规则完全不生效 | 误把规则写进了原订阅文件被刷新冲掉，或错误写进了优先级低于 `MATCH` 的 `append-rules` | 确认自定义规则全部写在本地 Merge 的 `prepend-rules` 顶部，或位于 JS 脚本 `config.rules` 数组的靠前位置，并点击保存刷新生效 |
| 刷新订阅后发现多台设备互相顶掉线、频繁断流 | 同一套餐触发了机场同时在线设备数/IP 数限制，或订阅 Token 疑似泄露被他人盗用 | 检查所购套餐允许的设备并发数，排查是否包含软路由下多台设备或忘记关闭旧设备；若排除本人使用则立刻按第八章 SOP 重置订阅 Token |

完成订阅配置、本地覆写与双活容灾架构搭建后，你可以继续延伸阅读以下深度技术手册，打通从网络接口接管到特定场景调优的最后一公里：

- 虚拟网卡与精细规则进阶：[TUN 虚拟网卡模式与精细分流规则实战](/guides/tun-and-rules/) ｜ [AI 工具专属分流规则（OpenAI / Claude / Gemini）](/guides/ai-routing-rules/)
- 隐私与防泄漏专项：[DNS 泄漏检测与全链路防泄漏指南](/guides/dns-leak-prevention/)
- 故障专题深度排查：[订阅导入失败全场景排障](/troubleshooting/subscription-failed/) ｜ [节点全部超时排障指南](/troubleshooting/node-timeout/)
- 全平台客户端选型枢纽：[Android / iOS 手机端指南](/clients/platform-mobile/) ｜ [Linux / OpenWrt 软路由指南](/clients/platform-router-linux/) ｜ [Clash 梯子推荐与 34 家机场兼容性总览](/clash/)
