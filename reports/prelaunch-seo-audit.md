# 上线前 SEO / GEO / AEO 技术底座基线与增量升级报告（V6.0）

- **项目与域名：** clash梯子王（`https://clashtiziw.homes`）
- **基线日期：** 2026-12-18
- **当前阶段：** `awaiting-deployment`（本地生产候选已全部通过；线上部署、站长平台验证与提交均严格保持待授权阻塞态）

## 本轮 V6.0 技术基础设施关键增量升级
1. **`robots.txt` 与 `noindex` 协同修正**：移除了 `Disallow: /search/`，改为标准 `User-agent: * / Allow: / / Sitemap: https://clashtiziw.homes/sitemap.xml`。既严格遵循生产收录默认配置，又允许搜索引擎抓取 `/search/` 页面以读取 `<meta name="robots" content="noindex, nofollow">`，避免被 robots 阻断导致 `noindex` 失效。
2. **Open Graph 社交分享卡片完善**：补充 `docs/public/og-default.png`（1200×630 PNG）并输出 `og:image:type`、`og:image:width`、`og:image:height` 与 `og:image:alt`。
3. **验证文件与 IndexNow 构建期按需注入**：`scripts/postbuild.mjs` 支持 `INDEXNOW_KEY`（自动生成 `dist/<key>.txt`）及 `SITE_VERIFY_FILE_NAME` / `SITE_VERIFY_FILES`，未配置时零占位符输出；`scripts/indexnow.mjs` 新增 `--urls=` 增量变更筛选、Host 强校验与分批上限控制，默认保持 `--dry-run` 安全模式。
4. **Apache / Cloudflare Pages 双平台头规则补强**：在 `deploy/.htaccess` 与 `docs/public/_headers` 补充 `application/wasm` MIME、`/llms.txt` UTF-8 响应头、`/pagefind/*` 5 分钟强校验缓存（防止重部署后搜索索引缓存陈旧）及 `/images/*` 30 天媒体缓存。
5. **19 家次级品牌去同质化闭环**：全库 34 家品牌档案 3-gram Jaccard 相似度 `>= 0.45` 对数为 **0 对**（最高仅 `/brands/ermaoyun/ vs /brands/weitu/` = **0.142**）。

## 本地发布门槛检查结果
- **S / A 级本地发布阻塞：** **0 项**
- **B 级公开待核实台账：** **1 项**（`FACT-CONFLICT-001`：3 项如实披露的面板差异记录）
- **外部环境阻塞：** 正式服务器部署（`ENV-PROD-001`）与站长平台认证提交（`ENV-GSC-001`）
