import fs from 'node:fs'
import path from 'node:path'
import { execSync } from 'node:child_process'

const ROOT = process.cwd()
const DOCS_DIR = path.join(ROOT, 'docs')
const DIST_DIR = path.join(DOCS_DIR, '.vitepress', 'dist')
const SITE_URL = 'https://clashtiziw.homes'
const INDEXABLE = process.env.INDEXABLE !== 'false'

function parseFrontmatter(md) {
  const m = md.match(/^---\n([\s\S]*?)\n---/)
  if (!m) return {}
  const out = {}
  for (const line of m[1].split('\n')) {
    const kv = line.match(/^([A-Za-z0-9_]+):\s*(.+)$/)
    if (kv) {
      out[kv[1]] = kv[2].trim().replace(/^['"]|['"]$/g, '')
    }
  }
  return out
}

function collectMarkdown(dir, acc = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name.startsWith('.') || entry.name === 'public') continue
    const full = path.join(dir, entry.name)
    if (entry.isDirectory()) collectMarkdown(full, acc)
    else if (entry.name.endsWith('.md')) acc.push(full)
  }
  return acc
}

function toUrlPath(rel) {
  const norm = rel.split(path.sep).join('/')
  if (norm === 'index.md') return '/'
  if (norm === '404.md') return '/404.html'
  return '/' + norm.replace(/\/index\.md$/, '/').replace(/\.md$/, '/')
}

const mdFiles = collectMarkdown(DOCS_DIR)
const urlEntries = []

for (const file of mdFiles) {
  const rel = path.relative(DOCS_DIR, file)
  const urlPath = toUrlPath(rel)
  const fm = parseFrontmatter(fs.readFileSync(file, 'utf8'))
  const isNoindex = urlPath === '/404.html' || urlPath === '/search/' || fm.noindex === 'true'
  if (isNoindex) continue
  const lastmod = (fm.dateModified || fm.reviewedAt || '2026-12-17').slice(0, 10)
  const priority = urlPath === '/' ? '1.0'
    : urlPath === '/brands/guangsuyun/' || urlPath === '/ranking/' || urlPath === '/clash/' ? '0.9'
    : urlPath.split('/').filter(Boolean).length === 1 ? '0.8'
    : '0.7'
  urlEntries.push({
    url: `${SITE_URL}${urlPath}`,
    urlPath,
    lastmod,
    priority,
    title: fm.title || urlPath,
    description: fm.description || ''
  })
}

urlEntries.sort((a, b) => a.urlPath.localeCompare(b.urlPath))

// 1. Write sitemap.xml with real per-URL lastmod
const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urlEntries.map((u) => `  <url>
    <loc>${u.url}</loc>
    <lastmod>${u.lastmod}</lastmod>
    <priority>${u.priority}</priority>
  </url>`).join('\n')}
</urlset>
`
fs.writeFileSync(path.join(DIST_DIR, 'sitemap.xml'), sitemapXml, 'utf8')

// 2. Write rss.xml
const rssItems = urlEntries
  .filter((u) => u.urlPath !== '/' && u.urlPath !== '/sitemap/')
  .slice(0, 60)
const escapeXml = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
const rssXml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>clash梯子王｜网络订阅榜单研究工作台</title>
    <link>${SITE_URL}/</link>
    <description>clash梯子王（clashtiziw.homes）— 34家机场品牌评测、251条套餐价格、24张原始实测截图与28款Clash客户端百科。</description>
    <language>zh-CN</language>
    <atom:link href="${SITE_URL}/rss.xml" rel="self" type="application/rss+xml" />
${rssItems.map((u) => `    <item>
      <title>${escapeXml(u.title)}</title>
      <link>${u.url}</link>
      <guid>${u.url}</guid>
      <pubDate>${new Date(`${u.lastmod}T00:00:00Z`).toUTCString()}</pubDate>
      <description>${escapeXml(u.description)}</description>
    </item>`).join('\n')}
  </channel>
</rss>
`
fs.writeFileSync(path.join(DIST_DIR, 'rss.xml'), rssXml, 'utf8')

// 3. Write robots.txt respecting INDEXABLE !== 'false'
// Note: Do not Disallow /search/ so crawlers can read <meta name="robots" content="noindex, nofollow"> on /search/
const robotsTxt = INDEXABLE
  ? `User-agent: *\nAllow: /\n\nSitemap: ${SITE_URL}/sitemap.xml\n`
  : `User-agent: *\nDisallow: /\n`
fs.writeFileSync(path.join(DIST_DIR, 'robots.txt'), robotsTxt, 'utf8')
fs.writeFileSync(path.join(DOCS_DIR, 'public', 'robots.txt'), robotsTxt, 'utf8')

// 3b. Emit optional IndexNow key & search-engine verification files from build env (zero placeholders if unset)
const indexnowKey = (process.env.INDEXNOW_KEY || '').trim()
if (indexnowKey && /^[A-Za-z0-9-]{8,128}$/.test(indexnowKey)) {
  fs.writeFileSync(path.join(DIST_DIR, `${indexnowKey}.txt`), `${indexnowKey}\n`, 'utf8')
}

const verifyName = (process.env.SITE_VERIFY_FILE_NAME || '').trim()
const verifyContent = (process.env.SITE_VERIFY_FILE_CONTENT || '').trim()
if (verifyName && verifyContent && !verifyName.includes('..') && !verifyName.includes('/')) {
  fs.writeFileSync(path.join(DIST_DIR, verifyName), verifyContent, 'utf8')
}
if (process.env.SITE_VERIFY_FILES) {
  try {
    const entries = JSON.parse(process.env.SITE_VERIFY_FILES)
    if (Array.isArray(entries)) {
      for (const item of entries) {
        const n = String(item?.name || '').trim()
        const c = String(item?.content || '').trim()
        if (n && c && !n.includes('..') && !n.includes('/')) {
          fs.writeFileSync(path.join(DIST_DIR, n), c, 'utf8')
        }
      }
    }
  } catch (err) {
    console.warn('⚠️ Ignoring malformed SITE_VERIFY_FILES JSON:', err.message)
  }
}

// 4. Copy Apache .htaccess into dist if present
const htaccessSrc = path.join(ROOT, 'deploy', '.htaccess')
if (fs.existsSync(htaccessSrc)) {
  fs.copyFileSync(htaccessSrc, path.join(DIST_DIR, '.htaccess'))
}

// 4b. Write llms.txt for GEO / AI Search Engines
const llmsTxt = `# clash梯子王 (clashtiziw.homes)
> 紧凑型中文网络订阅榜单研究工作台：收录 34 家机场品牌档案、251 条统一口径套餐数据、24 张保留原始时间戳与异常值的实测截图、28 款 Clash/Mihomo/sing-box 客户端百科与 12 款纯前端免费消费决策工具。唯一商业主推品牌为光速云；商业展示与客观价格、独立实测数据严格分离；全站不含 AI 短剧及 AI 漫剧内容。

## 数据口径与治理原则
- 事实分层：区分“实测截图（保留异常节点与时间戳）”“品牌资料/用户提供资料”“历史归档记录”与“尚未实测/待核实”。
- 价格口径：月付实付、年付总价与折合月价严格分开；缺失实付总额的 12 家入门资料品牌绝不反向推算总额。
- 商业披露：推广链接均以 sponsored/nofollow 标注，唯一主推品牌为光速云（2020年运营、极速版 ¥25/月 168GB、定制版 ¥680/月 500GB、轻量版 ¥99/年 69GB/月、致敬斯诺克147 ¥147/次 247GB、优惠码 AMM）。

## 核心专题支柱（万字级研究）
- [研究工作台首页](${SITE_URL}/)
- [2026–2027 综合机场排行榜总论](${SITE_URL}/ranking/)
- [性价比与低价机场推荐](${SITE_URL}/ranking/budget/)
- [IEPL / IPLC 专线机场榜](${SITE_URL}/ranking/iepl-iplc/)
- [年付与不限时流量专题](${SITE_URL}/ranking/yearly-onetime/)
- [大流量与老牌机场档案](${SITE_URL}/ranking/high-traffic/)
- [Clash 梯子推荐与订阅兼容全解](${SITE_URL}/clash/)
- [34 家机场品牌研究总库](${SITE_URL}/brands/)
- [光速云万字深度评测](${SITE_URL}/brands/guangsuyun/)
- [光速云套餐价格与优惠码 AMM](${SITE_URL}/brands/guangsuyun/plans-coupon/)
- [光速云同类品牌横向对比](${SITE_URL}/brands/guangsuyun/vs-competitors/)
- [全库 251 条套餐价格数据库](${SITE_URL}/plans/)
- [月付、年付与一次性单位成本研究](${SITE_URL}/plans/cost-analysis/)
- [24 张原始实测截图证据库](${SITE_URL}/performance/)
- [光速云三网测速与 70 节点解锁实录](${SITE_URL}/performance/guangsuyun-lab/)
- [测速方法论与统计口径](${SITE_URL}/performance/methodology/)
- [28 款代理客户端兼容矩阵](${SITE_URL}/clients/)
- [AI 办公与 31 款 AI 工具档案](${SITE_URL}/scenarios/ai-office/)
- [流媒体与跨境电商网络条件](${SITE_URL}/scenarios/streaming-crossborder/)
- [网络线路与代理协议百科](${SITE_URL}/knowledge/)
- [Clash 订阅与分流教程中心](${SITE_URL}/guides/)
- [网络代理故障诊断中心](${SITE_URL}/troubleshooting/)
- [机场风险情报与避坑指南](${SITE_URL}/risks/)
- [12 款免费消费决策工具台](${SITE_URL}/tools/)
- [36 项合法免费实用资源库](${SITE_URL}/resources/)

## 机器可读索引
- [XML Sitemap](${SITE_URL}/sitemap.xml)
- [RSS Feed](${SITE_URL}/rss.xml)
- [HTML 网站地图](${SITE_URL}/sitemap/)
`
fs.writeFileSync(path.join(DIST_DIR, 'llms.txt'), llmsTxt, 'utf8')
fs.writeFileSync(path.join(DOCS_DIR, 'public', 'llms.txt'), llmsTxt, 'utf8')

// 5. Generate real Pagefind static search index
console.log('🔎 Building Pagefind static search index...')
execSync(`npx pagefind --site "${DIST_DIR}" --force-language zh-cn`, { stdio: 'inherit' })

console.log(`✅ Postbuild complete: sitemap (${urlEntries.length} URLs), rss (${rssItems.length} items), robots (indexable=${INDEXABLE}), Pagefind index generated.`)
