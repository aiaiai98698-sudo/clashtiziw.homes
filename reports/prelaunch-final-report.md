# 上线前搜索引擎 SEO / GEO / AEO 基础设施最终验收报告（V6.0）

- **交付日期：** 2026-12-18
- **检查口径：** 本地静态构建全量扫描（`docs/.vitepress/dist/`） + Chromium Playwright 预览实测 + `node scripts/audit-prelaunch-seo.mjs`

---

## 【网站】
- **正式主域名：** `https://clashtiziw.homes`（来源：`docs/.vitepress/config.ts`、`deploy/.htaccess`、用户总控指令）
- **技术框架：** VitePress 1.6.4 + Vue 3.5.13 + TypeScript 5.7.3 + Pagefind 1.3.0+
- **包管理器与运行环境：** `npm` / Node.js `>=20`（`.node-version` 指定 `22`）
- **构建命令与输出目录：** `npm run build` → `docs/.vitepress/dist/`
- **托管支持配置：** Apache 2.4（`deploy/.htaccess` + `deploy/apache-vhost.conf`）与 Cloudflare Pages（`docs/public/_headers` + `.node-version`）
- **当前环境阶段：** **本地生产候选构建与本地预览已全部通过（`local-pass / awaiting-deployment`）**

## 【URL】
- **规范化规则：** 全站统一 HTTPS 裸域（`https://clashtiziw.homes`），目录型尾斜杠，小写语义化路径。
- **重定向规则（Apache）：** `deploy/.htaccess` 已配置 HTTP→HTTPS 及 `www.clashtiziw.homes`→`https://clashtiziw.homes` 301 永久重定向并保留完整路径与查询参数；目录缺少尾斜杠时 301 补齐；Cloudflare Pages `www` 跳转需上线后在控制台 DNS/Redirect Rules 绑定确认。
- **异常与功能页：** `/search/` 与 `/404.html` 输出 `noindex, nofollow` 并从 `sitemap.xml` 排除；不存在路径返回真实 `HTTP 404`（已在预览端实测 `/non-existent-audit-url/` 返回 `404`）。

## 【SEO Head】
- **Title / Description：** `122` 个可索引页面 `100%` 具备独立 `<title>` 与长度达标的 `<meta name="description">`（`0` 重复）。
- **H1 与 Heading 层级：** 除客户端渲染壳 `/404.html` 外，`123` 页均含唯一 `<h1>`，页内 `<h2>` `0` 重复。
- **Canonical & Open Graph：** `122` 页均输出指向自身正式 HTTPS 地址的 `<link rel="canonical">`；`og:image` 与 `twitter:image` 统一指向 `https://clashtiziw.homes/og-default.png`（1200×630 PNG，附带 `og:image:type` / `og:image:width` / `og:image:height` / `og:image:alt`）。
- **结构化数据（Schema）：** 全站静态输出 `Organization`、`WebSite`、`BreadcrumbList`、页面主体类型（`Article` / `TechArticle` / `SoftwareApplication` / `WebApplication` / `Dataset` / `WebPage`）及 **858 条逐字同步的 `FAQPage`**，`0` 虚假 `AggregateRating`。

## 【Sitemap】
- **XML 入口：** `dist/sitemap.xml` 收录 **122 条**规范 HTTPS URL（含每页真实 `lastmod` 与 `priority`），与可索引 HTML 页数 `100%` 一致。
- **HTML 网站地图：** `https://clashtiziw.homes/sitemap/` 静态可达，按一级/二级专题/品牌/客户端清晰分组。
- **RSS & GEO 文件：** `dist/rss.xml`（60 项）、`dist/llms.txt`（核心支柱导航与数据口径）全部同步就绪。

## 【Robots / 抓取】
- **规则文件：** `dist/robots.txt` 与 `docs/public/robots.txt` 在 `INDEXABLE=true`（默认）下统一输出：
  ```txt
  User-agent: *
  Allow: /

  Sitemap: https://clashtiziw.homes/sitemap.xml
  ```
- **`INDEXABLE=false` 保护：** 测试/暂存环境传入 `INDEXABLE=false` 时自动切换全站 `noindex, nofollow` 与 `Disallow: /`。
- **多平台兼容：** 未拦截 Googlebot、bingbot、Baiduspider、yisouspider 及关键静态资源；本地预览全站响应头与 `No-JS SSR` 静态直出已验证；线上真实 WAF/CDN/301 响应待部署后用 `curl -I` 复核。

## 【内容】
- **全站规模：** `124` 篇 Markdown，构建产物主内容区实核纯中文有效正文 **776,855** 字（源码统计 `575,415` 字），`0` 未解析 `**`，`0` 虚构评分，`0` 本机路径或禁用内容泄露。
- **分级保护与去重：** **31 篇**万字级 S 级旗舰支柱完整受保护；14 家重点推荐品牌与 19 家重写次级品牌经 3-gram 核验，相似度 `>= 0.45` 为 **0 对**（全库最高 `/brands/ermaoyun/ vs /brands/weitu/` = **0.142**）。
- **待核实台账：** [content-repair-queue.json](./content-repair-queue.json) 保留 `FACT-CONFLICT-001`（3 项已知资料冲突），已在网站显式透明披露，待人工复核面板更新。

## 【内链】
- **站内链接闭环：** 共检出 **18,226 条**有效内部链接，`0` 断链，`0` 孤立页面；`34/34` 条商业推广链接原值保留并带 `target="_blank" rel="sponsored nofollow noopener noreferrer"` 与佣金说明。

## 【构建】
- **检查与验收命令：**
  - `npm run check`：通过（数据底座与 `tsc --noEmit`）
  - `npm run build`：通过（VitePress SSG + `postbuild.mjs` + Pagefind）
  - `npm run audit`：通过（SEO + 纯中文内容 + 链接与原值推广链）
  - `npm run audit:prelaunch`：通过（`blockingFailures = 0`）
  - `npm run test`：通过（30 项套餐计算单元测试 + Playwright 10 视口响应式与 Pagefind 中文检索，`CLS = 0`）

## 【搜索平台】
- **Google Search Console：** 本地 Meta/文件钩子已就绪（`unconfigured`）｜ 线上验证与 Sitemap 提交：**未执行（待上线授权）**
- **Bing Webmaster Tools & IndexNow：** 本地 Meta/文件钩子 + `INDEXNOW_KEY` 构建输出 + `scripts/indexnow.mjs --dry-run`（支持 `--urls` 增量切片）已就绪 ｜ 线上提交：**未执行（待上线授权）**
- **百度 / 神马：** 本地 `SITE_VERIFY_BAIDU` / `SITE_VERIFY_SHENMA` 零占位符 Meta 钩子就绪 ｜ 线上验证：**未执行（待上线授权）**

## 【发布门槛】
- **本地预览状态：** **PASS**（`127.0.0.1:4173` 实测 39 路由、No-JS 直出、Pagefind 中文查询、10 视口 0 溢出）
- **本地生产候选产物：** **PASS**（`docs/.vitepress/dist/` 满足所有 S/A 级技术要求，`0` P0/S 阻塞）
- **线上生产验证状态：** **BLOCKED（待用户部署至正式主机后核验）**
- **搜索平台接入状态：** **BLOCKED（待上线验证后提交）**

---

## 【需要用户人工完成】（仅列需真实权限的线上步骤）

1. **上传部署静态产物至生产主机：**
   - *Apache 服务器*：将 `docs/.vitepress/dist/` 上传至服务器 DocumentRoot（如 `/var/www/clashtiziw.homes/dist/`），启用 `rewrite headers deflate ssl` 模块并配置 SSL 证书，参照 [DEPLOYMENT.md](../deploy/DEPLOYMENT.md)。
   - *Cloudflare Pages*：绑定仓库并设置构建命令 `npm run build`、输出目录 `docs/.vitepress/dist`，在 Cloudflare Dashboard 绑定 `clashtiziw.homes` 自定义域与 `www` → 根域 301 Redirect Rule。
2. **线上 HTTP 与规则实时抽检：**
   ```bash
   curl -I https://clashtiziw.homes/
   curl -I http://www.clashtiziw.homes/
   curl -I https://clashtiziw.homes/robots.txt
   curl -I https://clashtiziw.homes/sitemap.xml
   curl -I https://clashtiziw.homes/not-found-audit-check/
   ```
3. **配置站长平台真实验证与提交（见 `reports/search-platform-setup.md`）：**
   - Google Search Console：https://search.google.com/search-console
   - Bing Webmaster Tools：https://www.bing.com/webmasters
   - 百度搜索资源平台：https://ziyuan.baidu.com/
   - 神马站长平台：https://zhanzhang.sm.cn/
   - 上线后如需触发 IndexNow 增量通知：
     ```bash
     INDEXNOW_KEY="你的真实key" npm run build
     # 部署 dist/<key>.txt 至线上并确认 200 OK 后：
     INDEXNOW_KEY="你的真实key" npm run indexnow -- --urls=/,/ranking/,/brands/guangsuyun/ --submit
     ```
