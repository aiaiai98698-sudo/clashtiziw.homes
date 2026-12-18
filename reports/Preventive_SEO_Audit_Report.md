# 高级预防性 SEO / GEO / AEO 全站回归审计报告（V2.0）

- **审计对象：** clash梯子王（`https://clashtiziw.homes`）
- **审计阶段：** 修复回归复测版（针对初审 `SEO-OG-001` 与 `CONTENT-SIM-001` 完成源码修复、全站重构建、只读复核与自动化回归验证；未执行生产部署 / Git 推送 / 在线提交）
- **审计时间：** 2026-12-18
- **工程基线：** VitePress 1.6.4 + Vue 3.5 + TypeScript + Pagefind 1.6.0（SSG 静态生成，默认 `INDEXABLE=true` 生产候选态）
- **检查证据等级覆盖：**
  - **E1（源码/数据底座）：** 100% 扫描 `docs/`、`components/`、`data/`、`deploy/`
  - **E2（静态构建产物）：** 100% 全量扫描 `docs/.vitepress/dist/` 全部 **124 个 HTML 页面**（122 个可索引页 + `/search/` + `/404.html`）、`sitemap.xml`、`robots.txt`、`rss.xml`、`llms.txt`、`pagefind/`
  - **E3（本地预览 HTTP 与 Chromium 实测）：** 39 个代表性路由实时 HTTP 校验、6 个核心数据页禁用 JS（No-JS SSR）直出核验、4 组 Pagefind 中文搜索实测、10 视口（320–1920px）30 项响应式检查
  - **E4（生产服务器与站长平台）：** **BLOCKED**（尚未授权部署生产服务器，无 GSC / Bing / CrUX 线上授权数据）

---

## 一、统一内部健康评分表（仅表示已执行检查完成度，不代表官方排名预测）

> **口径说明：** 按 V2.0 第 12 节公式计算：`可评估权重 = PASS + WARN + FAIL`（排除 `BLOCKED`/`NOT_RUN`）；`已测得分 = (PASS权重 + 0.5 × WARN权重) ÷ 可评估权重 × 100`。因生产服务器在线检查与站长平台数据尚处于 `BLOCKED`，总分标为**暂定（基于修复重建后的本地生产候选产物与本地预览实测）**。

| 维度 | 权重 | 覆盖率 | 已测得分（暂定） | 未测 / 阻塞项 | 核心结论摘要 |
|---|---:|---:|---:|---|---|
| **1. 抓取、索引与规范化** | 25% | 83.3% | **100.0** | `CRAWL-06`（线上生产服务器） | 本地 124 页 robots/canonical/sitemap/HTTP 404 全部零错位 |
| **2. 内容原创性与商业合规** | 20% | 100.0% | **100.0** | 无 | 31 篇万字支柱 + 14 篇 A 级深评 + 19 家次级品牌独立重写；全库品牌 3-gram >=0.45 为 0 对 (`PASS`) |
| **3. GEO/AEO 与内容完整性** | 20% | 75.0% | **100.0** | `GEO-04`（外部 AI 引用观察） | No-JS SSR 直出万字正文与完整表格；858 条 FAQ 逐字同步 0 错位 |
| **4. 事实证据及可信度** | 15% | 100.0% | **83.3** | 无 | 24 张实测图原值保留异常；3 项公开待核实台账需运营期人工闭环 (`WARN`) |
| **5. Head / Schema / SERP** | 10% | 100.0% | **100.0** | 无 | 122 页独立 Title/Desc、单 H1、0 重复 H2；`og:image` 已切换 1200×630 PNG (`PASS`) |
| **6. 移动体验 / 性能 / 搜索 / 部署** | 10% | 75.0% | **100.0** | `UX-04`（线上 CrUX 现场指标） | 10 视口 30 项检查 0 溢出、有效页 0 报错、Pagefind 中文搜索全命中 |
| **全站加权汇总（暂定）** | **100%** | **88.3%** | **97.2** | 3 项外部生产阻塞 | **已修复全部可执行 SEO/内容隐患，无 P0/P1 本地发布阻塞** |

### 检查状态分布统计
- **PASS：** 21 项 ｜ **WARN：** 1 项 ｜ **FAIL：** 0 项 ｜ **BLOCKED：** 3 项 ｜ **NOT_RUN：** 0 项 ｜ **N/A：** 0 项

---

## 二、上线门槛结论（Release Gate）

- **P0 / S 级发布阻塞：** **0 项**（无意外全站 `noindex`、无错乱 `canonical`、无敏感凭据或 `.map` 泄露、无死链或孤立页面、无虚假评分或伪造测试）。
- **已修复回归项：** `SEO-OG-001`（PNG 分享卡片与尺寸标签）及 `CONTENT-SIM-001`（19 家次级品牌独立重写降重）均已从 `WARN` 转为 **`PASS`**。
- **本地候选产物判定：** **完全满足生产发布前置条件（Ready to Deploy）**；剩余 `ENV-PROD-001` 与 `ENV-GSC-001` 属上线部署与站长平台授权后方可执行验证的外部环境阻塞项，`FACT-CONFLICT-001` 已在页面如实披露，待运营期人工复核面板更新。

---

## 三、待跟进阻塞与待核实台账（含已修复回归关闭记录）

| 问题 ID | 严重度 | 当前状态 | 影响范围 | 真实发现 / 回归证据 | 下一步建议 |
|---|---|---|---|---|---|
| `SEO-OG-001` | **P2/B** | `PASS` | 全站 122 个可索引页分享卡片 | 已导出 1200×630 `docs/public/og-default.png`，默认 `og:image` 与 `twitter:image` 指向 PNG 且声明尺寸元标签（`ogSvgOnly=false`） | 维持现状，上线后可用微信/Telegram 抓取器做二次外部预览核验 |
| `CONTENT-SIM-001` | **P1/A** | `PASS` | 34 家机场品牌档案全量正文 | 完成 19 家次级品牌独立维度重写后，全库 >=0.45 相似品牌对从 59 对降至 **0 对**（全库最高仅 `/brands/ermaoyun/ vs /brands/weitu/ (0.142)`） | 后续运营新增品牌时保持独立角度撰写，避免复用模板段落 |
| `FACT-CONFLICT-001` | **P2/B** | `WARN` | 3 项已披露冲突台账 + 16 家尚未实测品牌 | `data/conflicts.json` 记录 `conf-gsy-tiers`、`conf-kexinyun-date`、`conf-12-brands-table` | 运营期人工复核截图原始日期与服务商实付年费总额后同步更新 JSON |
| `ENV-PROD-001` | **P1/A** | `BLOCKED` | 生产域名 `https://clashtiziw.homes/` | 本轮尚未授权部署生产服务器；本地预览 `127.0.0.1:4173` 39 路由已全部通过（HTTP Failures=0） | 上线后对正式域名执行 `curl -I` 验证 HTTPS、www→apex 301、真实 404 及安全响应头 |
| `ENV-GSC-001` | **P3/C** | `BLOCKED` | 线上搜索表现与现场 Core Web Vitals | 无授权 GSC / Bing / CrUX 数据；已具备零占位符 `SITE_VERIFY_*` 钩子与 `--dry-run` IndexNow | 上线后配置站长验证并观察 14 天真实抓取与点击报表 |

---

## 四、核心专项审计验证实录（E2 + E3 回归实测数据）

1. **抓取、索引、Sitemap 与 Canonical：**
   - `sitemap.xml` 包含 **122** 条绝对 HTTPS 规范 URL，与构建产物可索引页面数（122）100% 吻合，已排除 `/search/` 与 `/404.html`；`robots.txt` 允许抓取正常页面并屏蔽 `/search/`。
   - 122 页自引用 `canonical` 零错位；实时预览 39 个请求失败数为 **0**，不存在路径 `/non-existent-audit-url/` 正确返回 `HTTP 404`。
2. **禁用 JS（No-JS）初始静态 HTML 直出能力：**
   - 在 Chromium 强制禁用 JavaScript 下验证 6 个高交互数据页：`/` **12,819 汉字 / 6 张表格**、`/ranking/` **20,375 汉字 / 4 张表格**、`/brands/guangsuyun/` **13,278 汉字 / 5 张表格**、`/plans/` **18,091 汉字 / 8 张表格**、`/clients/` **13,436 汉字 / 6 张表格**、`/tools/` **14,740 汉字 / 10 张表格**。证明核心价格表、榜单、品牌事实与内链全部静态直出，不依赖客户端 JS 执行。
3. **站内链接、商业合规与凭据安全：**
   - 站内有效链接 **18,226 条（0 断链、0 孤页）**；34/34 条商业推广链接全部原值保留并带 `target="_blank" rel="sponsored nofollow noopener noreferrer"` 及佣金披露；0 `.map` 源码映射文件、0 敏感/绝对路径泄露、0 禁用短剧内容。
4. **GEO / AEO 与结构化数据：**
   - 全站 **858 条 `FAQPage` JSON-LD** 问题与可见 `<h3>` 逐字核对 **0 错位**；`llms.txt`（`true`）与 `rss.xml`（60 项）已就绪；0 虚构 `AggregateRating` 或虚假实时监控。
5. **移动端响应式、图片与 Pagefind 中文搜索：**
   - 320 / 375 / 390 / 430 / 768 / 820 / 1024 / 1280 / 1440 / 1920px 共 **30 项视口检查 0 横向溢出**；有效页面 **0 控制台报错 / 0 页面异常**；181 张 `<img>` 缺尺寸 **0**、缺 alt **0**；Pagefind 实测检索：`光速云` (12 条)、`Clash Verge Rev` (12 条)、`Shadowsocks` (12 条)、`节点超时` (12 条)。

---

## 五、上线后剩余动作 SOP（部署授权后执行）

1. **生产环境部署与线上 HTTP 实测 (`ENV-PROD-001`)**：按 `deploy/DEPLOYMENT.md` 将 `docs/.vitepress/dist/` 部署至 Apache 服务器或 Cloudflare Pages，并在线检测 HTTPS、www→apex 301、真实 404 与安全响应头。
2. **站长平台验证与真实查询词闭环 (`ENV-GSC-001`)**：配置 `SITE_VERIFY_GOOGLE` / `SITE_VERIFY_BING`，提交 `sitemap.xml` 并按需执行 `node scripts/indexnow.mjs --submit`；两周后依据真实曝光点击报表复审标题与内链。
3. **事实治理人工复核 (`FACT-CONFLICT-001`)**：复核可信云 2026-08-11 截图原始年月日与 12 家入门品牌实付年费总额后同步更新 `data/brands.json` 与 `data/conflicts.json`。

---

## 附件清单（均位于非公开 `reports/` 目录）
- `reports/Preventive_SEO_Audit_Report.md`（本报告）
- `reports/site-url-inventory.csv`（124 个构建路由与 URL 清单）
- `reports/site-content-depth-audit.csv`（124 页源码与产物正文字数、比例与内容指纹哈希）
- `reports/preventive-seo-findings.json`（结构化 P1–P3 台账含已验证关闭状态）
- `reports/preventive-seo-progress.json`（维度权重、覆盖率与得分汇总快照）
