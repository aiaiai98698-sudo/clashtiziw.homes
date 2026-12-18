---
title: Linux 与 OpenWrt 软路由透明代理客户端指南
seoTitle: Linux 与 OpenWrt 路由器 Clash 客户端指南：OpenClash、Nikki、HomeProxy、sing-box
description: 面向 Linux 桌面/服务器与 OpenWrt 软路由用户的透明代理工程指南：深度对比 OpenClash（Meta内核）、Nikki、HomeProxy 与 PassWall2，详解主路由与旁路由组网参数、nftables 与 TProxy 转发、Fake-IP 与 IPv6 防泄漏、Apple TV 与游戏主机全锥形 NAT、R4S/R5S/N100 硬件选型及 Linux systemd 无头守护进程部署。
schemaType: CollectionPage
categoryLabel: 客户端平台 · Linux / 路由器
dataStatus: 客户端知识库 V2.0
reviewedAt: '2026-12-17'
datePublished: '2026-12-17'
dateModified: '2026-12-17'
sourceRef: 客户端知识库 V2.0；全站品牌数据库
breadcrumbLabel: Linux 与路由器客户端
faqItems:
  - q: 路由器装 OpenClash 时为什么必须切换为 Meta（Mihomo）内核？
    a: 2026 至 2027 年绝大多数主流开放订阅机场均已全面采用 VLESS、Hysteria 2、Shadowsocks-2022 或 AnyTLS 节点，早期原版 Clash 内核早已停更且无法解析这些现代协议。在 OpenClash 插件设置中下载并启用 Meta（Mihomo）内核，才能正常拉取配置并防止节点批量报错。
  - q: OpenWrt 23.05 旧固件可以直接安装最新版的 Nikki 透明代理插件吗？
    a: 不建议直接按最新版承诺兼容。根据 Nikki 官方仓库当前要求，插件明确需要 OpenWrt 24.10 及以上版本、Linux 内核不低于 5.13 且基于 firewall4（nftables）防火墙体系；旧版 23.05 或更早固件用户应升级固件，或改用适配当前固件版本的 OpenClash 与 PassWall2。
  - q: HomeProxy 适合所有 OpenWrt 路由器刷入使用吗？
    a: 不是。HomeProxy 项目明确定位 ImmortalWrt 固件环境并主推 ARM64 与 AMD64 架构设备，依赖新版 sing-box 与 nftables 体系；在老旧 MIPS 架构硬路由或官方原版 OpenWrt 上容易遭遇依赖缺失或闪存空间不足，安装前务必先核对固件分支与处理器架构。
  - q: 家庭透明代理应该把软路由当主路由还是做单臂旁路由（侧路由）？
    a: 追求零单点转发绕路、全屋设备开机即生效且具备一定刷机排障能力的用户，主路由模式架构最干净；如果家里已有稳定的运营商光猫或高端 Wi-Fi 7 硬路由，不希望折腾软路由时连累全家断网，单臂旁路由是更稳妥的渐进方案，只需把需要代理的设备网关与 DNS 指向旁路由即可。
  - q: 软路由透明代理里的 TProxy 和 TUN 模式哪一个性能更好？
    a: 在 OpenWrt 路由器上，基于 nftables 的 TProxy 模式在内核态直接劫持转发 TCP 与 UDP 流量，省去了用户态虚拟网卡的多次内存拷贝，对 NanoPi R4S/R5S 这类 ARM 软路由的 CPU 占用最低、吞吐量最高；TUN 模式兼容性最好且省去部分端口配置烦恼，更适合 x86 N100 等富余算力平台或 Linux 桌面环境。
  - q: 路由器上使用 Fake-IP 模式会导致局域网 NAS、游戏或企业 VPN 出问题吗？
    a: 如果不配置跳过清单确实可能异常。Fake-IP 会将未直连域名快速映射为 198.18.0.0/16 保留网段虚拟 IP，部分内网 DDNS、Tailscale/WireGuard 组网、网游反作弊和苹果推送服务在拿到虚拟 IP 后会判定网络异常。将对应内网后缀、STUN 域名和游戏认证域名加入 fake-ip-filter，或对特定设备走绕过规则即可解决。
  - q: 为什么路由器明明开了透明代理，测试网页却依然暴露国内运营商 IPv6 地址？
    a: 国内宽带 PPPoE 拨号普遍同时下发公网 IPv6 地址，而如果路由器只接管了 IPv4 转发却放任设备通过 SLAAC 或 DHCPv6 直连访问海外双栈网站，浏览器就会优先走原生 IPv6 造成分流失效或 DNS 泄漏。需要在路由器侧开启 IPv6 代理转发，或在透明代理 DNS 策略中对非直连域名过滤 AAAA 记录。
  - q: Apple TV 4K、PS5 和 Nintendo Switch 如何通过软路由实现流媒体解锁与全锥形 NAT？
    a: Apple TV 4K 只要网关指向开启透明代理与域名嗅探的软路由，即可自动按规则解锁海外流媒体；PS5、Xbox 与 Switch 则需要固件内置 kmod-nft-fullcone 启用全锥形 NAT、所选机场节点支持 UDP 转发，并通过规则将大型游戏安装包 CDN 域名分流至直连，只把联机大厅与对战流量交给低延迟节点。
  - q: 家庭软路由跑千兆宽带透明代理，买 NanoPi R4S、R5S 还是 Intel N100 小主机？
    a: 300M 至 500M 宽带搭配精简规则，512MB 内存以上的 ARM64 硬路由或入门软路由即可应付；千兆宽带且希望长期稳定跑 TProxy 透明代理，1GB 至 4GB 内存的 NanoPi R4S 或 R5S 功耗极低且性价比突出；若计划跑 2.5G 内网、All-in-One 虚拟机（PVE）、Docker 容器及高频加密转发，直接选择带 AES-NI 硬件加速的 Intel N100 x86 软路由。
  - q: 家里有群晖 NAS 挂着 qBittorrent 下载 BT/PT，接入软路由透明代理必须做什么设置？
    a: 必须第一时间在 OpenClash、Nikki 或 PassWall2 的访问控制（ACL）中按静态 IP 或 MAC 地址将 NAS 主机加入完全绕过透明代理的白名单。BT/PT 会瞬间产生数千条高并发 UDP/TCP 连接，一旦误入代理不仅会把软路由内存与连接跟踪表打爆，还极易触发机场反滥用风控直接封号。
  - q: 没有图形桌面的 Linux 服务器如何部署代理并让 Docker 与 apt 走通？
    a: 无头 Linux 服务器可通过 systemd 直接托管 Mihomo 或 sing-box 单文件二进制，或者部署带 Web 控制面板的 v2rayA。对于仅需开发工具出网的服务器，推荐暴露本机 127.0.0.1 混合代理端口，再分别配置 apt 的 99proxy 文件与 Docker 守护进程的 systemd http-proxy.conf 覆写文件，避免误劫持生产业务入站流量。
  - q: 所有机场套餐都能直接部署在 OpenWrt 软路由上吗？
    a: 不能。仅限自家专属闭源 App 登录的机场无法在路由器与无头 Linux 中使用；部署软路由前必须选择明确开放标准 Clash YAML 或 sing-box 第三方通用订阅的品牌，例如本站资料收录的光速云支持第三方 Clash 订阅且不限设备数量，适合家庭全屋多终端共享，而飞猫云、隐形人等专属 App 品牌则不兼容软路由。
---

# Linux 与 OpenWrt 软路由透明代理客户端指南

## 核心部署定位（Answer-First）

在家庭 OpenWrt 软路由或 Linux 工作站/服务器部署代理客户端，核心工程价值在于把跨境路由能力从“每一台手机和电脑各自安装软件、各自维护订阅”的碎片化模式，升级为<strong>网关级无感透明代理（Transparent Proxy）</strong>。一旦软路由配置成型，家中无法安装代理软件的 Apple TV 4K、PlayStation 5、Xbox Series X、Nintendo Switch、智能电视、VR 头显以及临时来访的亲友手机，只需连上家里的 Wi-Fi 就能自动按规则访问海外服务，而国内影音、网银与局域网传输依旧保持物理宽带满速直连。

与此同时，Linux 桌面开发者与无头服务器（Headless Server）运维人员，也需要可靠、低资源占用的代理守护进程来解决 `apt`、`git`、`docker pull`、`pip`、容器镜像拉取与 AI API 命令行调用的联网难题。结合本站 28 款客户端档案数据库核验结果，以下为直接可落地的分层选型结论：

- <strong>OpenWrt / 软路由主力方案：</strong> 追求生态最成熟、可视化调优选项最全且适配多代固件，首选 <strong>[OpenClash](/clients/openclash/)</strong>（务必启用 Meta/Mihomo 内核）；运行 OpenWrt 24.10+ 与原生 `firewall4`（nftables）且偏好极简原生架构，重点选择 <strong>[Nikki](/clients/nikki/)</strong>；使用 ImmortalWrt（ARM64/AMD64）并偏爱新一代 sing-box 核心，首选 <strong>[HomeProxy](/clients/homeproxy/)</strong>；习惯节点分流列表、Xray/sing-box 多核与精细局域网访问控制（ACL），首选 <strong>[PassWall2](/clients/passwall2/)</strong>。
- <strong>Linux 桌面端图形客户端：</strong> 标准 Clash/Mihomo YAML 生态首选 <strong>[Clash Verge Rev](/clients/clash-verge-rev/)</strong>、<strong>[Clash Nyanpasu](/clients/clash-nyanpasu/)</strong>、<strong>[Clash Party](/clients/clash-party/)</strong> 或核验迁移后官方源的 <strong>[FlClash](/clients/flclash/)</strong>；sing-box 与多协议跨平台生态可选 <strong>[v2rayN](/clients/v2rayn/)</strong>、<strong>[sing-box for Desktop](/clients/sing-box-desktop/)</strong>、<strong>[Hiddify](/clients/hiddify/)</strong>、<strong>[Karing](/clients/karing/)</strong> 与 <strong>[Clash Mi](/clients/clash-mi/)</strong>。
- <strong>Linux 无头服务器（Headless）与轻网关：</strong> 需要浏览器可视化 Web UI 管理节点与透明代理规则，首选 <strong>[v2rayA](/clients/v2raya/)</strong>；追求极致轻量、可审计与基础设施即代码（IaC）的生产运维环境，直接采用 Mihomo 或 sing-box 官方二进制配合 `systemd` 守护进程。

## OpenWrt 与 Linux 客户端档案对照

下方两个交互式档案矩阵直接联动本站客户端知识库，分别展示已核对官方入口的 OpenWrt 软路由插件与 Linux 平台客户端，支持按内核生态与关键词快速筛选。

### OpenWrt / 软路由收录客户端

<ClientMatrix platform-filter="OpenWrt" />

### Linux 桌面与服务器收录客户端

<ClientMatrix platform-filter="Linux" />

<InPageToc />

## OpenWrt 四大透明代理核心插件全景对比与固件门槛审计

OpenWrt 生态的插件迭代极快，很多几年前流传的教程仍在教你安装早已被防火墙升级淘汰的旧版插件或原版 Clash 内核，结果刷完一通报错、连 LuCI 页面都打不开。2026–2027 年 OpenWrt 透明代理格局已经清晰收敛为四大活跃主力，它们对固件版本、底层防火墙（`fw3` vs `fw4`）、CPU 架构与订阅格式的要求各不相同。

### 四大插件核心技术规格对比表

| 对比维度 | OpenClash | Nikki | HomeProxy | PassWall2 |
| :--- | :--- | :--- | :--- | :--- |
| 本站档案入口 | [OpenClash 指南](/clients/openclash/) | [Nikki 指南](/clients/nikki/) | [HomeProxy 指南](/clients/homeproxy/) | [PassWall2 指南](/clients/passwall2/) |
| 核心转发引擎 | Mihomo（原 Clash Meta，强烈禁选旧原版内核） | Mihomo（纯原生 Mihomo 架构） | sing-box 原生核心 | Xray / sing-box 多核心 |
| 固件与内核门槛 | 适配面最广（OpenWrt 21.02–24.10 及各类第三方固件） | <strong>严格要求 OpenWrt 24.10+、内核 ≥ 5.13、firewall4</strong> | <strong>明确定位 ImmortalWrt，主推 ARM64 / AMD64</strong> | 兼容主流 OpenWrt / ImmortalWrt 固件 |
| 防火墙实现机制 | 同时兼容 `iptables` 与 `nftables`（按系统自动适配） | 纯原生 `nftables`（无历史 `iptables` 历史包袱） | 纯原生 `nftables` + sing-box 路由表 | 兼容 `nftables` / `iptables`，依赖完善 |
| 透明代理模式 | Fake-IP / Redir-Host，支持 TProxy 与 TUN | 原生 TProxy 与 TUN 切换清晰，覆写透明 | 原生 TUN / Redirect / TProxy 深度结合 | 专注分流规则引擎，支持精细设备 ACL |
| 配置与订阅范式 | 直接导入标准机场 Clash YAML + 强大 LuCI 覆写 | 直接导入标准 Mihomo YAML + 本地混入（Mixin） | 原生 sing-box 规则集（`.srs`）+ 订阅转换/拉取 | 通用 Base64/节点订阅 + 图形化分流规则编辑器 |
| 内存与闪存开销 | 中偏高（组件最全、脚本最重，建议 512MB+ 内存） | 轻中量（结构极简，响应快，维护心智负担低） | 极低（sing-box + `.srs` 二进制规则极省内存） | 中等（视挂载的 Xray/sing-box 与 Geo 数据体积而定） |
| 最适合的用户画像 | 需要开箱对接国内机场 YAML 且依赖详尽中文排障资料的用户 | 已用上新版 OpenWrt 24.10 且讨厌复杂魔改脚本的 Mihomo 玩家 | 刷了 ImmortalWrt、追求低内存高并发与现代 sing-box 架构的玩家 | 习惯自建节点、多协议混用或按局域网设备精细做分流策略的用户 |

### 选型避坑的核心事实核查

1. <strong>OpenClash 必须且只能运行 Meta（Mihomo）内核：</strong> 安装完 OpenClash 后切记进入“插件设置 → 版本更新”，确认下载并激活的是 <strong>Meta 内核</strong>。旧版 Dev/TUN 原版内核不支持 VLESS、Hysteria 2、Shadowsocks-2022 与 AnyTLS，强行加载现代机场订阅只会报内核启动失败。
2. <strong>Nikki 的前置固件版本红线：</strong> 很多用户在 OpenWrt 22.03 或 23.05 上盲目安装新版 Nikki，遇到防火墙规则加载报错。请先通过 SSH 执行 `cat /etc/openwrt_release` 与 `uname -r` 核实系统是否已达到 OpenWrt 24.10+ 与 Linux 内核 5.13+，再决定装 Nikki 还是回退选用 OpenClash。
3. <strong>HomeProxy 不是全架构万金油：</strong> HomeProxy 的代码与 ImmortalWrt 固件的软件包仓库深度绑定，并且明确聚焦现代 ARM64（如 R4S/R5S、MT7986）与 AMD64（如 Intel N100/J4125）软路由；如果你手里是一台只有 16MB 闪存、128MB 内存的十年前 MIPS 老硬路由，根本装不下任何现代代理核心，切勿强行刷机变砖。
4. <strong>PassWall2 与旧版 PassWall 的区分：</strong> PassWall2 并非简单的数字升级，它舍弃了早期基于 `chinadns-ng` 与复杂分流脚本的旧式结构，全面转向由 Xray 或 sing-box 核心直接承担 DNS 与路由分流。切勿把旧版 PassWall 的安装包与 PassWall2 混装在同一台路由器里，以免防火墙链冲突导致全屋断网。

## 家庭组网拓扑决策：主路由模式 vs 单臂旁路由（侧路由）工程实操

选好插件之前，必须先决定软路由在你家弱电箱或书房里的物理位置。主路由模式与旁路由（侧路由 / 透明代理网关）模式没有绝对的谁高谁低，而是“网络路径极致纯净”与“故障隔离零影响家人”之间的经典架构权衡。

### 两种拓扑的工程利弊全景对比

| 架构维度 | 主路由模式（光猫桥接 → 软路由拨号 → 无线 AP） | 单臂旁路由模式（主路由拨号 + Wi-Fi，软路由接 LAN 口） |
| :--- | :--- | :--- |
| 数据流转路径 | 终端 → AP → 软路由 → 光猫 → 外网（<strong>单跳直达，无回环绕路</strong>） | 终端 → 主路由 → 旁路由 → 主路由 → 外网（存在局域网同网段转发） |
| 全屋设备接入成本 | 零配置，所有新连入 Wi-Fi 的手机、电视和主机自动享受规则分流 | 两种玩法：自动模式（主路由 DHCP 指向旁路由）或手动模式（仅特定设备改网关） |
| 折腾维护容错率 | 低：软路由重启、刷固件或配置写错时，全屋 Wi-Fi 和宽带同步中断 | <strong>极高</strong>：旁路由拔电维护时，主路由照常拨号上网，仅手动指向它的设备受影响 |
| 硬件与网口要求 | 软路由至少需要双网口（1 WAN + 1 LAN），且需另配无线路由器改 AP 模式 | 哪怕只有<strong>单网口</strong>的迷你主机、树莓派或虚拟机也能轻松胜任 |
| 潜在排障痛点 | 需要找运营商把光猫改为桥接模式并索取宽带 PPPoE 账号密码 | 容易出现非对称路由（去程走旁路由、回程主路由直回导致 TCP 丢包）与 IPv6 旁路泄漏 |

### 主路由模式标准落地流程（光猫桥接 + 软路由拨号 + 无线 AP）

如果家庭宽带由你全权维护，且手里拥有双口或四口软路由（如 NanoPi R4S/R5S 或 Intel N100），主路由模式能换来最彻底的单跳直达体验与最低延迟：

1. <strong>光猫改桥接（Bridge Mode）：</strong> 联系电信、联通或移动装维师傅（或使用光猫超级密码进入管理后台），把原本的“路由拨号（PPPoE）”连接改为“桥接（Bridge）”，同时关闭光猫自带的 Wi-Fi 无线发射与 DHCP 服务，避免光猫发热量过高与广播域冲突。
2. <strong>软路由 WAN 口拨号与 LAN 网段划分：</strong> 将软路由的 `WAN` 口直连光猫千兆或 2.5G 网口，在 OpenWrt 后台“网络 → 接口 → WAN”填写宽带 PPPoE 账号密码并勾选开启硬件直连稳定性选项；`LAN` 口固定为 `192.168.10.1` 或 `192.168.1.1`（避开光猫默认 `192.168.1.1` 管理地址能极大减少后续排障冲突），并开启正常 DHCP 地址池与静态租约分配。
3. <strong>原有硬路由切换纯有线 AP 模式：</strong> 把家里原来的小米、华硕、TP-Link 或中兴 Wi-Fi 6/7 路由器切换为“无线中继 / 有线 AP（Access Point）模式”，关闭它的 NAT 路由与 DHCP，网线从软路由 `LAN` 口（或交换机）接到硬路由 `LAN` 口（部分品牌支持 AP 模式下盲插 WAN 口），让硬路由专心做好无线漫游与信号覆盖，所有路由表、防火墙与透明代理计算全部交由软路由独挑大梁。
4. <strong>主路由应急兜底预案：</strong> 任何折腾固件的操作前，务必先在 OpenWrt“系统 → 备份与升级”下载完整的 `.tar.gz` 配置备份到本地电脑，同时在弱电箱保留一根贴好标签的备用短跳线和一份纸质宽带 PPPoE 账号密码记录。万一夜间升级固件失败，3 分钟内就能把硬路由临时切回路由拨号模式恢复全家上网，绝不耽误次日工作与网课。

### 单臂旁路由标准参数模板（杜绝非对称路由与断网）

如果你决定采用进退自如的单臂旁路由拓扑，请严格按照下方具体 LAN 地址规划执行（假设你家的主路由网关为 `192.168.1.1`，子网掩码 `255.255.255.0`）：

1. <strong>旁路由 LAN 接口固定配置：</strong>
   - 协议：静态地址（Static Address）
   - IPv4 地址：`192.168.1.2`（确保位于主路由 DHCP 分配池之外，例如主路由 DHCP 从 `.100` 到 `.240`）
   - 子网掩码：`255.255.255.0`
   - IPv4 网关：`192.168.1.1`（指向主路由）
   - 自定义 DNS 服务器：`192.168.1.1` 或 `223.5.5.5`
   - <strong>关键动作：</strong> 在旁路由的 LAN 接口 DHCP 设置中勾选<strong>忽略此接口（关闭 IPv4 DHCP 与 IPv6 RA/DHCPv6 服务）</strong>，避免局域网出现两个 DHCP 服务器互相抢答。
2. <strong>解决旁路由非对称路由（核心防断流设置）：</strong>
   - 进入旁路由 OpenWrt 后台 <strong>网络 → 防火墙 → 常规设置</strong>：取消勾选“启用 SYN-flood 防御”；在 LAN 区域设置中勾选<strong>IP 动态伪装（Masquerade）</strong>与 MSS 钳制。勾选动态伪装后，经旁路由发往主路由的数据包源 IP 会改写为 `192.168.1.2`，强制回程数据包必须原路返回旁路由完成连接跟踪状态校验，从根本上杜绝大文件传输卡死或海外网页半载的现象。
   - 若关闭了动态伪装以保留终端真实源 IP（方便在代理日志里看清哪台设备访问了什么域名），则必须在主路由上关闭硬件加速/NAT 卸载对同子网重导向的干扰，或在主路由禁用 ICMP Redirect。
3. <strong>终端接入的两种精细策略：</strong>
   - <strong>精准点名模式（最推荐给同住家人怕断网的场景）：</strong> 主路由 DHCP 原封不动，家人手机照常直连主路由。只在你的电脑、Apple TV 4K、PS5 或主力手机的 Wi-Fi 静态 IP 设置里，手动将<strong>路由器（网关）</strong>与 <strong>DNS</strong> 都改为 `192.168.1.2`。
   - <strong>全屋自动接管模式：</strong> 在主路由的 DHCP 高级设置中，将 <strong>DHCP Option 3（默认网关）</strong> 与 <strong>DHCP Option 6（DNS 服务器）</strong> 下发值统一设为 `192.168.1.2`（即 `3,192.168.1.2` 与 `6,192.168.1.2`）。此后全屋设备重连 Wi-Fi 即可自动经旁路由透明分流；哪天旁路由要检修，只需把主路由这两项删掉或改回 `192.168.1.1`，30 秒内全屋恢复纯直连。

## OpenWrt 防火墙与转发引擎演进：nftables（firewall4）vs iptables、TProxy 与 TUN 选型

很多软路由用户打开代理插件设置界面，看到 `Redirect`、`TProxy`、`TUN`、`混合模式`、`fw3`、`fw4` 这些术语瞬间头大。其实只需搞懂内核数据包转发的两条主线，就能一眼选出最稳、最省 CPU 的组合。

### 从 iptables（fw3）到 nftables（fw4）的代际切换

自 OpenWrt 22.03 起，官方正式抛弃了维护二十余年的传统 `iptables`（对应 `firewall3`），全面切换为性能更高、语法更统一、支持原生地理 IP 集合（Set）与热更新的 <strong>`nftables`（对应 `firewall4`）</strong>。在 2026–2027 年的 OpenWrt 23.05 与 24.10 固件中，强烈建议所有透明代理插件坚持走<strong>纯原生 `nftables` 路径</strong>：

- <strong>切忌混装旧版 `iptables-nft` 兼容层乱叠规则：</strong> 有些老教程教人手动安装 `iptables-mod-tproxy` 并混写自定义防火墙脚本，极易与 `firewall4` 的原生 `inet fw4` 表产生优先级冲突或流卸载（Flow Offloading）失效。
- <strong>关于软件/硬件流卸载（Flow Offloading）的真相：</strong> OpenWrt 防火墙里的“软件流量分载（Software Flow Offloading）”或联发科芯片的硬件加速（HWNAT/WED），会让已建立的连接直接绕过防火墙过滤钩子走捷径。开启透明代理时，若发现部分连接莫名绕过规则或 TProxy 偶发断流，优先排查并关闭硬件/软件流卸载，再观察吞吐与稳定性。
- <strong>常用排查命令：</strong> 通过 SSH 登录路由器后，执行 `nft list ruleset | head -n 80` 可直接检查 OpenClash、Nikki 或 HomeProxy 注入的 `inet` 转发链是否生效；执行 `ip rule show` 可查看策略路由标记（`fwmark`）是否正确指向透明代理专用路由表。

### 三大透明代理转发模式硬核对比（Redirect vs TProxy vs TUN）

| 转发机制 | 协议覆盖能力 | 内核拷贝与 CPU 损耗 | 核心工程特点与适用场景 |
| :--- | :--- | :--- | :--- |
| Redirect（TCP 重定向） | <strong>仅支持 TCP</strong>，原生无法接管 UDP | 极低 | 早年旧方案；无法代理游戏联机、QUIC（HTTP/3）、语音通话与标准 DNS UDP，如今仅作兼容或与 TUN 混合使用 |
| TProxy（透明代理） | <strong>完整支持 TCP + UDP</strong> | <strong>最低（零虚拟网卡拷贝）</strong> | 利用 Linux 内核 `IP_TRANSPARENT` 套接字选项原地劫持并转发流量，在 NanoPi R4S/R5S 等 ARM 软路由上千兆跑满时 CPU 占用显著低于 TUN，是<strong>高性能路由器的黄金标准</strong> |
| TUN（虚拟三层网卡） | <strong>完整支持 TCP + UDP + ICMP</strong> | 偏高（内核态与用户态两次数据包拷贝） | 创建 `utun` 虚拟接口，无需复杂防火墙端口劫持，跨子网、Docker 宿主机与多 VLAN 兼容性最好；在 Intel N100 等 x86 软路由上算力富余，开启极为省心 |

<strong>实战推荐法则：</strong> ARM 架构软路由（R4S / R5S / MT7986 等）在运行 OpenClash、Nikki 或 HomeProxy 时，优先选择<strong>原生 nftables + TProxy（或 Redirect TCP + TProxy UDP）</strong>，把宝贵的 CPU 算力留给加密解密；x86 架构软路由（N100 / J4125）若在 TProxy 上遇到 Docker 桥接或复杂多 VLAN 兼容问题，直接启用 <strong>TUN（gVisor 或 System 协议栈，优先 System 栈性能更高）</strong> 即可一步到位。

### OpenWrt 依赖核查与防火墙排雷命令清单

很多新手装完 OpenClash、Nikki 或 HomeProxy 后点“启动”却毫无反应，九成原因是自编译或精简版固件缺少内核转发模块或根证书包。安装与排障前，建议通过 SSH 登录路由器一次性核验以下核心组件（注意 OpenWrt 24.10 及更早稳定版以 `opkg` 为主，开发快照分支正逐步向 `apk` 过渡，按固件实际包管理器执行）：

- <strong>TProxy 与 nftables 核心内核模块：</strong> 核对是否已安装 `kmod-nft-tproxy`、`kmod-nft-socket`、`kmod-inet-diag` 与 `ip-full`；若要启用 TUN 虚拟网卡，则必须存在 `kmod-tun`。
- <strong>HTTPS 订阅拉取与证书校验基础包：</strong> 核对是否已安装 `ca-bundle`、`ca-certificates`、`curl` 与 `libustream-openssl`（或 `libustream-mbedtls`）。缺少 `ca-bundle` 时，路由器去机场拉取任何 `https://` 订阅都会报证书验证失败。
- <strong>排查透明代理流量是否真的命中转发链：</strong> 当某个设备疑似没走代理时，在路由器终端运行 `nft list table inet nikki`（或查看 OpenClash/HomeProxy 对应的 `inet` 表）观察数据包计数器（`packets` 与 `bytes`）是否随网页刷新持续递增；若计数器纹丝不动，说明客户端的网关或 DNS 根本没有指向软路由，或被主路由的硬件 NAT 卸载直接截胡绕过了。

## 路由器端 Fake-IP 与 Redir-Host 深度权衡及 IPv6 防泄漏配置

在路由器这个全屋总闸上，DNS 策略与 IPv6 处理是决定“体验丝滑如本地宽带”还是“动不动卡顿断流、海外站点识别成国内 IP”的胜负手。

### Fake-IP vs Redir-Host：软路由场景怎么选？

- <strong>Fake-IP 模式的工作逻辑：</strong> 当局域网设备查询任何未在直连跳过名单里的域名时，路由器里的 Mihomo/sing-box 会立即在 1 毫秒内返回一个 `198.18.0.0/16` 保留网段的虚拟 IP，不等待远端 DNS 解析；随后设备向该虚拟 IP 发起连接，路由器再依据内存里的“虚拟 IP ↔ 原始域名”映射表直接把域名交给海外代理节点去远端解析。
  - <strong>优势：</strong> 浏览器首包响应极快，彻底消灭本地 DNS 污染，完美规避“域名解析出国内假 IP 或错误 CDN”的问题，对 Apple TV 与海外流媒体解锁尤为友好。
  - <strong>代价与必做调优：</strong> 必须维护完善的 `fake-ip-filter` 清单！否则局域网内网域名（`*.lan`、`*.local`）、群晖/飞牛等 NAS 的 DDNS 域名、苹果推送（`*.push.apple.com`）、Windows 联网检测（`*.msftconnecttest.com`）、NTP 时间服务器（`ntp.*`）、以及微信语音与网游 STUN 打洞域名拿到 `198.18.x.x` 虚拟 IP 后会直接失联。
- <strong>Redir-Host（真实 IP）模式的工作逻辑：</strong> 路由器先通过内置的国内外分流 DNS 解析出目标域名的真实 IP 地址返还给客户端，等客户端发起连接时，再结合 TLS SNI / HTTP Host 域名嗅探（Sniffer）与规则匹配决定走直连还是代理。
  - <strong>优势：</strong> 所有终端拿到的都是真实 IP，对企业内网 VPN、Tailscale/ZeroTier 异地组网、自建 DDNS 回环、智能家居与严苛防作弊网游几乎零兼容冲突。
  - <strong>代价：</strong> 对路由器 DNS 分流配置要求极高，一旦国内 DNS 与海外 DoH/代理 DNS 配置出错，极易发生 DNS 泄漏或解析延迟飙升；同时必须开启 Mihomo/sing-box 的<strong>域名嗅探（Sniffer）</strong>功能作为补强。

### 生产级软路由 Mihomo DNS 与 Fake-IP 跳过配置参考

无论你使用 OpenClash 覆写、Nikki 混入还是 Linux 无头 Mihomo，软路由侧 DNS 配置必须坚守一条工程铁律：<strong>节点域名解析（`proxy-server-nameserver`）与国内直连域名走国内高速 DNS，海外域名严格经由代理通道或受信任加密 DNS 解析，且必须为局域网与敏感服务保留完善的 `fake-ip-filter`</strong>。以下为精简、可直接对照校验的核心片段：

```yaml
dns:
  enable: true
  listen: 0.0.0.0:1053
  ipv6: false
  enhanced-mode: fake-ip
  fake-ip-range: 198.18.0.1/16
  respect-rules: true
  default-nameserver:
    - 223.5.5.5
    - 119.29.29.29
  proxy-server-nameserver:
    - https://dns.alidns.com/dns-query
    - https://doh.pub/dns-query
  nameserver:
    - https://dns.cloudflare.com/dns-query
    - https://dns.google/dns-query
  nameserver-policy:
    "geosite:cn,private":
      - https://dns.alidns.com/dns-query
      - https://doh.pub/dns-query
  fake-ip-filter:
    - "*.lan"
    - "*.local"
    - "+.msftconnecttest.com"
    - "+.msftncsi.com"
    - "time.*.com"
    - "ntp.*.com"
    - "+.push.apple.com"
    - "stun.*.*"
    - "stun.*.*.*"
    - "+.weixin.qq.com"
```

这段配置的关键在于 `respect-rules: true` 与 `proxy-server-nameserver` 的协同：它保证了代理核心去连接机场中转域名时直接向阿里云/腾讯 DoH 解析国内最近入口 IP，不会陷入“先要连上代理才能解析代理服务器域名”的鸡生蛋死循环；同时所有国内域名通过 `nameserver-policy` 直出国内低延迟 CDN，海外域名则走加密 DoH 并由 `fake-ip` 秒回，彻底阻断运营商 UDP 53 端口劫持。

### 国内宽带双栈环境下的 IPv6 防泄漏治理

中国电信、联通、移动的家庭宽带目前几乎已 100% 默认分配公网 IPv6 地址。这在透明代理环境下隐藏着一个极容易被忽略的“后门漏洞”：假设你在 OpenClash 或 Nikki 里只开启了 IPv4 透明代理，却让路由器继续给手机和电脑下发公网 IPv6 地址和 IPv6 DNS。当你打开同时支持 IPv4 和 IPv6 的海外服务（如 Google、YouTube、Cloudflare 托管站点）时，现代操作系统内置的 <strong>Happy Eyeballs（RFC 8305）机制会优先尝试直连 IPv6</strong>！结果就是海外请求完全绕过了你的代理隧道，要么直接超时卡死 15 秒才回退 IPv4，要么直接把你的国内真实 IPv6 地址暴露给目标网站。

彻底杜绝软路由 IPv6 泄漏，有以下两条清晰且互斥的工程路线可选（二选一，切勿混搭）：

1. <strong>路线 A（最省心、95% 家庭推荐）：保留局域网与国内 IPv6，海外分流统一走 IPv4 隧道。</strong> 在代理插件中保持 `ipv6: false`，或者在 DNS 分流规则中仅允许国内域名返回 AAAA 记录，对所有命中代理规则的海外域名直接屏蔽/过滤 AAAA 记录（仅返回 IPv4 A 记录或 IPv4 Fake-IP），并在 OpenWrt LAN 接口的 DHCPv6 设置中取消向客户端通告运营商原生 IPv6 DNS，确保所有 DNS 请求统一收口至软路由代理核心。这样国内 PT 下载与移动宽带直连依然享受 IPv6，而所有海外访问与流媒体 100% 干净走隧道、零泄漏。
2. <strong>路线 B（全栈极客方案）：开启 IPv6 透明代理端到端接管。</strong> 需要同时满足三个前提：机场出口节点本身完整支持 IPv6 出站、OpenWrt 固件安装完整 `kmod-nft-tproxy` IPv6 模块、并在 OpenClash/Nikki/HomeProxy 中开启 IPv6 代理转发与 `inet6` 防火墙规则。部署完成后，务必通过在线 IPv6 与 DNS 泄漏检测工具双项复核，确认出口地区与所选代理节点完全一致。

## 客厅娱乐与游戏主机专属调优：Apple TV、PS5、Xbox 与 Nintendo Switch 全锥形 NAT 实战

家庭软路由最令人上瘾的使用体验，莫过于彻底解放客厅里那些根本没法装代理客户端的娱乐硬件。但客厅主机对网络协议栈的挑剔程度远超普通浏览器，尤其是流媒体版权风控与游戏联机 UDP NAT 类型。

### Apple TV 4K：无感解锁 4K 杜比视界流媒体

Apple TV 4K 在 tvOS 17 以后虽然也能安装 Stash 或 Shadowrocket 等商店 App，但在高码率 4K HDR 播放与多账号切换场景下，依然不如交给 OpenWrt 软路由做全屋透明代理来得省心稳定：

- <strong>核心要点一：启用域名嗅探（Sniffer）与 Fake-IP。</strong> Apple TV 上的 Netflix、Disney+、YouTube、HBO Max 与 Infuse 挂载网盘服务，部分播放器接口会缓存或直连 IP；在软路由上开启 TLS SNI 与 HTTP Host 嗅探，配合精准的流媒体策略组（例如独立分出 Netflix/Disney+ 解锁组指向新加坡、台湾或日本原生解锁节点），即可避免频繁触发“检测到代理/解锁工具”提示。
- <strong>核心要点二：把 iCloud 与 App Store 影视下载与流媒体播放分开策略。</strong> 苹果 CDN 在国内有高速节点，保持 `GEOSITE,apple-cn` 走直连，只将海外账号认证与特定流媒体域名送入代理组，既能满速下载 tvOS 系统更新，又能秒播海外 4K 剧集。

### PS5、Xbox 与 Nintendo Switch：全锥形 NAT（NAT Type A / Open）与大文件 CDN 绕过

主机游戏玩家最大的痛点有两个：一是联机提示 <strong>NAT 类型严格 / Type D / Type 3</strong>，导致动森上不了岛、喷射战士频繁掉线、PS5 语音派对连不上队友；二是主机随便更新一个 80GB 的大型 3A 游戏补丁，一晚上就把昂贵的 IEPL 专线机场流量刷得一干二净。

按照以下四步完成客厅主机专项配置，可同时解决联机质量与流量账单两大难题：

1. <strong>确认路由器侧启用 FullCone NAT（全锥形 NAT）：</strong> 在 OpenWrt 防火墙常规设置中确认已安装 `kmod-nft-fullcone` 并开启 <strong>FullCone NAT</strong>（注意与透明代理规则兼容测试）。关于 NAT 类型与游戏联机的底层机制，可延伸阅读本站 [UDP 转发与全锥形 NAT 游戏联机深度解析](/knowledge/udp-fullcone-gaming/)。
2. <strong>确保代理链路的端到端 UDP 支持：</strong> 主机联机对战绝大部分基于 UDP 协议，路由器端必须使用支持 UDP 透明转发的 <strong>TProxy 或 TUN 模式</strong>（绝不能用纯 TCP Redirect），同时在机场节点列表里选择明确开启 UDP 转发且抖动（Jitter）极低的香港、日本或新加坡专线节点，关闭负载均衡（Load-Balance）策略，防止同一个联机房间的数据包从不同出口 IP 发出导致瞬间掉线。
3. <strong>将主机大型下载 CDN 强制规则直连（省钱关键）：</strong> 在 Mihomo 或 HomeProxy 的前置规则（`prepend-rules`）中，显式将索尼、微软、任天堂与 Steam 的纯文件分发 CDN 域名指向 `DIRECT`（仅保留登录认证、商店页面、好友列表与联机匹配域名走代理），或者直接用代理组手动切换“联机模式”与“高速下载模式”。
4. <strong>为主机分配静态 DHCP 租约与独立 MAC 策略：</strong> 在 OpenWrt 的“网络 → DHCP/DNS → 静态地址分配”里，将 PS5、Xbox、Switch 与 Apple TV 绑定固定内网 IP（例如 `192.168.1.50`–`.55`），方便在 PassWall2 或 Mihomo 规则中直接用 `SRC-IP-CIDR` 为主机指定专属低延迟游戏策略组，与电脑刷网页、看视频的流量互不干扰。

## 软路由硬件算力选型、内存红线与 NAS / BT / PT 大流量绕过规范

“是不是随便买个 80 块钱的二手路由器刷 OpenWrt 就能跑千兆透明代理？”——这是软路由新手交学费最多的幻觉。代理加密（AES-256-GCM、ChaCha20-Poly1305、TLS 握手）和海量规则字典树匹配都是实打实的 CPU 与内存消耗大户。

### 家庭软路由四档硬件算力与宽带匹配矩阵

| 硬件档位与代表型号 | 核心处理器与典型配置 | 透明代理实测吞吐天花板（参考） | 适用宽带与玩法边界 |
| :--- | :--- | :--- | :--- |
| 入门级 ARM 硬路由（如 MT7981B / 红米 AX6000 刷机） | 双核/四核 ARM64，256MB–512MB RAM，128MB 闪存 | 约 200M–450Mbps（视协议加密与是否跑 TProxy） | <strong>内存红线极紧！</strong> 仅建议跑精简规则的 HomeProxy、Nikki 或轻量 PassWall2，严禁叠加全量去广告与几十万条明文规则，否则极易 OOM 死机 |
| 黄金甜点 ARM 软路由（NanoPi R4S / R5S / R6S） | RK3399 / RK3568 / RK3588S，1GB–4GB RAM，双/三网口 | R4S/R5S 轻松跑满 500M–1000Mbps；R6S 可冲 2.5Gbps | <strong>纯软路由家用性价比之王</strong>：静音无风扇、整机功耗仅 3–6W、OpenWrt/ImmortalWrt 固件生态最完善 |
| 桌面级 x86 迷你软路由（Intel N100 / N305 / J4125） | 四核 x86_64，支持 AES-NI 硬件指令集，8GB–16GB RAM，四口 2.5GbE | 轻松突破 2.5Gbps 以上并发加密转发 | 适合千兆/两千兆宽带、PVE 虚拟机 All-in-One（OpenWrt + AdGuard Home + Docker + 轻 NAS）与极客玩家 |
| 老旧 MIPS / 16MB 闪存硬路由（早期 K2P、旧版网件等） | 单核/双核 MIPS，64MB–128MB RAM | 低于 30M–80Mbps，且闪存根本塞不下现代内核 | <strong>强烈不建议折腾透明代理</strong>，仅适合做纯无线 AP 使用，透明代理任务应交给旁路由完成 |

### 强制安全规范：NAS、BT / PT 下载机与大流量采集设备必须完全绕过

凡是家里同时部署了群晖（Synology）、威联通（QNAP）、TrueNAS、飞牛 NAS、Unraid 或电脑端常年挂着 qBittorrent / Transmission / 迅雷 / 百度网盘做 BT/PT 下载的用户，在启动软路由透明代理的<strong>第一分钟</strong>，就必须执行以下绕过隔离操作：

1. <strong>按固定 IP 或 MAC 地址加入最高优先级绕过名单：</strong> 在 OpenClash（覆写设置 → 访问控制 → 绕过代理的局域网设备）、Nikki（访问控制 → 代理模式黑名单）或 PassWall2（访问控制 → 新增设备规则为不代理）中，将 NAS 的固定内网 IP 彻底排除出透明代理劫持链。
2. <strong>为什么仅靠端口或规则分流不够保险？</strong> BT/PT 客户端连接的是全球数千个随机公网 IP 与随机高位端口，完全没有域名可供规则匹配；一旦这些海量非中国大陆 IP 的 Peer 连接被 GeoIP 规则误判为“海外流量”，成千上万条 UDP/TCP 并发流会瞬间灌进你的机场节点，轻则把路由器 `nf_conntrack` 连接跟踪表撑爆导致全屋断网、30 分钟刷完一个月机场流量，重则直接触发机场自动化审计系统判定为 BT 滥用而封停账号。
3. <strong>NAS 本身偶尔需要刮削海报（TMDB/TVDB）或拉取 Docker 镜像怎么办？</strong> 绝不要因此取消 NAS 的透明代理绕过！正确做法是让 NAS 主机整体绕过网关透明代理，仅在 NAS 内部的媒体刮削器（如 Emby/Jellyfin/MoviePilot）或 Docker 守护进程设置里，单独填入软路由暴露的局域网 HTTP 代理地址（如 `http://192.168.1.2:7890`），实现“下载 100% 走物理宽带直连、刮削精准走代理”的完美隔离。

### 软路由内核调优与长期无人值守稳定化检查

许多家庭软路由刚装好前三天极快，连续运行两周后却开始出现网页偶发转圈、SSH 响应迟缓或后台自动掉线。针对长期 7×24 小时无人值守运行的 OpenWrt 设备，建议一并落实以下四项底层稳定性调优：

- <strong>调高连接跟踪表上限（`nf_conntrack_max`）：</strong> 当家庭设备数量超过 30 台（含大量智能家居传感器、手机与电脑）时，OpenWrt 默认的 16384 连接跟踪上限在晚高峰极易打满，引发新连接被内核静默丢弃。对于 1GB 以上内存的 R4S/R5S 与 x86 软路由，可在 `/etc/sysctl.conf` 中将 `net.netfilter.nf_conntrack_max` 适度上调至 `65536` 或 `131072`，并执行 `sysctl -p` 生效。
- <strong>核查 Overlay 剩余磁盘空间，防止日志写爆闪存：</strong> OpenClash 或 Mihomo 若长期开启 `debug` 级别调试日志且未配置日志轮转，几天就能把小型闪存写满，导致配置文件无法保存、重启后配置丢失。日常务必将日志等级设为 `warning` 或 `error`，并定期用 `df -h` 检查 `/overlay` 可用空间保持在 20% 以上。
- <strong>给定时自动更新留足间隔与失败回滚保护：</strong> 路由器端切忌把订阅更新周期设成每 1 小时拉一次，推荐设为每 24 小时凌晨低峰期（例如凌晨 04:30）更新一次，并开启订阅校验保护——万一机场后台临时返回空文件或 502 错误页，插件能够拒绝覆盖旧配置并继续沿用本地健康缓存，不至于睡醒发现全家断网。
- <strong>慎用“每天凌晨自动重启路由器”的粗暴偏方：</strong> 健康的 OpenWrt + Mihomo/sing-box 软路由连续运行数月无需重启。靠每天定时重启掩盖内存泄漏只会让 NAS、家庭监控和夜间下载任务反复中断；如果设备每两天就必须重启才能恢复网速，应优先排查规则集是否过肥、温度是否过热降频或 BT 流量是否漏进了代理链。
- <strong>PVE 虚拟机运行 OpenWrt 旁路由的性能与稳定性要点：</strong> 许多使用 Intel N100 或 J4125 小主机的玩家选择在 Proxmox VE（PVE）里把 OpenWrt 跑成一台轻量虚拟机。配置虚拟机网卡时优先选择 <strong>VirtIO（半虚拟化）</strong> 并在 PVE 宿主机网卡和虚拟机均确认开启多队列，内存给足 512MB 至 1GB、CPU 类型选 `host` 以完整透传 AES-NI 加密指令集，同时千万不要忘记关闭宿主机网桥的某些校验和卸载（tx checksum offload）以免出现局域网 TCP 吞吐异常偏低。此外，若家里宽带运营商每 48 小时强制重拨导致 IPv6 PD 前缀变更，建议在 OpenWrt 定时维护脚本中留意接口重载是否触发代理核心正常重绑端口，确保长时间无人值守运行依旧稳如磐石。

## Linux 桌面端与无头服务器（Headless）守护进程部署全指南

对于每天在 Ubuntu、Debian、Arch Linux、Fedora 或远程 Linux 开发机上写代码的工程师来说，Linux 平台的代理部署分为“带图形界面的工作站”与“纯命令行的无头服务器”两条清晰路径。

### Linux 桌面工作站（Ubuntu / Arch / Fedora）GUI 选型

- <strong>首选标准 Clash/Mihomo 生态：</strong> [Clash Verge Rev](/clients/clash-verge-rev/)（提供 `.deb`、`.rpm` 与 `AppImage` 官方构建，内置服务模式与一键 TUN 虚拟网卡，在 Wayland/X11 托盘兼容性上经过大量打磨）、[Clash Nyanpasu](/clients/clash-nyanpasu/)（偏向高阶覆写与多核管理）、[Clash Party](/clients/clash-party/)（原 Mihomo Party 更名而来，Linux 安装包按发行版核对官方发布页）以及 [FlClash](/clients/flclash/)（核验迁移后仓库 `concord-net/FlClash` 签名）。
- <strong>首选多协议 / sing-box 生态：</strong> [v2rayN](/clients/v2rayn/)（跨平台重构版已覆盖 Linux）、[sing-box for Desktop](/clients/sing-box-desktop/)（官方图形客户端，与命令行二进制核心注意区分）、[Hiddify](/clients/hiddify/)、[Karing](/clients/karing/) 与 [Clash Mi](/clients/clash-mi/)。

### 无头服务器（Headless Linux）：v2rayA Web UI 与原生 systemd 守护进程

在没有安装 GNOME/KDE 桌面的 Linux 服务器、WSL2、树莓派或局域网开发机上，你有两种主流部署范式：

#### 方案一：需要浏览器可视化控制面板 → 部署 v2rayA
[v2rayA](/clients/v2raya/) 是专为 Linux 主机与轻网关设计的 Web 客户端（基于 Xray 系核心，亦覆盖多平台），启动后默认在局域网或本机 `2017` 端口提供直观的网页管理后台，支持直接导入订阅、图形化测速与一键开启透明代理。部署在公网或公司局域网主机时，<strong>切记通过防火墙或反向代理限制 `2017` 端口的访问来源</strong>，仅允许 `127.0.0.1` 或受信内网段访问，防止管理后台暴露导致代理被他人盗用。

#### 方案二：生产级极简运维 → Mihomo / sing-box 二进制 + systemd 守护进程
追求零多余依赖、可纳入 Ansible/Shell 自动化脚本的工程师，直接从官方 GitHub Releases 下载对应架构（`amd64` 或 `arm64`）的 Mihomo 或 sing-box 单文件二进制，放到 `/usr/local/bin/mihomo`，配置文件与 `.mrs` 规则存放在 `/etc/mihomo/`，再通过下方最小权限 `systemd` 服务单元实现开机自启与崩溃自动拉起：

```ini
# /etc/systemd/system/mihomo.service
[Unit]
Description=Mihomo Proxy Core Daemon
Documentation=https://wiki.metacubex.one/
After=network-online.target nss-lookup.target
Wants=network-online.target

[Service]
Type=simple
User=mihomo
Group=mihomo
# 仅授予创建 TUN 网卡与绑定低端口所需的最小 Linux Capabilities，避免直接裸跑 root
AmbientCapabilities=CAP_NET_ADMIN CAP_NET_BIND_SERVICE CAP_NET_RAW
CapabilityBoundingSet=CAP_NET_ADMIN CAP_NET_BIND_SERVICE CAP_NET_RAW
ExecStart=/usr/local/bin/mihomo -d /etc/mihomo
ExecReload=/bin/kill -HUP $MAINPID
Restart=on-failure
RestartSec=5s
LimitNOFILE=1048576

[Install]
WantedBy=multi-user.target
```

配置要点提醒：
1. 如果你希望在无头服务器上启用 `tun` 虚拟网卡接管全局命令行出站流量，确保系统已加载 `tun` 内核模块（`ls /dev/net/tun` 存在）且配置中开启 `auto-route: true` 与 `auto-detect-interface: true`；但若该服务器同时对外提供 SSH、Nginx 或业务接口，务必将回环、内网管理网段与 SSH 来源网段做路由排除，或者<strong>在生产服务器上尽量关闭全局 TUN，改用下章介绍的按工具显式代理端口</strong>，避免误劫持服务器入站回包把自己锁在 SSH 门外。
2. 如需可视化切换节点和查看连接日志，可在 `/etc/mihomo/config.yaml` 中设置 `external-controller: 127.0.0.1:9090` 与强随机 `secret`，日常通过 SSH 本地端口转发（`ssh -L 9090:127.0.0.1:9090 user@server`）安全连接 Metacubexd 或 Yacd 网页控制台，绝不把 `0.0.0.0:9090` 无密码裸露到公网。
3. <strong>sing-box 无头守护进程与 WSL2 开发者特别提醒：</strong> 若在无头 Linux 上使用官方 `sing-box` 二进制，其 `systemd` 托管逻辑完全一致（执行命令改为 `/usr/local/bin/sing-box run -c /etc/sing-box/config.json`），且官方 APT/RPM 仓库与发布页均提供预打包的 `systemd` 服务脚本，启动前可用 `sing-box check -c /etc/sing-box/config.json` 做严格 JSON 语法预检。对于 Windows 下使用 <strong>WSL2（Ubuntu/Debian 子系统）</strong>的开发者，若采用默认的 NAT 网络模式，WSL2 内部无法直接通过 `127.0.0.1` 访问宿主机代理；推荐在 Windows 侧用户目录 `%USERPROFILE%\.wslconfig` 中启用 `networkingMode=mirrored`（镜像网络模式）与 `autoProxy=true`，即可让 WSL2 像原生 Linux 一样直接无缝复用 Windows 宿主机的 Clash Verge Rev / Mihomo 隧道与本机端口，彻底告别每次重启电脑都要手动提取宿主机虚拟网卡 IP 的繁琐操作。

## Linux 开发与容器环境代理接管：Shell、APT、Git、SSH 与 Docker 完整配置

Linux 环境下最经典的困惑是：“浏览器能打开 GitHub，为什么终端里 `curl`、`apt update`、`git clone` 和 `docker pull` 全部超时？”原因非常简单——绝大多数 Linux 命令行与系统守护进程压根不会去读取桌面环境的“系统代理”设置。在没有开启内核级 TUN 虚拟网卡、或生产服务器刻意只保留本机 `http://127.0.0.1:7890` 混合端口的场景下，按以下四份标准配置即可精准打通全部开发链路。

### 1. Shell 终端按需开关与 `no_proxy` 防自环规范

在 `~/.bashrc` 或 `~/.zshrc` 中加入轻量函数，随时一键开启或关闭当前终端的代理环境变量，并严格定义 `no_proxy` 防止本机微服务与局域网请求误进代理：

```bash
proxy_on() {
  export http_proxy="http://127.0.0.1:7890"
  export https_proxy="http://127.0.0.1:7890"
  export all_proxy="socks5h://127.0.0.1:7890"
  export HTTP_PROXY="$http_proxy"
  export HTTPS_PROXY="$https_proxy"
  export ALL_PROXY="$all_proxy"
  export no_proxy="localhost,127.0.0.1,::1,10.0.0.0/8,172.16.0.0/12,192.168.0.0/16,.local"
  export NO_PROXY="$no_proxy"
}

proxy_off() {
  unset http_proxy https_proxy all_proxy HTTP_PROXY HTTPS_PROXY ALL_PROXY no_proxy NO_PROXY
}
```

注意两点工程细节：第一，`all_proxy` 使用 `socks5h://`（带 `h`）而非 `socks5://`，确保 DNS 解析也通过代理解析，避免本地污染；第二，同时导出大小写变量，因为 `curl`、`git`、`pip`、`Go` 与部分 Python 库对大小写环境变量的读取优先级并不一致。

### 2. APT 软件包管理器独立代理（Debian / Ubuntu）

`sudo apt update` 默认会剥离普通用户的环境变量。正确做法是创建独立的 APT 代理配置文件 `/etc/apt/apt.conf.d/99proxy`，或者仅在需要时通过命令行临时传参：

```text
# /etc/apt/apt.conf.d/99proxy
Acquire::http::Proxy "http://127.0.0.1:7890/";
Acquire::https::Proxy "http://127.0.0.1:7890/";
```

提示：如果系统中大部分软件源已切为清华大学或阿里云国内镜像站，仅对个别海外源（如 Docker 官方源、NodeSource 或第三方 GPG Key）需要走代理，可以按域名精准配置 `Acquire::http::Proxy::download.docker.com "http://127.0.0.1:7890/";`，避免国内镜像下载白白绕路。

### 3. Docker 引擎拉取镜像（dockerd）与容器内部代理区分

新手配置 Docker 代理最常犯的错误，是分不清“宿主机 `docker pull` 拉镜像”和“容器里面跑的程序出网”是两套完全独立的配置：

- <strong>宿主机 `docker pull` 走代理（配置 systemd drop-in）：</strong> 创建 `/etc/systemd/system/docker.service.d/http-proxy.conf`：

```ini
[Service]
Environment="HTTP_PROXY=http://127.0.0.1:7890"
Environment="HTTPS_PROXY=http://127.0.0.1:7890"
Environment="NO_PROXY=localhost,127.0.0.1,10.0.0.0/8,172.16.0.0/12,192.168.0.0/16,docker.internal"
```

保存后执行 `sudo systemctl daemon-reload && sudo systemctl restart docker` 即可生效。
- <strong>容器内部默认网络走代理：</strong> 容器内部的 `127.0.0.1` 指的是容器自己而非宿主机！若要让构建阶段（`docker build`）或运行态容器借用宿主机代理，需在代理客户端开启允许局域网监听（或仅监听 `docker0` 网桥 IP 如 `172.17.0.1:7890`），并在 `~/.docker/config.json` 的 `proxies.default` 字段中填写 `http://172.17.0.1:7890` 与对应的 `noProxy` 网段。

### 4. Git HTTPS 与 SSH（端口 22）代理配置

- <strong>Git HTTPS 仅针对 GitHub 走代理（不影响公司内网 GitLab）：</strong>
  `git config --global http.https://github.com.proxy http://127.0.0.1:7890`
- <strong>Git SSH 通过 SOCKS5 穿透（解决 `ssh: connect to host github.com port 22: Connection timed out`）：</strong> 在 `~/.ssh/config` 中添加：

```text
Host github.com
  HostName ssh.github.com
  Port 443
  User git
  ProxyCommand nc -X 5 -x 127.0.0.1:7890 %h %p
```

结合 `ssh.github.com` 的 443 端口与 `nc`（或 `socat`）SOCKS5 代理指令，即便身处封禁 22 端口的严苛公司内网也能流畅推拉代码。

### 5. 语言包管理器与构建链路协同避坑（npm / pip / Go / Rust）

在 Linux 工作站与 CI 构建机上，把所有构建依赖全部硬塞进代理并非最佳实践，更聪明的工程做法是“国内高频开源包走高速国内镜像、海外私有仓库与 AI/模型文件精准走代理”：

- <strong>Python（`pip` / `uv` / HuggingFace）：</strong> `pip` 与新一代极速包管理器 `uv` 均原生遵循 `HTTP_PROXY`/`HTTPS_PROXY` 环境变量；下载 HuggingFace 权重或调用 OpenAI/Anthropic/Gemini SDK 时，保持终端 `proxy_on` 或启用 TUN 模式即可无缝拉取。需要注意的是，若终端同时设置了 `socks5h://`，旧版 Python `requests` 库必须安装 `PySocks`（`pip install pysocks`）否则会报 `Missing dependencies for SOCKS support`，因此日常在环境变量中显式配好 `http_proxy` 与 `https_proxy` 往往比只配 `all_proxy` 更省心。
- <strong>Node.js（`npm` / `pnpm` / `yarn`）与 Go / Rust 工具链：</strong> Node.js 20+ 原生 `fetch` 与 `pnpm` 在部分版本中不会默认继承系统代理，必要时通过 `npm config set proxy http://127.0.0.1:7890` 或配合桌面端 TUN 虚拟网卡一次性解决；Go 开发中日常模块可设置 `GOPROXY=https://goproxy.cn,direct`，遇到私有 Git 仓库再由 `GOPRIVATE` 走 Git 代理通道，既省机场流量又能把依赖拉取速度拉满。

## 软路由与 Linux 机场订阅兼容核查与稳定排障清单

在 OpenWrt 软路由和 Linux 无头服务器上，你完全没有机会运行机场官方打包的 Windows/macOS 闭源专属客户端。因此，<strong>是否真正开放标准 Clash/Mihomo YAML 或 sing-box 第三方通用订阅，是软路由用户选购机场时不可妥协的一票否决线</strong>。

### 软路由机场选型前置核查清单

1. <strong>剔除纯专属客户端绑定品牌：</strong> 核对本站全站品牌数据库可知，[飞猫云](/brands/flycat/)（不默认兼容 Clash）、[隐形人](/brands/invisible/)（专属客户端，不提供订阅链接）、[灵猫网络](/brands/civetnet/)（专属客户端，无订阅链接）以及 [快狸](/brands/kuaili/)（月付不支持 Clash/Shadowrocket 第三方订阅）均无法直接部署在 OpenClash、Nikki 或 HomeProxy 中，家庭软路由用户下单前必须避开。
2. <strong>关注并发设备限制与节点协议透明度：</strong> 虽然透明代理让全屋设备共用软路由出口，但机场审计端仍可能通过连接特征、并发 IP 或多端叠加识别异常；选择明确标称不限设备数量、协议清晰（VLESS/SS/AnyTLS 等现代 Mihomo 原生协议）且支持多周期灵活搭配的服务商，家庭长期维护更踏实。
3. <strong>预留双订阅自动容灾架构：</strong> 软路由是全屋网络枢纽，一旦主力月付机场遭遇线路割接或域名波动，全家电视和电脑都会受影响。强烈建议在 OpenClash 或 Nikki 中配置 `proxy-providers` 故障转移组，将一套高性价比月付主力与一套不限时一次性备用流量包绑定在同一个软路由上，实现毫秒级自动切换。

> <strong>商业合作透明披露与软路由兼容参考：</strong> 在本站资料库已核验的开放第三方订阅服务商中，商业主推品牌 <strong>[光速云](/brands/guangsuyun/)</strong>（资料记载自 2020 年运营）明确支持 <strong>Clash 与 Shadowrocket 第三方订阅导入</strong>，协议覆盖 VLESS（2026-08-19 实测亦涵盖 Shadowsocks、VLESS 与 AnyTLS），资料标称 IEPL/IPLC 与企业级内网专线架构、覆盖香港/台湾/日本/新加坡/美国等多地区节点且<strong>不限设备数量</strong>。其套餐梯度包含 <strong>25 元/月 168GB/月</strong>的极速版、<strong>99 元/年 69GB/月</strong>的轻量版（折合 8.25 元/月，年付一次性结算）以及适合做软路由双活备份池的 <strong>147 元一次性 247GB 总流量</strong>档位（优惠码资料为 `AMM`，具体在售条件与活动规则以官方实时页面为准）。由于其开放标准 Clash 订阅，可直接导入 OpenClash（Meta 内核）、Nikki 及 Linux 端 Mihomo 守护进程；本站一贯建议先通过低门槛月付在本地宽带与目标路由器固件上完成 7–14 天实测后再做长期续费规划。

### OpenWrt 与 Linux 透明代理高频故障速查表

| 典型故障症状 | 高概率工程根因 | 快速定位命令与根治方案 |
| :--- | :--- | :--- |
| OpenClash 启动卡死，日志提示内核缺失或架构不匹配 | 固件未下载 Meta 内核，或下载了错误 CPU 架构（如把 `amd64` 装进 `arm64` R4S） | SSH 运行 `uname -m` 确认架构（`aarch64` 选 `arm64`，`x86_64` 选 `amd64`），在插件设置中下载对应 Meta 内核并赋予可执行权限 |
| 软路由开启透明代理后，全屋既打不开海外也打不开国内网页 | `dnsmasq` 与代理核心争抢 53 端口，或旁路由防火墙未开启 LAN 动态伪装 | 检查 OpenWrt 日志 `logread | grep -E "clash|nikki|dnsmasq"`；确认代理 DNS 监听非冲突端口（如 7874）由 `dnsmasq` 转发，或由代理接管 53 端口并停用冗余监听 |
| OpenWrt 更新机场订阅持续失败或 TLS 报错 | 路由器断电重启后无硬件时钟（RTC），系统时间退回出厂年份导致证书全失效 | SSH 执行 `date` 检查当前系统时间；若年份错误，先直连同步 NTP（`ntpd -n -q -p ntp.aliyun.com`），再重新拉取订阅 |
| Linux Ubuntu 启用本地 Mihomo DNS 时报错 `address already in use :53` | 系统自带 `systemd-resolved` 默认占用了 `127.0.0.53:53` | 若仅做桌面或单机代理，把 Mihomo DNS 改为非 53 端口（如 `127.0.0.1:1053`）；若确需接管全局 53 端口，修改 `/etc/systemd/resolved.conf` 关闭 `DNSStubListener` |
| 游戏主机在软路由下依旧显示 NAT Type D 或语音频繁中断 | 路由器使用了纯 TCP Redirect 模式、未开启 FullCone NAT 或所选节点禁用 UDP | 切换为 TProxy 或 TUN 模式；安装并开启 `kmod-nft-fullcone`；更换明确支持 UDP 转发的低延迟近岸专线节点 |
| 刷机或更新插件后 CPU 长期 100%、网页管理界面极其卡顿 | 在小内存硬路由上加载了超大规模明文去广告列表或误让 NAS BT 流量进入代理 | 立即在访问控制中排除 NAS 与下载机 IP；将明文规则替换为精简 `.mrs`/`.srs` 二进制规则集，关闭非必要的实时连接全量日志记录 |

延伸实战专题与配套指南：
- OpenWrt 进阶拆解：[OpenWrt OpenClash / Nikki 透明代理实操教程](/guides/router-openwrt-proxy/)
- 订阅与本地覆写实战：[Clash / Mihomo 订阅导入、更新与配置管理实操教程](/guides/clash-subscription/)
- 内核与协议底层原理：[Mihomo 与 sing-box 双内核深度对比](/knowledge/mihomo-vs-singbox/) ｜ [UDP 转发与全锥形 NAT 游戏联机指南](/knowledge/udp-fullcone-gaming/)
- 多终端协同覆盖：[Android 与 iOS 手机代理客户端指南](/clients/platform-mobile/) ｜ [DNS 泄漏与 TUN 排障手册](/troubleshooting/dns-tun/)
