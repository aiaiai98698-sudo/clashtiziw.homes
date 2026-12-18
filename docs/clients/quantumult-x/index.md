---
title: "Quantumult X 客户端下载、配置与兼容性指南"
seoTitle: "Quantumult X下载与使用指南：规则、请求重写、脚本与DNS"
description: "了解Quantumult X的官方入口、规则、请求重写、脚本与DNS、支持平台、配置兼容性、安装前检查及故障排查，区分软件功能与机场订阅服务，依据官方资料核对版本。"
schemaType: SoftwareApplication
softwareName: "Quantumult X"
operatingSystem: "iOS/iPadOS（原资料）；其他Apple设备以商店为准"
categoryLabel: "客户端百科 · 独立 / 多内核代理客户端"
dataStatus: "客户端官方资料已查阅"
reviewedAt: '2026-12-17'
datePublished: '2026-12-17'
dateModified: '2026-12-17'
sourceRef: 客户端知识库 V2.0
breadcrumbLabel: "Quantumult X"
faqItems:
  - q: "Quantumult X能直接使用所有Clash订阅吗？"
    a: "不保证。应区分专用配置格式、节点订阅及规则资源，第三方脚本或证书须审慎审核。"
  - q: "Quantumult X官方下载入口在哪里？"
    a: "本次核对的项目或产品页为`https://apps.apple.com/us/app/quantumult-x/id1443988620`。应根据实际系统、架构及发行版选择相应入口，安装前核实发布者及文件完整性；本站不提供未经核实的镜像。"
  - q: "Quantumult X能使用所有机场套餐吗？"
    a: "不能保证。需要同时核对机场是否提供第三方订阅、具体套餐权限以及Quantumult X当前版本支持的格式和协议；仅有品牌宣传或同类软件支持记录时，应保留未知状态。"
---

# Quantumult X客户端详解：规则、请求重写、脚本与DNS、安装条件与常见问题

## 一、Answer-First 核心定位与档案摘要

Quantumult X是面向iOS/iPadOS（原资料）；其他Apple设备以商店为准的网络配置与连接管理软件档案。本文重点研究规则、请求重写、脚本与DNS，并将软件功能与机场服务、实际套餐权益、订阅格式和具体版本条件分别说明。App Store产品页已核对；原资料记录高级规则、重写、脚本功能。

| 实体属性 | 档案核对信息 |
|---|---|
| **客户端名称 / ID** | Quantumult X（`quantumult-x` · 编号 04.15） |
| **适用平台范围** | iOS/iPadOS（原资料）；其他Apple设备以商店为准 |
| **生态与内核归属** | 独立 / 多内核代理客户端 |
| **核心研究方向** | 规则、请求重写、脚本与DNS |
| **官方项目 / 产品入口** | [Quantumult X 官方项目 / 发布入口](https://apps.apple.com/us/app/quantumult-x/id1443988620) |
| **资料核查备注** | 2026-12-09；入口已查阅，具体安装包与授权条件待发布前核验。 |
| **功能事实与更新状态** | App Store产品页已核对；原资料记录高级规则、重写、脚本功能。 |

---

## 二、安装前核查与下载安全规范

获取代理客户端最大的安全风险，是误入搜索引擎广告位中的高仿钓鱼站并下载被篡改的木马安装包。使用 **Quantumult X** 前请务必完成三步核验：

1. <strong>认准唯一官方渠道：</strong> 仅通过上方核对的 [Quantumult X 官方项目 / 发布入口](https://apps.apple.com/us/app/quantumult-x/id1443988620) 获取发行版（移动端请优先核对 Apple App Store 开发者主体或开源仓库 Releases 签名），绝不下载来路不明的网盘“破解整合包”。
2. <strong>核对系统架构与最低版本：</strong> Windows 需区分 `x64` 与 `ARM64`，macOS 需区分 Apple Silicon（`arm64`）与 Intel（`x86_64`），Android 优先匹配 `arm64-v8a`；OpenWrt 路由器则需严格匹配固件架构与内核版本。
3. <strong>区分软件功能与机场订阅权益：</strong> Quantumult X 本身不包含任何跨境节点；软件支持某项协议（如 VLESS 或 Hysteria 2），并不意味着所有机场的所有套餐都开放了对应协议或第三方订阅导入权限。

---

## 三、订阅导入、分流规则与协议兼容实务

围绕 **规则、请求重写、脚本与DNS** 这一核心主题，在实际部署 Quantumult X 搭配机场订阅时应重点关注以下操作环节：

- <strong>订阅格式匹配：</strong> 确认机场后台复制的是与 Quantumult X 内核匹配的订阅链接（例如 Mihomo / Clash 系客户端使用标准 Clash YAML 订阅，sing-box 系使用 sing-box JSON 或内置转换，v2rayN/v2rayNG 支持通用 Base64 及多核心导入）。
- <strong>分流模式与 DNS 设置：</strong> 日常优先启用规则分流（Rule Mode），让国内站点与局域网走直连（DIRECT），境外服务按地区分组转发；遇到 AI 平台提示地区受限或网页无法解析时，排查 Fake-IP 与远程 DNS 设置（详见 [DNS 防污染与防泄漏实操](/guides/dns-leak-prevention/)）。
- <strong>系统代理与 TUN 权衡：</strong> 桌面端如果只需浏览器走代理，开启系统代理即可；若需要命令行终端、IDE 插件、桌面软件或 UDP 流量统一接管，需在具备管理员/服务模式权限下启用 TUN 虚拟网卡，并避免与其它 VPN 或网游加速器同时开启。
- <strong>订阅安全保护：</strong> 禁止将个人机场订阅链接提交给陌生在线订阅转换站点，防止鉴权 Token 泄露导致流量盗刷。

---

## 四、适配 Quantumult X 的机场订阅选择建议

如果你计划将 **Quantumult X** 作为主力客户端，在挑选机场时应当优先筛选“明确支持第三方通用订阅”且协议与当前内核对齐的服务商：

- <strong>综合与双轨支持参考：</strong> 本站唯一主推品牌 <strong>[光速云](/brands/guangsuyun/)</strong> 资料记载同时提供自研端与 Clash、Shadowrocket 等第三方订阅，实测截图包含 Shadowsocks、VLESS 与 AnyTLS 协议（详见 [光速云深度评测](/brands/guangsuyun/)）。
- <strong>全库兼容筛选：</strong> 可前往 [Clash 梯子推荐专题](/clash/) 或 [34 家机场品牌总库](/brands/) 勾选“Clash/第三方兼容”，对照 [微风网络](/brands/breezenet/)、[极连云](/brands/jilianyun/)、[光年梯](/brands/guangnianti/)、[唯兔云](/brands/weitu/) 等品牌的实际订阅条款与套餐价格。
- <strong>遇到连接异常？</strong> 可直接使用 [11 号网络故障诊断助手](/tools/) 或查阅 [节点全部超时排查手册](/troubleshooting/node-timeout/) 与 [订阅导入失败修复教程](/troubleshooting/subscription-failed/)。

---

## 五、相关平台与教程导航

- 所属平台专题：[Android / iOS 移动端](/clients/platform-mobile/)
- 进阶技术阅读：[Mihomo 与 sing-box 双内核技术对比](/knowledge/mihomo-vs-singbox/) ｜ [Clash 订阅与分流规则实操](/guides/clash-subscription/) ｜ [返回 28 款客户端兼容矩阵](/clients/)
