# 搜索引擎站长平台接入、验证与提交指南（clash梯子王｜https://clashtiziw.homes）

> **原则声明：** 本清单全部基于平台真实公开入口与本仓库实际支持的零占位符构建钩子编写，**不包含任何虚假验证码**，亦不预先承诺任何收录、排名或 AI 引用结果。请仅在网站正式部署上线、且 `curl -I https://clashtiziw.homes/` 返回 HTTP 200 后按序执行。

---

## 一、上线前本地已就绪的技术接入钩子

| 平台 | Meta 标签环境变量（构建注入） | 文件验证环境变量（构建注入） | 实际官网入口（人工核对） |
|---|---|---|---|
| **Google Search Console** | `SITE_VERIFY_GOOGLE` -> `<meta name="google-site-verification" ...>` | `SITE_VERIFY_FILE_NAME` / `SITE_VERIFY_FILE_CONTENT`（如 `googleXXXX.html`） | https://search.google.com/search-console |
| **Bing Webmaster Tools** | `SITE_VERIFY_BING` -> `<meta name="msvalidate.01" ...>` | `SITE_VERIFY_FILES` JSON 数组（如 `BingSiteAuth.xml`） | https://www.bing.com/webmasters |
| **IndexNow (Bing/Yandex等)** | N/A | `INDEXNOW_KEY` -> 自动生成 `dist/<key>.txt` | https://www.indexnow.org/documentation |
| **百度搜索资源平台** | `SITE_VERIFY_BAIDU` -> `<meta name="baidu-site-verification" ...>` | `SITE_VERIFY_FILE_NAME` / `SITE_VERIFY_FILES`（如 `baidu_verify_XXXX.html`） | https://ziyuan.baidu.com/ |
| **神马站长平台** | `SITE_VERIFY_SHENMA` -> `<meta name="shenma-site-verification" ...>`（按实际账号提供才填入） | 若平台要求文件验证，使用 `SITE_VERIFY_FILES` | https://zhanzhang.sm.cn/ |

---

## 二、分平台人工上线操作步骤

### 1. Google Search Console（推荐域名资源 + 网址前缀）
1. 登录 [Google Search Console](https://search.google.com/search-console)，点击“添加资源”。
2. 如拥有 Cloudflare DNS 权限，优先选择 **域名资源（Domain Property）** `clashtiziw.homes`，按提示添加 TXT 记录验证全子域。
3. 若使用 HTML 标签或文件验证，将真实 token 写入构建环境重新构建部署：
   ```bash
   SITE_VERIFY_GOOGLE="你的真实google验证token" npm run build
   ```
4. 验证通过后，在左侧菜单 **“站点地图 (Sitemaps)”** 提交：`https://clashtiziw.homes/sitemap.xml`。
5. 使用顶部 **“网址检查 (URL Inspection)”** 抽测 `https://clashtiziw.homes/`、`https://clashtiziw.homes/ranking/`、`https://clashtiziw.homes/brands/guangsuyun/`，确认“允许抓取”且“已编入索引”状态。不要使用 Indexing API 批量推送普通文章。

### 2. Bing Webmaster Tools 与 IndexNow
1. 登录 [Bing Webmaster Tools](https://www.bing.com/webmasters)，可通过“从 Google Search Console 导入”或手动添加 `https://clashtiziw.homes/`。
2. 若使用 Meta 标签验证：
   ```bash
   SITE_VERIFY_BING="你的真实msvalidate.01值" npm run build
   ```
3. 验证后在 **Sitemaps** 中提交 `https://clashtiziw.homes/sitemap.xml`。
4. 若启用 **IndexNow** 增量推送（仅限上线后对新增或修改 URL 使用）：
   - 本地生成 32 位十六进制随机 key：`openssl rand -hex 16`
   - 带 key 重新构建并部署，使 `https://clashtiziw.homes/<KEY>.txt` 在公网返回 `200 OK`：
     ```bash
     INDEXNOW_KEY="你的key" npm run build
     ```
   - 先用 `--dry-run`（默认安全模式）核对：
     ```bash
     INDEXNOW_KEY="你的key" npm run indexnow
     ```
   - 仅推送变更页面时传 `--urls` 并加 `--submit`：
     ```bash
     INDEXNOW_KEY="你的key" npm run indexnow -- --urls=/,/ranking/,/brands/guangsuyun/ --submit
     ```

### 3. 百度搜索资源平台 & 神马 / UC / 夸克
1. **百度**：在 [百度搜索资源平台](https://ziyuan.baidu.com/) 添加 `https://clashtiziw.homes`，按平台当前账号支持的验证方式（Meta `baidu-site-verification` 或 HTML 文件）部署后验证，在“普通收录 -> sitemap”提交 `https://clashtiziw.homes/sitemap.xml`（以实际账号开放配额为准）。
2. **神马**：确认账号可用后，若平台提供 `shenma-site-verification`，通过 `SITE_VERIFY_SHENMA="..." npm run build` 注入后提交 `https://clashtiziw.homes/sitemap.xml`；UC 与夸克当前暂无独立的通用第三方提交控制台说明，以神马及公开 `robots.txt` / `sitemap.xml` 抓取为准（待上线后观察日志确认）。
