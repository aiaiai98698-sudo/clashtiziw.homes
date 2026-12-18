<div align="center">
  <img src="docs/public/brand/logo.svg" alt="clash梯子王 Logo" width="72" height="72" />
  <h1>clash梯子王 · clashtiziw.homes</h1>
  <p><strong>紧凑型网络订阅榜单研究工作台｜机场排行榜 · 统一套餐数据库 · 原始实测证据 · Clash 客户端百科 · 消费决策工具</strong></p>
  <p>
    <a href="https://clashtiziw.homes/"><img alt="Domain" src="https://img.shields.io/badge/Domain-clashtiziw.homes-263B80?style=flat-square" /></a>
    <img alt="VitePress" src="https://img.shields.io/badge/VitePress-1.6-263B80?style=flat-square" />
    <img alt="Vue 3" src="https://img.shields.io/badge/Vue-3.5-41B883?style=flat-square" />
    <img alt="TypeScript" src="https://img.shields.io/badge/TypeScript-5.7-3178C6?style=flat-square" />
    <img alt="Node" src="https://img.shields.io/badge/Node-%3E%3D20%20(v22)-339933?style=flat-square" />
    <img alt="Pagefind" src="https://img.shields.io/badge/Pagefind-99%2C906%20Words-B99A64?style=flat-square" />
    <img alt="Indexable" src="https://img.shields.io/badge/Indexable-true-116447?style=flat-square" />
    <img alt="Prelaunch Audit" src="https://img.shields.io/badge/Prelaunch%20Audit-0%20Blocking-116447?style=flat-square" />
  </p>
</div>

---

## 核心定位与原创 Site DNA

**clash梯子王（`https://clashtiziw.homes`）** 是一座采用 **“紧凑型网络订阅榜单研究工作台”** 原创设计语言建设的中文代理与机场评测平台。全站围绕真实消费决策链路构建：看懂机场榜单比较口径 → 核对统一财务尺度套餐 → 查阅保留时间戳与异常值的原始测速截图 → 匹配 Clash / Mihomo / sing-box 客户端 → 规避跑路与超售风险。

### 数据治理与商业合规准则

- **商业与客观严格分离：** 全站唯一商业主推品牌为 **光速云**（2020 年运营、新人优惠码 `AMM`、极速版 ¥25/月 168GB、轻量版 ¥99/年 69GB/月、致敬斯诺克 147 永久套餐 ¥147/次 247GB、定制版 ¥680/月 500GB）；商业展位与客观价格排序、实测快照及交互计算器彼此独立，不将佣金顺序伪装为性能排名。
- **统一口径与零虚构：** 严格区分月付实付价、年付总价与折合月均成本，对缺失实付年费总额的 12 家入门资料品牌绝不反向推算总额；如实保留测速截图中的 `0.00B`、YouTube 送中及 Gemini 失败等异常记录；不含任何虚构评分（`AggregateRating`）、虚假实时曲线或 AI 短剧/漫剧内容。
- **推广链接原值保护：** 全库 34 条推广入口全部原值保留 URL、参数与 Hash 大小写，统一输出 `target="_blank" rel="sponsored nofollow noopener noreferrer"` 与佣金说明。

---

## 已核实工程与数据规模（2026-12-18 基线）

| 模块 | 实际核实结果 | 说明与口径 |
|---|---|---|
| **构建页面 / 可索引 URL** | **124 页 / 122 URL** | `/search/` 与 `/404.html` 固定 `noindex, nofollow` 并排除出 `sitemap.xml` |
| **有效纯中文正文** | **575,415 字（源码） / 776,855 字（产物）** | 含 **31 篇万字级 S 级旗舰支柱**、**14 篇 A 级重点深评**、**19 篇独立去重收录品牌**与 **28 篇 B 级专题** |
| **品牌去重相似度** | **0 对 >= 0.45** | 全库 34 家品牌两两 3-gram Jaccard 最高仅 `0.142` |
| **机场品牌档案** | **34 家** | 1 家唯一主推 + 14 家重点商业推荐 + 19 家品牌库收录 |
| **结构化套餐数据** | **251 条** | 统一区分月付、季/半年/年付总价、折合月价与一次性总流量 |
| **原始实测证据图** | **24 张原图 + 24 张 WebP 缩略图** | 覆盖 18 家品牌；列表/图库默认加载轻量 WebP（压缩 **89.9%**），点击灯箱查看原件 |
| **客户端 / AI 工具 / 资源** | **28 款 / 31 款 / 36 项** | 覆盖六大系统客户端、合规 AI 办公工具与开源检测/实用资源 |
| **知识图谱与关键词库** | **129 实体 / 356 关系 / 1,232 词** | 驱动全站语义内链、`BreadcrumbList`、`FAQPage` 与 GEO 可提取事实摘要 |
| **交互消费决策工具** | **12 款** | 纯前端本地运行（预算匹配、单位成本、流量估算、批对比、避坑清单等），绝不上传订阅凭据 |
| **Pagefind 中文搜索** | **123 页 / 99,906 词** | 支持中文分词、快捷键 `⌘K` 唤起与多维高频检索 |
| **SEO / 链接 / 浏览器验收** | **0 错误** | `858` 条 `FAQPage` 逐字同步 `0` 错位、`181` 张图显式标注宽高、`18,226` 条内链 `0` 断链 `0` 孤页、10 视口 `0` 溢出、`CLS = 0` |

---

## 目录结构

```text
.
├── docs/                        # 124 篇 Markdown 内容矩阵与 VitePress 原创主题 (docs/.vitepress/)
│   └── public/                  # 静态资产（brand/、evidence/、og-default.png、robots.txt、llms.txt、_headers）
├── components/                  # 14 个原创 Vue 3 数据表、图表、实测灯箱、TOC、悬浮阅读条、搜索与决策工具组件
├── data/                        # 统一 JSON 真实数据底座（brands、plans、affiliates、evidence、clients、entities 等）
├── schemas/                     # JSON Schema 结构校验定义
├── scripts/                     # 数据校验、postbuild、SEO/内容/链接/上线前审计、IndexNow 与 Playwright 验收
├── deploy/                      # Apache 2.4 (.htaccess / vhost) 配置与部署运维手册
├── reports/                     # V2.0 预防性审计、V6.0 上线前验收、站长接入清单与机器可读 JSON/CSV 报告
├── .node-version                # 锁定 Node 22（Cloudflare Pages 零配置识别）
└── package.json                 # "engines": { "node": ">=20" } 与全套构建/审计/测试脚本
```

---

## 本地运行、检查与测试

运行环境要求 **Node.js >= 20**（推荐 Node 22，已配置 `.node-version`）。

```bash
npm install                # 安装依赖
npm run dev                # 本地开发热更新预览
npm run check              # 数据完整性、推广原值、仓库卫生与 TypeScript 类型校验
npm run build              # VitePress SSG 构建 + sitemap/rss/robots/llms.txt + Pagefind 中文索引
npm run preview            # 本地静态预览生产构建产物 (docs/.vitepress/dist)
npm run audit              # 执行全站 SEO 审计 + 纯中文内容审计 + 断链/孤页/原值推广链审计
npm run audit:prelaunch    # 执行 V6.0 上线前 A/B/C/D 四维全量校验并输出 reports/prelaunch-* 报告
npm run test               # 执行套餐定价公式单元测试 + Playwright 10 视口响应式与 Pagefind 搜索验收
npm run indexnow           # 默认 --dry-run 安全模式预览待推送规范 URL（支持 --urls= 增量筛选）
```

---

## 生产部署与公网索引说明

全站默认开启生产公网索引（`process.env.INDEXABLE !== 'false'`）：公开页输出 `index, follow`、`/search/` 与 `/404.html` 固定 `noindex, nofollow` 并排除出 `sitemap.xml`、`docs/public/robots.txt` 与构建产物默认放行抓取并声明 `Sitemap: https://clashtiziw.homes/sitemap.xml`（临时锁定测试构建可传入 `INDEXABLE=false npm run build`）。

### 1. Cloudflare Pages 零配置部署

- **关联仓库：** `https://github.com/aiaiai98698-sudo/clashtiziw.homes`（分支 `main`）
- **Build command：** `npm run build`
- **Build output directory：** `docs/.vitepress/dist`
- **自动读取：** `.node-version`（Node 22）与 `docs/public/_headers`（安全响应头、`/robots.txt`、`/llms.txt`、`/sitemap.xml`、`/rss.xml`、`/pagefind/*` 与静态媒体缓存策略，零 `X-Robots-Tag: noindex`）
- **自定义域名：** 绑定 `clashtiziw.homes` 与 `www.clashtiziw.homes`（配置 `www` → `https://clashtiziw.homes` 301 Redirect Rule）

### 2. Apache 2.4 静态部署

- 将 `npm run build` 生成的 `docs/.vitepress/dist/` 上传至主机根目录（已自动内置 `.htaccess` 重写、301 HTTPS/裸域跳转、404、压缩与安全响应头），结合 [deploy/apache-vhost.conf](deploy/apache-vhost.conf) 与 [deploy/DEPLOYMENT.md](deploy/DEPLOYMENT.md) 启用站点。

### 3. 上线后站长平台验证与提交流程

- **零占位符构建钩子：** 按需在构建环境传入 `SITE_VERIFY_GOOGLE`、`SITE_VERIFY_BING`、`SITE_VERIFY_BAIDU`、`SITE_VERIFY_SHENMA`、`INDEXNOW_KEY` 或 `SITE_VERIFY_FILES`；详见 [reports/search-platform-setup.md](reports/search-platform-setup.md)。
- **增量推送：** 待公网确认 `https://clashtiziw.homes/` 与 `https://clashtiziw.homes/<KEY>.txt` 返回 `HTTP 200` 后，运行 `INDEXNOW_KEY="你的key" npm run indexnow -- --submit` 完成推送。

---

## 联络与纠错

- Telegram：`@XXFF555333`
