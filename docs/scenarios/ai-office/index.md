---
title: AI 办公网络条件与 31 款主流 AI 生产力工具档案
seoTitle: AI 办公机场选型与 31 款 AI 工具指南：ChatGPT、Claude、Gemini、Cursor 网络条件
description: 系统梳理 AI 工具知识库 V1.0 收录的全部 31 款主流 AI 办公、编程、研究、翻译与本地自动化工具官方入口与网络边界，结合 2026-08-19 光速云 62 节点与 70 节点实测数据深度剖析 OpenAI、Claude、Gemini、Perplexity 与 Cursor 地区风控机制，附双 AI 隔离 Clash YAML、IDE 与 CLI 终端 TUN 配置、防封号清单与 Ollama 本地离线工作流。
schemaType: CollectionPage
categoryLabel: 使用场景 · AI 办公与工具库
dataStatus: AI工具知识库 V1.0 核对
reviewedAt: '2026-12-17'
datePublished: '2026-12-17'
dateModified: '2026-12-17'
sourceRef: 通用AI工具大全知识库 V1.0（31款工具）；2026-08-19 实测解锁截图
breadcrumbLabel: AI 办公与工具库
faqItems:
  - q: 机场节点能打开 ChatGPT 网页，是否就代表账号绝对安全不会封号？
    a: 不是。OpenAI、Anthropic 与 Google 的风控体系同时评估注册手机号与邮箱历史、支付卡发卡行与账单地址、登录出口 IP 声誉、短时间跨国跳变频率以及是否存在多人共享账号行为。机场节点只解决网络可达性，与平台账号合规资格相互独立；最佳实践是在 Clash 中为 AI 域名绑定固定单一地区节点，严禁挂载自动测速组来回切换国家。
  - q: 为什么在 2026-08-19 实测中，日本、美国、香港、台湾节点都用不了 Google Gemini，只有新加坡通过？
    a: Google Gemini 对数据中心 IP 段与特定地区实施了比 OpenAI 更细粒度的子网封锁策略。以 2026-08-19 光速云三网 62 节点实测截图为例，香港专线、台湾、日本与美国节点在该批次 Gemini 检测中全线失败，仅有新加坡（SG01 至 SG10）、土耳其01 与马来西亚01/02 通过；即便日本与新加坡同属 AS401243 组织，两者结果依然相反。因此重度 Gemini 用户必须在 Clash 中把 Gemini 相关域名单独拆组并固定指向新加坡节点。
  - q: 为什么同样连香港节点，手机 ChatGPT App 有时能用，电脑网页版却打不开或报错？
    a: 这与 2026-08-19 62 节点 Shadowsocks 实测中香港专线普遍标出的“OpenAI 仅 APP（HK）”现象完全一致。移动端 App 与网页端访问的认证接口、CDN 边缘节点和风控校验路径存在差异，香港地区长期属于 OpenAI 与 Anthropic 的受限区域。无论手机还是电脑，都应将 OpenAI 与 Claude 流量固定分流至日本、新加坡或美国节点，不要依赖香港节点侥幸访问。
  - q: 浏览器已经能正常打开 ChatGPT 和 Claude，为什么 Cursor、Claude Code、OpenAI Codex 或 Python 脚本还是连接超时？
    a: 因为绝大多数命令行工具（CLI）、语言运行时（Python、Node.js、Go）与桌面 AI IDE 的底层代理进程默认不读取操作系统浏览器代理设置，或者对 SOCKS5 认证和 HTTP/2 代理握手支持不完整。最彻底的解法是在 Clash Verge Rev、FlClash 或 Surge 中开启 TUN 虚拟网卡模式，在操作系统网络层统一接管全部 TCP 与 DNS 流量，同时对特定终端补充设置 HTTPS_PROXY 环境变量。
  - q: ChatGPT Plus 会员、Claude Pro 会员与它们的开发者 API 额度是通用的吗？
    a: 完全不通用。ChatGPT 网页订阅与 OpenAI Platform API 计费账户独立核算，OpenAI Codex 终端工作流需区分账号登录额度与 API Key 计费；同样，Claude 网页端与 Claude Code、Anthropic API 分别管理；Google Gemini 消费级入口、Workspace 集成、Google AI Studio 免费试验额度与生产 API 价格也各自独立。切勿混同订阅权益与 API 余额。
  - q: 使用 DeepSeek、Kimi、千问、豆包和腾讯元宝等国内 AI 工具时，应该走代理还是直连？
    a: 务必配置为 DIRECT 国内直连。国产对话助手与国内云端 API 的服务器部署在中国大陆，如果误走海外代理节点，不仅会平白绕路增加 100ms 至 300ms 延迟、浪费宝贵的机场月流量，还可能因为海外机房 IP 触发国内平台的验证码校验或登录异常风控。
  - q: 为什么在 Clash 里给 AI 工具配置分流规则时，千万不要把 AI 策略组设为 url-test 自动测速？
    a: 因为 url-test 会每隔几分钟根据延迟波动自动在不同节点甚至不同国家之间来回切换出口 IP。对于 Anthropic Claude 与 OpenAI 而言，同一个登录会话在半小时内先后从日本、美国、新加坡发起请求，极易被风控引擎判定为账号共享或凭据泄露，直接触发强制登出、风控降智甚至永久封禁。AI 策略组必须使用 select 类型手动锁定单一稳定节点。
  - q: 在 Cursor 或 Devin Desktop（原 Windsurf）中高频调用 Claude 或 GPT 模型，需要多少月流量？
    a: 纯代码补全与多轮代理对话本身消耗流量很低，每天高强度编码 6 小时通常每月仅消耗 10GB 至 25GB；但开发者同时会伴随 GitHub 仓库拉取、npm/pip/cargo 依赖安装、Docker 镜像拉取与文档查阅，综合月耗一般在 40GB 至 150GB。建议选择 120GB 至 200GB/月的专线月付套餐作为主力，并将国内软件镜像源配置为直连以节省流量。
  - q: 哪些敏感办公场景绝对不应该上传到公网 AI 网页，应该如何用本地模型替代？
    a: 包含公司未公开源代码、客户个人身份信息、财务底稿、法务保密合同与内部凭据密钥的数据，严禁直接粘贴至任何消费级公网 AI 对话框。此类场景应使用 Ollama 或 LM Studio 在本机部署开源权重模型执行离线摘要、翻译与代码审查，同时切记不要把本地 API 监听端口未经鉴权暴露在公网或不可信局域网中。
  - q: 通过 OpenRouter、Dify 或 n8n 编排多模型自动化工作流时，网络和合规上有哪些常见盲区？
    a: 主要有三点：第一，自托管容器（Docker 内的 Dify 或 n8n）默认无法直接共享宿主机的局部浏览器代理，需要通过宿主机代理网关或软路由透明代理打通出站网络；第二，OpenRouter 等多模型路由服务的数据留存与底层供应商策略各不相同，不可默认所有模型均零留存；第三，n8n 等自动化流程必须设置错误分支、人工审批门控与密钥隔离，严禁将 API Key 硬编码进公开工作流模板。
  - q: 本站收录的 31 款 AI 生产力工具如何核实最新价格、模型能力与地区限制？
    a: 本站 AI 工具档案严格遵循“区分官方资料与实测状态”的编辑原则，每款工具均标注了可核验的官方入口与核心限制边界。由于海外与国内 AI 产品的模型版本、定价档位、地区白名单与数据处理条款变更极快，在正式付费或引入生产工作流前，请务必点击对应官方入口核对最新服务条款与账户资格。
---

# AI 办公网络条件与 31 款主流 AI 生产力工具档案

## AI 办公选网四条铁律与交互工具目录（Answer-First）

使用 <strong>ChatGPT、Claude、Gemini、Perplexity、Cursor、Claude Code、OpenAI Codex</strong> 等海外 AI 生产力工具时，网络架构的质量直接决定了你的日常工作流是“丝滑提效”，还是“整天被地区拦截、Cloudflare 无限验证、`403 Forbidden` 和终端超时打断”。必须提前申明一条客观边界：<strong>AI 平台账号资格、会员付费条款、API 余额规则与网络订阅（机场）服务完全独立，本站不承诺任何一家机场能够永久、100% 无条件解锁全部 AI 平台。</strong>

结合本站归档的 31 款 AI 生产力工具特性与 2026-08-19 实测截图，高效、稳定、低风控使用海外 AI 的四条实战铁律是：

1. <strong>按平台拆组固定地区出口，严禁单组乱跳：</strong> 绝对不要把所有 AI 域名塞进一个 `url-test` 自动测速节点组。常规生产级做法是拆出两个固定手选组——将 OpenAI、Anthropic Claude、Cursor、Perplexity 绑定至 <strong>日本、新加坡或美国</strong> 的单一稳定低风控节点（严格避开香港受限区）；将 Google Gemini、Google AI Studio 与 Gemini Notebook 单独绑定至实测通过的 <strong>新加坡</strong> 节点（绕开在实测中失败的美/日/港/台出口）。
2. <strong>开发者桌面端必须开启 TUN 虚拟网卡模式：</strong> 浏览器插件代理只覆盖浏览器标签页，而 Cursor、Claude Code、OpenAI Codex、Google Antigravity、GitHub Copilot CLI 与本地 Python/Node.js SDK 默认会绕过浏览器系统代理直连公网，开启 [Clash Verge Rev](/clients/clash-verge-rev/) 或 [Surge Mac](/clients/surge-mac/) 的 TUN 模式才能根治终端连接超时。
3. <strong>IP 风控声誉的优先级高于 20ms 极低延迟：</strong> 香港专线延迟虽可低至 `20ms`，但几乎所有欧美主流大模型均把香港列为受限区域；对 AI 交互而言，只要连接稳定不丢包，`65ms – 210ms` 的新加坡、日本或美国低风控出口（如实测 `LOW 1` 或 `LOW 9` 节点）在流式输出体感上完全无障碍，远比拿受限区硬连触发风控划算得多。
4. <strong>国产直连与本地离线模型形成三层协同：</strong> 把 DeepSeek、Kimi、千问、豆包、腾讯元宝等中文主力工具设为 `DIRECT` 直连提速；涉及公司保密源码、财务与法务敏感文档时，则使用下方收录的 <strong>Ollama / LM Studio</strong> 在本机运行开源权重模型，构建数据不出本机的零泄漏闭环。

### 31 款 AI 办公、编程、研究与本地工具交互检索目录

下方交互目录完整收录源自《通用 AI 工具大全知识库 V1.0》核对归档的全部 <strong>31 款生产力工具</strong>，严格聚焦<strong>对话助手（9 款）、编程开发（7 款）、本地与自动化（6 款）、办公翻译（5 款）与搜索研究（4 款）</strong>五大办公与研发核心类别，可按分类标签或关键词实时检索工具定位、限制边界与官方入口：

<AiToolsDirectory />

<InPageToc title="AI 办公网络架构与 31 款工具万字指南目录（点击跳转章节）" />

---

## 一、实测视角解码 AI 平台风控机制：OpenAI、Claude、Gemini、Perplexity 与 Cursor

很多用户把“能打开登录页”误以为“网络环境合格”，结果用了三天就遭遇 ChatGPT 降智（偷偷切换弱模型或强制弹人机验证）、Claude 直接封禁账号、Gemini 页面报错 `Gemini isn't currently supported in your country` 或 Cursor Agent 模式频繁断流。要彻底治本，必须先看懂五大主流海外 AI 生态的网络识别与风控底层逻辑，并用真实实测数据验证。

### 1. 来自 2026-08-19 光速云 62 节点与 70 节点实测的硬核证据

对照本站 [光速云三网 2Gbps 与 70 节点实测实验室](/performance/guangsuyun-lab/) 归档的原始截图（`ev-guangsuyun-telecom-20260819`、`ev-guangsuyun-cmcc-20260819`、`ev-guangsuyun-unicom-20260819` 及 `ev-guangsuyun-vless-unlock-20260819`），我们把各地区落地 ASN、IP 风险分值与 OpenAI / Gemini 实测表现放在同一张表里交叉核对：

| 地区集群与协议 | 实测落地 ASN 与组织标识 | IP 类型与风险分值 | OpenAI 实测结果（62 节点 SS / 70 节点 VLESS） | Google Gemini 实测结果（62 节点图） | 三网参考吞吐与延迟切片（08-19） |
|---|---|---|---|---|---|
| <strong>香港专线（20 节点）</strong> | `HK-LSHIY-USER-CONTENT-AS32167` | 商宽/机房 `MEDIUM(30)` | 62 图全部标为 <strong>仅 APP（HK）</strong>；70 图 VLESS 多为二级转发 US/JP（HK06/18/19/20 为 N/A） | <strong>全线失败</strong> | 电信 `20ms / 41.77MB`；移动 `23ms / 52.04MB`；联通 `66ms / 35.93MB` |
| <strong>日本集群（10 节点）</strong> | `US-KOMI-NET-AS401243` | 商宽/机房 `LOW(9)` | 62 图全绿（JP）；70 图 VLESS 9/10 解锁（JP03 为 N/A） | <strong>全线失败</strong> | 电信 `71ms / 49.38MB`；移动 `75ms / 52.89MB`；联通 `111ms / 34.50MB` |
| <strong>新加坡集群（10 节点）</strong> | `US-KOMI-NET-AS401243` | 商宽/机房 `MEDIUM(30)` | 62 图全绿（SG）；70 图 VLESS 9/10 解锁（SG07 为 N/A） | <strong>主力全绿通过（SG）</strong> | 电信 `65ms / 42.75MB`；移动 `65ms / 53.12MB`；联通 `113ms / 41.85MB` |
| <strong>美国集群（10 节点）</strong> | `US-Yancy-AS138415` | 商宽/机房 `LOW(1)` | 62 图与 70 图 VLESS <strong>全线解锁（US）</strong>（注意单线程图 US02 仅 1.60KB 异常） | <strong>全线失败</strong> | 电信 `213ms / 34.85MB`；移动 `216ms / 38.99MB`；VLESS 单流 `358.19MB` |
| <strong>台湾集群（5–10 节点）</strong> | `TW-Peg Tech-AS398993` | 商宽/机房 `MEDIUM(30)` | 62 图识别 US；70 图 VLESS 识别 TW | <strong>全线失败</strong> | 移动 `74ms / 51.92MB`；电信 `122ms / 42.67MB`；联通 `167ms / 37.49MB` |
| <strong>土耳其 / 马来西亚</strong> | `AS206991` / `AS139923` | 商宽/机房 `MEDIUM(30)` | 62 图解锁（TR / MY） | <strong>全部通过（TR / MY）</strong> | 均速约 `10.4MB – 20.4MB`（适合做 Gemini 兜底备选） |
| <strong>英 / 法 / 德 / 泰</strong> | `AS136258` | 商宽/机房 `MEDIUM(1)` | 多数解锁对应地区（德国01 在电信/移动仅几 KB 异常） | <strong>全线失败</strong> | 跨欧延迟高，不建议作为常规主力 AI 出口 |

### 2. 五大海外核心 AI 平台的风控差异拆解

1. <strong>OpenAI（ChatGPT / OpenAI Codex / API）：</strong>
   - <strong>地域封锁红线：</strong> 长期封锁中国大陆、香港、澳门及部分受制裁地区。实测中香港专线在 62 节点图明确呈现“仅 APP（HK）”——也就是说手机 App 偶尔能绕过，但电脑浏览器、WebSocket 语音流及 API 请求极易遭到 `403` 拒绝。
   - <strong>前端验证与降智机制：</strong> OpenAI 网页版接入了极其敏感的 Cloudflare 防护与自研 IP 信誉评分体系。一旦你的共享机场节点被大量脚本刷免费号，即便页面能打开，也会出现频繁弹出 Turnstile 滑块验证、长回复中途 `Something went wrong` 断连、或者 Plus 会员在后台被静默降级为低配回复。实测中风险分最低的美国 `AS138415`（`LOW 1`）与日本 `AS401243`（`LOW 9`）在稳定性上更具优势。
2. <strong>Anthropic（Claude / Claude Code / API）：</strong>
   - <strong>全行业最严苛的封号风控：</strong> 相比 OpenAI 倾向于先弹验证码或临时限流，Anthropic 对新注册账号和异常 IP 跳变采取“宁可错杀、极少人工解封”的高压策略。香港、中国大陆与高滥用机房 IP 是首要高危触发源。
   - <strong>跨区跳变致命伤：</strong> 很多开发者上午挂日本节点写代码，中午客户端 `url-test` 切去美国，晚上又被切回香港，这种短周期多国漫游模式几乎是 Claude 触发账号禁用（Account Disabled）的头号元凶。使用 Claude 与 Claude Code 必须死守单一支持的国家/地区（如固定日本或美国）且不轻易变动。
3. <strong>Google（Gemini / Google AI Studio / Gemini Notebook / Google Antigravity）：</strong>
   - <strong>子网级精确拦截与“同 ASN 异结果”：</strong> 2026-08-19 实测给出的最珍贵教训，就是日本与新加坡同属 `US-KOMI-NET-AS401243`，且日本风险分（`LOW 9`）还低于新加坡（`MEDIUM 30`），但 Gemini 却在新加坡全线绿灯、在日本和美国全线失败！这说明 Google 依赖的是自家庞大的实时流量遥测与子网地理位置库，不仅屏蔽香港与中国大陆，还会把被误判或高滥用的数据中心子网直接剔除 Gemini 资格。
   - <strong>多入口独立校验：</strong> `gemini.google.com`、`aistudio.google.com`、`generativelanguage.googleapis.com` 与 Workspace 集成产品分别校验地区、账号年龄与组织策略；Google 账号本身的关联国家归属（Google Play / 付款资料所在地区）也会叠加影响入口可用性，因此不仅要切对新加坡节点，还要确保分流规则覆盖 `googleapis.com` 下对应子域名。
4. <strong>Perplexity（AI 检索与引文研究）：</strong>
   - <strong>对高频自动化检索与 Cloudflare 挑战敏感：</strong> Perplexity 网页与 Pro Deep Research 模式高度依赖 Cloudflare 防护与长连接 SSE 流。如果节点 IP 在 Cloudflare 声誉库中得分较差，会出现刚点开搜索就陷入循环验证，或深度研究报告跑到 80% 突然断链丢失上下文。优先将其划入 `AI-OpenAI-Claude` 固定日/美/新稳定组。
5. <strong>Cursor 与现代 AI IDE（含 Devin Desktop、GitHub Copilot）：</strong>
   - <strong>混合连接特性（HTTP/2 + gRPC + 多模型转发）：</strong> Cursor 自身的鉴权与索引服务器位于海外云端，同时会在后台按用户所选模型将请求中转至 OpenAI、Anthropic 或 Google 后端。它对网络有两大特殊要求：一是**必须全链路支持长连接不中断**（单次 Agent 多文件重构可能持续 3 至 5 分钟，普通低质直连节点极易在 60 秒后 RST 掐断连接）；二是**编辑器底层依赖 HTTP/2 与 gRPC**，部分旧代理或不当系统代理配置会导致 Cursor 反复提示 `Connection failed`，此时需要在 Cursor 设置中调整 HTTP/2 兼容模式或直接启用 Mihomo TUN 模式接管底层网络。

---

## 二、五大类别 31 款 AI 办公与研发工具全量档案（一）：对话助手（9 款）与办公翻译（5 款）

为了避免“工具名字听说过一大堆，真要用时分不清入口、不知道该走代理还是直连、搞混了会员和 API 权限”，下面三章将《通用 AI 工具大全知识库 V1.0》核对归档的全部 **31 款工具**按真实工作流划分为五大操作类别，逐款拆解其定位、网络策略、账号/合规限制边界与评估方法。

### 类别一：通用对话助手（共 9 款，`AI-001` 至 `AI-009`）

这 9 款工具构成了日常知识工作的“双轨底座”：前 4 款为海外模型生态，需要稳定跨境固定出口；后 5 款为国内中文模型生态，应当配置为 `DIRECT` 国内直连以获得最低延迟并节省代理流量。

| 编号 | 工具名称 | 提供方 | 建议网络路由策略 | 核心定位与适用办公任务 | 必须核对的限制边界（源自知识库 V1.0） | 官方入口 |
|---|---|---|---|---|---|---|
| `AI-001` | <strong>ChatGPT</strong> | OpenAI | `AI-OpenAI-Claude`（固定日/新/美，避开香港） | 通用对话、写作、文件分析及多模态任务平台；实际功能依套餐、模型和入口而异 | 订阅权益不等于 API 余额；地区、年龄、账号、组织策略均可能限制功能 | [chatgpt.com](https://chatgpt.com/) |
| `AI-002` | <strong>Claude</strong> | Anthropic | `AI-OpenAI-Claude`（严锁单一支持国，禁乱跳） | 面向文本推理、文档理解、写作和知识工作的助手，与 Claude Code 及 API 分别管理 | 支持地区及产品权限应查看官方政策；长文输出不等于事实可靠 | [claude.ai](https://claude.ai/) |
| `AI-003` | <strong>Gemini</strong> | Google | `AI-Gemini-SG`（固定新加坡，绕开失败区） | Google 的通用 AI 助手；与 Gemini 模型、AI Studio 及 Workspace 集成产品属于不同入口 | 网页、App、Workspace 及 API 的地区和账户条件不同 | [gemini.google.com](https://gemini.google.com/) |
| `AI-004` | <strong>Grok</strong> | xAI（品牌与主体变化待核验） | `AI-OpenAI-Claude`（固定美/日/新） | 通用问答与信息分析助手；与 X 平台的入口、权限应分别研究 | 社交平台信息并不一定可靠；主体名称、功能与价格需核对 | [grok.com](https://grok.com/) |
| `AI-005` | <strong>DeepSeek</strong> | 深度求索 | `DIRECT`（国内直连） | 提供对话、推理及编程相关能力，另有开发者 API | 网页额度、API 计费与开放模型许可证不能混为一谈 | [chat.deepseek.com](https://chat.deepseek.com/) |
| `AI-006` | <strong>Kimi</strong> | 月之暗面 | `DIRECT`（国内直连） | 中文知识工作助手，重点研究长文档、资料整理及复杂任务的适用性 | 实际文件容量及模型权限按产品页面确认；不上传未经许可的公司资料 | [www.kimi.com](https://www.kimi.com/) |
| `AI-007` | <strong>千问（Qwen）</strong> | 阿里巴巴 | `DIRECT`（国内直连；国际版按需分流） | 中文通用 AI 助手；Qwen 模型家族、国际对话入口与云端开发平台分别管理 | 不要把开放权重模型许可直接套用于网页版服务 | [www.qianwen.com](https://www.qianwen.com/) |
| `AI-008` | <strong>豆包</strong> | 字节跳动 | `DIRECT`（国内直连） | 面向中文对话、内容创作和多模态应用；开发者服务须单独研究 | 网页、手机、企业及 API 的模型能力和使用权限可能不同 | [www.doubao.com](https://www.doubao.com/) |
| `AI-009` | <strong>腾讯元宝</strong> | 腾讯 | `DIRECT`（国内直连） | 中文 AI 助手，适合研究日常问答、文档及腾讯生态相关入口 | 不能假定所有腾讯服务数据均可被助手读取 | [yuanbao.tencent.com](https://yuanbao.tencent.com/) |

#### 对话助手实战选型与防误区要点

1. <strong>交叉核验替代“盲信单一模型”：</strong> 任何大模型都存在事实幻觉。评估 ChatGPT、Claude、Gemini 或国产模型时，最有效的方法是把同一份公开文档、带页码的 PDF 或可验证的数学/代码题分别投喂给两到三个助手，重点比对“逐条引用出处是否真实存在”“数字与表格提取有无遗漏”以及“原始新闻发布时间是否准确”，绝不以单次惊艳生成或营销宣传下结论。
2. <strong>彻底分清“开源权重许可”与“网页版服务条款”：</strong> 深度求索（DeepSeek）与阿里巴巴（Qwen）都发布了强大的开放权重模型，但网页端对话额度、云端 API 按量计费与本地部署的开源模型许可证是三套完全独立的规则，企业接入前必须分别审查数据留存与商用许可条款。
3. <strong>Grok 与实时资讯校验：</strong> 使用 Grok 追踪海外热点或技术动态时，需牢记社交平台信源本身噪声极高，务必沿着原始发布时间与一手官方公告复核，不可把转发讨论直接当成既定事实。

### 类别二：办公写作与多语言翻译（共 5 款，`AI-010`、`AI-036` 至 `AI-039`）

这 5 款工具紧密嵌入日常文档、幻灯片、知识库和跨语种沟通流程，特点是**高度依赖插件权限、企业租户边界与长连接同步**。

| 编号 | 工具名称 | 提供方 | 建议网络路由策略 | 核心定位与办公场景 | 必须核对的限制边界（源自知识库 V1.0） | 官方入口 |
|---|---|---|---|---|---|---|
| `AI-010` | <strong>Microsoft Copilot</strong> | Microsoft | `Proxy-Daily` 或 `AI-OpenAI-Claude`（避开香港/大陆受限租户） | 微软 AI 助手；消费版、Microsoft 365 Copilot 与 GitHub Copilot 为不同产品 | 工作账户、许可和租户权限决定办公数据访问范围 | [copilot.microsoft.com](https://copilot.microsoft.com/) |
| `AI-036` | <strong>Notion AI</strong> | Notion | `Proxy-Daily`（低延迟港/日/新均可） | 知识工作空间中的 AI 能力，适合笔记、文档及授权工作区检索 | 成员权限、工作区数据和外部连接器须单独管理 | [www.notion.com](https://www.notion.com/) |
| `AI-037` | <strong>Gamma</strong> | Gamma | `Proxy-Daily` 或 `AI-OpenAI-Claude` | 面向演示文稿与内容表达的 AI 创作工具 | 网页演示与 PPTX 可编辑性可能不同；不虚构统计数据 | [gamma.app](https://gamma.app/) |
| `AI-038` | <strong>DeepL</strong> | DeepL | `AI-OpenAI-Claude`（固定日/美/欧低风控节点，防频率限制） | 机器翻译与写作辅助工具，适合多语言文档及术语管理研究 | 敏感文档须核对数据处理及订阅条款；译文需人工复核 | [www.deepl.com](https://www.deepl.com/) |
| `AI-039` | <strong>Grammarly</strong> | Grammarly（品牌主体待核验） | `Proxy-Daily`（支持浏览器插件与桌面端实时同步） | 英语写作辅助与文本修订工具，关注语言、语气及写作工作流 | 插件权限、数据处理及收费权益以当前条款为准 | [www.grammarly.com](https://www.grammarly.com/) |

#### 办公翻译类工具的网络与实务避坑点

1. <strong>DeepL 共享 IP 频控问题：</strong> 很多用户发现浏览器打开 DeepL 翻译两段话就提示 `Too many requests`，这往往不是账号问题，而是当前机场出口 IP 被过多用户高频调用免费网页接口触发了速率限制。解决办法是将 `deepl.com` 与 `deepl.com` 桌面端路由固定到一个负载较低、风险分低的日本或美国节点，重度团队则优先评估官方订阅 API。
2. <strong>Microsoft Copilot 三产品线别买错：</strong> 微软生态下消费版 `copilot.microsoft.com`、绑定企业 Office 套件的 `Microsoft 365 Copilot` 以及面向代码的 `GitHub Copilot` 拥有完全不同的计费方式、地区限制与数据合规隔离级别，企业管理员采购前需以组织租户后台权限为准。
3. <strong>Gamma 与 Grammarly 的内容核验习惯：</strong> 用 Gamma 从大纲生成演示文稿时，导出为 `.pptx` 后务必逐页检查字体回退、图表排版与引用数字，防止 AI 补全虚假统计数据；用 Grammarly 润色英文技术文档或商务邮件时，务必复核修改后的专业术语含义是否被“过度通俗化”改偏。

---

## 三、五大类别 31 款 AI 办公与研发工具全量档案（二）：编程开发（7 款）与搜索研究（4 款）

编程开发与学术检索是对网络稳定性、终端代理接管能力和长连接质量要求最高的两个生产力阵地。哪怕浏览器一切正常，只要客户端没开 TUN 或规则漏掉了关键 API 域名，整个开发工作流就会立刻瘫痪。

### 类别三：AI 编程开发与代理工作环境（共 7 款，`AI-011` 至 `AI-017`）

| 编号 | 工具名称 | 提供方 | 建议网络路由策略与模式 | 核心定位与研发场景 | 必须核对的限制边界（源自知识库 V1.0） | 官方入口 |
|---|---|---|---|---|---|---|
| `AI-011` | <strong>OpenAI Codex</strong> | OpenAI | `AI-OpenAI-Claude` + <strong>必须开启 TUN</strong> | 编码代理；支持终端工作流，其他产品形态和权限按官方说明核对 | ChatGPT 额度和 API Key 计费分开；禁止默认部署或提交生产代码 | [github.com/openai/codex](https://github.com/openai/codex) |
| `AI-012` | <strong>Google Antigravity</strong> | Google | `AI-Gemini-SG` + <strong>必须开启 TUN</strong> | 面向代理式软件开发的产品体系，包含应用、CLI 及 IDE 扩展等形态 | 具体模型、额度和执行权限随账户及版本变化；不可凭旧截图断言 | [antigravity.google](https://antigravity.google/) |
| `AI-013` | <strong>Claude Code</strong> | Anthropic | `AI-OpenAI-Claude`（严锁单一支持国）+ <strong>必须开启 TUN</strong> | 面向代码仓库的开发代理，终端及编辑器等入口按文档使用 | CLI 登录、API Key、权限批准及费用不能与 Claude 网页默认等同 | [code.claude.com](https://code.claude.com/docs/en/overview) |
| `AI-014` | <strong>Cursor</strong> | Cursor / Anysphere（主体待核验） | `AI-OpenAI-Claude` + TUN（注意 HTTP/2 兼容） | AI 代码编辑与代理工作环境，可研究项目上下文、代码修改及任务协作 | 模型费用及套餐权益须查最新价格；不保证第三方模型全部包含 | [cursor.com](https://cursor.com/) |
| `AI-015` | <strong>GitHub Copilot</strong> | GitHub | `Proxy-Daily`（港/日/新/美均可）+ IDE 代理或 TUN | 与 GitHub 及开发环境关联的编码助手，支持补全、聊天和代理等产品能力 | 组织许可和编辑器版本可能限制功能；生成代码需审查 | [github.com/features/copilot](https://github.com/features/copilot) |
| `AI-016` | <strong>Devin Desktop（原Windsurf）</strong> | Cognition | `AI-OpenAI-Claude` + <strong>开启 TUN</strong> | 原 Windsurf 改名后的桌面开发产品，旧教程需标记版本 | 不要将桌面产品和云端 Devin 代理的额度、授权混同 | [devin.ai/desktop](https://devin.ai/desktop) |
| `AI-017` | <strong>Google AI Studio</strong> | Google | `AI-Gemini-SG`（固定新加坡，含 `googleapis.com`） | Gemini API 的开发与提示实验入口；用于原型、模型试验及 API 开发 | 免费试验额度与生产 API 价格不同；地区、数据使用条款必须核对 | [aistudio.google.com](https://aistudio.google.com/) |

#### 编程开发类工具的核心工程规范

1. <strong>严格区分“桌面代理”与“云端/网页计费”：</strong> 开发者最常踩的账单与权限坑包括：把 ChatGPT Plus 当成 OpenAI Codex API 无限额度；把 Claude Pro 网页版直接等同于 Claude Code 高频 API 调用；把已由 Windsurf 更名而来的 **Devin Desktop** 与云端 Devin 代理的授权混为一谈；以及误以为 Google AI Studio 的免费试验层数据处理条款等同于付费生产 API。任何代码代理投入团队日常前，都应在隔离工作区小规模试跑、做 `git diff` 审查并以真实构建测试报告验收，绝不放任代理直接推送或部署生产代码。
2. <strong>代理式编码（Agentic Coding）对网络长连接的极端考验：</strong> 使用 OpenAI Codex、Google Antigravity、Claude Code、Cursor 或 Devin Desktop 执行跨文件重构、运行测试并自动修复报错时，客户端需要维持长时间的流式响应与工具调用往返。如果机场线路晚高峰丢包率超过 `1%`，极易导致单轮 Agent 任务中途断链重试、白白重复扣减上下文 Token 费用。因此重度开发者宁可花 `25 – 34 元/月` 选用零丢包专线（如 IEPL/IPLC 架构），也绝不省十块钱拿不稳定的廉价直连节点跑 Agent。

### 类别四：AI 搜索与学术文献研究（共 4 款，`AI-018` 至 `AI-021`）

| 编号 | 工具名称 | 提供方 | 建议网络路由策略 | 核心定位与研究场景 | 必须核对的限制边界（源自知识库 V1.0） | 官方入口 |
|---|---|---|---|---|---|---|
| `AI-018` | <strong>Perplexity</strong> | Perplexity | `AI-OpenAI-Claude`（低风控固定节点防 Cloudflare 挑战） | 以检索与来源引用为主要特色的 AI 搜索平台 | 存在引文错误及过时来源，不能把引用数量作为正确率 | [www.perplexity.ai](https://www.perplexity.ai/) |
| `AI-019` | <strong>Gemini Notebook（原NotebookLM）</strong> | Google | `AI-Gemini-SG`（跟随 Gemini 区域限制走新加坡） | 基于用户提供来源进行学习及研究，原 NotebookLM 名称保留为别名 | 来源覆盖、账户权限、文件上限及音频功能按当前文档确认 | [workspace.google.com/products/gemini-notebook](https://workspace.google.com/products/gemini-notebook/) |
| `AI-020` | <strong>Elicit</strong> | Elicit | `Proxy-Daily` 或 `AI-OpenAI-Claude` | 文献发现、研究问题及证据提取工具，适合辅助学术检索 | 检索范围及提取可能遗漏，不替代完整系统综述 | [elicit.com](https://elicit.com/) |
| `AI-021` | <strong>Consensus</strong> | Consensus | `Proxy-Daily` 或 `AI-OpenAI-Claude` | 面向学术文献的 AI 搜索与研究辅助工具 | 研究间存在异质性，不能把简化结论当作科学共识 | [consensus.app](https://consensus.app/) |

#### 学术检索与循证研究的使用纪律

- <strong>Gemini Notebook（原 NotebookLM）的网络盲区：</strong> 很多研究生发现自己配好了 `gemini.google.com` 走新加坡，打开 NotebookLM 却依然提示地区不可用，原因是规则漏掉了 `notebooklm.google.com` 与 `notebooklm.google` 域名。将这两条一并归入 `AI-Gemini-SG` 即可顺畅使用多 PDF 溯源问答。
- <strong>切勿把 AI 检索摘要当成最终学术结论：</strong> 无论是 Perplexity 给出的几十条角标引用，还是 Elicit 与 Consensus 对论文列表的证据提取，都存在“错配引用段落、遗漏阴性结果研究、忽略样本量与实验设计异质性”的固有局限。正确用法是将其作为**文献初筛与定位原文页码的加速器**，所有进入论文或商业报告的结论必须逐篇打开原论文核实。

---

## 四、五大类别 31 款 AI 办公与研发工具全量档案（三）：本地与自动化工具（6 款）

当你面临**数据绝对保密（不能出内网）、想彻底摆脱网络封号焦虑、需要多模型统一计费路由，或者要把 AI 接入定时工作流**时，这 6 款“本地推理 + 开源生态 + 自动化编排”工具就是整个 AI 生产力栈的压舱石。

### 类别五：本地推理、开源模型生态与自动化工作流（共 6 款，`AI-040` 至 `AI-045`）

| 编号 | 工具名称 | 提供方 | 网络依赖特征 | 核心定位与工程用途 | 必须核对的限制边界（源自知识库 V1.0） | 官方入口 |
|---|---|---|---|---|---|---|
| `AI-040` | <strong>Ollama</strong> | Ollama | 仅拉取模型权重时需联网（建议代理加速），推理阶段可 100% 离线 | 用于在本地环境运行兼容模型的工具，提供命令行等工作方式 | 本地运行不等于所有扩展及请求均离线；模型许可及硬件需核对 | [ollama.com](https://ollama.com/) |
| `AI-041` | <strong>LM Studio</strong> | LM Studio | 下载模型文件与检查更新需联网，推理阶段可纯离线 | 桌面本地模型管理与推理工具，适合研究图形化使用 | 支持平台、架构及模型格式取决于版本；本地 API 不应未经授权暴露 | [lmstudio.ai](https://lmstudio.ai/) |
| `AI-042` | <strong>Hugging Face</strong> | Hugging Face | 拉取数十 GB 模型权重强依赖高速单线程代理或合规镜像 | 模型、数据集及演示应用的协作平台，适合模型发现和许可证核查 | 平台上有第三方上传内容，不代表全部经过官方安全审核 | [huggingface.co](https://huggingface.co/) |
| `AI-043` | <strong>OpenRouter</strong> | OpenRouter | 稳定海外出口即可（美/新/日均可），无需各家大模型分别过地区封锁 | 多模型 API 路由服务，可研究不同提供商、用量及费用口径 | 模型提供商、数据路由及政策变化需单独确认；不公开 API 密钥 | [openrouter.ai](https://openrouter.ai/) |
| `AI-044` | <strong>Dify</strong> | Dify | 自托管部署在内网，调用海外模型时需为容器打通代理出站 | 用于构建 LLM 应用与工作流的平台，可研究知识库及模型连接 | 自托管与云端服务条款不同；模型费用和数据访问不能忽略 | [dify.ai](https://dify.ai/) |
| `AI-045` | <strong>n8n</strong> | n8n | 自托管或云端均可，连接海外 SaaS 与 AI API 时需稳定出站 | 工作流自动化工具，可将授权应用和 AI 服务连接起来 | 自托管许可证与云端计费不同；不得自动发布未经审核文章或暴露凭据 | [n8n.io](https://n8n.io/) |

### 这 6 款基础设施工具如何补齐跨境 AI 的最后一块拼图？

1. <strong>Hugging Face 大权重拉取的流量账本：</strong> 一个 `14B Q4_K_M` 量化模型约占 `9GB`，一个 `32B` 模型约占 `20GB`，`70B` 模型则超过 `40GB`。如果你使用的是 69GB/月轻量年付套餐，直接走机场拉两个大模型就会把整月流量吸干；建议下载开源权重时要么选用高配额月付/大流量档，要么核验官方认可的高速镜像站并在下载完成后校验哈希值与模型卡许可证（注意警惕第三方上传的恶意序列化脚本文件，优先选用主流官方组织的 `.safetensors` 或标准 `.gguf` 格式）。
2. <strong>OpenRouter 解决“多模型比价与局部地区受限”的折中价值：</strong> 对于个人开发者，如果想在本地工具或 Dify 中同时对比 Claude、GPT 与 Gemini 系列模型而不想分别维护三套海外支付卡与地区分流，OpenRouter 提供了统一的 OpenAI 兼容接口；但务必在控制台检查**具体上游推理提供商的数据留存政策（Zero Data Retention 选项）**，并且绝对不要把敏感明文或 API Key 暴露在前端代码里。
3. <strong>Dify 与 n8n 的网络及合规双边界：</strong> 用 Docker 自托管 Dify（搭建 RAG 知识库）或 n8n（串联邮件、Webhook、数据库与 LLM）时，最常见的工程坑是“宿主机能上 OpenAI，Docker 容器里 `fetch failed`”——需要在 `docker-compose.yml` 中把 `HTTP_PROXY` / `HTTPS_PROXY` 指向宿主机局域网 IP（开启客户端 `allow-lan: true`）或直接将服务器挂在 OpenWrt 旁路由之下；同时务必在 n8n 自动化链路末端加入人工复核节点，严禁全自动无审核发布对外内容。

---

## 五、生产级 Clash / Mihomo 双 AI 隔离分流 YAML 模板（AI-OpenAI-Claude 与 AI-Gemini-SG）

把前四章的实测数据与 31 款工具路由规律全部浓缩进一份可直接落地的配置里，就是下面这份 **双 AI 物理隔离 + 国产 AI 直连** 的 Mihomo（Clash Meta）本地覆写模板。它完美适配 [Clash Verge Rev](/clients/clash-verge-rev/)、[FlClash](/clients/flclash/)、[Stash](/clients/stash/) 与 [OpenClash](/clients/openclash/)，切记通过客户端自带的“本地覆写（Merge / Script）”加载，绝不上传订阅链接至任何陌生在线转换网站（详见 [AI 精细分流规则教程](/guides/ai-routing-rules/)）。

```yaml
# AI 办公与全栈开发生产级分流模板（Mihomo / Clash Meta 内核本地覆写）
# 实测依据：2026-08-19 62 节点 + 70 节点解锁特征（规避 HK OpenAI 仅 APP 与美/日/港/台 Gemini 失败）

proxy-groups:
  # 1. OpenAI / Anthropic / Cursor / Perplexity / DeepL 固定出口组
  # 强约束：使用 select 手动锁死单一稳定节点（如日本09、美国05 或新加坡05），严禁改用 url-test 自动跨国切换
  - name: "AI-OpenAI-Claude"
    type: select
    include-all: true
    filter: "(?i)(日本|JP|美国|US|新加坡|SG)"
    exclude-filter: "(?i)(香港|HK|台湾|TW|电信-|美国02|日本03|新加坡07|过期|剩余|官网)"

  # 2. Google Gemini / AI Studio / Gemini Notebook / Antigravity 专项组
  # 强约束：按 2026-08-19 实测锁定新加坡为主力，保留马来/土耳其兜底，主动屏蔽失败率高的美/日/港/台出口
  - name: "AI-Gemini-SG"
    type: select
    include-all: true
    filter: "(?i)(新加坡|SG|马来西亚|MY|土耳其|TR)"
    exclude-filter: "(?i)(电信-|新加坡07|过期|剩余|官网)"

  # 3. 常规开发与办公高速组（GitHub / Notion / Grammarly / Elicit / Consensus / Hugging Face）
  - name: "Dev-Office-Fast"
    type: select
    proxies:
      - "HK-AutoFast"
      - "AI-OpenAI-Claude"
      - "AI-Gemini-SG"
      - "DIRECT"

  - name: "HK-AutoFast"
    type: url-test
    include-all: true
    filter: "(?i)(香港|HK)"
    exclude-filter: "(?i)(电信-|香港06|香港13|过期|剩余|官网|倍率)"
    url: "https://www.gstatic.com/generate_204"
    interval: 300
    tolerance: 35

rules:
  # ========== 第 1 层：本地回环、内网与 Ollama/LM Studio 强直连（防代理环路） ==========
  - DOMAIN-SUFFIX,localhost,DIRECT
  - IP-CIDR,127.0.0.0/8,DIRECT,no-resolve
  - IP-CIDR,192.168.0.0/16,DIRECT,no-resolve
  - IP-CIDR,10.0.0.0/8,DIRECT,no-resolve

  # ========== 第 2 层：5 款国产 AI 对话助手强直连（提速、防海外 IP 触发国内风控） ==========
  - DOMAIN-SUFFIX,deepseek.com,DIRECT
  - DOMAIN-SUFFIX,kimi.com,DIRECT
  - DOMAIN-SUFFIX,moonshot.cn,DIRECT
  - DOMAIN-SUFFIX,qianwen.com,DIRECT
  - DOMAIN-SUFFIX,tongyi.aliyun.com,DIRECT
  - DOMAIN-SUFFIX,doubao.com,DIRECT
  - DOMAIN-SUFFIX,yuanbao.tencent.com,DIRECT

  # ========== 第 3 层：Google Gemini 生态独立规则（必须位于所有通用 Google 规则之前） ==========
  - DOMAIN-SUFFIX,gemini.google.com,AI-Gemini-SG
  - DOMAIN-SUFFIX,aistudio.google.com,AI-Gemini-SG
  - DOMAIN-SUFFIX,generativelanguage.googleapis.com,AI-Gemini-SG
  - DOMAIN-SUFFIX,makersuite.google.com,AI-Gemini-SG
  - DOMAIN-SUFFIX,alkalimakersuite-pa.clients6.google.com,AI-Gemini-SG
  - DOMAIN-SUFFIX,proactivebackend-pa.googleapis.com,AI-Gemini-SG
  - DOMAIN-SUFFIX,notebooklm.google.com,AI-Gemini-SG
  - DOMAIN-SUFFIX,notebooklm.google,AI-Gemini-SG
  - DOMAIN-SUFFIX,antigravity.google,AI-Gemini-SG

  # ========== 第 4 层：OpenAI / ChatGPT / Codex 固定出口 ==========
  - DOMAIN-SUFFIX,openai.com,AI-OpenAI-Claude
  - DOMAIN-SUFFIX,chatgpt.com,AI-OpenAI-Claude
  - DOMAIN-SUFFIX,oaistatic.com,AI-OpenAI-Claude
  - DOMAIN-SUFFIX,oaiusercontent.com,AI-OpenAI-Claude
  - DOMAIN-SUFFIX,auth0.openai.com,AI-OpenAI-Claude

  # ========== 第 5 层：Anthropic / Claude / Claude Code 固定出口 ==========
  - DOMAIN-SUFFIX,anthropic.com,AI-OpenAI-Claude
  - DOMAIN-SUFFIX,claude.ai,AI-OpenAI-Claude
  - DOMAIN-SUFFIX,claude.com,AI-OpenAI-Claude
  - DOMAIN-SUFFIX,claudeusercontent.com,AI-OpenAI-Claude

  # ========== 第 6 层：AI 编程 IDE、搜索研究与高风控翻译固定出口 ==========
  - DOMAIN-SUFFIX,cursor.com,AI-OpenAI-Claude
  - DOMAIN-SUFFIX,cursor.sh,AI-OpenAI-Claude
  - DOMAIN-SUFFIX,cursor-cdn.com,AI-OpenAI-Claude
  - DOMAIN-SUFFIX,devin.ai,AI-OpenAI-Claude
  - DOMAIN-SUFFIX,codeium.com,AI-OpenAI-Claude
  - DOMAIN-SUFFIX,perplexity.ai,AI-OpenAI-Claude
  - DOMAIN-SUFFIX,grok.com,AI-OpenAI-Claude
  - DOMAIN-SUFFIX,x.ai,AI-OpenAI-Claude
  - DOMAIN-SUFFIX,deepl.com,AI-OpenAI-Claude
  - DOMAIN-SUFFIX,copilot.microsoft.com,AI-OpenAI-Claude

  # ========== 第 7 层：常规研发协作、学术工具与多模型路由走高速组 ==========
  - DOMAIN-SUFFIX,github.com,Dev-Office-Fast
  - DOMAIN-SUFFIX,githubcopilot.com,Dev-Office-Fast
  - DOMAIN-SUFFIX,githubusercontent.com,Dev-Office-Fast
  - DOMAIN-SUFFIX,huggingface.co,Dev-Office-Fast
  - DOMAIN-SUFFIX,hf.co,Dev-Office-Fast
  - DOMAIN-SUFFIX,openrouter.ai,Dev-Office-Fast
  - DOMAIN-SUFFIX,notion.com,Dev-Office-Fast
  - DOMAIN-SUFFIX,notion.so,Dev-Office-Fast
  - DOMAIN-SUFFIX,gamma.app,Dev-Office-Fast
  - DOMAIN-SUFFIX,grammarly.com,Dev-Office-Fast
  - DOMAIN-SUFFIX,elicit.com,Dev-Office-Fast
  - DOMAIN-SUFFIX,consensus.app,Dev-Office-Fast
  - DOMAIN-SUFFIX,dify.ai,Dev-Office-Fast
  - DOMAIN-SUFFIX,n8n.io,Dev-Office-Fast

  # ========== 第 8 层：兜底策略 ==========
  - GEOIP,CN,DIRECT
  - MATCH,Dev-Office-Fast
```

### 规则落地的三处细节核对

1. <strong>本地回环地址必须在最顶部 `DIRECT`：</strong> 开启 TUN 模式后，如果缺少 `127.0.0.0/8` 与 `localhost` 直连规则，本机访问 Ollama（`127.0.0.1:11434`）、LM Studio（`127.0.0.1:1234`）或本地 Dev Server（`localhost:5173`）可能会被误吞进虚拟网卡导致连接失败。
2. <strong>Gemini 域名规则必须压在通用 Google / Proxy 规则上面：</strong> Mihomo 规则引擎按从上到下的顺序首次命中即停止。如果你的基础订阅自带一条 `DOMAIN-SUFFIX,google.com,PROXY` 放在前面，那么写在后面的 `gemini.google.com` 永远不会被触发！在 Clash Verge Rev 本地覆写中应使用 `prepend-rules`（前置插入）而不是 `append-rules`（尾部追加）。
3. <strong>排查是否真命中目标组：</strong> 打开客户端的“连接（Connections）”实时监控面板，在搜索框分别输入 `openai`、`claude`、`gemini` 与 `cursor`，确认右侧链路列（Chains）显示的正是你指定的 `AI-OpenAI-Claude` 或 `AI-Gemini-SG`，而不是意外落入了香港自动组。

---

## 六、开发者 CLI、IDE 与 SDK 网络接管实战：TUN 虚拟网卡与终端环境变量配置

全站 [故障诊断与 DNS/TUN 排障中心](/troubleshooting/dns-tun/) 收到最多的一类开发者求助，就是：“我浏览器能丝滑用 ChatGPT 和 Claude，为什么一进终端跑 `claude`、`codex`、`git push`、`pip install` 或者打开 Python 调用 `openai` SDK 就报错 `ConnectTimeout` 或 `SSL EOF`？”

根因非常简单：<strong>操作系统的“系统代理（System Proxy）”只是一个软性提示，而不是强制网络接管。</strong> Chrome、Edge 和 Safari 会主动读取系统代理设置，但绝大多数命令行工具（`curl`、`git`、`npm`、`uv`、`pip`、`docker`）、Node.js 底层 `undici` 客户端、Python `httpx/requests` 库以及 Go 编译出的 CLI 二进制程序，在没有显式环境变量或内核层接管时，会直接绕过系统代理向公网发包。

### 1. 方案 A（首选推荐）：开启 Mihomo TUN 虚拟网卡全局无感接管

开启 TUN 模式后，客户端会在操作系统中创建一块虚拟三层网卡并接管系统路由表，无论终端、IDE 插件还是底层 SDK 是否支持 HTTP 代理，所有出站 IP 数据包都会被自动送入 Mihomo 规则引擎分流：

```yaml
# Mihomo / Clash Verge Rev 推荐 TUN 生产级配置片段
tun:
  enable: true
  stack: mixed          # Windows/macOS 推荐 mixed（兼顾 TCP 吞吐与 UDP 兼容）
  dns-hijack:
    - any:53
    - tcp://any:53
  auto-route: true
  auto-detect-interface: true
  strict-route: true    # 防止多网卡环境下 DNS 或流量从物理网卡旁路泄漏

dns:
  enable: true
  enhanced-mode: fake-ip
  fake-ip-range: 198.18.0.1/16
  fake-ip-filter:
    - "*.lan"
    - "*.local"
    - "localhost.ptlogin2.qq.com"
    - "+.stun.*.*"
    - "time.*.com"
    - "ntp.*.com"
  default-nameserver:
    - 223.5.5.5
    - 119.29.29.29
  nameserver:
    - https://dns.alidns.com/dns-query
    - https://doh.pub/dns-query
  fallback:
    - https://1.1.1.1/dns-query
    - https://8.8.8.8/dns-query
```

- <strong>Windows 实操要点：</strong> 在 Clash Verge Rev 设置中先点击安装 **Service Mode（服务模式）**，重启生效后再打开 `Tun Mode` 开关，并暂时关闭系统自带代理（避免双层代理冲突）。
- <strong>macOS 实操要点：</strong> 首次启用 TUN 时系统会弹出管理员授权或网络扩展确认，放行后即可接管 iTerm2 / Terminal / VS Code / Cursor 内置终端。

### 2. 方案 B（不便开 TUN 或受限企业电脑）：终端环境变量精准配置

如果公司电脑权限受限无法安装 TUN 驱动，或者你需要同时运行企业内网 VPN 避免路由表冲突，可以在 `~/.zshrc` 或 `~/.bashrc` 中配置快捷代理开关函数（以 Clash Verge Rev 默认混合端口 `7897` 为例）：

```bash
# 添加到 ~/.zshrc 或 ~/.bashrc，按需在终端执行 proxy_on / proxy_off
proxy_on() {
  export HTTP_PROXY="http://127.0.0.1:7897"
  export HTTPS_PROXY="http://127.0.0.1:7897"
  export ALL_PROXY="socks5h://127.0.0.1:7897"
  export http_proxy="$HTTP_PROXY"
  export https_proxy="$HTTPS_PROXY"
  export all_proxy="$ALL_PROXY"
  export NO_PROXY="localhost,127.0.0.1,::1,10.0.0.0/8,192.168.0.0/16,.local"
  export no_proxy="$NO_PROXY"
  echo "Terminal proxy enabled on 127.0.0.1:7897"
}

proxy_off() {
  unset HTTP_PROXY HTTPS_PROXY ALL_PROXY http_proxy https_proxy all_proxy NO_PROXY no_proxy
  echo "Terminal proxy disabled"
}
```

### 3. 四类高频开发工具的专属排障技巧

1. <strong>`socks5h://` 中的字母 `h` 不能省：</strong> 写 `socks5://` 时域名由本机本地 DNS 先解析（极易被污染返回错误 IP），写 `socks5h://` 才会把域名原封不动交给远程代理节点解析。
2. <strong>`NO_PROXY` 必须包含 `127.0.0.1` 和 `localhost`：</strong> 否则当你用本地脚本调用本机运行的 Ollama（`http://127.0.0.1:11434`）或 LM Studio（`http://127.0.0.1:1234`）时，Python `httpx` 会把本地请求发给代理端口 `7897`，直接报 `502 Bad Gateway`！
3. <strong>Node.js 与 Claude Code / Codex 的 TLS 与 Proxy 兼容：</strong> 现代 Node.js 内置 `fetch`（基于 `undici`）在部分旧版本中不会自动读取 `HTTPS_PROXY`，因此使用 Claude Code、OpenAI Codex 等 Node/Rust CLI 工具时，<strong>开启 TUN 虚拟网卡永远比手动折腾环境变量稳十倍</strong>。
4. <strong>Cursor HTTP/2 断流排障：</strong> 如果在 Cursor 中开启代理后 Chat 或 Agent 频繁报 `Connection failed` 或 `Unable to reach the model provider`，可先尝试开启 TUN 模式；若在公司代理下仍报错，可在 Cursor 设置中搜索 `Disable HTTP/2` 勾选回退至 HTTP/1.1 通信，往往立竿见影。

### 4. Git、Docker 与多语言 AI SDK 的精准代理接管规范

在真实研发团队中，许多开发者只给终端配了全局代理，结果却把国内私有 GitLab、公司内网 Maven/NPM 仓库或局域网数据库一起拖进了海外节点，反而造成编译变慢甚至内网连不上。更专业的工程习惯是按工具维度精准分治：

1. <strong>Git 仅对 GitHub 定向走代理，国内与内网仓库保持直连：</strong> 如果你未开全局 TUN，可以只针对 `https://github.com` 单独写入局部代理配置，而不要写死全局 `http.proxy`，避免拉取公司内网代码库报错：
   ```bash
   # 仅让 GitHub HTTPS 流量走本地代理端口，不影响内网与国内代码托管平台
   git config --global http.https://github.com.proxy http://127.0.0.1:7897
   # 若需取消该定向代理
   git config --global --unset http.https://github.com.proxy
   ```
   若团队使用 SSH 协议拉取 GitHub（`git@github.com`），可在 `~/.ssh/config` 中将目标主机端口改为 `443`（`HostName ssh.github.com`）并通过 `ProxyCommand nc -X connect -x 127.0.0.1:7897 %h %p`（macOS/Linux）穿透受限网络，或者直接开启 TUN 模式由 Mihomo 统一接管。
2. <strong>Python 生态（`openai` / `anthropic` / `google-genai` / `httpx`）：</strong> 新版官方 SDK 底层普遍采用 `httpx`，它默认读取环境变量 `HTTPS_PROXY` 与 `NO_PROXY`，但如果你在 `venv` 中装了 `socksio` 依赖缺失，写 `ALL_PROXY=socks5://...` 会直接抛出 `ImportError: Using SOCKS proxy, but the 'socksio' package is not installed`。因此开发机在配置环境变量时，优先使用 `http://127.0.0.1:7897` 混合端口，或在项目依赖中补齐 `httpx[socks]`，避免因为协议声明不当引发脚本崩溃。
3. <strong>Docker 容器内运行 Dify、n8n 或自研 AI Agent：</strong> Docker 桌面端（Windows / macOS）与 Linux 宿主机上的容器拥有独立命名空间，容器内部访问 `127.0.0.1:7897` 指向的是容器自己而不是宿主机上的 Clash Verge Rev！正确的桥接方法是：先在客户端开启 `Allow LAN（允许局域网连接）` 并在系统防火墙中仅放行 Docker 网桥子网（切勿对公网敞开端口），然后在 `docker-compose.yml` 中将容器环境变量设为 `HTTPS_PROXY=http://host.docker.internal:7897`（Linux 宿主机需配合 `extra_hosts: ["host.docker.internal:host-gateway"]`），同时在 `NO_PROXY` 里把容器互访服务名（如 `redis,db,weaviate,qdrant`）全部排除，防止容器内部组件通信误绕代理。

---

## 七、海外 AI 账号防封禁与风控降级十项工程核验清单

AI 办公最痛的损失往往不是 25 元的月费，而是精心积累了半年对话记忆、自定义指令（Custom Instructions）与已付年费的 ChatGPT Plus、Claude Pro 或 Cursor Pro 账号突然被封。对照海外大厂的反欺诈规则，日常坚持下面十条核验习惯，可以把非业务违规导致的误封概率压到最低：

1. <strong>固定单国单节点，杜绝高频跨国漂移：</strong> 为 `AI-OpenAI-Claude` 与 `AI-Gemini-SG` 各固定 1 个测通且延迟平稳的节点（例如长期锁定 `日本09` 或 `美国05` 跑 OpenAI/Claude，锁定 `新加坡01` 跑 Gemini），不到节点宕机绝不随意换国家。
2. <strong>严禁给 AI 组挂载 `url-test` 或 `load-balance`（负载均衡）：</strong> 负载均衡会让你的同一个网页会话每隔几秒就以不同出口 IP 发包，是触发 Anthropic 与 OpenAI 自动风控的最高危操作。
3. <strong>彻底避开香港与中国大陆出口访问欧美大模型：</strong> 不要因为香港延迟只有 20ms 就心存侥幸，一旦登录态在受限区暴露，轻则强制登出、重则账号标记高危。
4. <strong>坚持“一人一号”，远离第三方共享拼车与低价代充：</strong> 廉价拼车号往往几十人从不同国家 IP 并发轰炸，且代充渠道极易混入黑卡/盗刷卡拒付（Chargeback），几乎必然导致连坐封号与隐私对话泄露。
5. <strong>对齐注册邮箱信誉与支付环境：</strong> 尽量使用长期正常活跃的个人海外主流邮箱（如 Gmail、Outlook、iCloud 或自有域名企业邮），避免使用一次性临时接码邮箱；支付订阅时优先通过 Apple App Store 内购（美区/日区等合规礼品卡）或正规海外银行卡，减少拒付风控。
6. <strong>保持浏览器时区、语言与防泄漏卫生：</strong> 避免在短时间内用同一个无痕浏览器批量注册多个测试号；关闭浏览器 WebRTC 内网 IP 暴露，防止页面脚本读到与代理出口完全矛盾的真实本地 IP 与异常指纹。
7. <strong>区分网页端登录与 API 自动化调用：</strong> 切勿拿逆向抓包获取的网页版 Session Token 去跑高并发脚本或对外提供中转服务，这是各大平台条款明令禁止的红线，极易秒封主号；程序化调用一律通过正规 API Key 通道。
8. <strong>善用客户端“故障切换前的手工核验”：</strong> 某天发现平时固定的日本节点突然超时，切到同国下一个编号（如从 `JP09` 切到 `JP06`）远比直接跨洲切到欧洲或南美更安全。
9. <strong>定期导出重要对话与提示词资产：</strong> 养成将核心提示词模板、系统规范与研究结论同步沉淀到本地 Markdown / Git 仓库或 Obsidian / Notion 的习惯，不要把不可替代的工作资产全部锁死在单一云端聊天记录里。
10. <strong>双活线路备好“同区域备份节点”：</strong> 准备第二家备用机场（例如不限时一次性包）时，同样预先选好一个日本或新加坡同区备用节点，主力线路维护时平切至同国家备用出口，最大程度保持地理特征连续。

---

## 八、本地离线推理与混合工作流：Ollama、LM Studio、Dify 与 n8n 安全落地方案

并不是所有 AI 办公任务都需要把数据发往海外云端。当你面对**公司未公开代码库、财务报表、客户身份证件与合同时，或者在飞机/高铁断网环境下依然需要文档摘要与代码解释**，结合知识库收录的 `AI-040` **Ollama**、`AI-041` **LM Studio**、`AI-042` **Hugging Face**、`AI-044` **Dify** 与 `AI-045` **n8n**，你可以用零月租搭建一套“敏感数据留本机、复杂推理走云端”的混合 AI 办公架构。

### 1. 本机硬件显存 / 统一内存与开源模型选型对照表

在部署 Ollama 或 LM Studio 之前，先按本机可用显存（Windows/Linux NVIDIA GPU）或统一内存（Apple Silicon Mac）匹配合适的量化模型规模，避免模型溢出到普通内存导致每秒只吐 1 个字：

| 本机硬件配置档位 | 推荐参数规模（Q4_K_M 量化） | 典型占用内存/显存 | 适合承担的本地离线办公任务 | 不建议强行承担的任务 |
|---|---|---|---|---|
| <strong>16GB 统一内存 Mac / 8GB 显存显卡</strong> | `7B – 9B`（如 Qwen / Llama / DeepSeek 蒸馏版） | `约 5GB – 6.5GB` | 中英文邮件润色、本地笔记摘要、轻量正则/SQL/脚本补全、会议纪要初稿 | 超长 10 万字复杂法律推理、大型多文件架构重构 |
| <strong>24GB – 32GB 统一内存 Mac / 12GB–16GB 显存</strong> | `14B – 22B` 量化版 | `约 9GB – 15GB` | 离线长文档结构化提取、私有代码库局部审查、高质量中英技术文档翻译 | 顶尖前沿复杂算法推理（仍逊于云端旗舰模型） |
| <strong>48GB – 64GB 统一内存 Mac / 24GB+ 显存</strong> | `32B`（高量化）或 `70B`（Q4 量化） | `约 20GB – 42GB` | 企业内网私有知识库问答（配合 Dify RAG）、离线深度写作与本地编码助手 | 实时联网最新资讯检索（需外部搜索工具配合） |

### 2. Ollama 与 LM Studio 的三条工程安全红线

1. <strong>严禁未经鉴权将本地 API 暴露到 `0.0.0.0`：</strong> Ollama 默认监听 `127.0.0.1:11434`，LM Studio 本地服务默认监听 `127.0.0.1:1234`。千万不要为了图方便在公司公共 Wi-Fi 或带公网 IP 的主机上随手把监听地址改成 `0.0.0.0` 却不加反向代理与身份认证，否则局域网内任何设备甚至公网扫描器都可以白嫖你的算力并读取上下文。
2. <strong>验证“真离线”而非“伪本地”：</strong> 正如 `AI-040` 限制条款所提醒——“本地运行不等于所有扩展及请求均离线”。部分第三方套壳前端或编辑器插件即使选了本地模型，仍可能默认开启遥测上报、联网搜索插件或云端 Embedding 向量化。处理高密级文档时，应在防火墙或断开外网条件下复核一次实际出站请求。
3. <strong>构建“三层数据分级路由”工作法：</strong>
   - <strong>L1 公开信息与通用编码（无密级）：</strong> 走 Clash 分流直达 ChatGPT、Claude、Gemini、Perplexity 或 Cursor 享受最顶尖前沿模型能力。
   - <strong>L2 一般中文资料与日常检索（脱敏后）：</strong> 走 `DIRECT` 直连 DeepSeek、Kimi、千问、豆包或腾讯元宝，享受极速中文响应与低成本。
   - <strong>L3 涉密源码、财务底稿与客户隐私（严禁出境/出内网）：</strong> 100% 交由本机 Ollama / LM Studio 或内网自托管 Dify 离线闭环处理，物理杜绝泄密风险。

### 3. 本地推理与自动化编排的实用落地蓝图（Ollama + Dify / n8n + OpenRouter）

对于希望在团队或个人工作站把本地模型与云端模型无缝串联的进阶用户，下面这套混合架构兼顾了隐私合规、API 成本控制与网络高可用：

1. <strong>本地模型统一暴露 OpenAI 兼容协议：</strong> Ollama（默认 `http://127.0.0.1:11434/v1`）与 LM Studio（默认 `http://127.0.0.1:1234/v1`）均原生兼容标准 OpenAI Chat Completions 接口规范。这意味着你只需在 Dify 的模型供应商设置或 n8n 的 AI Agent 节点里填入本地基址，就能零代码改动将敏感文档清洗、字段脱敏与初筛环节全部留在本地 GPU/Mac 芯片上免费执行。
2. <strong>脱敏后再按难度路由至云端或 OpenRouter：</strong> 当 n8n 定时拉取行业公开公告、工单或技术变更日志时，可先由本地 7B–14B 模型完成初步分类、去重与隐私字段抹除（如正则替换手机号、邮箱与内部项目代号），只把脱敏后的精简摘要交给 `AI-OpenAI-Claude`、`AI-Gemini-SG` 或 `OpenRouter` 背后的旗舰模型执行深度推理与多语种润色。如此一来，不仅把云端 Token 账单压缩了 60% 至 80%，也从工程源头降低了敏感上下文外泄的风险。
3. <strong>自动化流水线的失败降级与人工审批门控：</strong> 跨境网络再稳定也不可能达到绝对 100% 零抖动。设计 n8n 或 Dify 生产流程时，务必为每个外部模型调用节点配置超时重试、指数退避与异常告警分支（例如当某上游 API 连续超时 3 次时自动暂存队列并通知人工介入，而不是无限循环狂刷把账单打穿），并在面向外部发布或写入生产数据库之前强制设立人工审批确认环节，严守“工具辅助决策、人类最终签字”的工程底线。

---

## 九、AI 办公场景套餐选型、三网节点避坑与排障速查

最后，把面向 AI 办公与全栈开发者的采购标准、三网适配要点与高频报错排障浓缩为一张可随时复查的实操手册。

### 1. AI 办公机场选型五项硬指标与品牌原型对照

| 核验维度 | AI 办公合格线 | 避坑说明与站内资料参考 |
|---|---|---|
| <strong>第三方订阅开放度</strong> | 必须明确支持标准 Clash / Mihomo 或 sing-box 订阅 | 只有开放第三方订阅才能编写 `AI-OpenAI-Claude` 与 `AI-Gemini-SG` 双组隔离规则与 TUN 接管；下单前排除仅限封闭专属端的套餐（如资料记载 [隐形人](/brands/invisible/) 不提供订阅链接） |
| <strong>地区覆盖完整度</strong> | 至少同时具备 <strong>日本 + 新加坡 + 美国</strong> 三个稳定非受限集群 | 缺新加坡则极易卡死 Gemini；缺日/美则 OpenAI 与 Claude 失去低风控主力退路。例如 [光速云](/brands/guangsuyun/) 资料覆盖香港 20、日本 10、新加坡 10、美国 10、台湾 5 等多区集群 |
| <strong>月流量与计费周期</strong> | 日常 AI + 开发选 `120GB – 200GB/月` 专线月付；纯文本轻度研究再考虑 `60GB – 70GB/月` 年付 | 参考原型：月付主力带如光速云极速版 `25 元/月 168GB`、二猫云 `20 元/月 130GB`、暮光加速 `20 元/月 120GB`、微风网络 `27 元/月 200GB`、星岛梦 `25 元/月 150GB`；轻度年付需先月付试水再考虑 `89–99 元/年` 档（详见 [套餐价格总库](/plans/)） |
| <strong>双活灾备冗余</strong> | 高频远程开发与项目冲刺期额外备 1 份不限时一次性总量包 | 例如 `99–147 元` 一次性 `100GB–247GB` 应急包，平时零消耗，主力波动时 3 秒平切同国节点不误工 |
| <strong>单节点异常冗余</strong> | 单区集群至少 5–10 个编号，容忍 2%–5% 偶发故障可手切 | 如 2026-08-19 实测显示，即便主力高速集群也会出现 `美国02 1.60KB`、`日本03 N/A`、`新加坡07 N/A` 等个别异常，集群编号足够多才能丝滑手切替代 |

### 2. AI 办公常见报错 30 秒排障速查表

| 报错现象 | 最可能根因 | 立即生效的排查动作 |
|---|---|---|
| ChatGPT 网页提示 `Access Denied` 或 `OpenAI services are not available in your country` | 流量误落香港/大陆直连，或出口 IP 刚被风控拦截 | 检查 Clash 连接面板确认域名命中 `AI-OpenAI-Claude`，切至日本/美国/新加坡低风控节点，清理浏览器站点 Cookie 后硬刷新 |
| Gemini 提示 `Gemini isn't currently supported in your country` | 域名走到了实测失败的美/日/港/台节点，或规则被通用 `google.com` 抢先截获 | 确认 `gemini.google.com` 与 `generativelanguage.googleapis.com` 置顶命中 `AI-Gemini-SG` 并锁定新加坡节点；核查浏览器无痕窗口排除旧地域 Cookie 干扰 |
| Cursor / Claude Code / Codex 报 `Connection Timeout` 或 `ETIMEDOUT`，但网页正常 | 终端与 IDE 未走系统代理，或系统代理端口变更 | 开启 Clash Verge Rev 的 Service Mode + TUN 虚拟网卡，或执行终端 `proxy_on` 环境变量并核实 `7897` 端口一致 |
| Claude 突然强制退出登录或提示风控验证 | 策略组误设为 `url-test` 导致短时间跨国跳 IP，或节点被大量人共享刷号 | 立即将策略组改为 `select` 锁死单一支持国节点，切勿在短时间内反复更换多个国家尝试重登 |
| 本机脚本调 Ollama / LM Studio 返回 `502 Bad Gateway` | `127.0.0.1` 与 `localhost` 被代理环境变量或 TUN 误劫持 | 在 `NO_PROXY` 中补齐 `localhost,127.0.0.1`，并在 Mihomo 规则顶部加入 `IP-CIDR,127.0.0.0/8,DIRECT,no-resolve` |

### 延伸阅读与关联实测

- 实测证据深读：[光速云 62 节点三网与 70 节点 OpenAI / Gemini 原始实测矩阵](/performance/guangsuyun-lab/)
- 分流与排障实战：[Clash 订阅导入与本地覆写教程](/guides/clash-subscription/) ｜ [AI 精细分流规则进阶指南](/guides/ai-routing-rules/) ｜ [DNS 泄漏防护与 TUN 虚拟网卡排障](/troubleshooting/dns-tun/)
- 其他使用场景：[返回全站八大使用场景总览](/scenarios/) ｜ [流媒体与跨境电商网络条件](/scenarios/streaming-crossborder/) ｜ [新手与学生低预算指南](/scenarios/beginner-student/)
