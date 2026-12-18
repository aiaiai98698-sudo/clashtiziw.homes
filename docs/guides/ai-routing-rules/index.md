---
title: ChatGPT、Claude 与 Gemini 精细 Clash 分流规则教程
seoTitle: Clash AI 分流规则配置教程（2026–2027）：ChatGPT、Claude 与 Gemini 分区固定出口防风控
description: 教你在 Clash Verge Rev、Clash Party、FlClash 与 Stash 中通过本地 Merge 覆写或 JavaScript 脚本，为 OpenAI/ChatGPT、Anthropic/Claude、Google Gemini、Perplexity 与 Cursor 建立独立地区策略组，物理排除香港并隔离高频自动测速，彻底告别跨区降智与地区报错。
schemaType: TechArticle
categoryLabel: 使用教程 · AI 分流规则
dataStatus: 实操教程
reviewedAt: '2026-12-17'
datePublished: '2026-12-17'
dateModified: '2026-12-17'
sourceRef: Mihomo 规则语法、光速云 2026-08-19 解锁实测与 AI 办公档案
breadcrumbLabel: AI 精细分流规则教程
faqItems:
  - q: 为什么不能让 ChatGPT 和 Claude 走 Clash 的“自动测速（url-test）”节点组？
    a: 自动测速组会每隔几分钟根据延迟波动在新加坡、日本、香港、美国之间自动切换出口 IP。对于 AI 平台风控系统而言，单一账号在十几分钟内跨越多个国家或地区请求接口属于高危异常行为，极易触发 Cloudflare 人机验证、会话降智（模型回答质量变差）甚至封号。正确做法是为 AI 策略组使用手动选择（select）固定单一低风控地区节点，或者设置超长间隔与回退机制。
  - q: 为什么把 Gemini 和 ChatGPT 放在同一个 AI 节点组里还是经常报错？
    a: 因为各家 AI 厂商的地区白名单与 IP 风险数据库并不一致。以本站 2026-08-19 光速云 62 节点同批次实测为例，日本与美国节点普遍顺利通过了 OpenAI 检测，但同一批日本、美国、香港与台湾节点对 Google Gemini 的检测却全线失败，只有新加坡、土耳其与马来西亚节点通过了 Gemini。因此必须将 OpenAI/Claude 与 Gemini 拆分成两个独立的策略组分别指向各自最稳的地区。
  - q: 为什么机场节点列表里写着“香港专线支持 OpenAI”，但我用电脑浏览器还是打不开？
    a: 这通常是因为所谓“香港解锁”仅对部分移动端 App 或特定内部落地路由有效。在 2026-08-19 光速云 62 节点实测图中，全部 20 个香港专线节点的 OpenAI 列均明确标注为“仅 APP（HK）”。在电脑浏览器访问 chatgpt.com、调用 API 或使用 Claude/Gemini 网页端时，香港节点极其容易被风控拒绝，必须通过 Clash 规则物理剔除香港节点。
  - q: 为什么浏览器访问 ChatGPT 正常，但 Cursor、Claude Code 或终端 Python 脚本依然报地区受限？
    a: 因为浏览器的请求遵循了“系统代理（System Proxy）”，而终端命令行工具（curl、Python、Node.js）以及部分桌面 AI IDE 底层进程默认不读取系统 HTTP 代理设置，导致它们依然通过本地国内宽带直连发送请求。解决方式是在桌面客户端开启 TUN 虚拟网卡模式，或在终端显式导出代理环境变量，同时在客户端确认包含对应的 AI API 域名。
  - q: 改完分流规则并切到新加坡或日本节点后，为什么 Gemini 或 Claude 页面还是提示地区不支持？
    a: 有三个常见残留原因：第一，浏览器本地缓存了先前在香港或直连状态下写入的 Cookie 和 LocalStorage，开一个无痕隐私窗口测试即可立刻验证；第二，浏览器关闭前建立的 HTTPS 或 HTTP/3 长连接尚未断开，需要在 Clash 客户端的“连接（Connections）”面板点击关闭全部连接；第三，宽带开启了原生 IPv6 但客户端未接管，导致部分双栈域名通过直连 IPv6 暴露了真实归属地。
  - q: 把本地覆写规则写好之后，下次机场更新订阅会不会把我的 AI 分流冲掉？
    a: 只要不直接修改机场原订阅文件就不会被冲掉。正确的做法是将 AI 分流规则写在 Clash Verge Rev / Clash Party 的“全局扩展覆写（Merge）”或“全局扩展脚本（Script）”中，或者在 OpenClash/Nikki 中使用覆写/Mixin 挂载。每次机场刷新拉取新节点后，客户端都会在本地内存里重新把你的 AI 规则拼回到最高优先级顶部。
  - q: 如果我购买了自带专属客户端的机场（不能导出标准 Clash YAML），还能用本教程的精细规则吗？
    a: 通常不能。仅提供自家封闭式客户端而不开放第三方 Clash 订阅的服务（如飞猫云、隐形人等）往往只支持全局或自带粗粒度规则，无法让用户自行编写 prepend-rules 或 JavaScript 正则拆组脚本。重度依赖多 AI 平台与开发者 IDE 的用户，选型时应优先确认机场开放标准 Clash / Mihomo 订阅导入。
---

# ChatGPT、Claude 与 Gemini 精细 Clash 分流规则教程

## 核心防风控架构（Answer-First）

在 2026–2027 年的 AI 办公与软件开发场景中，很多用户依然把所有海外流量混在同一个“自动选择”代理组里，或者在机场面板随手点一个香港节点就直接去登 ChatGPT、Claude 和 Google AI Studio。结果往往是：<strong>香港看港台剧很爽，但一打开 Claude 就跳封号警告；日本节点跑 ChatGPT 飞快，切到 Gemini 却弹出所在地区不支持；或者每隔十分钟节点自动切换一次 IP，导致正在跑长任务的 AI 会话突然弹出人机验证</strong>。

解决 AI 跨区报错与账号风控的核心工程方案，只有一句话：<strong>将 AI 流量从日常浏览组彻底剥离，拆分为“组 A：OpenAI / Claude / Perplexity”与“组 B：Google Gemini / AI Studio”两个纯手动固定（`select`）策略组，在节点候选池中物理剔除香港与中国大陆，并开启桌面 TUN 模式接管所有 IDE 与终端请求。</strong>

<InPageToc />

## 一、AI 平台风控底层逻辑：为什么自动测速会触发封号与降智

要让规则真正扛住长期高频使用，必须先明白 AI 平台与普通网页在风控机制上的本质差异：

| 风险维度 | 普通海外网站（如 GitHub、维基百科） | 现代 AI 平台（OpenAI、Anthropic、Google AI） | 错误配置导致的典型后果 |
| :--- | :--- | :--- | :--- |
| <strong>IP 连续性要求</strong> | 极低；每次请求换不同国家 IP 也能正常返回页面 | <strong>极高</strong>；同一登录态若在短时间内跨越新/日/美多国 IP，立刻触发风控标记 | 频繁弹出 Cloudflare 盾、ChatGPT 回答降智、Claude 账号直接停用 |
| <strong>出口地区白名单</strong> | 几乎全球通行（含香港、澳门） | 严格禁止中国大陆、香港及部分受限地区；且各厂商白名单不同 | 香港节点打开网页直接报地区受限，或被迫限制仅能用移动端 App |
| <strong>IP 信誉与 ASN</strong> | 机房 IP 与住宅 IP 体验差异不大 | 对高并发滥用机房段极为敏感，多人共用低质量节点极易被连坐 | 页面能打开但反复转圈、`Something went wrong` 或验证码死循环 |
| <strong>DNS 与 IPv6 一致性</strong> | 解析错区顶多 CDN 变慢一点 | 若 DNS 走国内解析或原生 IPv6 直连泄露出真实归属，即使代理正常也会被拒 | 明明连着日本/新加坡节点，网页端依然提示“您所在的国家/地区不受支持” |

正因如此，给 AI 流量配置分流规则时必须遵守三条铁律：
1. <strong>绝对不用 `url-test` 自动切换节点：</strong> 日常浏览香港网站可以用自动测速挑延迟最低的节点，但 AI 策略组务必设为 `type: select`（手动固定选定某一个稳定的日本、新加坡或美国节点），只要当前节点没断流就不要轻易来回切换国家。
2. <strong>物理隔离香港（HK）节点：</strong> 香港虽然延迟最低（华南仅 20ms 左右），但却是 OpenAI、Claude 与 Gemini 共同的高危禁区。在策略组候选列表里必须通过正则表达式把香港、澳门节点彻底过滤掉。
3. <strong>不同 AI 厂商不强行绑死同一地区：</strong> 当你手头的机场日本节点只通 OpenAI 不通 Gemini 时，把它们强行绑在同一个分组只会顾此失彼，拆成两个独立分组才是零折腾解法。

## 二、2026–2027 AI 工具地区实测矩阵与节点匹配表

理论之外，更需要对照真实实测数据来定规则。根据本站实验室归档的 [光速云 2026-08-19 62 节点三网及 70 节点 VLESS 实测样本](/performance/guangsuyun-lab/)，我们可以清晰看到同一家机场、甚至同一 ASN 组织下的节点在不同 AI 平台上的真实差异：

| AI 服务与核心域名 | 实测可用规律与风控敏感度 | 推荐优先锁定地区 | 必须避开的雷区与原因 |
| :--- | :--- | :--- | :--- |
| <strong>OpenAI / ChatGPT</strong>（`openai.com`、`chatgpt.com`） | 日、美、新三地 VLESS 与 Shadowsocks 主力节点稳定解锁；对频繁跨国切换敏感 | <strong>日本、新加坡、美国</strong>（低风控分节点，如实测 `LOW(9)` 的日本或 `LOW(1)` 的美国段） | 避开<strong>香港专线</strong>（2026-08-19 62 节点实测图明确标注“仅 APP（HK）”，网页与 API 极易受限） |
| <strong>Anthropic / Claude</strong>（`anthropic.com`、`claude.ai`） | 风控全网最严；强烈要求出口 IP 长期固定且避免多人高滥用节点 | <strong>美国、日本、新加坡</strong>（固定单一节点长期不换，切勿与流媒体混切） | 严禁香港节点；严禁在账号登录期间在美/日/新之间反复横跳 |
| <strong>Google Gemini / AI Studio</strong>（`gemini.google.com`、`aistudio.google.com`） | 地区策略与 OpenAI 完全独立！在 2026-08-19 62 节点图中仅 SG/TR/MY 通过 | <strong>新加坡（SG）</strong>（延迟 60–113ms 且单流吞吐高），次选马来西亚/土耳其 | 避开实测全线失败的<strong>美国、日本、香港与台湾</strong>节点；注意日本与新加坡虽同属 `AS401243`，但实测只有新加坡通过 Gemini |
| <strong>Perplexity / Poe</strong>（`perplexity.ai`、`poe.com`） | 对常规非港节点兼容性较好 | <strong>日本、新加坡、美国</strong> | 避开香港与明显高风控报错的节点编号 |
| <strong>AI 编程 IDE</strong>（`cursor.com`、`cursor.sh`、`copilot`） | 兼具长连接补全（要求低延迟）与底层大模型接口调用（要求防风控） | <strong>日本或新加坡</strong>（兼顾 60–80ms 低 RTT 与高风控通过率） | 必须配合桌面 <strong>TUN 模式</strong>，否则代码编辑器内置代理进程容易绕过系统代理 |

关于更多开发者 AI CLI 工具与模型路由场景的汇总档案，可以延伸对照 [AI 办公与 31 款 AI 工具全景矩阵](/scenarios/ai-office/)。

## 三、可复制的生产级 Mihomo 本地 Merge 覆写模板

前面提到过，直接修改机场下载下来的原始 YAML 会导致下次刷新订阅时改动被全部清空，而提交到陌生在线转换站又会泄露订阅 Token。在 [Clash Verge Rev](/clients/clash-verge-rev/)、[Clash Party](/clients/clash-party/)、[Clash Nyanpasu](/clients/clash-nyanpasu/) 或 [FlClash](/clients/flclash/) 中，最零门槛的持久化方案是使用 <strong>全局扩展覆写（Global Merge）</strong> 或单订阅的 Merge 覆写。

右键你的覆写配置选择编辑，将下面这套经过实测校验的完整 YAML 模板粘贴保存即可：

```yaml
# =========================================================================
# Mihomo / Clash Verge Rev AI 精细分流生产级 Merge 覆写模板
# 使用前确认：请将规则末尾的策略组名称（AI-OpenAI-Claude / AI-Gemini / PROXY）
# 替换为你的订阅里实际存在的组名；若无独立分组，请直接跳至第四章使用 JS 脚本自动创建
# =========================================================================

# 1. 开启域名嗅探：防止桌面 AI 客户端或部分终端请求按解析后的 IP 直接绕过域名分流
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

# 2. 确保 DNS 不发生本地直连泄漏（与 Fake-IP 协同）
dns:
  respect-rules: true
  fake-ip-filter-mode: blacklist
  fake-ip-filter:
    - "*.lan"
    - "*.local"
    - "time.*.com"
    - "ntp.*.com"
    - "+.weixin.qq.com"

# 3. 顶部前置最高优先级规则：自上而下匹配，压倒机场默认规则
prepend-rules:
  # --- 组 B：Google Gemini 与 AI Studio 专项（定向锁定新加坡等实测通过地区） ---
  - DOMAIN-SUFFIX,gemini.google.com,AI-Gemini
  - DOMAIN-SUFFIX,generativelanguage.googleapis.com,AI-Gemini
  - DOMAIN-SUFFIX,aistudio.google.com,AI-Gemini
  - DOMAIN-SUFFIX,makersuite.google.com,AI-Gemini
  - DOMAIN-SUFFIX,deepmind.com,AI-Gemini
  - DOMAIN-SUFFIX,deepmind.google,AI-Gemini
  - DOMAIN-SUFFIX,bard.google.com,AI-Gemini
  - DOMAIN-KEYWORD,alkalimakersuite-pa,AI-Gemini

  # --- 组 A：OpenAI / ChatGPT 与 Auth0 认证域名（绑定日本、新加坡或美国固定节点） ---
  - DOMAIN-SUFFIX,openai.com,AI-OpenAI-Claude
  - DOMAIN-SUFFIX,chatgpt.com,AI-OpenAI-Claude
  - DOMAIN-SUFFIX,oaistatic.com,AI-OpenAI-Claude
  - DOMAIN-SUFFIX,oaiusercontent.com,AI-OpenAI-Claude
  - DOMAIN-SUFFIX,ai.com,AI-OpenAI-Claude
  - DOMAIN-SUFFIX,auth0.com,AI-OpenAI-Claude
  - DOMAIN-SUFFIX,identrust.com,AI-OpenAI-Claude
  - DOMAIN-KEYWORD,openai,AI-OpenAI-Claude

  # --- 组 A：Anthropic / Claude（高敏风控，切忌切节点） ---
  - DOMAIN-SUFFIX,anthropic.com,AI-OpenAI-Claude
  - DOMAIN-SUFFIX,claude.ai,AI-OpenAI-Claude
  - DOMAIN-SUFFIX,claude.com,AI-OpenAI-Claude

  # --- 组 A：Perplexity、Poe 与 AI 编程工具 ---
  - DOMAIN-SUFFIX,perplexity.ai,AI-OpenAI-Claude
  - DOMAIN-SUFFIX,poe.com,AI-OpenAI-Claude
  - DOMAIN-SUFFIX,cursor.sh,AI-OpenAI-Claude
  - DOMAIN-SUFFIX,cursor.com,AI-OpenAI-Claude
  - DOMAIN-SUFFIX,cursorapi.com,AI-OpenAI-Claude
  - DOMAIN-SUFFIX,githubcopilot.com,AI-OpenAI-Claude
  - DOMAIN-SUFFIX,api.individual.githubcopilot.com,AI-OpenAI-Claude
  - DOMAIN-SUFFIX,groq.com,AI-OpenAI-Claude
  - DOMAIN-SUFFIX,x.ai,AI-OpenAI-Claude
  - DOMAIN-SUFFIX,grok.com,AI-OpenAI-Claude
```

<strong>关键避坑提示：</strong>
1. 不要漏掉 `auth0.com` 与 `generativelanguage.googleapis.com`：很多用户只写了 `chatgpt.com` 或 `gemini.google.com`，结果登录授权页跳转 `auth0.com` 时落入了香港节点，或者调 Gemini API 时走了美/日节点，导致整个流程卡死。
2. 记住规则顺序优先级：把 `gemini.google.com` 等精准域名写在 `google.com` 或通用 `RULE-SET` 前面。否则一旦机场原订阅把 `google.com` 统一分给香港默认组，Gemini 就会顺带被香港拦截。

## 四、进阶 JavaScript 脚本覆写：自动拆组并物理剔除香港节点

如果你买的机场原本根本没有 `AI-OpenAI-Claude` 和 `AI-Gemini` 这两个策略组，用上面纯 YAML Merge 模板时会报错找不到策略组名。这时候直接在 Clash Verge Rev 或 Clash Party 中启用 <strong>全局扩展脚本（Global Script）</strong>，让客户端在本地自动读取机场全部节点，用正则按地区拆分、物理删掉香港节点，再自动组装出两个互不干扰的 AI 手动固定组：

### 为什么推荐脚本自动构建“物理无港”候选池？

在实际机场运维中，服务商随时会调整节点命名格式、增减地区或临时下线旧编号。例如本站 [光速云实测实验室](/performance/guangsuyun-lab/) 对比 2026-08-11 与 2026-08-19 两个批次时就发现，短短八天内同一家机场的节点命名就经历过从竖线分隔（`HK|香港|02`）到中文前缀（`香港专线04`）再到协议前标（`HK香港01`、`电信-香港01`）的多次演变。如果用静态节点列表写死策略组，机场只要改一次节点名字，整个配置文件就会直接报错失效；而通过下方脚本里的正则表达式按“地区关键词 + 物理排除香港/澳门/中国”动态筛选，哪怕机场把日本节点改名为 `Tokyo-01` 或 `日本高速09`，本地依然能精准收入囊中并彻底封死香港节点流入 AI 组的所有可能。

同时请留意：如果你同时还配置了 [Stash](/clients/stash/)（iOS/iPadOS）或 [Shadowrocket](/clients/shadowrocket/)，iOS 端不支持直接使用桌面端 Clash Verge Rev 的 JavaScript 扩展接口，因此在手机端可直接在 Stash 的本地覆写文件中使用对应的正则策略组规则（`include-all: true` 配合 `filter`），达到同样的物理剔除香港效果。

```javascript
// =========================================================================
// Clash Verge Rev / Mihomo AI 专属自动拆组 JavaScript 脚本
// 功能：保留机场原有日常代理，自动生成 AI-OpenAI-Claude 与 AI-Gemini 手动固定组
// =========================================================================

function main(config) {
  if (!config || !Array.isArray(config.proxies) || config.proxies.length === 0) {
    return config;
  }

  // 1. 过滤掉流量提示、官网通知等非真实节点
  const junkRegex = /剩余|流量|过期|到期|重置|官网|网址|订阅|套餐|群组|通知|Traffic|Expire/i;
  const validProxies = config.proxies.filter((p) => p && p.name && !junkRegex.test(p.name));
  if (validProxies.length === 0) return config;

  const allNames = validProxies.map((p) => p.name);

  // 2. 按地区精确抓取候选节点（严格排除香港、澳门与回国提示）
  const excludeHK = (name) => !/香港|港|HK|Hong\s?Kong|澳门|MO|回国|中国|CN/i.test(name);
  const sgNodes = allNames.filter((n) => /新加坡|狮城|坡|SG|Singapore/i.test(n) && excludeHK(n));
  const jpNodes = allNames.filter((n) => /日本|日|JP|Japan|东京|大阪/i.test(n) && excludeHK(n));
  const usNodes = allNames.filter((n) => /美国|美|US|United\s?States|America|洛杉矶|硅谷/i.test(n) && excludeHK(n));
  const trMyNodes = allNames.filter((n) => /土耳其|TR|马来西亚|MY/i.test(n) && excludeHK(n));
  const nonHkAll = allNames.filter(excludeHK);

  // 组 A 候选池：日、新、美优先，其次其余非港节点
  const openAiPool = [...new Set([...jpNodes, ...sgNodes, ...usNodes, ...nonHkAll])];
  // 组 B 候选池：实测 Gemini 通过率最高的新加坡、马来、土耳其排最前面
  const geminiPool = [...new Set([...sgNodes, ...trMyNodes, ...usNodes, ...jpNodes, ...nonHkAll])];

  // 3. 在原有 proxy-groups 顶部插入两大固定型（select）AI 策略组（绝不用 url-test）
  config["proxy-groups"] = config["proxy-groups"] || [];
  const aiGroups = [
    {
      name: "AI-OpenAI-Claude",
      type: "select",
      proxies: openAiPool.length > 0 ? openAiPool : allNames,
    },
    {
      name: "AI-Gemini",
      type: "select",
      proxies: geminiPool.length > 0 ? geminiPool : allNames,
    },
  ];

  // 去除可能同名的旧组后置顶
  const existingNames = new Set(aiGroups.map((g) => g.name));
  config["proxy-groups"] = [
    ...aiGroups,
    ...config["proxy-groups"].filter((g) => !existingNames.has(g.name)),
  ];

  // 4. 在原有 rules 顶部插入精确 AI 分流规则
  const aiRules = [
    "DOMAIN-SUFFIX,gemini.google.com,AI-Gemini",
    "DOMAIN-SUFFIX,generativelanguage.googleapis.com,AI-Gemini",
    "DOMAIN-SUFFIX,aistudio.google.com,AI-Gemini",
    "DOMAIN-SUFFIX,makersuite.google.com,AI-Gemini",
    "DOMAIN-SUFFIX,deepmind.com,AI-Gemini",
    "DOMAIN-SUFFIX,openai.com,AI-OpenAI-Claude",
    "DOMAIN-SUFFIX,chatgpt.com,AI-OpenAI-Claude",
    "DOMAIN-SUFFIX,oaistatic.com,AI-OpenAI-Claude",
    "DOMAIN-SUFFIX,oaiusercontent.com,AI-OpenAI-Claude",
    "DOMAIN-SUFFIX,auth0.com,AI-OpenAI-Claude",
    "DOMAIN-SUFFIX,anthropic.com,AI-OpenAI-Claude",
    "DOMAIN-SUFFIX,claude.ai,AI-OpenAI-Claude",
    "DOMAIN-SUFFIX,perplexity.ai,AI-OpenAI-Claude",
    "DOMAIN-SUFFIX,cursor.sh,AI-OpenAI-Claude",
    "DOMAIN-SUFFIX,cursor.com,AI-OpenAI-Claude",
    "DOMAIN-SUFFIX,githubcopilot.com,AI-OpenAI-Claude",
  ];

  config.rules = [...aiRules, ...(config.rules || [])];
  return config;
}
```

保存脚本并重新刷新订阅后，你会在“代理（Proxies）”界面最顶部看到干净的 `AI-OpenAI-Claude`（点开手动固定选一个稳定的日本或美国节点）和 `AI-Gemini`（点开手动固定选一个新加坡节点）。这样即使你的日常主力组一直放在香港 20ms 低延迟节点上，打开两个 AI 网页也依然自动分道扬镳、零干扰运行。

## 五、桌面 IDE 与终端 CLI（Cursor、Claude Code、Codex、Python）接管 SOP

配置好浏览器分流只是第一步。对于开发者来说，更常见的问题是：<strong>“网页版 ChatGPT 和 Claude 都能用，一进终端跑 Claude Code、Codex、Python OpenAI SDK 或者用 Cursor Tab 补全就超时报错 `403 unsupported_country_region_territory`”</strong>。核心原因在于终端和原生桌面程序往往无视系统代理。

按以下两步即可彻底打通：

1. <strong>桌面端首选直接开启 TUN 虚拟网卡模式：</strong> 在 [Clash Verge Rev](/clients/clash-verge-rev/) 启用 Service Mode 并打开 TUN 开关（详见 [系统代理与 TUN 虚拟网卡配置教程](/guides/tun-and-rules/)）。开启 TUN 后，操作系统内核网络栈会把终端里 `curl`、`git`、Python `httpx`/`requests`、Node.js `fetch` 以及 Cursor / VS Code Copilot 的所有 TCP 与 UDP 流量全部强制拉进 Mihomo 规则引擎，无需在每个程序里单独填代理端口。
2. <strong>无 TUN 权限环境（如远程服务器或临时受限终端）使用环境变量注入：</strong> 如果当前不便开 TUN，直接在终端会话中显式指定客户端本地混合端口（请按实际软件设置替换为 `7897` 或 `7890`）：

```bash
# macOS / Linux Zsh/Bash 临时为当前终端会话开启全协议代理
export http_proxy="http://127.0.0.1:7897"
export https_proxy="http://127.0.0.1:7897"
export all_proxy="socks5://127.0.0.1:7897"

# Windows PowerShell 临时为当前终端会话开启代理
$env:HTTP_PROXY="http://127.0.0.1:7897"
$env:HTTPS_PROXY="http://127.0.0.1:7897"
```

额外提示：Node.js 早期版本与部分 CLI 工具默认不自动读取系统代理，即使开了系统代理也必须配合 TUN 或上述 `HTTPS_PROXY` 环境变量；同时建议检查 Chrome/Edge 是否开启了 HTTP/3（QUIC）并确保分流规则和 Fake-IP 正常拦截 UDP 443，防止浏览器绕过长连接检测。

## 六、三步命令行与日志验收：确认 AI 流量 100% 精准落地

每次调整 AI 规则后，切忌凭感觉以为配置成功，按下面三步做完 30 秒验真，确保没有暗漏：

1. <strong>第一查：清空客户端旧长连接。</strong> 进入 Clash Verge Rev 的<strong>“连接（Connections）”</strong>标签页，点击右上角垃圾桶或关闭全部连接图标，强迫浏览器与 IDE 断开复用旧通道，重新发起握手。很多用户改完规则立马刷新网页发现还是报错，本质就是浏览器正复用着 2 分钟前通过香港节点建立的 HTTP/2 或 QUIC 长连接，没有走新规则重建握手。
2. <strong>第二查：实时抓包看规则与链路列。</strong> 打开浏览器无痕模式分别访问 `chatgpt.com`、`claude.ai` 与 `gemini.google.com`，立刻切回客户端“连接”页并在搜索栏分别输入 `openai`、`claude`、`gemini`。确认每一条连接的<strong>规则（Rule）</strong>列都精确命中了你写入的 `DOMAIN-SUFFIX`，且<strong>链路（Chains）</strong>列确实显示为 `AI-OpenAI-Claude → 日本/美国节点` 以及 `AI-Gemini → 新加坡节点`。如果某条静态资源或验证请求（比如 `auth0.com` 或 `challenges.cloudflare.com`）落进了日常香港代理组，请立刻补入对应规则列表。
3. <strong>第三查：命令行模拟 API 目标探测验证真实出口地区。</strong> 在开启 TUN 或注入代理端口的终端下，用 `curl` 查看目标平台边缘节点看到的实际出口信息，顺便核对浏览器或命令行工具是否发生了未预期的 IPv6 绕路：

### 移动端（iPhone / Android）AI 分流验证要点

如果你在手机上使用 [Shadowrocket](/clients/shadowrocket/)、[Stash](/clients/stash/) 或 [Clash Meta for Android](/clients/clash-meta-for-android/) 访问 ChatGPT 与 Gemini 官方 App，请特别注意手机端缓存比电脑浏览器更顽固：切换完节点或修好规则后，务必先把 ChatGPT 或 Gemini App 从后台任务卡片彻底划掉重开，同时在移动端客户端的“连接/最近请求”日志中核对 `api.openai.com`、`chatgpt.com` 与 `generativelanguage.googleapis.com` 均命中了目标非港分组，避免手机自带的蜂窝/Wi-Fi 双通道切换（如苹果“无线局域网助理”）在信号波动瞬间触发直连回退。

```bash
# 验证 OpenAI 接口可到达性及 Cloudflare CDN 识别到的出口国家代码（loc=）
curl -s https://chatgpt.com/cdn-cgi/trace | grep -E "ip=|loc=|colo="

# 验证 Google Gemini 域名连通与 TLS 握手（注意观测响应头与状态码）
curl -I -s -o /dev/null -w "Gemini HTTP状态: %{http_code} | 远端耗时: %{time_total}s\n" https://gemini.google.com
```

如果在 `chatgpt.com/cdn-cgi/trace` 输出中看到的 `loc=` 明确显示为你锁定的 `JP`、`SG` 或 `US`（绝对不能出现 `CN` 或 `HK`），同时 Gemini 返回正常 `200` 或 `302` 重定向而非拦截页，说明整套 AI 精细分流已经达到生产可用水准。若依然遇到异常，可对照下表快速定位：

| 验收异常现象 | 最可能的隐蔽漏网根因 | 精准修正动作 |
| :--- | :--- | :--- |
| `cdn-cgi/trace` 显示 `loc=HK`，但明明在组里选了日本 | 规则漏了或写在了机场规则后面，被机场原订阅的 `MATCH` 或 `Google`/`Apple` 组截走 | 把 AI 规则放到 `prepend-rules` 最顶部或用 JS 脚本置顶 |
| `cdn-cgi/trace` 的 `ip=` 显示是 IPv6 地址且 `loc=CN` | 家庭宽带分配了公网 IPv6，客户端未接管 IPv6 流量导致直连穿透 | 按 [DNS 与地区受限排障](/troubleshooting/dns-tun/) 关闭客户端未接管的 IPv6 或开启 IPv6 代理 |
| 终端测试 `loc=JP` 正常，浏览器里打开页面仍报地区不支持 | 浏览器保留了之前访问失败写入的缓存与 Cookie；或浏览器自带安全 DoH 走直连 | 清理对应域名站点 Cookie 用无痕窗测试；关闭浏览器强制直连 DoH |
| 同一节点昨天能用，今天突然弹 `403` 或无限人机验证 | 该共享节点出口 IP 近期被大量用户高频请求触发目标平台临时限流 | 手动在 `AI-OpenAI-Claude` 切到同一国家另一个低风险编号节点并保持固定 |
