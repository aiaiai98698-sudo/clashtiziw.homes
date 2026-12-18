# clash梯子王（clashtiziw.homes）部署与上线手册

## 1. 生产构建产物目录

执行 `npm run build` 后，完整可部署静态文件位于：

- 生产构建目录：`docs/.vitepress/dist/`
- 已自动包含：
  - 全部静态 HTML 页面（含 `/404.html`、`/search/`）
  - `sitemap.xml`（逐页真实 `lastmod` 时间戳）
  - `rss.xml`
  - `robots.txt`（默认 `INDEXABLE=true` 生产收录态；如需临时锁测试环境请使用 `INDEXABLE=false npm run build`）
  - `pagefind/` 全站中文静态搜索索引
  - `evidence/` 与 `brand/` 静态图片资产
  - `.htaccess`（Apache 2.4 重写、压缩、缓存与安全响应头）
  - `_headers`（Cloudflare Pages 安全头与缓存策略）

## 2. Apache 2.4 静态部署步骤

1. 启用必要模块：
   ```bash
   sudo a2enmod rewrite headers deflate ssl
   ```
2. 将 `docs/.vitepress/dist/` 上传同步至服务器 `/var/www/clashtiziw.homes/dist/`。
3. 参考 `deploy/apache-vhost.conf` 配置 HTTPS 虚拟主机并申请 TLS 证书（例如 Certbot / Let's Encrypt）。
4. 重载 Apache 并验证关键响应：
   ```bash
   sudo apache2ctl configtest && sudo systemctl reload apache2
   curl -I https://clashtiziw.homes/
   curl -I https://clashtiziw.homes/robots.txt
   curl -I https://clashtiziw.homes/sitemap.xml
   curl -I https://clashtiziw.homes/not-found-test/   # 应返回 HTTP 404
   ```

## 3. Cloudflare Pages 零配置部署

仓库根目录已配置 `.node-version`（`22`）、`package.json` `engines.node >= 20` 与 `docs/public/_headers`：
- **Build command:** `npm run build`
- **Build output directory:** `docs/.vitepress/dist`
- **Production indexing:** 默认开启 (`INDEXABLE=true`)，无需额外环境变量。

## 4. 搜索平台验证与 IndexNow（按需启用）

- 可在构建环境按需设置 `SITE_VERIFY_GOOGLE`、`SITE_VERIFY_BING`、`SITE_VERIFY_BAIDU`、`SITE_VERIFY_SHENMA`（未设置时不输出任何占位符）。
- 正式上线后，执行 `npm run indexnow` 先进行 `--dry-run` 校验；确认无误并配置 `INDEXNOW_KEY` 后，可通过 `node scripts/indexnow.mjs --submit` 主动推送。
