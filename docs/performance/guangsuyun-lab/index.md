---
title: 光速云三网 2Gbps 测速与 70 节点 AI/流媒体实测实录
seoTitle: 光速云测速与解锁实测图全解析：电信/移动/联通三网、OpenAI、Gemini与Netflix
description: 深度解读光速云6张原始实测截图（2026-08-11与2026-08-19）：逐项对比长沙电信、广西移动、河北联通2Gbps 62节点Shadowsocks延迟与吞吐、珠海联通9Gbps 70节点VLESS单线程500.78MB峰值与FullCone UDP，如实披露Gemini美日港台失败、香港OpenAI仅APP、新加坡台湾VLESS YouTube送中与德国01/美国02异常节点，并附生产级Clash分流配置模板。
schemaType: TechArticle
categoryLabel: 性能实录 · 光速云专项
dataStatus: 6张原始实测截图
reviewedAt: '2026-12-17'
datePublished: '2026-12-17'
dateModified: '2026-12-17'
sourceRef: 2026-08-11 及 2026-08-19 原始实测截图（6张原件）
breadcrumbLabel: 光速云三网与解锁实录
faqItems:
  - q: 光速云在电信、移动、联通三网 2Gbps 同批次测速中表现有何差异？
    a: 在 2026-08-19 62 节点 6 线程同源实测中，广西移动吞吐最均衡靠前（新加坡01 平均 53.12MB、日本01 平均 52.89MB、香港专线19 平均 52.04MB）；长沙电信近端物理延迟最优（香港专线04 TLS RTT 20ms、HTTPS 延迟 81ms、日本09 平均 49.38MB）；河北联通整体吞吐略低于电信与移动（新加坡01 平均 41.85MB、台湾03 37.49MB、香港专线07 35.93MB），且大量港台日新节点 HTTPS 延迟跃升至 1000ms 以上。
  - q: 光速云 62 节点与 70 节点检测中，AI 与流媒体解锁最需要留意哪些短板？
    a: 主要有四项实测短板：第一，Google Gemini 在 62 节点截图中仅新加坡、土耳其与马来西亚通过，美国、日本、香港与台湾全线失败；第二，香港专线 OpenAI 在 62 节点图明确标注仅 APP（HK）；第三，70 节点 VLESS 图中新加坡 01 至 10 全部节点与台湾 9 个节点的 YouTube 显示送中（CN）；第四，台湾及英法德土泰节点在 62 节点图中显示 Disney+ 失败。
  - q: 为什么光速云 62 节点图里德国01 在电信和移动只有几十 KB，在河北联通却有 10.98MB？
    a: 这正说明跨境代理节点故障高度依赖“国内接入运营商入口”与“境外落地回程路由”的双向耦合。长沙电信与广西移动当日经由对应入口对接德国01 时发生极端拥塞或限速（分别仅 4.32KB 与 43.08KB），而河北联通当日路由并未命中同一故障段，因此录得平均 10.98MB、峰值 17.60MB。
  - q: 光速云 9Gbps VLESS 单线程测速峰值 500.78MB 是不是代表我家里宽带也能跑到 500MB/s？
    a: 不是。该截图测试端位于珠海联通 9Gbps 机房，测试的是单条 VLESS 连接在超高带宽环境下的服务器吞吐潜力（香港10 平均 424.21MB、香港18 峰值 500.78MB、美国05 平均 358.19MB）。个人家用宽带实际速率永远受限于自家签约带宽、家用路由器转发能力与晚高峰公网拥堵，该图证明的是主力节点单流抗丢包与带宽余量充足，而非用户保底速率。
  - q: 为什么光速云 VLESS 截图多数显示 FullCone UDP，而 Shadowsocks 截图多数显示 Unknown？
    a: 这反映出不同协议订阅分组的底层转发与 NAT 策略差异。在 2026-08-19 珠海联通 9Gbps VLESS 截图中，展示的 60 个节点绝大多数测出 FullCone 全锥形 NAT（仅日本06、日本10、台湾09 为 Unknown，台湾02 为 RestrictedCone）；而在 62 节点与 08-11 批次的 Shadowsocks 截图中，亚太美主力节点均显示 Unknown，仅英法德土泰小众节点为 FullCone。游戏与语音通话用户建议优先使用支持 VLESS 的订阅分组。
  - q: 光速云 70 节点流媒体检测图末尾 10 个 AnyTLS 电信节点为什么出现大量 N/A？
    a: 末尾 61 至 70 号节点标注为电信-香港、电信-台湾、电信-日本、电信-新加坡与电信-美国，采用 AnyTLS 协议，面向电信接入方向优化。但该张检测图运行在珠海联通 9Gbps 单线程测试端下，跨网对接电信专用分组时出现大量探测超时或连接受限，从而在表内记录为 N/A 或部分请求失败。电信宽带用户应结合本地实测核验该分组表现。
  - q: 光速云 62 节点截图中记录的 AS32167、AS401243、AS138415 和 AS398993 是住宅 IP 吗？
    a: 不是。原图 IPtype 列明确标注它们全部属于商宽/机房 IP：香港专线为 HK-LSHIY-USER-CONTENT-AS32167（风险分 MEDIUM 30），日本与新加坡为 US-KOMI-NET-AS401243（日本 LOW 9、新加坡 MEDIUM 30），美国为 US-Yancy-AS138415（LOW 1），台湾为 TW-Peg Tech-AS398993（MEDIUM 30）。只要风控分值低或配合落地解锁分流，机房 IP 同样能解锁主流流媒体与 OpenAI，但不适合跨境电商多店铺防关联场景。
  - q: 同样是 AS401243，为什么新加坡节点通过了 Gemini 检测而日本节点失败？
    a: 因为目标平台判定地区可用性并非只看单一 ASN 编号，而是综合考量具体 IPv4/IPv6 子网段的地理定位库归属、历史滥用信誉分值以及地区级风控策略。虽然日本与新加坡节点在截图中同属 US-KOMI-NET-AS401243，但新加坡出口段在当日顺利通过了 Gemini 探测，日本段则遭到拦截，因此使用 Gemini 必须精确绑定新加坡节点组。
  - q: 在 70 节点 VLESS 检测图中，为什么新加坡和台湾节点 YouTube 显示送中（CN），会有什么实际影响？
    a: 送中（CN）意味着 Google 将该出口 IP 段的地理位置误判为中国大陆。实际使用中网页和视频依然可以正常打开播放，但可能出现三类困扰：YouTube 推荐首页偏离目标地区、部分限定非大陆地区的版权视频或直播无法观看，以及已开通 YouTube Premium 的会员账号可能无法在部分设备上正确触发无广告或后台播放权益。解决办法是在 Clash 中把 YouTube 规则组固定指向日本、美国或香港节点。
  - q: 光速云 2026-08-11 的 5Gbps 测速图和 2026-08-19 的五张图有什么关系？
    a: 2026-08-11 截图（14:32:56 CST）属于 16 品牌同日 MAI-TEST-BOT 2.0.0-dev 32 线程珠海联通 5Gbps 基线快照，记录了香港04 平均 75.07MB、香港12 RTT 14ms、美国06 峰值 127.04MB 以及香港02 0B 故障节点；2026-08-19 五图则是针对光速云补充的跨三网 2Gbps 对照与 70 节点 VLESS/AnyTLS 深度解锁单流压测，两者互为纵向历史对照。
  - q: 准备入手光速云之前，如何结合这 6 张实测图选择最划算的起步套餐？
    a: 无论自家宽带是电信、移动还是联通，最稳妥的策略都是先买一个月极速版（25 元/月、168GB/月）完成 3 天晚高峰本地实测，核验所在省份宽带的真实 HTTPS 延迟与目标 AI 可用性；若确认长期月耗低于 69GB 再考虑 99 元/年轻量版（不支持月付、不打折），若仅需第二条应急灾备线路则可选 147 元/247GB 一次性流量包，购买极速版或定制版时可核验新人优惠码 AMM 的实时减免规则。
---

# 光速云三网 2Gbps 测速与 70 节点 AI/流媒体实测实录

## 核心实测摘要与透明声明（Answer-First）

作为 clash梯子王（clashtiziw.homes）全站实测维度最完整的单品牌实验室样本，本专页集中拆解 [光速云](/brands/guangsuyun/) 在 **2026-08-11** 与 **2026-08-19** 两个批次归档的全部 **6 张无裁剪原始实测截图**。与商业推广文案中常见的“全节点满速、AI 全绿”截然不同，我们把实测中展现出的**物理优势**与**真实短板**放在同一张工程台面上逐项核对：

- <strong>三大核心优势实证：</strong> 第一，<strong>近端低延迟与多网均衡吞吐</strong>——2026-08-19 三网 2Gbps 6 线程实测中，广西移动下新加坡01 平均 **53.12MB**、日本01 平均 **52.89MB**、香港专线19 平均 **52.04MB**（TLS RTT `23ms`）；长沙电信下香港专线04 的 TLS RTT 低至 **20ms**（HTTPS 延迟 `81ms`）、日本09 平均 **49.38MB**。第二，<strong>VLESS 单线程爆发力强劲</strong>——珠海联通 9Gbps 单线程（`线程=1`）下，香港10 平均 **424.21MB**（峰值 `479.08MB`）、香港18 峰值冲至 **500.78MB**、美国05 平均 **358.19MB**，且速度柱状图高度平直。第三，<strong>VLESS 集群广泛支持 FullCone UDP</strong>——展示的 60 个 VLESS 节点中绝大多数测出全锥形 NAT，显著优于同品牌 Shadowsocks 订阅分组的 UDP 表现。
- <strong>五大真实短板与异常原值披露：</strong> 第一，<strong>Google Gemini 区域收窄</strong>——62 节点截图中美、日、港、台节点**全线失败**，仅新加坡（SG01–SG10）、土耳其01 与马来西亚01/02 通过。第二，<strong>香港专线 OpenAI 受限</strong>——62 节点 Shadowsocks 图中香港专线全部标注“仅 APP（HK）”，网页端需切至日、新、美节点。第三，<strong>部分 VLESS 节点 YouTube 送中（CN）</strong>——70 节点检测图中新加坡01–10 全部节点与台湾 9 个节点的 YouTube 均显示 `送中(CN)`。第四，<strong>河北联通 HTTPS 延迟显著抬升</strong>——同样 62 节点，河北联通批次下大量港、台、日、新节点的 HTTPS 延迟升至 `1200ms–1879ms` 区间。第五，<strong>单节点故障与低速异常</strong>——包括 08-11 批次香港02 `0B`、08-19 电信/移动批次德国01 仅 `4.32KB / 43.08KB`、08-19 VLESS 单线程美国02 仅 `1.60KB`。

> <strong>商业披露与数据时效边界：</strong> 光速云是本站唯一商业主推品牌，但本实验室所有测试数据严格取自原始截图，零裁剪、零删行、零美化。全部数据仅反映 2026-08-11 与 2026-08-19 特定测试机房与时间点下的真实观测值，不构成全年稳定、永久解锁或个人宽带保底速率承诺。

<DataObservatoryCharts chart="gsy-unlock-matrix" />

## 6 张光速云原始实测截图原件（点击放大核验）

下方画廊完整收录全部 6 张光速云原始截图。建议在阅读下文工程分析时，随时点击任意卡片放大灯箱，逐行对照底部版本参数、ASN 编号、TLS RTT、HTTPS 延迟与右侧速率曲线。

<EvidenceGallery brand-id="guangsuyun" />

<InPageToc title="光速云实测实验室万字拆解目录（点击跳转章节）" />

---

## 一、六张原始实测样本档案与控制变量全景对账

在深入拆解每一个节点数字之前，先把 6 张原始截图的测试时间、工具版本、后端带宽、并发线程与覆盖协议彻底对齐。这一步决定你能否准确区分“哪些数字可以直接横向比较，哪些数字只能纵向观察特征”。

| 样本编号 | 证据 ID | 采集时间 / 批次 | 协议类型 | 测试工具与版本 | 测试后端与并发规格 | 节点规模与核心观测焦点 |
|---:|---|---|---|---|---|---|
| 1 | `ev-guangsuyun-speed-20260811` | `2026-08-11 14:32:56 CST` | Shadowsocks | `MAI-TEST-BOT 2.0.0-dev` | 珠海联通 5Gbps / 32 线程 / Ping 5 次 | 54 节点基线吞吐（耗流 19.4GB / 耗时 381s），含 `HK02 0B` 异常 |
| 2 | `ev-guangsuyun-telecom-20260819` | `2026-08-19`（长沙电信批次） | Shadowsocks | `MiaoKo 4.3.3 (697) / SC-2.3.1` | 长沙电信 @2Gbps / 6 线程 | 62/62 节点三网对照（电信组）+ IP 风险 + ASN + 5 项解锁 |
| 3 | `ev-guangsuyun-cmcc-20260819` | `2026-08-19`（广西移动批次） | Shadowsocks | `MiaoKo 4.3.3 (697) / SC-2.3.1` | 广西移动 @2Gbps / 6 线程 | 62/62 节点三网对照（移动组）+ IP 风险 + ASN + 5 项解锁 |
| 4 | `ev-guangsuyun-unicom-20260819` | `2026-08-19`（河北联通批次） | Shadowsocks | `MiaoKo 4.3.3 (697) / SC-2.3.1` | 河北联通 @2Gbps / 6 线程 | 62/62 节点三网对照（联通组）+ HTTPS 延迟异动观察 |
| 5 | `ev-guangsuyun-vless-unlock-20260819` | `2026-08-19`（珠海联通单线程） | VLESS / AnyTLS | `MiaoKo 4.3.3 (696) / 喵速 4.7.0` | 珠海联通 9Gbps 单线程（`A14-1`） | 70/70 节点（60 VLESS + 10 AnyTLS）10 项流媒体、OpenAI 与 Steam 货币区 |
| 6 | `ev-guangsuyun-vless-speed-20260819` | `2026-08-19`（珠海联通单线程） | VLESS | `MiaoKo 4.3.3 (696) / 喵速 4.7.0` | 珠海联通 9Gbps 单线程（`线程=1`） | 70 节点（图显前 60 条）单流极限下载吞吐 + FullCone UDP + `US02` 异常 |

### 样本控制变量解读与历史文字记录隔离说明

仔细审视上表，可以立刻抓住三条极其关键的实验设计逻辑：
1. <strong>样本 2、3、4 属于严格控制变量的“三网黄金对照组”：</strong> 这三张图使用完全相同的 62 个 Shadowsocks 节点、完全相同的测速工具（`MiaoKo 主端 4.3.3 (697)` 与 `SC-2.3.1`）、完全相同的 `6 线程` 并发设置与完全相同的 `2Gbps` 端口上限，唯一变化的自变量是国内接入运营商与省份（长沙电信、广西移动、河北联通）。这是全站 34 家品牌中唯一具备严格跨三网横向对比价值的一组实测数据。
2. <strong>样本 5、6 构成“新协议单流能力与深度解锁双镜”：</strong> 它们从 Shadowsocks 切换到了光速云的新一代 <strong>VLESS（60 节点）+ AnyTLS（10 节点）</strong> 订阅，并在珠海联通 9Gbps 下刻意把并发压到 <strong>单线程（`线程=1`）</strong>，专门检验单条连接拉取 4K 视频与大文件时的抗丢包极限，以及 10 个主流平台在 VLESS 落地下的真实解锁差异。
3. <strong>为什么不将 2026-10-19 历史文字测速并入本表？</strong> 在品牌清单资料中另有一条 `2026-10-19 非晚高峰文字记录`（香港 22ms/529Mbps、台湾 41ms/114Mbps、新加坡 46ms/387Mbps、日本 57ms/135Mbps、美国 143ms/18Mbps）。由于缺少原始截图、测试后端与异常节点清单，本站严格将其留在品牌资料层作为历史参考，绝不与上述 6 张原件混排。

---

## 二、三网 2Gbps 同批次深度对照：长沙电信 vs 广西移动 vs 河北联通（62 节点 Shadowsocks）

中国大陆用户选购机场最大的痛点之一，是“电信网友说延迟 20ms 飞快，自己家里联通或移动买回来却网页半天打不开”。光速云 2026-08-19 批次的这三张 62 节点同源截图，恰好为我们提供了一次难得的跨三网实证切片。下面先用核心地区代表节点建立横向对照表，再逐网剖析全集群离散度与延迟剪刀差背后的网络工程规律。

### 1. 三网核心地区实测关键指标对照表（62 节点 / 6 线程 / @2Gbps）

| 节点地区与代表编号 | 长沙电信（TLS RTT / HTTPS / 均速 / 峰值） | 广西移动（TLS RTT / HTTPS / 均速 / 峰值） | 河北联通（TLS RTT / HTTPS / 均速 / 峰值） |
|---|---|---|---|
| **香港专线代表节点** | HK04 `20ms / 81ms / 41.77MB / 51.25MB`；HK07 `25ms / 99ms / 42.57MB / 52.16MB` | HK19 `23ms / 91ms / 52.04MB / 56.66MB`；HK16 `29ms / 108ms / 52.01MB / 56.44MB` | HK07 `66ms / 1235ms / 35.93MB / 41.38MB`；HK16 `73ms / 250ms / 35.63MB / 42.19MB` |
| **日本代表节点** | JP09 `71ms / 219ms / 49.38MB / 55.72MB`；JP06 `76ms / 226ms / 46.90MB / 53.53MB` | JP01 `75ms / 226ms / 52.89MB / 57.44MB`；JP10 `78ms / 239ms / 52.53MB / 56.97MB` | JP08 `111ms / 351ms / 34.50MB / 39.03MB`；JP07 `131ms / 1879ms / 32.64MB / 36.25MB` |
| **新加坡代表节点** | SG05 `65ms / 197ms / 42.75MB / 45.75MB`；SG08 `65ms / 196ms / 42.11MB / 45.38MB` | SG01 `65ms / 198ms / 53.12MB / 56.53MB`；SG10 `59ms / 180ms / 52.86MB / 56.12MB` | SG01 `113ms / 349ms / 41.85MB / 49.72MB`；SG06 `111ms / 1372ms / 33.51MB / 42.34MB` |
| **台湾代表节点** | TW02 `122ms / 427ms / 42.67MB / 48.75MB`；TW03 `117ms / 354ms / 39.70MB / 43.00MB` | TW03 `74ms / 234ms / 51.92MB / 56.09MB`；TW05 `80ms / 242ms / 51.25MB / 55.53MB` | TW03 `167ms / 507ms / 37.49MB / 43.25MB`；TW05 `169ms / 1542ms / 32.72MB / 40.72MB` |
| **美国代表节点** | US07 `213ms / 665ms / 34.85MB / 48.34MB`；US05 `213ms / 648ms / 34.59MB / 48.88MB` | US02 `216ms / 667ms / 38.99MB / 52.75MB`；US01 `213ms / 667ms / 37.53MB / 51.00MB` | US01 `544ms / 1099ms / 22.17MB / 30.19MB`；US09 `270ms / 1318ms / 21.99MB / 31.65MB` |
| **土耳其 / 马来西亚** | TR01 `13.76MB` / MY01 `11.88MB` / MY02 `11.10MB` | TR01 `20.41MB` / MY01 `12.00MB` / MY02 `11.49MB` | TR01 `14.11MB` / MY01 `10.96MB` / MY02 `10.43MB` |
| **队尾异常对比** | `德国01` 仅 `4.32KB`（峰值 `11.32KB`） | `德国01` 仅 `43.08KB`（峰值 `199.08KB`） | `德国01` 恢复至 `10.98MB`（峰值 `17.60MB`），队尾变为 `台湾01`（`4.79MB`） |

### 2. 广西移动 @2Gbps：全表吞吐最均衡、曲线最饱和的“全能胜出者”

在多数普通用户的传统印象中，中国移动宽带因为国际出口依赖香港转接或易受 QoS 限制，常常被认为不适合拉跨境节点。但在这组同批次实测中，**广西移动反而是三网里吞吐最饱满、各区域均衡度最高的一张成绩单**：
- <strong>全集群高基线与低方差：</strong> 全表 62 个节点按平均速度降序排列，从第 1 名新加坡01（`53.12MB`）一直到第 54 名香港专线14（`33.09MB`），足足 **54 个亚太与北美主力节点的平均速率全部站稳 33MB 以上**（约合 264Mbps 以上），右侧每秒速度柱状图几乎清一色呈现饱满的矩形实心条，几乎没有剧烈断崖波动。其中美国 10 个节点（US01–US10）全部高度收敛在 `33.62MB–38.99MB` 区间、TLS RTT 稳居 `204ms–221ms`，没有出现任何严重拖后腿的美国离群节点。
- <strong>近端延迟与台湾优化亮眼：</strong> 广西地处华南、距离深港跨境专线入口物理距离极近，香港专线集群 TLS RTT 稳稳压在 `22ms–32ms`、HTTPS 延迟 `86ms–112ms`；更值得注意的是台湾集群（TW01–TW05），在广西移动下的 TLS RTT 仅 `69ms–80ms`、HTTPS 延迟 `214ms–248ms`、均速高达 `46.71MB–51.92MB`，显著优于长沙电信的 `108ms–124ms / 335ms–427ms`，说明移动入口经深港衔接台湾落地的跳数更短、路由更顺畅。
- <strong>同区内部轻度分化提醒：</strong> 尽管整体极其亮眼，细查全表仍可发现 `香港专线13` 在广西移动下掉到了第 56 位（平均 `21.66MB`、峰值 `31.62MB`），明显低于同组领先的 `香港专线19`（`52.04MB`）与 `香港专线16`（`52.01MB`）。这说明 20 个香港专线节点在实时并发负载上存在个体差异，启用客户端的 `url-test` 自动择优非常有意义。

### 3. 长沙电信 @2Gbps：香港专线 20ms 极致响应，亚太低延迟首选

长沙电信这张截图精准展现了优质专线接入电信骨干网后的“跟手度”优势：
- <strong>极速首包响应：</strong> 香港专线04 录得全批最低的 <strong>TLS RTT 20ms / HTTPS 延迟 81ms</strong>，香港专线03、12、18、01、15 等十余条香港节点均稳定在 `22ms–28ms` 与 `86ms–106ms` 区间。对于高频使用 GitHub、Google Docs、Figma、SSH 交互式终端或远程桌面的电信宽带开发者而言，这种 20ms 级低延迟带来的敲击无延迟手感，比单纯的百兆下载峰值重要得多。
- <strong>日本集群领跑吞吐榜首：</strong> 长沙电信前 5 名全部由日本节点包揽（JP09 `49.38MB`、JP06 `46.90MB`、JP05 `46.06MB`、JP10 `43.61MB`、JP04 `43.54MB`），TLS RTT 高度收敛在 `71ms–78ms`（仅 JP01 略升至 `86ms`），体现出电信入口对接日本专线落地的高度一致性。
- <strong>全区域一致性极高，仅个别节点掉队：</strong> 长沙电信中香港 20 节点除 HK13（`36.87MB`）与 HK18（`35.35MB`）略缓外，其余 18 个全部紧贴 `38.31MB–42.57MB` 窄带；美国 10 个节点全部落在 `29.81MB–34.85MB` 与 `205ms–219ms` 区间。唯一的两个明显短板是 `台湾01`（跌至 `15.42MB`、曲线尾段断流）以及队尾 `德国01`（`4.32KB`）。

### 4. 河北联通 @2Gbps：深度解剖“TLS RTT 尚可，HTTPS 延迟破千”的工程真相

河北联通这张截图是整组三网对照中最具警示意义与技术含金量的一张。如果只扫一眼平均速度列，新加坡01 仍有 `41.85MB`、台湾03 有 `37.49MB`、香港专线07 有 `35.93MB`，看似只是比华南电信移动低了 20% 至 30%。但当你把目光左移到第三、四列（`TLS RTT` 与 `HTTPS 延迟`），会立刻发现一个惊人的剪刀差：

- <strong>现象还原：</strong> 在河北联通下，香港专线07 的 TLS RTT 是 `66ms`（考虑到河北跨省南下华南入口的物理距离，这完全合理），但紧挨着的 HTTPS 延迟却飙升到了 <strong>`1235ms`</strong>；同样地，香港专线20 为 `82ms / 1306ms`、香港专线04 为 `100ms / 1347ms`、香港专线11 为 `84ms / 1293ms`、台湾05 为 `169ms / 1542ms`、日本07 为 `131ms / 1879ms`、新加坡09 为 `113ms / 1432ms`；与此同时，同批次里却又有少数节点保持轻快响应——比如香港专线16 为 `73ms / 250ms`、香港专线18 为 `62ms / 210ms`、香港专线05 为 `74ms / 248ms`、香港专线17 为 `75ms / 256ms`、新加坡01 为 `113ms / 349ms`、日本08 为 `111ms / 351ms`。
- <strong>为什么不能只看 TLS RTT 选节点？</strong> 很多旧版客户端的“测延迟”只测 TCP 握手或简单 Ping，放在河北联通这张图里就会把 `HK07（66ms）` 判成比 `HK16（73ms）` 更优的节点，结果用户实际用浏览器点开一个网页，HK07 要白等 1.2 秒才出首包，而 HK16 只需 0.25 秒！这背后的工程机理在于：北方联通跨省南下华南中转入口时，不同入口 IP 段在骨干网侧的队列深度与轻度丢包率不同，一旦 TLS 握手后的第一个 HTTP 请求包丢包触发 TCP `1000ms` 初始重传超时（RTO），HTTPS 延迟就会瞬间从 `250ms` 跳变到 `1250ms–1350ms`。另外，河北联通下美国集群也出现明显跨网分化——美国01 与美国07 的 TLS RTT 飙至 `544ms` 与 `580ms`，且美国 10 个节点均速回落至 `9.36MB–22.17MB`。
- <strong>给北方联通用户的实操启示：</strong> 河北及北方联通宽带用户使用光速云时，**切忌盲目按名称随便选一个香港节点就固定不动**，而必须在客户端中把测速链接设为真实 HTTPS 204 端点（`https://www.gstatic.com/generate_204`），主动淘汰响应破千毫秒的编号，锁定类似 HK18、HK05、HK16、HK17、SG01、JP08 这类本地实测低响应节点，或切换到下文实测的 VLESS 协议订阅复测。

### 5. 德国01 三网反差现象：为什么单点故障不能一概而论？

观察三张图的最底端，会发现一个极具教学价值的反差：`德国01` 在长沙电信仅 `4.32KB`（峰值 `11.32KB`），在广西移动仅 `43.08KB`（峰值 `199.08KB`），几乎处于不可用状态；但切换到河北联通时，`德国01` 反而跳到了第 56 位，录得平均 <strong>`10.98MB`（峰值 `17.60MB`）</strong>，甚至比法国01、马来西亚01/02 和台湾01（`4.79MB`）还快！这一现象再次印证了跨国网络的一个底层常识：节点性能不是一个固定常数，而是 `本地运营商 × 国内中转入口 × 跨境专线 × 境外落地机` 四段乘积的结果。任何一段出现临时路由黑洞或限速，都只影响命中该路径的用户群。

---

## 三、70 节点 VLESS 与 AnyTLS 深度流媒体与 AI 解锁矩阵逐区复盘

在 2026-08-19 批次中，除了三网 62 节点 Shadowsocks 附带的 5 项核心解锁（Disney+、Netflix、YouTube、OpenAI、Gemini），还专门留存了一张 **70/70 节点 `test - 基础流媒体` 深度专项图**（`ev-guangsuyun-vless-unlock-20260819`，包含 60 个 VLESS 节点与 10 个 AnyTLS 电信节点），一口气探测了 **10 项海外平台与区域货币属性**。把两套体系（Shadowsocks 62 节点 vs VLESS/AnyTLS 70 节点）交叉对照，你会发现很多单看一张图根本看不出的“隐藏陷阱”。

### 1. 跨协议十项平台实测结果全景汇总表

| 节点地区与协议分组 | YouTube | Netflix | Disney+ | Bilibili 港澳台 | TikTok | DAZN | JP Abema | 巴哈姆特动画疯 | OpenAI | Gemini（62 节点图） | Steam 货币区 |
|---|---|---|---|---|---|---|---|---|---|---|---|
| <strong>日本 JP01–10（VLESS）</strong> | 全解锁（JP） | 8 解锁（JP），JP01/07 N/A | 9 解锁（JP），JP05 N/A | 9 解锁，JP04 N/A | 5 解锁（JP） / 5 失败 | 全解锁（JP） | JP02–10 失败，JP01 N/A | 全解锁 | 9 解锁（JP），JP03 N/A | 全失败（62 节点图） | JPY |
| <strong>新加坡 SG01–10（VLESS）</strong> | <strong>全部 10 个送中（CN）</strong> | 全解锁（SG） | 全解锁（US） | 全解锁 | 7 解锁（SG） / 3 失败 | 全解锁（SG） | 全本土解锁（JP） | 全解锁 | 9 解锁（SG），SG07 N/A | <strong>主力全解锁（SG）</strong> | SGD |
| <strong>美国 US01–10（VLESS）</strong> | 全解锁（US） | 全解锁（US） | 全解锁（US） | 全解锁 | 全解锁（US） | 9 解锁（TW），US05 待解锁 | 全本土解锁（JP） | 全解锁 | 全解锁（US） | 全失败（62 节点图） | USD |
| <strong>台湾 TW01–10（VLESS）</strong> | <strong>9 个送中（CN），TW07 N/A</strong> | 全解锁（GB） | 全解锁（GB）（62 图失败） | 全解锁 | 5 解锁（GB） / 5 失败 | 全解锁（GB） | 全本土解锁（JP） | 9 解锁，TW10 失败 | 全解锁（TW） | 全失败（62 节点图） | GBP |
| <strong>香港 HK01–20（VLESS）</strong> | 19 解锁（HK），HK19 N/A | 19 解锁（HK），HK18 N/A | 19 解锁（HK），HK18 N/A | 19 解锁，HK18 N/A | 混合（ALISG 或失败） | 19 解锁（HK），HK18 N/A | 多数本土解锁（JP） | 19 解锁，HK20 失败 | 多为 US/JP（62 图仅 APP） | 全失败（62 节点图） | HKD |
| <strong>电信-* 10 节点（AnyTLS）</strong> | 多为 N/A，4 个送中（CN） | 大部 N/A，4 个解锁 | 全部 N/A | 4 个解锁，其余 N/A | 多为失败或 N/A | 多为 N/A，2 个解锁 | 混合（失败/本土/N/A） | 7 解锁，3 请求失败 | 全部 N/A | 未出现在 62 节点图 | 6 个显币种，4 个 N/A |

### 2. AI 工具专项复盘：ChatGPT、Claude 与 Google Gemini 避坑铁律

对于 2026–2027 年把机场作为生产力刚需的开发者与职场人而言，AI 工具能否顺畅访问权重最高。从上面两套实测图交叉核验，结论极为清晰：
- <strong>OpenAI / ChatGPT：</strong> 表现最为稳健的是 <strong>美国（US01–10）</strong>、<strong>日本（JP01–10）</strong> 与 <strong>新加坡（SG01–10）</strong>。在 62 节点 Shadowsocks 与 70 节点 VLESS 两套截图中，这三个地区绝大多数节点均原生或稳定解锁对应区域（US / JP / SG）。**必须重点避开的坑是香港专线**——在 62 节点 Shadowsocks 图中，全部 20 个香港专线节点 OpenAI 均明确标为 <strong>“仅 APP（HK）”</strong>（即手机端 App 可能绕过，但电脑浏览器访问 `chatgpt.com` 与 API 请求极易触发香港地区封锁）；虽然在 70 节点 VLESS 图中香港多数节点通过落地分流显示解锁 `US / JP`，但依然存在 `HK06 / HK18 / HK19 / HK20` 返回 `N/A` 的不稳定项。因此，无论用哪套订阅，最佳实践都是将 OpenAI 固定路由到日、新、美节点。
- <strong>Google Gemini：</strong> 这是光速云所有实测维度里**最需要消费者提前看清的硬边界**。在 2026-08-19 三网 62 节点截图中，<strong>美国 10 个节点、日本 10 个节点、香港 20 个节点、台湾 5 个节点以及英、法、德、泰节点对 Gemini 的检测结果全部为“失败”</strong>！整张 62 节点表里，真正绿标通过 Gemini 的只有三个区域：<strong>新加坡（SG01–SG10）、土耳其01（TR）与马来西亚01/02（MY）</strong>。其中新加坡节点吞吐高达 41–53MB 且延迟在 60–113ms 区间，远比 11–20MB 的土耳其和马来西亚更适合日常高频对话与代码补全。因此，重度 Gemini / Google AI Studio 用户必须在 Clash 中把 Gemini 域名单独拆组并定向锁定新加坡节点。

### 3. YouTube 送中（CN）与跨区落地分流深度拆解

对照 62 节点 Shadowsocks 图与 70 节点 VLESS 图，我们发现了三处极其微妙的跨协议落地差异，能帮你彻底避免“看剧错区”的困惑：
1. <strong>VLESS 新加坡与台湾节点大面积 YouTube 送中（CN）：</strong> 在 70 节点 VLESS 图中，新加坡 `SG01–SG10` 整组 10 个节点无一例外显示 `送中(CN)`，台湾 `TW01–TW10` 中除 `TW07` 为 `N/A` 外其余 9 个同样全部显示 `送中(CN)`；反观 62 节点 Shadowsocks 图中，新加坡显示 `解锁(SG)`、台湾显示 `解锁(US)`。这说明 VLESS 订阅端的新加坡/台湾出口 IP 段因长期被大量定位在中国大陆的移动端用户共用，已经被 Google GeoIP 数据库反标为 CN。如果你开通了 YouTube Premium 或想看海外地区趋势榜单与区域限定直播，在 VLESS 订阅下请直接把 YouTube 规则指向 <strong>日本（JP）、美国（US）或香港（HK）</strong> 节点。
2. <strong>台湾 VLESS 节点“挂台湾名、走英国落地（GB/GBP）”现象：</strong> 细看 70 节点图中 `TW台湾01–10`，它们的 Netflix、Disney+、DAZN 与部分 TikTok 全部显示 `解锁(GB)`，Steam 货币区全部显示 `GBP（英镑）`！这说明该批 VLESS 台湾节点的流媒体分流出口或 IP 归属被识别为英国区（而 62 节点 Shadowsocks 图中台湾节点的 Netflix 为 `TW`、Disney+ 则为失败）。对于想看台湾原生 Disney+ 或台区 Netflix 剧集的用户，务必留意实际片库地区，别被节点名称里的“台湾”二字误导。
3. <strong>JP Abema 与 Bilibili 港澳台的“反向解锁”特征：</strong> 有趣的是，日本本土流媒体 `JP_abema` 在日本节点 `JP02–JP10` 上竟然**全部失败**，反而在新加坡、美国、台湾与大部分香港 VLESS 节点上全部显示 `本土解锁(JP)`！这在技术上属于典型的“机场内部 DNS 解锁或二级落地转发”架构——新加坡/美/港节点把 Abema 流量内部转接到了纯净的日本流媒体解锁机，而日本主力节点自身因直出商宽段反而被 Abema 风控拦截。至于 `Bilibili 港澳台` 与 `巴哈姆特动画疯`，则在 60 个 VLESS 主力节点中通过率极高，仅个别编号（如 `TW10`、`HK20`）出现请求失败。

### 4. 四类高频用户选节点速查手册（直接对照原图编号避坑）

为了让你不必每次翻截图回忆，我们把 70 节点与 62 节点的实测细节压缩成四类典型场景的直接选线指南：
- <strong>场景 A（AI 编程与多模型并行：ChatGPT + Claude + Gemini）：</strong> 把 OpenAI 与 Claude 固定绑定到 `JP02 / JP04 / JP06 / JP09` 或 `US01 / US05 / US08`（避开 `JP03 N/A` 与 `US02 异常`）；把 Google Gemini 与 Google AI Studio 单独绑定到 `SG01 / SG05 / SG06 / SG10`（避开 `SG07 N/A`），严禁将 Gemini 流量落到香港、日本或美国节点。
- <strong>场景 B（4K 综合追剧：YouTube + Netflix + Disney+）：</strong> 看 YouTube 首选日本、美国或香港 VLESS 节点，避开新加坡与台湾送中区；看 Netflix 港、日、新、美均高度稳健（避开 `JP01 / JP07 / HK18` 这三个在 70 节点图中返回 `N/A` 的编号）；看 Disney+ 避开 62 节点图失败的台湾与欧洲节点，优先香港、日本、美国或新加坡。
- <strong>场景 C（二次元番剧与日台内容：Bilibili 港澳台 + 巴哈姆特 + Abema）：</strong> 追 B 站港澳台与巴哈姆特几乎全区绿灯（避开 `JP04 / TW10 / HK18 / HK20` 即可）；追日本限定 `Abema` 切记不要傻傻去连日本节点（全失败），反而应该连新加坡、美国或香港 VLESS 节点享受内置二级落地转发。
- <strong>场景 D（海外短视频与游戏商店：TikTok + Steam 货币区）：</strong> 70 节点图中 TikTok 通过率最整齐的是 <strong>美国 US01–10（10/10 全解锁 US）</strong>；日本仅一半节点通过（JP01/04/05/08/10 失败），新加坡有 3 个失败（SG03/07/09），香港混杂 `ALISG` 与失败。使用 Steam 跨区浏览商店或支付时，切记避开将货币区识别为 `GBP` 的 VLESS 台湾节点，并尽量在本地直连下执行敏感支付防账号跨区红信。

### 5. 末尾 10 个 AnyTLS 电信节点大面积 `N/A` 的客观原因

在 70 节点 VLESS/AnyTLS 检测图最下方（第 61 至 70 行），出现了 10 个采用较新 **AnyTLS** 协议的节点：`电信-香港01/02`、`电信-台湾01/02`、`电信-日本01/02`、`电信-新加坡01/02`、`电信-美国01/02`。从截图可以清楚看到，这 10 个节点在 Netflix、Disney+、DAZN、OpenAI 等多列出现大面积灰色 `N/A`，且 `电信-台湾01/02`、`电信-日本01`、`电信-新加坡01` 的 YouTube 显示 `送中(CN)`。

为什么会出现这么多 `N/A`？请看截图最底端状态栏：<strong>测试机房是珠海联通 9Gbps 单线程（`A14-1`）</strong>。面向中国电信入口专项路由或限源优化的 AnyTLS 分组，在跨网用中国联通机房发起单线程探测时，极易因跨网路由丢包、入口拦截或握手超时导致多项探测未能完成。这恰恰告诉我们两点：第一，如果你是联通或移动用户，常规使用优先选标准 VLESS 集群即可，无需刻意切到“电信-*”分组；第二，如果你是电信用户且客户端已升级至支持 AnyTLS 的最新 Mihomo / sing-box 内核，仍需在自家电信宽带下单独实测这 10 个节点的延迟与解锁，绝不能直接照搬联通机房的 `N/A` 结论。

---

## 四、珠海联通 9Gbps VLESS 单线程极限吞吐与 FullCone UDP 实录

如果说 32 线程测速看的是“高速公路一共有多少条车道”，那么 <strong>单线程测速（`线程=1`）</strong> 看的就是“你开一辆车能不能踩到最高时速而不被颠簸和丢包打断”。`ev-guangsuyun-vless-speed-20260819` 这张 9Gbps 单线程 VLESS 截图，是整套光速云证据里含金量极高的工程切片。

### 1. 五大地区 VLESS 单线程吞吐分层实录（图显 60 节点）

从原图按订阅原序展示的 60 条 VLESS 节点中，可以清晰划分出四个吞吐梯队：

| 吞吐梯队 | 覆盖区域与代表节点 | 平均速度区间 | 最高峰值样本 | TLS RTT 与曲线平稳度 | UDP NAT 类型实测 |
|---|---|---|---|---|---|
| <strong>第一梯队（375MB–500MB 级）</strong> | 香港集群（HK01–HK20 全部 20 节点） | `375.35MB – 424.21MB` | `香港18` 峰值 **500.78MB**、`香港12` 峰值 **499.19MB**、`香港10` 均速 **424.21MB**（峰值 `479.08MB`） | TLS RTT 多在 `108ms–125ms`（HK06/HK13 约 `216ms–217ms`），右侧速度条极其平直 | **20/20 全部 FullCone** |
| <strong>第二梯队（313MB–468MB 级）</strong> | 美国主力集群（除 US02 外的 9 个节点） | `313.77MB – 370.94MB` | `美国08` 均速 **370.94MB**（峰值 `468.16MB`）、`美国05` 均速 **358.19MB**（峰值 `456.09MB`） | TLS RTT 稳定在 `276ms–290ms`，跨太平洋单流能拉到 350MB/s 以上证明零丢包与高 BDP 调优 | **10/10 全部 FullCone**（含异常 US02） |
| <strong>第三梯队（219MB–345MB 级）</strong> | 新加坡集群（SG01–SG10 全部 10 节点） | `219.96MB – 315.87MB` | `新加坡06` 均速 **315.87MB**（峰值 `345.28MB`）、`新加坡07` 均速 **305.52MB**（峰值 `341.13MB`） | TLS RTT 在 `143ms–231ms`（SG03/SG04 达 `303ms–337ms`），除 SG05 起步略爬坡外整体平直 | **10/10 全部 FullCone** |
| <strong>第四梯队（71MB–178MB 级）</strong> | 日本集群（JP01–10）与台湾集群（TW01–10） | 日本 `98.89MB – 104.16MB`；台湾 `71.22MB – 126.35MB` | `日本04` 峰值 `124.19MB`、`台湾08` 峰值 `178.53MB`、`台湾01` 均速 `126.35MB` | 日本极其规整（疑似单流 100MB 级限速或端口配额均衡）；台湾波动稍大，TW10 HTTPS 延迟达 `2258ms` | 日本 8 个 FullCone + JP06/JP10 Unknown；台湾 8 个 FullCone + TW02 RestrictedCone + TW09 Unknown |

### 2. 单线程极速、曲线形态诊断与“日本 100MB 平台线”洞察

这份单线程数据有三处极其硬核的工程细节，把右侧“每秒速度”小柱状图放大细看便一目了然：
- <strong>跨太平洋单流 350MB+ 意味着什么？</strong> 按 TCP 吞吐的 Mathis 公式估算，在 RTT 高达 `280ms` 的美国线路上，只要存在 `0.1%` 以上的随机丢包，单条 TCP 连接通常就会被压死在 5–15 MB/s 以内。光速云美国集群（除异常的美国02外）9 条节点在 `280ms` RTT 下依然把单线程均值拉到了 `313MB–370MB`（约 `2.5Gbps–3.0Gbps`），这在工程上证明了两个硬条件同时成立：第一，该批次 VLESS 跨境链路在测试瞬间**接近零丢包**；第二，服务端内核开启了大尺寸 TCP 拥塞窗口与高效拥塞控制算法（如 BBR）。
- <strong>日本集群高度整齐的 `98MB–104MB` 平台线与台湾锯齿曲线对比：</strong> 日本 10 个节点全部精准卡在 `98.89MB` 至 `104.16MB` 之间，极差不到 6%，曲线宛如直尺画过。这种高度规整的表现，往往意味着日本落地机或中转出口配置了单连接约 1Gbps 级别的平滑整形限速，换算成日常宽带也有 **800Mbps 单线程**，对于防止单个重度下载用户把整台日本节点拖垮反而是一种成熟的运维策略。相比之下，台湾集群（如 `台湾03`、`台湾04`、`台湾05`、`台湾08`、`台湾10`）的每秒速度柱状图呈现出明显的斜坡起步与锯齿抖动，且 `台湾10` 的 HTTPS 延迟飙高至 `2258ms`，说明台湾 VLESS 节点在单流启动稳定性上弱于港、日、新、美四大主力集群。
- <strong>隐蔽的高延迟离群编号排查：</strong> 即使在香港与日本这两个最稳的集群里，放大 TLS RTT 列仍能揪出几个“延迟翻倍”的个别编号——例如香港集群中绝大多数节点 TLS RTT 在 `108ms–125ms`，但 `香港06`（`217ms`）与 `香港13`（`216ms`）几乎翻倍；日本集群中绝大多数为 `172ms–237ms`，但 `日本02` 升至 `324ms`、`日本10` 飙升至 `522ms`。虽然它们在单线程下载上依然跑出了满速，但对于延迟敏感的实时语音、在线游戏或 SSH 终端，应主动避开 `HK06 / HK13 / JP02 / JP10`。

### 3. 异常节点透明审计：第 36 号 `美国02` 仅 `1.60KB`

在几乎全线狂飙的 60 个 VLESS 节点中，第 36 行 <strong>`美国02`</strong> 格格不入：TLS RTT `280ms`、HTTPS 延迟 `1142ms`、平均速度 <strong>`1.60KB`</strong>、最高速度 <strong>`16.00KB`</strong>，右侧速度柱状图几乎一片空白，而它上下紧邻的 `美国01`（`330.82MB`）与 `美国03`（`313.77MB`）均处于满血状态。这再次证明，哪怕是单流可跑 350MB 的主力集群，单台落地机依然可能因为瞬时限速、进程异常或上游抖动陷入假死。日常在 Clash 中千万不要把整个美国流量写死在某一个编号节点上，而应该让客户端具备一键或自动故障切换能力。

### 4. FullCone UDP 协议红利：游戏、语音与 HTTP/3 用户为什么应首选 VLESS？

把 2026-08-19 VLESS 单线程图与 62 节点 Shadowsocks 图、2026-08-11 Shadowsocks 图放一起看，UDP NAT 支持度的差异一目了然：
- <strong>Shadowsocks 订阅分组：</strong> 全部香港、日本、新加坡、台湾、美国主力节点在三网 62 节点图与 08-11 批次图中 `UDP类型` 均显示为 <strong>`Unknown`</strong>，仅有法国01、英国01、德国01、土耳其01、泰国01 这 5 个小众高延迟节点测出 `FullCone`。
- <strong>VLESS 订阅分组：</strong> 展示的 60 个主力节点中，高达 **56 个节点直接通过 `FullCone` 检测**（香港 20/20、美国 10/10、新加坡 10/10、日本 8/10、台湾 8/10），仅 3 个为 `Unknown`（JP06、JP10、TW09）、1 个为 `RestrictedCone`（TW02）。

因此，如果你有海外主机联机（Switch / PS5）、PC 游戏加速、Discord/Zoom/Teams 语音会议、Telegram 语音或启用 QUIC/HTTP3 浏览的需求，在光速云用户面板拉取订阅时应优先选择 **VLESS 协议订阅**，并确保客户端已开启 UDP 转发（详见 [UDP FullCone 与游戏加速技术百科](/knowledge/udp-fullcone-gaming/)）。

---

## 五、2026-08-11 历史批次对照：5Gbps 32 线程 Shadowsocks 基线与节点池演进

为了避免只看 8 月 19 日单日切片产生盲点，我们把早 8 天采集的 `ev-guangsuyun-speed-20260811`（`2026-08-11 14:32:56 CST`，工具 `MAI-TEST-BOT 2.0.0-dev`，后端珠海联通 5Gbps，32 线程，总消耗流量 `19.4GB`，总耗时 `381s`）拉出来做一次纵向复核，并对照两个批次的节点池架构演进。

### 1. 08-11 批次四项核心基线事实

1. <strong>华南近端极低延迟高度复现：</strong> 在珠海联通 5Gbps 下，香港02 至 香港19 的延迟 RTT 集中落在 <strong>`14ms–33ms`</strong>、HTTP 延迟仅 <strong>`34ms–54ms`</strong>（其中 `HK|香港|12` 仅 `14ms RTT / 38ms HTTP`，`HK|香港|04` 均速 `75.07MB / 峰值 78.81MB`），与 8 天后长沙电信测得的 `20ms`、广西移动测得的 `23ms` 形成跨批次互证，说明香港主力集群的华南近端低延迟特征具备较好连续性。
2. <strong>跨区域带宽均衡度稳定：</strong> 新加坡 10 节点均速集中在 `55.35MB–73.13MB`（`SG10` 峰值 `86.47MB`）；日本 10 节点集中在 `60.15MB–67.56MB`；美国 10 节点在 32 线程下均速达到 `54.20MB–71.58MB`（`US05` 峰值 `114.60MB`、`US06` 峰值 `127.04MB`）。
3. <strong>单点异常同样如实存在：</strong> 08-11 批次同样没有“全绿完美假象”——第 1 行的 `HK|香港|02` 虽然 RTT 显示 `16ms`、HTTP 显示 `36ms`，但平均与最大速度均为 <strong>`0B`</strong>；第 19 行的 `HK|香港|20` 延迟突然跃升至 <strong>`201ms RTT / 408ms HTTP`</strong>（明显偏离同组 14–33ms 队列）；第 23 行的 `TW|台湾|04` 平均速度跌至 <strong>`8.40MB`</strong>（最大 `50.41MB`，曲线严重锯齿化）。
4. <strong>纵向对照的严谨边界：</strong> 两次测试相隔 8 天、覆盖不同工具与并发参数，它们共同证明光速云在 2026 年 8 月中旬保持了较高的基础吞吐水平，同时也持续存在 2%–5% 的偶发单节点异常。但两轮历史快照依然不能替代你今天在自家宽带上的实时复测。

### 2. 跨批次节点池命名与架构演进启示

把 08-11 批次（54 节点）、08-19 三网批次（62 节点）和 08-19 VLESS/AnyTLS 批次（70 节点）放在一起对比，可以看到机场节点池演进的真实轨迹：
- <strong>节点命名格式动态变化：</strong> 08-11 订阅中采用 `HK|香港|02`、`SG|新加坡|01` 竖线分隔命名；08-19 三网订阅中演进为 `香港专线04`、`新加坡01` 并扩充了英、法、德、土、马、泰 7 个欧亚节点；08-19 VLESS/AnyTLS 订阅中则出现 `HK香港01`、`JP日本01` 以及 `电信-香港01` 等前缀。
- <strong>对客户端配置的直接启发：</strong> 正因为机场在运维中随时会调整节点命名规则、增删地区或切换协议，你在 Clash / Mihomo 中编写本地覆写策略组时，**绝对不要用静态数组写死一长串节点全名**（否则机场一更新订阅，你的策略组立刻报错失效），而必须采用下文第七章示范的 `include-all: true` 配合正则表达式 `filter: "(?i)(香港|HK)"` 动态抓取节点！

---

## 六、落地 ASN 组织、IP 类型与风控分值工程解码

很多机场评测只谈速度不谈落地 IP 属性，但对 AI 办公、流媒体与跨境业务来说，**落地 ASN 与 IP 风控分值往往比速度多出 100Mbps 更决定生死**。在 2026-08-19 的三网 62 节点截图中，MiaoKo 脚本完整记录了全部 62 个节点的 `IPtype`、`IPrisk` 与 `ASN` 组织信息，我们将其汇总为下面这张落地基础设施解剖表：

| 地区分组（节点数） | 实测落地 ASN 与组织标识 | IP 类型标注 | IP 风险分值 | 实测解锁与风控行为特征 |
|---|---|---|---|---|
| <strong>香港专线（20 个）</strong> | `HK-LSHIY-USER-CONTENT-AS32167` | 商宽/机房 IP | `MEDIUM(30)` | Netflix / Disney+ / YouTube 全绿（HK）；OpenAI 限“仅 APP（HK）”；Gemini 全失败 |
| <strong>日本（10 个）</strong> | `US-KOMI-NET-AS401243` | 商宽/机房 IP | `LOW(9)` | 风控分较低，Netflix / Disney+ / YouTube / OpenAI 全绿（JP）；但 Gemini 全失败 |
| <strong>新加坡（10 个）</strong> | `US-KOMI-NET-AS401243` | 商宽/机房 IP | `MEDIUM(30)` | 同为 AS401243 但在 62 节点图中<strong>唯一主力全绿（含 Gemini SG）</strong>；VLESS 批次 YouTube 送中 |
| <strong>美国（10 个）</strong> | `US-Yancy-AS138415` | 商宽/机房 IP | `LOW(1)` | 全表最低风险分值 `LOW(1)`，OpenAI / Netflix / Disney+ 稳定解锁（US）；但 Gemini 失败 |
| <strong>台湾（5 个）</strong> | `TW-Peg Tech-AS398993` | 商宽/机房 IP | `MEDIUM(30)` | 62 节点图 Netflix 解锁（TW）、OpenAI/YouTube 解锁（US），但 Disney+ 与 Gemini 全失败 |
| <strong>英/法/德/泰（4 个）</strong> | `AS136258`（BrainStorm Network / HostPapa） | 商宽/机房 IP | `MEDIUM(1)` | 多数支持 FullCone UDP，但 Disney+ 与 Gemini 全失败，泰国连 Netflix 也失败 |
| <strong>土耳其（1 个）</strong> | `TR-Iksir Internet Hizmetleri A.S.-AS206991` | 商宽/机房 IP | `MEDIUM(30)` | 支持 FullCone UDP，通过 OpenAI（TR）与 <strong>Gemini（TR）</strong>，但 Disney+ 失败 |
| <strong>马来西亚（2 个）</strong> | `SC-Abccloud Sdn.bhd.-AS139923` | 商宽/机房 IP | `MEDIUM(30)` | 通过 OpenAI（MY）与 <strong>Gemini（MY）</strong>，Disney+/Netflix 识别为 HK 区域 |

### 从 ASN 解码表得出的三条反常识工程洞见

1. <strong>打破“非住宅 IP 不能解锁流媒体和 AI”的迷思：</strong> 整张 62 节点表里所有节点的 `IPtype` 全部显示为 `商宽/机房 IP`，没有任何一个普通共享节点冒充“家宽住宅 IP”。然而，美国 `AS138415` 凭借 `LOW(1)` 的极低风险分值、日本 `AS401243` 凭借 `LOW(9)` 的良好信誉，在 OpenAI、Netflix 与 Disney+ 上的通过率非常高。这说明日常个人使用中，**干净低风控的优质商宽/机房段配合合理的落地分流**，完全足以支撑主流影音与 ChatGPT 办公，不必被高价“伪家宽”概念收割智商税（详见 [原生 IP 与流媒体解锁机制科普](/knowledge/native-ip-and-unlock/)）。
2. <strong>解释“同 ASN 异结果”：</strong> 日本与新加坡同属 `US-KOMI-NET-AS401243`，而且日本的风险分（`LOW 9`）表面上还比新加坡（`MEDIUM 30`）更低，却在 Gemini 检测中呈现“新加坡全过、日本全败”的戏剧性反差。这说明各家 AI 平台维护的是独立的子网信誉与地区策略库，不能只凭某一家 IP 风险评分网站的分数高低来押宝 Gemini 解锁，必须以目标服务的实际探测结果为准。
3. <strong>划清共享机房 IP 与定制版独享 IP 的业务红线：</strong> 正因为常规套餐（轻量版、极速版、147 一次性包）的落地段均为多人共享的 `AS32167`、`AS401243`、`AS138415` 等商宽/机房段，如果你的业务是 Amazon/Shopify 跨境多店铺防关联、TikTok 商业直播推流、海外银行金融账户高频登录或企业白名单接入，绝不要图省钱拿普通共享套餐跑核心账号，而应联系评估 [光速云定制版（680 元/月 500GB 独立部署专属原生 IP）](/brands/guangsuyun/plans-coupon/) 或正规企业级云专线，并在付款前书面确认独享 IP 的 ASN 归属与更换政策。

---

## 七、面向光速云实测特征的 Clash / Mihomo 生产级分流规则模板

看完 6 张截图的强项与短板之后，最能立刻提升你每天上网体验的做法，不是手动一遍遍切节点，而是把上面的实测规律直接写成 <strong>Clash / Mihomo 本地覆写规则（Merge / Override）</strong>。下面这套经过实测特征定向优化的 YAML 策略组与规则骨架，可直接用于 [Clash Verge Rev](/clients/clash-verge-rev/)、[FlClash](/clients/flclash/) 或软路由 [OpenClash](/clients/openclash/) 的本地覆写功能（请勿将你的私人订阅链接上传到任何陌生在线转换网站，直接用客户端本地覆写即可，详见 [光速云 Clash 配置指南](/brands/guangsuyun/clash-setup/) 与 [AI 精细分流规则教程](/guides/ai-routing-rules/)）：

```yaml
# 光速云实测定向优化策略组骨架（适用于 Mihomo / Clash Meta 内核本地覆写）
# 设计依据：2026-08-19 三网 62 节点 + 70 节点 VLESS/AnyTLS 实测特征
proxy-groups:
  # 1. 常规国际高速组：优先香港专线（电信 20ms / 移动 23ms 级低延迟），自动剔除 0B 故障节点
  - name: "PROXY-Default"
    type: select
    proxies:
      - "HK-AutoFast"
      - "JP-Manual"
      - "SG-Manual"
      - "US-Manual"
      - "DIRECT"

  - name: "HK-AutoFast"
    type: url-test
    include-all: true
    filter: "(?i)(香港|HK)"
    exclude-filter: "(?i)(电信-|香港06|香港13|倍率|过期|剩余)"
    url: "https://www.gstatic.com/generate_204"
    interval: 300
    tolerance: 35

  # 2. OpenAI / Claude 专属组：强制手选固定节点（严禁用 url-test 高频切 IP 防风控），避开香港仅 APP 限制
  - name: "AI-OpenAI-Claude"
    type: select
    include-all: true
    filter: "(?i)(日本|JP|新加坡|SG|美国|US)"
    exclude-filter: "(?i)(香港|HK|电信-|美国02|日本03|新加坡07)"

  # 3. Google Gemini 专项组：定向锁定实测通过的新加坡集群，保留马来/土耳其兜底，绕开美/日/港/台失败区
  - name: "AI-Gemini"
    type: select
    include-all: true
    filter: "(?i)(新加坡|SG|马来西亚|MY|土耳其|TR)"
    exclude-filter: "(?i)(电信-)"

  # 4. YouTube 专项组：避开 VLESS 批次新加坡/台湾送中(CN)，优先日/美/港主力集群
  - name: "Media-YouTube"
    type: select
    include-all: true
    filter: "(?i)(日本|JP|美国|US|香港|HK)"
    exclude-filter: "(?i)(新加坡|SG|台湾|TW|电信-)"

  # 5. Disney+ / Netflix 专项组：排除 62 节点图中 Disney+ 失败的台湾与欧洲节点
  - name: "Media-Disney-NF"
    type: select
    include-all: true
    filter: "(?i)(香港|HK|日本|JP|新加坡|SG|美国|US)"
    exclude-filter: "(?i)(台湾|TW|英国|法国|德国|土耳其|泰国|电信-)"

  # 6. 游戏与实时语音 UDP 组：配合 VLESS 订阅 FullCone 优势，手动锁定低抖动节点
  - name: "Game-UDP-FullCone"
    type: select
    include-all: true
    filter: "(?i)(香港|HK|日本|JP|新加坡|SG)"
    exclude-filter: "(?i)(日本06|日本10|台湾09|台湾02|美国02|香港06|香港13|电信-)"

  # 基础区域手动组（供兜底切换）
  - name: "JP-Manual"
    type: select
    include-all: true
    filter: "(?i)(日本|JP)"
    exclude-filter: "(?i)(电信-)"

  - name: "SG-Manual"
    type: select
    include-all: true
    filter: "(?i)(新加坡|SG)"
    exclude-filter: "(?i)(电信-)"

  - name: "US-Manual"
    type: select
    include-all: true
    filter: "(?i)(美国|US)"
    exclude-filter: "(?i)(电信-|美国02)"

rules:
  # Google Gemini 与 AI Studio 优先精确命中新加坡专项组
  - DOMAIN-SUFFIX,gemini.google.com,AI-Gemini
  - DOMAIN-SUFFIX,aistudio.google.com,AI-Gemini
  - DOMAIN-SUFFIX,generativelanguage.googleapis.com,AI-Gemini
  - DOMAIN-SUFFIX,makersuite.google.com,AI-Gemini
  - DOMAIN-SUFFIX,proactivebackend-pa.googleapis.com,AI-Gemini

  # OpenAI / ChatGPT 与 Anthropic / Claude 走固定日/新/美节点，严防跨国跳 IP
  - DOMAIN-SUFFIX,openai.com,AI-OpenAI-Claude
  - DOMAIN-SUFFIX,chatgpt.com,AI-OpenAI-Claude
  - DOMAIN-SUFFIX,oaistatic.com,AI-OpenAI-Claude
  - DOMAIN-SUFFIX,oaiusercontent.com,AI-OpenAI-Claude
  - DOMAIN-SUFFIX,anthropic.com,AI-OpenAI-Claude
  - DOMAIN-SUFFIX,claude.ai,AI-OpenAI-Claude

  # YouTube 避开新加坡/台湾 VLESS 送中(CN)
  - DOMAIN-SUFFIX,youtube.com,Media-YouTube
  - DOMAIN-SUFFIX,googlevideo.com,Media-YouTube
  - DOMAIN-SUFFIX,ytimg.com,Media-YouTube
  - DOMAIN-SUFFIX,youtu.be,Media-YouTube

  # Disney+ 与 Netflix 避开失败区域
  - DOMAIN-SUFFIX,disneyplus.com,Media-Disney-NF
  - DOMAIN-SUFFIX,bamgrid.com,Media-Disney-NF
  - DOMAIN-SUFFIX,netflix.com,Media-Disney-NF
  - DOMAIN-SUFFIX,nflxvideo.net,Media-Disney-NF

  # 国内局域网与常见中国大陆站点直连，防止浪费流量配额
  - IP-CIDR,192.168.0.0/16,DIRECT,no-resolve
  - IP-CIDR,10.0.0.0/8,DIRECT,no-resolve
  - IP-CIDR,172.16.0.0/12,DIRECT,no-resolve
  - GEOIP,CN,DIRECT
  - MATCH,PROXY-Default
```

### 这套规则模板的四处关键设计拆解与排障细则

1. <strong>给 `AI-OpenAI-Claude` 坚决用 `select` 而非 `url-test`：</strong> 很多新手为了省事把 AI 策略组也设成自动测速切换，结果每 5 分钟从日本跳新加坡再跳美国，不到两天 ChatGPT 就降智或触发 Claude 封号。用 `select` 手动固定一个低延迟的日本或美国节点（例如 `JP09` 或 `US05`），既避开香港“仅 APP”限制，又保持出口 IP 长期稳定。
2. <strong>把 `AI-Gemini` 写在通用 Google 规则之前：</strong> 在 Clash 规则自上而下匹配机制中，必须把 `gemini.google.com`、`aistudio.google.com` 和 `generativelanguage.googleapis.com` 放在常规匹配规则之前，否则请求会被提前分流到香港节点，立刻报地区不支持。
3. <strong>默认排除实测异常编号与跨网分组：</strong> 正则里的 `exclude-filter` 示范了如何过滤实测中出现异常的单个节点（如 `美国02`）、延迟偏高的离群节点（如 `香港06 / 香港13`）以及非电信宽带下易超时的 `电信-*` AnyTLS 分组；如果你是电信宽带且实测某 `电信-*` 节点更快，只需删掉过滤词即可。
4. <strong>配置完成后 Gemini 仍报地区不支持？排查三大隐蔽元凶：</strong> 第一，**浏览器自带安全 DNS（DoH）或 QUIC 缓存**——Chrome / Edge 开启自定义 DoH 或保留旧 HTTP/3 连接会让 `gemini.google.com` 继续复用香港通道，需清除浏览器缓存或在客户端开启 Fake-IP 模式；第二，**未开启 TUN 模式导致终端走直连或系统代理漏拦截**——使用 Cursor、Claude Code、Git、Docker 或 Python SDK 调用 API 时，务必在 Clash Verge Rev 中开启 **服务模式 + TUN 虚拟网卡**（操作步骤见 [TUN 模式与分流规则实战教程](/guides/tun-and-rules/)）；第三，**移动端 [Shadowrocket](/clients/shadowrocket/) 未启用配置分流**——在 iOS 小火箭中需将“全局路由”设为 `配置` 而非 `代理`，并在自定义规则头部按同样顺序添加上述域名直指新加坡节点。

---

## 八、三大运营商家庭宽带与不同光速云套餐的精准匹配指南

把实测实验室的数据翻译成具体的购前决策，你需要把<strong>自家宽带运营商特征</strong>与<strong>光速云四档核心基线套餐（及历史七档记录）</strong>结合起来看，做到既不买贵、也不买错。

### 1. 按国内三大运营商制定的接入调优策略

- <strong>中国电信用户：</strong> 恭喜你命中了光速云延迟最低的接入形态（长沙电信香港专线 20ms 级 RTT、日本 49MB 级均衡吞吐）。导入订阅后，重点测试标准 VLESS 集群与标有 `电信-*` 的 AnyTLS 专属分组，日常刷网页与代码同步锁香港专线，ChatGPT 锁日本，Gemini 锁新加坡。
- <strong>中国移动用户：</strong> 广西移动实测表现出三网最饱满的吞吐均线（前 54 节点全部超 33MB、台湾延迟低至 69–80ms）。移动宽带用户尤其要注意开启 VLESS 协议以避开部分省份移动对传统 Shadowsocks 特征的晚高峰限速，同时留意移动宽带通常位于多层运营商大内网（CGNAT）后，使用 VLESS 的 FullCone UDP 特性对改善联机与语音通话帮助极大。
- <strong>中国联通用户：</strong> 鉴于河北联通 62 节点截图中大量香港与台湾节点出现 HTTPS 延迟飙升至 `1200ms–1542ms` 的真实警讯，联通用户（尤其是北方联通）**强烈建议采取“先月付试错 + VLESS 优先 + 逐节点测 HTTPS 延迟”三步法**。在客户端里将延迟测试链接设为 `https://www.gstatic.com/generate_204`，直接淘汰响应超过 500ms 的异常编号，优先选用实测低响应的香港/新加坡/日本健康节点（如联通批次中依然保持 210–351ms 的 HK18、HK05、HK16、SG01、JP08 对应线路）。

### 2. 光速云四档基线套餐选购对照与试错路线

结合 [光速云套餐与优惠码 AMM 细则](/brands/guangsuyun/plans-coupon/) 的透明核对结果，四档核心基线与历史中大流量档位的最佳切入顺序如下：

| 套餐档位 | 价格与流量口径 | 适合什么人群 | 结合实测数据的关键核验点 |
|---|---|---|---|
| <strong>极速版（首选试错主力）</strong> | `25 元/月` · `168GB/月`（约 `0.149 元/GB`） | 绝大多数首次体验用户、日常 AI 办公、开发者、中度 1080P/4K 观影 | 资料标注全球 IPLC、全节点 ×1 倍率、不限设备；支持周期折扣及核验新人优惠码 `AMM`；**强烈建议先买 1 个月完成本地三日晚高峰验证** |
| <strong>轻量版（低预算年付）</strong> | `99 元/年` · `69GB/月`（折合 `8.25 元/月`，年付一次付清） | 稳定轻度资料检索、高校学生、纯文字 AI 对话（月耗 `< 60GB`） | 不可按月支付、标注不打折、未用流量每月清零不结转；切勿将极速版 IPLC 全部描述直接套用到轻量版，建议先确认本地宽带适配度再购年付 |
| <strong>致敬斯诺克 147 永久套餐</strong> | `147 元/次` · `247GB 总流量`（约 `0.595 元/GB`） | 极低频刚需用户（月耗 `< 10GB`），或作为主力机场之外的第二条灾备逃生线路 | 一次性总量用完为止、标注不过期且不打折；适合在 Clash 中与主力机场组成 `fallback` 双活冗余，不适合每月消耗超 80GB 的主力重度用户 |
| <strong>定制版（企业与独享 IP）</strong> | `680 元/月` · `500GB/月` | 跨境电商店铺管理、TikTok 商业直播、海外社媒矩阵、企业内网接入 | 避开常规套餐共享商宽段（`AS32167` / `AS401243` / `AS138415`）的连坐风控，付款前务必一对一书面确认独享原生 IP 归属与更换保障 |

### 3. 四类真实月度消耗模型的成本精算示例

为了避免“看折合月价很便宜、实际算总账反而亏钱”的常见误区，我们用四组真实流量模型帮你直接算清一年账单：
- <strong>轻度学术与文字 AI（月耗 35GB）：</strong> 若连续按月买极速版，全年支出 `25 × 12 = 300 元`；若先买 1 个月极速版（`25 元`）验证本地宽带无误后再转入 99 元轻量版，首年总计 `124 元`（后续每年 `99 元`），既零风险排雷又比纯月付省下近 60%。
- <strong>全职开发与主力 AI 办公（月耗 125GB）：</strong> 69GB 轻量版必然不够用；直接上极速版 `25 元/月`（168GB/月，×1 倍率）留有 43GB 安全余量。连续验证 2 个月晚高峰无明显抖动后，若确有长期需求可评估半年 9 折（折合 `22.5 元/月`）或年付 8 折（折合 `20 元/月`），但始终不建议首次购买直接锁死两年或三年。
- <strong>重度 4K 客厅观影（月耗 320GB）：</strong> 单靠极速版 168GB 半个月就会见底。此时应在登录后用户面板核对 V2.2 清单中记录的 <strong>流光版（34 元/268GB）</strong>、<strong>量子版（68 元/568GB）</strong> 与 <strong>无界版（138 元/900GB）</strong> 当前是否在售，或前往 [光速云与竞品横向对比专页](/brands/guangsuyun/vs-competitors/) 横向对比 [微风网络](/brands/breezenet/)、[星岛梦](/brands/xingdaomeng/)、[U1S1](/brands/u1s1/) 等同样拥有实测截图的大流量方案。
- <strong>双机场灾备逃生（月耗 6GB）：</strong> 平时几乎不消耗流量，仅在主力机场维护或晚高峰波动时切换。此时 `147 元 / 247GB` 一次性流量包按月耗 6GB 测算可覆盖 3 年以上，折合月均不到 `4.1 元`，完美发挥低维护冗余价值（仍需牢记一次性包依赖服务商持续正常运营的前提）。

---

## 九、实测结论的时效边界与购后 15 分钟自主复测清单

再详尽的实验室分析，也必须对读者保持诚实克制。在参考本页 6 张光速云原始实测截图做决策前，请务必牢记四条不可突破的客观边界：
1. <strong>时间切片边界：</strong> 6 张原图分别采自 2026-08-11 与 2026-08-19，不能自动证明数月后的线路架构、上游供应商与晚高峰负载仍与测试当日一模一样。
2. <strong>机房与家用宽带边界：</strong> 长沙电信、广西移动、河北联通 2Gbps 与珠海联通 9Gbps 均属于专业机房测速端，它们能精准揭示三网相对差异、单流抗丢包上限与解锁结构，但无法替代你所在小区宽带在晚间 21:30 的实际体感。
3. <strong>脚本检测与账号风控边界：</strong> 截图中的绿标解锁属于自动化接口探测结果，不保证目标流媒体或 AI 厂商不会在下周封锁某一批 ASN 段，更不能替高危操作账号免除风控验证。
4. <strong>协议客户端版本边界：</strong> 光速云订阅已广泛使用 VLESS 与 AnyTLS 协议，任何仍停留在已停更旧版 Clash 内核的客户端都可能出现订阅导入报错或节点全超时，请优先升级至 Mihomo / sing-box 内核客户端。

### 购后 15 分钟快速验收三步检查表

当你下单首月极速版并导入订阅后，按以下顺序花 15 分钟跑一遍验证，就能立刻确认这条线路在你家宽带下是否真正契合自家网络：
- <strong>第 1–5 分钟（延迟与故障筛查）：</strong> 在 Clash Verge Rev / Shadowrocket 中对全部节点执行一次 `gstatic.com/generate_204` HTTPS 延迟测试，确认香港主力节点在自家宽带下是否处于健康低延迟区间，剔除任何超时或超过 1000ms 的单点异常编号（联通用户重点核查此项）。
- <strong>第 6–10 分钟（单流抖动与晚高峰压测）：</strong> 分别选中 1 个香港节点与 1 个新加坡节点，在晚间 21:00 后访问 Cloudflare Speed Test 与 FAST.com，确认单流下载稳超 40Mbps、丢包率为 `0%`、抖动低于 `15ms`（测试方法详解见 [免费网络诊断工具专题](/resources/network-diagnostics/)）。
- <strong>第 11–15 分钟（核心 AI 与流媒体实战验真）：</strong> 套用本文第七章的分流策略组，分别在真实浏览器中打开 ChatGPT（走日本/美国）、Google Gemini（走新加坡）、YouTube（走日本/美国/香港，确认左上角无送中问题）以及 Netflix/Disney+，连续发起真实交互无验证码报错即验收通过。

延伸阅读与站内联动入口：[返回光速云万字综合深度评测](/brands/guangsuyun/) ｜ [光速云四档基线套餐与优惠码 AMM 细则](/brands/guangsuyun/plans-coupon/) ｜ [光速云 Clash 客户端配置全流程](/brands/guangsuyun/clash-setup/) ｜ [返回 24 张原始实测截图总证据库](/performance/) ｜ [机场网络性能测速方法论说明](/performance/methodology/)
