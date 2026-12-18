---
title: Fake-IP、Redir-Host 与 DNS 防污染/防泄漏实操教程
seoTitle: Clash DNS 配置指南（2026–2027）：Fake-IP 与 Redir-Host 原理、防污染与 AI 地区修正
description: 深入拆解代理网络中 DNS 污染、DNS 泄漏（ECS 归属暴露）、双栈 IPv6 绕路与国内 CDN 绕远的底层原理；对比 Mihomo 内核 Fake-IP 与 Redir-Host 模式优劣，提供完整生产级 DoH 国内外分流 YAML 模板、浏览器安全 DNS 冲突清理及 dig/nslookup/curl 命令行验收 SOP。
schemaType: TechArticle
categoryLabel: 使用教程 · DNS 防护
dataStatus: 技术实操教程
reviewedAt: '2026-12-17'
datePublished: '2026-12-17'
dateModified: '2026-12-17'
sourceRef: Mihomo / sing-box DNS 路由规范与防泄漏实务
breadcrumbLabel: DNS 防污染与防泄漏
faqItems:
  - q: 什么是 DNS 泄漏，为什么会导致我连着美国或日本节点却依然被识别成中国大陆？
    a: DNS 泄漏指的是开启代理期间，操作系统或浏览器仍然把海外域名的解析请求直接发给了国内本地运营商 DNS 或直连第三方 DNS。目标平台的风控或 CDN 系统一旦观察到解析来自中国大陆递归节点或携带大陆 ECS 子网信息，即便实际 TCP 连接走的是境外节点，仍可能判定地区不匹配并拒绝提供服务。开启 Fake-IP 并将海外域名交由节点远端解析即可彻底杜绝。
  - q: 为什么在配置文件里开了 Fake-IP，访问公司内网或局域网 NAS 时却打不开了？
    a: 因为 Fake-IP 默认会拦截所有发往本地 DNS 端口的域名查询，直接返回一个 198.18.0.1/16 保留网段的虚拟假 IP。虽然这对海外代理极为高效，但如果你的公司内部域名（例如 git.corp.internal）或局域网设备（nas.local）没有被排除，内网连接拿到假 IP 后就找不到真实服务器。只需把 *.lan、*.local 及公司内部域名后缀加入 fake-ip-filter 即可两全其美。
  - q: Fake-IP 和 Redir-Host 两种 DNS 模式有什么本质区别，普通用户怎么选？
    a: Fake-IP 先不发起真实境外解析，直接秒回一个 198.18.x.x 虚拟 IP 并把原始域名随握手包发给境外节点去远端解析，首包零额外延迟、彻底防海外 DNS 泄漏，推荐绝大多数桌面与软路由用户默认启用。Redir-Host 则必须先在本地通过 DoH/DoT 查出真实 IP 再按规则路由，适合需要用 ping/traceroute 查看真实 IP、或对少数不支持 Fake-IP 的特殊内网软件环境使用。
  - q: 为什么 Chrome 或 Edge 明明开着 Clash，打开外网却还是经常出现解析失败或地区异常？
    a: 现代浏览器默认在“隐私和安全”设置里内置了“使用安全 DNS（DoH）”功能。如果浏览器自带的安全 DNS 处于开启状态且指向直连的 DoH 提供商，浏览器会绕过系统本地 53 端口直接通过 HTTPS 443 端口去查 DNS，从而完全绕开 Clash 的 Fake-IP 劫持与国内外分流。在排查网页打不开或地区受限时，第一步建议把浏览器自带的安全 DNS 设为关闭，交由代理客户端统一接管。
  - q: 开启代理后淘宝、B站、百度网盘突然变慢，是不是 DNS 配置错了？
    a: 极有可能是海外 DNS 污染了国内站点的就近 CDN 调度。如果你在配置里没有做好 nameserver-policy 国内外分流，把国内域名也交给了 Cloudflare（1.1.1.1）或 Google（8.8.8.8）去解析，它们返回给你的往往是美国或海外边缘节点 IP，导致国内视频和网盘流量绕地球跑一圈。正确的配置必须让国内域名严格走国内加密 DNS（如阿里 DoH 223.5.5.5）解析。
  - q: 什么是 DNS 配置里的 default-nameserver，为什么不建议直接填海外 DoH 域名？
    a: 这是一个先有鸡还是先有蛋的引导问题。如果你想用 https://dns.google/dns-query 作为加密上游，客户端在第一次连接它之前必须先知道 dns.google 这个域名对应的 IP 是多少。default-nameserver 就是专门用来解析 DoH 域名本身的“引导 DNS”，因此这里必须填写纯 IP 地址（例如 223.5.5.5 或 119.29.29.29），绝不能填域名，否则整个 DNS 模块会陷入死循环无法启动。
  - q: 为什么家里宽带开了 IPv6 以后，明明开了防 DNS 泄漏还是会在 AI 网站暴露中国地区？
    a: 因为许多机场节点或旧版客户端仅代理了 IPv4 流量，而操作系统检测到本地宽带有公网 IPv6 且目标网站（如 Google、OpenAI）同时拥有 A（IPv4）和 AAAA（IPv6）解析记录时，会通过“Happy Eyeballs”机制直接用本地直连 IPv6 发出访问请求。解决办法是在客户端中开启完整 IPv6 代理支持，或临时关闭本地未受代理接管的 IPv6 出口。
---

# Fake-IP、Redir-Host 与 DNS 防污染/防泄漏实操教程

## 核心结论与防护原则（Answer-First）

如果说代理节点是跨海高速桥梁，那么 <strong>DNS（域名解析系统）</strong> 就是上桥前的路标指挥员。哪怕你买的是 20ms 低延迟的顶级 IEPL 专线，只要路标指错了方向，网页照样会打不开、国内网站照样变龟速、ChatGPT 和 Gemini 照样会报错所在地区不受支持。

防污染、防泄漏与防绕远的工程配置其实高度收敛，只需要守住三条黄金原则：
1. <strong>默认首选 `Fake-IP` 模式：</strong> 让境外域名压根不在本地发生真实 DNS 查询，直接把域名本身交给远端代理节点去解析，彻底消灭本地 UDP 53 污染与海外解析归属暴露。
2. <strong>`nameserver-policy` 严密分流 + `fake-ip-filter` 保护内网：</strong> 国内域名交由阿里云/腾讯加密 DoH 解析拿就近 CDN；局域网、公司内网、NTP 时钟与 STUN 语音域名加入过滤绕过。
3. <strong>清理浏览器自带 DoH 与未接管的 IPv6：</strong> 确保操作系统与浏览器所有查询都汇聚到客户端的 DNS 监听端口，并用命令行验明无漏网之鱼。

<InPageToc />

## 一、DNS 污染、DNS 泄漏与国内 CDN 绕远的底层成因

很多人把“开了代理连不上网”统称为“DNS 问题”，但实际上代理场景下的 DNS 故障分成四种截然不同的底层机制，如果不分清病因，改配置往往会越改越乱：

| 异常类型 | 发生机制与底层真相 | 用户侧最直观的表象 | 检测或抓包识别特征 |
| :--- | :--- | :--- | :--- |
| <strong>明文 UDP 53 DNS 污染</strong> | 本地网络向运营商明文发送海外域名（如 `google.com`）查询时，中间链路抢先返回了一个虚假 IP | 浏览器提示证书不安全、连接被重置或一直转圈超时 | `nslookup` 查出来的海外域名 IP 是毫无关联的乱址或不可达地址 |
| <strong>DNS 泄漏（ECS/归属暴露）</strong> | 本机在连着代理的同时，仍把海外域名查询发给了国内本地 DNS，向目标平台暴露了大陆递归节点 IP | 节点延迟正常、能连上节点，但流媒体或 AI 仍精准识别出真实地域并拒绝访问 | 在线 DNS 泄漏测试页面中，除了节点所在国旗，额外出现了中国运营商 DNS 记录 |
| <strong>国内 CDN 调度绕远</strong> | 没有做国内外 DNS 分流，错把淘宝、B站、网易云等国内域名发给了 `8.8.8.8` / `1.1.1.1` 解析 | 开了代理后看国内 4K 视频卡顿、网盘下载只有几百 KB、手机加载国内图变慢 | 解析出的国内大厂 IP 归属海外或非本省运营商边缘节点 |
| <strong>原生 IPv6 绕路泄漏</strong> | 本机有公网 IPv6 且节点未接管，客户端仅接管 IPv4 但域名返回了 `AAAA` IPv6 记录 | 代理规则写得天衣无缝，AI 或海外测速站却依然直接识别出了你的国内宽带 IPv6 | 访问支持双栈的 IP 查询站点，显示的是你本地宽带前缀的真实 IPv6 地址 |

## 二、Fake-IP vs Redir-Host 核心模式技术对比与选型

在 Mihomo（Clash Meta）内核与 OpenClash 中，应对上述问题提供了两套完全不同的 DNS 工作架构——<strong>`fake-ip`</strong> 与 <strong>`redir-host`</strong>。理解它们的数据流向，能帮你立刻决定该开哪一个：

### 1. Fake-IP（虚拟 IP 映射机制）

当你打开浏览器访问 `github.com` 时，请求首先被 Mihomo 本地 DNS 服务器接管。如果 `github.com` 不在 `fake-ip-filter` 跳过列表里，Mihomo **不会**在本地等待远端 DNS 返回结果，而是立刻生成一个 `198.18.0.1/16` 保留网段里的虚拟 IP（例如 `198.18.0.42`）秒回给浏览器。浏览器随后向 `198.18.0.42` 发起 TCP/TLS 连接，Mihomo 在入口处查本地映射表得知它原本对应的是 `github.com`，于是直接带着域名发给境外代理节点，由远端服务器在当地完成真实 DNS 解析并连接。

### 2. Redir-Host（真实 IP 重定向机制）

当你访问 `github.com` 时，Mihomo 必须先老老实实向你配置的上游 DoH/DoT 服务器查出一个真实的境外 IP（如 `140.82.114.4`），再把这个真实 IP 返回给浏览器，然后拿这个 IP 去对照规则（比如如果是中国 IP 就直连，不是就走代理）。

### 3. 为什么现代配置坚决弃用明文 UDP 53 上游，改用 DoH / DoT 加密查询？

即便选择了 `Redir-Host` 或需要在 `Fake-IP` 模式下解析国内直连域名与节点服务器域名，上游 DNS 地址的写法也同样讲究。传统的 `114.114.114.114` 或 `8.8.8.8` 默认通过明文 UDP 53 端口传输，不仅国内运营商与中间网络设备可以随时嗅探你正在解析哪个海外站点，还极易在跨网出境瞬间被抢答污染；更隐蔽的问题是，部分明文公共 DNS 会将你的本地子网段通过 EDNS Client Subnet（ECS）透传给权威服务器，进一步增加解析归属暴露的概率。

因此，在 2026–2027 年的 Mihomo 生产配置中，无论直连国内还是代理境外解析，都强烈建议全面采用基于 HTTPS 加密隧道的 <strong>DoH（DNS over HTTPS，`https://...`）</strong> 或基于 TLS 加密的 <strong>DoT（DNS over TLS，`tls://...`）</strong>：国内查询走阿里云（`https://223.5.5.5/dns-query`）或腾讯云 DNSPod（`https://doh.pub/dns-query`），保障国内 CDN 调度又快又准；境外兜底查询则明确附加 `#PROXY` 策略后缀走远端加密隧道，把明文监听与中间人污染彻底关在门外。

| 对比维度 | Fake-IP 模式（绝大多数用户推荐） | Redir-Host 模式（特定调试/兼容性场景） |
| :--- | :--- | :--- |
| <strong>首包响应延迟</strong> | <strong>极低（本地微秒级下发假 IP）</strong>，省去一次往返 DNS 查询耗时 | 需等待真实远端加密 DNS 响应，首包略慢（受上游 DoH 延迟影响） |
| <strong>防 DNS 泄漏能力</strong> | <strong>最强</strong>：海外域名根本不在本地查询，由节点远端直解，天生兼顾就近落地 CDN | 强依赖 `proxy-server-nameserver` 与 `fallback` 加密配置，配置不当极易泄漏 |
| <strong>内网与工具兼容性</strong> | 需维护 `fake-ip-filter`，否则 `ping` 任何外网域名都会只显示 `198.18.x.x` | 浏览器与 `ping`/抓包工具都能看到真实目标 IP，诊断直接 |
| <strong>核心适用人群</strong> | 日常桌面办公（Clash Verge Rev）、iOS/Android、家庭软路由（OpenClash/Nikki） | 需要精确排查真实目标 IP 归属、运行不兼容虚拟 IP 的老旧企业客户端 |

## 三、可复制的生产级 Mihomo DNS 防泄漏配置模板

下面是一份可直接放入 [Clash Verge Rev](/clients/clash-verge-rev/) / [Clash Party](/clients/clash-party/) **全局扩展覆写（Merge）** 的完整 DNS 模块模板。它实现了：**引导纯 IP 解析 DoH、节点服务器域名防死锁、国内外严格分流、Fake-IP 兜底防泄漏，以及完善的局域网/时钟/通信跳过清单**。

```yaml
# =========================================================================
# Mihomo 生产级防污染 / 防泄漏 DNS 完整 Merge 模板
# 适用于桌面端（配合 TUN）及 OpenWrt 软路由（OpenClash / Nikki）
# =========================================================================

dns:
  enable: true
  listen: 0.0.0.0:1053
  ipv6: false                      # 若节点与环境均不支持完整 IPv6 代理，保持 false 防泄漏
  respect-rules: true              # 关键！让 DNS 查询也遵循下方 rules 分流规则，防止泄漏
  enhanced-mode: fake-ip
  fake-ip-range: 198.18.0.1/16
  fake-ip-filter-mode: blacklist   # 黑名单模式：未命中下列排除规则的一律下发 Fake-IP

  # 1. 引导 DNS（只允许填纯 IP！用于解析下面 DoH 链接中的域名）
  default-nameserver:
    - 223.5.5.5
    - 119.29.29.29

  # 2. 专门解析机场节点服务器本身域名（防止节点域名被 Fake-IP 映射造成死锁）
  proxy-server-nameserver:
    - https://223.5.5.5/dns-query
    - https://1.12.12.12/dns-query

  # 3. 直连域名与兜底主要上游（国内加密 DoH，保障速度）
  nameserver:
    - https://223.5.5.5/dns-query
    - https://doh.pub/dns-query

  # 4. 精准策略分流（国内外分离核心）：按域名集合分流到不同加密上游
  nameserver-policy:
    "geosite:private":
      - system
    "geosite:cn":
      - https://223.5.5.5/dns-query
      - https://doh.pub/dns-query
    "geosite:geolocation-!cn":
      - "https://dns.cloudflare.com/dns-query#PROXY"
      - "https://dns.google/dns-query#PROXY"

  # 5. Fake-IP 黑名单跳过清单（保护内网、时间同步、语音通话与苹果推送）
  fake-ip-filter:
    - "*.lan"
    - "*.local"
    - "*.arpa"
    - "localhost.ptlogin2.qq.com"
    - "+.msftconnecttest.com"
    - "+.msftncsi.com"
    - "time.*.com"
    - "time.*.gov"
    - "time.*.edu.cn"
    - "ntp.*.com"
    - "*.ntp.org.cn"
    - "+.pool.ntp.org"
    - "stun.*.*"
    - "stun.*.*.*"
    - "+.stun.*.*"
    - "+.push.apple.com"
    - "+.weixin.qq.com"
    - "Mijia Cloud"
    - "+.market.xiaomi.com"
```

### 模板里三个最容易被忽略的细节

1. <strong>`respect-rules: true` 与 `#PROXY` 后缀：</strong> 这两个设置协同工作，明确要求 Mihomo 在查询 `dns.cloudflare.com` 等海外 DoH 上游时，强制走你当前的代理策略组（请把 `#PROXY` 改为你订阅中真实存在的主代理组名称，如 `日常代理` 或 `节点选择`），而不是用本地宽带直连去查海外 DoH，彻底斩断泄露路径。
2. <strong>`proxy-server-nameserver` 的重要性：</strong> 很多机场的节点地址写的不是 IP 而是域名（比如 `hk01.example.com`）。如果不单独指定国内加密 DNS 去解析节点服务器域名，断网重连的瞬间内核就会陷入“先连节点才能查 DoH，先查 DoH 才能连节点”的死循环。
3. <strong>`time.*.com` 与 `ntp.*.com` 必须在过滤列表里：</strong> 一旦系统校时域名拿到了 `198.18.x.x` 假 IP 导致本机时间同步失败，几天后时间漂移超过 60 秒，就会引发 [全节点超时（Timeout）](/troubleshooting/node-timeout/) 连锁事故。

## 四、浏览器 DoH、原生 IPv6 与操作系统本地 DNS 干扰清理 SOP

就算你的 Clash 配置写得完美无瑕，操作系统与浏览器里藏着的“好心办坏事”开关依然可能把你的 DNS 查询悄悄拐走。部署完配置后，花 2 分钟把下面三处外围隐患清干净：

### 1. 关闭浏览器自带的“安全 DNS（DoH）”绕过通道

- <strong>Chrome / Edge：</strong> 打开浏览器“设置 → 隐私与安全 → 安全”，往下翻找到 <strong>“使用安全 DNS（Use secure DNS）”</strong>。如果它开启并固定指向了某个公共 DoH（例如阿里或 Cloudflare），强烈建议将其<strong>关闭</strong>（或先临时关闭验证），让浏览器的 DNS 请求乖乖走操作系统通道，统一进入 Clash 虚拟网卡的 `any:53` 劫持。
- <strong>Firefox：</strong> 进入“设置 → 隐私与安全 → 仅在特定网络环境下启用基于 HTTPS 的 DNS”，将其调整为<strong>“关闭（使用默认 DNS 解析）”</strong>。

### 2. 清理系统多网卡 DNS 缓存与本地残留

修改完 DNS 策略或切换模式后，操作系统往往还缓存着之前拿到的错误 IP（负缓存或污染 IP）。使用下面命令立刻清空系统 DNS 缓存并刷新状态：

```bash
# Windows（普通命令提示符或 PowerShell）清理 DNS 缓存并查看当前生效 DNS
ipconfig /flushdns
ipconfig /all | findstr /i "DNS Servers"

# macOS 清理 DNS 缓存并查看系统当前多作用域 DNS 解析器树
sudo dscacheutil -flushcache && sudo killall -HUP mDNSResponder
scutil --dns | head -n 40
```

### 3. 妥善处理家庭宽带原生 IPv6 泄漏

在开启 TUN 模式下，如果客户端配置 `dns.ipv6: false` 但你的 Windows/macOS 网卡依然从光猫拿到了真实公网 IPv6 地址，浏览器仍有可能走直连 IPv6 暴露地区。你有两种工程解法：
- <strong>稳妥派（推荐绝大部分机场用户）：</strong> 检查你的机场节点是否真的支持完整的 IPv6 落地代理；如果不支持，直接在路由器 LAN 侧暂停分配外网 IPv6 或在客户端 TUN 中不接管未配置的 IPv6 直连通道（参考 [OpenWrt 软路由指南](/guides/router-openwrt-proxy/) 中的 IPv6 管理章节）。
- <strong>双栈派：</strong> 确认机场全部主力节点均支持 IPv6 出站后，将 Mihomo 配置中的 `dns.ipv6: true` 与 `tun` 的 IPv6 路由同步打开，并在验证阶段核对 IPv6 归属国与 IPv4 完全一致。

## 五、命令行与在线工具四步 DNS 防泄漏验收实操

配置完成后，不要只看“能打开网页”就收工，使用下面四步验证工具确认你的 DNS 链路滴水不漏：

```bash
# 1. 验证开启 TUN + Fake-IP 时，海外域名是否由本地 1053/53 拦截并返回 198.18.x.x 虚拟地址
dig @127.0.0.1 -p 1053 openai.com +short
# 预期结果：返回 198.18.x.x 保留段地址（若为 Redir-Host 则应返回真实美国 IP，绝不能是 127.0.0.1 或内网无效 IP）

# 2. 验证假名单（fake-ip-filter）是否生效：国内微信或时间域名绝不能返回 198.18.x.x
dig @127.0.0.1 -p 1053 time.apple.com +short
dig @127.0.0.1 -p 1053 www.taobao.com +short
# 预期结果：均返回真实的国内 CDN IP，耗时在几十毫秒以内

# 3. 核对浏览器或终端访问海外 IP 探测站时，是否存在 IPv4 与 IPv6 双栈地址不一致
curl -4 -s https://ipinfo.io/country && curl -6 -s --max-time 3 https://ipinfo.io/country || echo "IPv6未直连或已安全隔离"
```

除了命令行工具，你也可以在浏览器中访问 `browserleaks.com/dns` 或 `ipleak.net` 跑一次“Extended Test（扩展 DNS 泄漏检测）”：如果在结果页里看到的 DNS 服务器国旗全部只归属于你当前连接的节点所在国（或由该节点远端托管的公共加密 DNS），完全没有任何中国大陆省份或本地宽带运营商的字样，就说明你的防泄漏配置已经完全达标。

### 判读在线泄漏检测结果的三个关键细节

很多新手第一次跑完 `ipleak.net` 或 `browserleaks.com/dns` 会被列表里蹦出的十几个陌生 IP 吓一跳，误以为自己“又泄漏了”。学会看懂检测页面上的三项信息，能帮你省去大量虚惊一场的折腾：
1. <strong>看“DNS 服务器所属组织（ISP / ASN）”而非只看 IP 数量：</strong> 即使你只连接了一个日本节点，由于 Cloudflare（`1.1.1.1`）或 Google（`8.8.8.8`）采用全球 Anycast 任播架构，你的节点在远端向它们发起递归解析时，往往会命中该机房所在城市或邻近区域的多个后端出口节点，因此结果列表显示 4 到 8 个归属 `Cloudflare`、`Google` 或节点机房自身的 IP 完全正常——只要里面没有出现 `China Telecom`、`China Unicom`、`China Mobile` 或你本地城市的名字，就是零泄漏。
2. <strong>警惕浏览器 WebRTC IP 暴露与 DNS 泄漏的混淆：</strong> 检测网页上半部分通常还会显示“WebRTC Leak”。WebRTC 暴露的是局域网内网 IP（如 `192.168.x.x`）或本机协商通道地址，它和 DNS 泄漏属于两套不同机制；日常可在浏览器扩展或隐私设置中限制 WebRTC 仅使用代理路由，防止语音或在线会议页面顺带探出真实公网地址。
3. <strong>每次调整完设置必须刷新测试页标签：</strong> 旧页面里已经加载的 WebSocket 与本地 DNS 缓存会残留上一次测出的状态，修改配置后务必清理系统 DNS 缓存并重新打开一个无痕浏览标签页再测一次，结果才具备工程参考价值。

## 六、DNS 故障与 AI 地区误判高频排障对照表

当你在日常使用中碰到疑难杂症时，可以对照下表直接定位是不是 DNS 环节惹的祸：

| 故障表象 | 底层 DNS 根因 | 一分钟解决动作 |
| :--- | :--- | :--- |
| 连接上代理后，淘宝、京东、国内网银极慢或打不开 | 未配置 `nameserver-policy`，国内域名被海外 DNS 解析出海外 CDN | 确认 `geosite:cn` 走阿里/腾讯 DoH，并执行 `ipconfig /flushdns` 清缓存 |
| 公司内网网站、局域网打印机或 NAS 页面无法访问 | 内网域名未进 `fake-ip-filter`，被 Fake-IP 分配了 `198.18.x.x` 假地址 | 把 `*.lan`、`*.local` 和公司内网域后缀加入 `fake-ip-filter` 与 `DIRECT` 规则 |
| 微信语音/视频拨通响铃后秒挂，或 Windows 图标总显示“无 Internet” | 微信 STUN 域名或微软网络状态探测域名 `msftconnecttest.com` 被 Fake-IP 拦截 | 核对第三章模板中 `+msftconnecttest.com`、`+.weixin.qq.com` 与 `stun.*.*` 均在跳过列表 |
| 已经切到新加坡或日本节点，Gemini 或 Netflix 仍报错所在地区不可用 | 浏览器自带 DoH 走直连；或原规则走成 `Redir-Host` 携带了 ECS 暴露位置 | 关闭浏览器安全 DNS；改用 `Fake-IP` + `respect-rules: true`；开无痕窗清理 Cookie |
| 刚打开软件几分钟都好好的，突然所有海外和国内网站全卡死 | `default-nameserver` 填了域名或 `proxy-server-nameserver` 失效引发解析死锁 | 确保 `default-nameserver` 全部为纯 IP（`223.5.5.5`），节点域名走国内加密 DNS |

如需进一步排查代理已开但网页彻底打不开或特定 AI 地区封锁，可继续阅读 [DNS 与地区受限专题排障](/troubleshooting/dns-tun/) 与 [ChatGPT / Claude / Gemini 精细分流教程](/guides/ai-routing-rules/)。
