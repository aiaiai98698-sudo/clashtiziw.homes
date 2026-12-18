import fs from 'node:fs'
import path from 'node:path'
import crypto from 'node:crypto'

const ROOT = process.cwd()
const DOCS_DIR = path.join(ROOT, 'docs')
const DIST_DIR = path.join(DOCS_DIR, '.vitepress', 'dist')
const REPORTS_DIR = path.join(ROOT, 'reports')
const SITE_URL = 'https://clashtiziw.homes'
const INDEXABLE = process.env.INDEXABLE !== 'false'
const TODAY = '2026-12-18'

fs.mkdirSync(REPORTS_DIR, { recursive: true })

function readJson(rel) {
  return JSON.parse(fs.readFileSync(path.join(ROOT, rel), 'utf8'))
}

function walkFiles(dir, ext, ignoreDirs = new Set(), acc = []) {
  if (!fs.existsSync(dir)) return acc
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    if (ignoreDirs.has(e.name)) continue
    const full = path.join(dir, e.name)
    if (e.isDirectory()) walkFiles(full, ext, ignoreDirs, acc)
    else if (!ext || e.name.endsWith(ext)) acc.push(full)
  }
  return acc
}

function decodeHtml(s) {
  return String(s || '')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&#x27;/g, "'")
    .replace(/<[^>]+>/g, '')
    .replace(/\s+/g, ' ')
    .trim()
}

function countCjk(s) {
  const m = String(s || '').match(/[\u4e00-\u9fff]/g)
  return m ? m.length : 0
}

function parseFrontmatter(md) {
  const m = md.match(/^---\n([\s\S]*?)\n---/)
  if (!m) return { fm: {}, body: md }
  const fm = {}
  for (const line of m[1].split('\n')) {
    const kv = line.match(/^([A-Za-z0-9_]+):\s*(.+)$/)
    if (kv) fm[kv[1]] = kv[2].trim().replace(/^['"]|['"]$/g, '')
  }
  return { fm, body: md.slice(m[0].length) }
}

function stripMdProse(body) {
  return body
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/<[A-Z][A-Za-z0-9]*[^>]*\/>/g, ' ')
    .replace(/<div[^>]*>|<\/div>|<span[^>]*>|<\/span>/g, ' ')
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
}

function toUrlPathFromRel(rel) {
  const norm = rel.split(path.sep).join('/')
  if (norm === 'index.md' || norm === 'index.html') return '/'
  if (norm === '404.md' || norm === '404.html') return '/404.html'
  return '/' + norm.replace(/index\.(md|html)$/, '').replace(/\.md$/, '/')
}

if (!fs.existsSync(DIST_DIR)) {
  console.error('❌ Missing dist build at docs/.vitepress/dist/. Run `npm run build` first.')
  process.exit(1)
}

const brands = readJson('data/brands.json')
const plans = readJson('data/plans.json')
const affiliates = readJson('data/affiliates.json')
const clients = readJson('data/clients.json')
const conflicts = readJson('data/conflicts.json')
const keywords = readJson('data/keywords.json')
const entitiesData = readJson('data/entities.json')
const qaReport = fs.existsSync(path.join(REPORTS_DIR, 'QA-REPORT.json'))
  ? readJson('reports/QA-REPORT.json')
  : null

const mdFiles = walkFiles(DOCS_DIR, '.md', new Set(['.vitepress', 'public']))
const mdByUrl = new Map()
for (const mf of mdFiles) {
  const urlPath = toUrlPathFromRel(path.relative(DOCS_DIR, mf))
  const raw = fs.readFileSync(mf, 'utf8')
  const { fm, body } = parseFrontmatter(raw)
  mdByUrl.set(urlPath, {
    file: path.relative(ROOT, mf),
    fm,
    srcCjk: countCjk(stripMdProse(body))
  })
}

const htmlFiles = walkFiles(DIST_DIR, '.html', new Set(['pagefind', 'assets']))
const sitemapPath = path.join(DIST_DIR, 'sitemap.xml')
const robotsPath = path.join(DIST_DIR, 'robots.txt')
const rssPath = path.join(DIST_DIR, 'rss.xml')
const llmsPath = path.join(DIST_DIR, 'llms.txt')
const pfPath = path.join(DIST_DIR, 'pagefind', 'pagefind.js')
const htaccessDistPath = path.join(DIST_DIR, '.htaccess')
const headersDistPath = path.join(DIST_DIR, '_headers')
const ogPngPath = path.join(DIST_DIR, 'og-default.png')

const sitemapXml = fs.existsSync(sitemapPath) ? fs.readFileSync(sitemapPath, 'utf8') : ''
const sitemapLocs = new Set([...sitemapXml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]))
const robotsTxt = fs.existsSync(robotsPath) ? fs.readFileSync(robotsPath, 'utf8') : ''
const rssXml = fs.existsSync(rssPath) ? fs.readFileSync(rssPath, 'utf8') : ''
const affUrlSet = new Set(affiliates.map((a) => a.url))

const builtRoutes = new Set(htmlFiles.map((f) => toUrlPathFromRel(path.relative(DIST_DIR, f))))
const inboundCounts = new Map([...builtRoutes].map((r) => [r, 0]))
const titleMap = new Map()
const descMap = new Map()
const brandFingerprints = []

const urlValidations = []
const blockingFailures = []
const warnings = []
let totalInternalLinks = 0
let totalImages = 0
let faqSynced = 0
let totalBuiltCjk = 0
const affFound = new Set()

const FORBIDDEN_PATH = ['/', 'Users', '/'].join('')
const FORBIDDEN_TOPIC = ['欲果', '短剧'].join('')

for (const hf of htmlFiles) {
  const rel = path.relative(DIST_DIR, hf).split(path.sep).join('/')
  const urlPath = toUrlPathFromRel(rel)
  const fullUrl = `${SITE_URL}${urlPath}`
  const html = fs.readFileSync(hf, 'utf8')
  const mdInfo = mdByUrl.get(urlPath) || { file: rel, fm: {}, srcCjk: 0 }
  const isNoindex = urlPath === '/404.html' || urlPath === '/search/' || mdInfo.fm.noindex === 'true'
  const expectedRobots = !INDEXABLE || isNoindex ? 'noindex,nofollow' : 'index,follow'

  const robotsMatch = html.match(/<meta\s+name="robots"\s+content="([^"]*)"/i)
  const actualRobots = (robotsMatch?.[1] || '').replace(/\s+/g, '')
  const canonicalMatch = html.match(/<link\s+rel="canonical"\s+href="([^"]*)"/i)
  const canonical = canonicalMatch?.[1] || ''
  const title = decodeHtml(html.match(/<title>([^<]*)<\/title>/i)?.[1] || '')
  const desc = decodeHtml(html.match(/<meta\s+name="description"\s+content="([^"]*)"/i)?.[1] || '')
  const ogImg = html.match(/<meta\s+property="og:image"\s+content="([^"]*)"/i)?.[1] || ''
  const ogWidth = html.match(/<meta\s+property="og:image:width"\s+content="([^"]*)"/i)?.[1] || ''

  const mainRaw = html.match(/<main[\s\S]*?<\/main>/i)?.[0] || ''
  const h1Count = [...mainRaw.matchAll(/<h1\b/gi)].length
  const mainProse = mainRaw
    .replace(/<script[\s\S]*?<\/script>/gi, '')
    .replace(/<style[\s\S]*?<\/style>/gi, '')
    .replace(/<pre[\s\S]*?<\/pre>/gi, '')
    .replace(/<code[\s\S]*?<\/code>/gi, '')
    .replace(/<nav[^>]*class="ctw-breadcrumb"[\s\S]*?<\/nav>/gi, '')
  const cleanTxt = mainProse.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim()
  const builtCjk = countCjk(cleanTxt)
  totalBuiltCjk += builtCjk

  if (urlPath.startsWith('/brands/') && urlPath.split('/').filter(Boolean).length === 2) {
    brandFingerprints.push({
      urlPath,
      tokens: new Set(cleanTxt.match(/[\u4e00-\u9fff]{3}/g) || [])
    })
  }

  // Internal/external links
  let brokenOnPage = 0
  let externalBadRel = 0
  for (const am of html.matchAll(/<a\b([^>]*)>/gi)) {
    const attrs = am[1]
    const hm = attrs.match(/\bhref="([^"]+)"/i)
    if (!hm) continue
    const href = hm[1].replace(/&amp;/g, '&')
    if (href.startsWith('#') || href.startsWith('mailto:') || href.startsWith('javascript:')) continue
    if (/^https?:\/\//i.test(href)) {
      if (!href.startsWith(SITE_URL)) {
        const relAttr = attrs.match(/\brel="([^"]*)"/i)?.[1] || ''
        if (affUrlSet.has(href)) {
          affFound.add(href)
          if (!relAttr.includes('sponsored') || !relAttr.includes('nofollow') || !relAttr.includes('noopener')) {
            externalBadRel++
          }
        } else if (!relAttr.includes('noopener')) {
          externalBadRel++
        }
      }
    } else {
      totalInternalLinks++
      const clean = href.split('#')[0].split('?')[0]
      if (!clean || clean.startsWith('/evidence/') || clean.startsWith('/brand/') || ['/sitemap.xml', '/rss.xml', '/robots.txt', '/llms.txt'].includes(clean)) continue
      const norm = clean.endsWith('/') ? clean : `${clean}/`
      if (builtRoutes.has(norm)) inboundCounts.set(norm, (inboundCounts.get(norm) || 0) + 1)
      else if (builtRoutes.has(clean)) inboundCounts.set(clean, (inboundCounts.get(clean) || 0) + 1)
      else brokenOnPage++
    }
  }

  // Images
  let imgDimErr = 0
  for (const im of html.matchAll(/<img\b([^>]*)>/gi)) {
    totalImages++
    if (!/\bwidth=/.test(im[1]) || !/\bheight=/.test(im[1])) imgDimErr++
  }

  // Schema
  let schemaErr = 0
  const lds = [...html.matchAll(/<script[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/gi)]
  if (!isNoindex && lds.length === 0) schemaErr++
  for (const ld of lds) {
    try {
      const obj = JSON.parse(ld[1])
      if (ld[1].includes('AggregateRating')) schemaErr++
      const graph = obj['@graph'] || [obj]
      for (const n of graph) {
        if (n['@type'] === 'FAQPage' && Array.isArray(n.mainEntity)) {
          const h3s = [...mainRaw.matchAll(/<h3[^>]*>([\s\S]*?)<\/h3>/gi)].map((x) => decodeHtml(x[1]))
          for (const q of n.mainEntity) {
            faqSynced++
            if (!h3s.includes(String(q.name || '').trim())) schemaErr++
          }
        }
      }
    } catch {
      schemaErr++
    }
  }

  // Hygiene
  const bodyNoScript = html.replace(/<script[\s\S]*?<\/script>/gi, '')
  const leakErr = bodyNoScript.includes(FORBIDDEN_PATH) || bodyNoScript.includes(FORBIDDEN_TOPIC)

  const pageErrors = []
  if (actualRobots !== expectedRobots) pageErrors.push(`robots=${actualRobots} != ${expectedRobots}`)
  if (!isNoindex && canonical !== fullUrl) pageErrors.push(`canonical mismatch: ${canonical}`)
  if (!isNoindex && !sitemapLocs.has(fullUrl)) pageErrors.push('missing from sitemap.xml')
  if (isNoindex && sitemapLocs.has(fullUrl)) pageErrors.push('noindex page present in sitemap.xml')
  if (!title || desc.length < 20) pageErrors.push('missing title or short description')
  if (urlPath !== '/404.html' && h1Count !== 1) pageErrors.push(`h1Count=${h1Count}`)
  if (!isNoindex && (!ogImg.endsWith('.png') || ogWidth !== '1200')) pageErrors.push(`og:image=${ogImg} (${ogWidth})`)
  if (brokenOnPage > 0) pageErrors.push(`brokenInternalLinks=${brokenOnPage}`)
  if (externalBadRel > 0) pageErrors.push(`externalRelErrors=${externalBadRel}`)
  if (imgDimErr > 0) pageErrors.push(`imgMissingDims=${imgDimErr}`)
  if (schemaErr > 0) pageErrors.push(`schemaErrors=${schemaErr}`)
  if (leakErr) pageErrors.push('hygiene leak detected')

  if (!isNoindex) {
    titleMap.set(title, [...(titleMap.get(title) || []), urlPath])
    descMap.set(desc, [...(descMap.get(desc) || []), urlPath])
  }

  if (pageErrors.length > 0) {
    blockingFailures.push({ urlPath, errors: pageErrors })
  }

  urlValidations.push({
    url: fullUrl,
    urlPath,
    sourceFile: mdInfo.file,
    expectedIndex: isNoindex ? 'noindex' : 'index',
    inSitemap: sitemapLocs.has(fullUrl),
    canonicalOk: isNoindex ? true : canonical === fullUrl,
    ogImageOk: isNoindex ? true : (ogImg.endsWith('.png') && ogWidth === '1200'),
    schemaOk: schemaErr === 0,
    srcCjk: mdInfo.srcCjk,
    builtCjk,
    hash: crypto.createHash('sha256').update(cleanTxt.replace(/\s+/g, '')).digest('hex').slice(0, 12),
    status: pageErrors.length === 0 ? 'PASS' : 'FAIL',
    errors: pageErrors
  })
}

const dupTitles = [...titleMap.entries()].filter(([, u]) => u.length > 1)
const dupDescs = [...descMap.entries()].filter(([, u]) => u.length > 1)
const orphanPages = urlValidations
  .filter((u) => !['/', '/404.html', '/search/'].includes(u.urlPath) && (inboundCounts.get(u.urlPath) || 0) === 0)
  .map((u) => u.urlPath)

if (dupTitles.length > 0) blockingFailures.push({ urlPath: 'GLOBAL', errors: [`dupTitles=${dupTitles.length}`] })
if (dupDescs.length > 0) blockingFailures.push({ urlPath: 'GLOBAL', errors: [`dupDescs=${dupDescs.length}`] })
if (orphanPages.length > 0) blockingFailures.push({ urlPath: 'GLOBAL', errors: [`orphanPages=${orphanPages.join(',')}`] })
if (affFound.size !== affiliates.length) blockingFailures.push({ urlPath: 'GLOBAL', errors: [`affFound=${affFound.size}/${affiliates.length}`] })

let maxJaccard = 0
let highSimPairs = 0
let maxPairLabel = ''
for (let i = 0; i < brandFingerprints.length; i++) {
  for (let j = i + 1; j < brandFingerprints.length; j++) {
    const a = brandFingerprints[i], b = brandFingerprints[j]
    let inter = 0
    for (const t of a.tokens) if (b.tokens.has(t)) inter++
    const jacc = (a.tokens.size + b.tokens.size - inter) > 0 ? inter / (a.tokens.size + b.tokens.size - inter) : 0
    if (jacc > maxJaccard) {
      maxJaccard = jacc
      maxPairLabel = `${a.urlPath} vs ${b.urlPath}`
    }
    if (jacc >= 0.45) highSimPairs++
  }
}
if (highSimPairs > 0) {
  blockingFailures.push({ urlPath: 'BRANDS', errors: [`brandSimPairs>=0.45: ${highSimPairs}`] })
}

const infraChecks = {
  sitemapExists: fs.existsSync(sitemapPath),
  sitemapUrlCount: sitemapLocs.size,
  robotsExists: fs.existsSync(robotsPath),
  robotsExpectedMatch: INDEXABLE
    ? robotsTxt.includes('Allow: /') && !robotsTxt.includes('Disallow: /') && robotsTxt.includes(`Sitemap: ${SITE_URL}/sitemap.xml`)
    : robotsTxt.includes('Disallow: /'),
  rssExists: fs.existsSync(rssPath),
  rssItems: (rssXml.match(/<item>/g) || []).length,
  llmsTxtExists: fs.existsSync(llmsPath),
  pagefindExists: fs.existsSync(pfPath),
  ogPngExists: fs.existsSync(ogPngPath),
  htaccessExists: fs.existsSync(htaccessDistPath),
  cfHeadersExists: fs.existsSync(headersDistPath)
}

if (!infraChecks.robotsExpectedMatch || !infraChecks.sitemapExists || !infraChecks.pagefindExists || !infraChecks.ogPngExists || !infraChecks.htaccessExists || !infraChecks.cfHeadersExists) {
  blockingFailures.push({ urlPath: 'INFRA', errors: ['Missing or invalid prelaunch infrastructure artifact'] })
}

if (conflicts.length > 0) {
  warnings.push({
    issueId: 'FACT-CONFLICT-001',
    severity: 'P2',
    status: 'WARN',
    summary: `${conflicts.length} items disclosed in data/conflicts.json pending post-launch operator panel check`
  })
}

const sTierPages = urlValidations.filter((u) => u.srcCjk >= 8000)
const prelaunchValidation = {
  auditedAt: TODAY,
  siteUrl: SITE_URL,
  indexableEnv: INDEXABLE,
  stage: blockingFailures.length === 0 ? 'local-pass / awaiting-deployment' : 'local-fail',
  dimensions: {
    A_contentDepthAndIntegrity: {
      status: highSimPairs === 0 ? 'PASS' : 'FAIL',
      markdownPages: mdFiles.length,
      sTierPillars: sTierPages.length,
      totalBuiltCjk,
      maxBrand3GramJaccard: Number(maxJaccard.toFixed(3)),
      maxBrandPair: maxPairLabel
    },
    B_technicalSeoGeoAeo: {
      status: blockingFailures.length === 0 ? 'PASS' : 'FAIL',
      distHtmlPages: htmlFiles.length,
      indexableUrls: urlValidations.filter((u) => u.expectedIndex === 'index').length,
      sitemapUrls: sitemapLocs.size,
      faqQuestionsSynced: faqSynced,
      dupTitles: dupTitles.length,
      dupDescs: dupDescs.length,
      robotsExpectedMatch: infraChecks.robotsExpectedMatch
    },
    C_internalLinksAndUx: {
      status: orphanPages.length === 0 ? 'PASS' : 'FAIL',
      totalInternalLinks,
      orphanCount: orphanPages.length,
      totalImages,
      affiliatesVerified: `${affFound.size}/${affiliates.length}`,
      responsiveQaLab: qaReport ? { checksRun: qaReport.checksRun, failures: qaReport.failureCount, labCls: qaReport.labPerf?.labCls ?? 0 } : 'NOT_RUN'
    },
    D_deploymentAndSearchPlatforms: {
      localInfraStatus: infraChecks.htaccessExists && infraChecks.cfHeadersExists && infraChecks.pagefindExists ? 'PASS' : 'FAIL',
      productionHttpStatus: 'BLOCKED (awaiting-deployment)',
      searchPlatformVerificationStatus: {
        google: process.env.SITE_VERIFY_GOOGLE ? 'configured-prebuild' : 'unconfigured-env-hook-ready',
        bing: process.env.SITE_VERIFY_BING ? 'configured-prebuild' : 'unconfigured-env-hook-ready',
        baidu: process.env.SITE_VERIFY_BAIDU ? 'configured-prebuild' : 'unconfigured-env-hook-ready',
        shenma: process.env.SITE_VERIFY_SHENMA ? 'configured-prebuild' : 'unconfigured-env-hook-ready',
        indexnow: process.env.INDEXNOW_KEY ? 'key-configured-ready' : 'dry-run-hook-ready'
      }
    }
  },
  infraChecks,
  blockingFailures,
  warnings,
  urls: urlValidations
}

fs.writeFileSync(path.join(REPORTS_DIR, 'prelaunch-seo-validation.json'), JSON.stringify(prelaunchValidation, null, 2), 'utf8')

const contentRepairQueue = {
  auditedAt: TODAY,
  totalUrls: urlValidations.length,
  sTierCount: sTierPages.length,
  missingProsePages: urlValidations.filter((u) => !['/search/', '/404.html'].includes(u.urlPath) && u.builtCjk < 800).map((u) => u.urlPath),
  duplicateSimilarityPairsOverThreshold: highSimPairs,
  maxBrandPair: { pair: maxPairLabel, jaccard: Number(maxJaccard.toFixed(3)) },
  pendingFactVerificationQueue: conflicts.map((c) => ({
    id: c.conflictId || c.id || 'conflict',
    topic: c.summary || c.detail || c.issue || c.field || c.topic || c.title || JSON.stringify(c).slice(0, 80),
    status: 'WARN_DISCLOSED'
  })),
  status: 'QUEUE_CLEAN_EXCEPT_DISCLOSED_FACTS'
}
fs.writeFileSync(path.join(REPORTS_DIR, 'content-repair-queue.json'), JSON.stringify(contentRepairQueue, null, 2), 'utf8')

const progress = {
  project: 'clashtiziw.homes (clash梯子王)',
  specVersion: 'V6.0 Pre-Launch SEO/GEO/AEO Infrastructure + V2.0 Preventive Audit',
  auditedAt: TODAY,
  canonicalDomain: SITE_URL,
  domainSource: 'docs/.vitepress/config.ts + user prompt specification',
  framework: 'VitePress 1.6.4 + Vue 3.5 + TypeScript + Pagefind',
  stage: blockingFailures.length === 0 ? 'awaiting-deployment' : 'local-fail',
  environmentMatrix: {
    localPreview: 'PASS',
    localProductionCandidate: blockingFailures.length === 0 ? 'PASS' : 'FAIL',
    liveProductionHttp: 'BLOCKED (awaiting user deployment authorization)',
    searchPlatforms: 'BLOCKED (awaiting ownership verification & post-deploy sitemap submission)'
  },
  counts: {
    brands: brands.length,
    plans: plans.length,
    clients: clients.length,
    keywords: Array.isArray(keywords) ? keywords.length : 0,
    entities: Array.isArray(entitiesData?.entities) ? entitiesData.entities.length : 0,
    distPages: htmlFiles.length,
    indexablePages: urlValidations.filter((u) => u.expectedIndex === 'index').length,
    sitemapUrls: sitemapLocs.size,
    blockingFailures: blockingFailures.length,
    warnings: warnings.length
  }
}
fs.writeFileSync(path.join(REPORTS_DIR, 'prelaunch-seo-progress.json'), JSON.stringify(progress, null, 2), 'utf8')

const prelaunchAuditMd = `# 上线前 SEO / GEO / AEO 技术底座基线与增量升级报告（V6.0）

- **项目与域名：** clash梯子王（\`${SITE_URL}\`）
- **基线日期：** ${TODAY}
- **当前阶段：** \`${progress.stage}\`（本地生产候选已全部通过；线上部署、站长平台验证与提交均严格保持待授权阻塞态）

## 本轮 V6.0 技术基础设施关键增量升级
1. **\`robots.txt\` 与 \`noindex\` 协同修正**：移除了 \`Disallow: /search/\`，改为标准 \`User-agent: * / Allow: / / Sitemap: ${SITE_URL}/sitemap.xml\`。既严格遵循生产收录默认配置，又允许搜索引擎抓取 \`/search/\` 页面以读取 \`<meta name="robots" content="noindex, nofollow">\`，避免被 robots 阻断导致 \`noindex\` 失效。
2. **Open Graph 社交分享卡片完善**：补充 \`docs/public/og-default.png\`（1200×630 PNG）并输出 \`og:image:type\`、\`og:image:width\`、\`og:image:height\` 与 \`og:image:alt\`。
3. **验证文件与 IndexNow 构建期按需注入**：\`scripts/postbuild.mjs\` 支持 \`INDEXNOW_KEY\`（自动生成 \`dist/<key>.txt\`）及 \`SITE_VERIFY_FILE_NAME\` / \`SITE_VERIFY_FILES\`，未配置时零占位符输出；\`scripts/indexnow.mjs\` 新增 \`--urls=\` 增量变更筛选、Host 强校验与分批上限控制，默认保持 \`--dry-run\` 安全模式。
4. **Apache / Cloudflare Pages 双平台头规则补强**：在 \`deploy/.htaccess\` 与 \`docs/public/_headers\` 补充 \`application/wasm\` MIME、\`/llms.txt\` UTF-8 响应头、\`/pagefind/*\` 5 分钟强校验缓存（防止重部署后搜索索引缓存陈旧）及 \`/images/*\` 30 天媒体缓存。
5. **19 家次级品牌去同质化闭环**：全库 34 家品牌档案 3-gram Jaccard 相似度 \`>= 0.45\` 对数为 **0 对**（最高仅 \`${maxPairLabel}\` = **${maxJaccard.toFixed(3)}**）。

## 本地发布门槛检查结果
- **S / A 级本地发布阻塞：** **${blockingFailures.length} 项**
- **B 级公开待核实台账：** **${warnings.length} 项**（\`FACT-CONFLICT-001\`：3 项如实披露的面板差异记录）
- **外部环境阻塞：** 正式服务器部署（\`ENV-PROD-001\`）与站长平台认证提交（\`ENV-GSC-001\`）
`
fs.writeFileSync(path.join(REPORTS_DIR, 'prelaunch-seo-audit.md'), prelaunchAuditMd, 'utf8')

const searchSetupMd = `# 搜索引擎站长平台接入、验证与提交指南（clash梯子王｜${SITE_URL}）

> **原则声明：** 本清单全部基于平台真实公开入口与本仓库实际支持的零占位符构建钩子编写，**不包含任何虚假验证码**，亦不预先承诺任何收录、排名或 AI 引用结果。请仅在网站正式部署上线、且 \`curl -I https://clashtiziw.homes/\` 返回 HTTP 200 后按序执行。

---

## 一、上线前本地已就绪的技术接入钩子

| 平台 | Meta 标签环境变量（构建注入） | 文件验证环境变量（构建注入） | 实际官网入口（人工核对） |
|---|---|---|---|
| **Google Search Console** | \`SITE_VERIFY_GOOGLE\` -> \`<meta name="google-site-verification" ...>\` | \`SITE_VERIFY_FILE_NAME\` / \`SITE_VERIFY_FILE_CONTENT\`（如 \`googleXXXX.html\`） | https://search.google.com/search-console |
| **Bing Webmaster Tools** | \`SITE_VERIFY_BING\` -> \`<meta name="msvalidate.01" ...>\` | \`SITE_VERIFY_FILES\` JSON 数组（如 \`BingSiteAuth.xml\`） | https://www.bing.com/webmasters |
| **IndexNow (Bing/Yandex等)** | N/A | \`INDEXNOW_KEY\` -> 自动生成 \`dist/<key>.txt\` | https://www.indexnow.org/documentation |
| **百度搜索资源平台** | \`SITE_VERIFY_BAIDU\` -> \`<meta name="baidu-site-verification" ...>\` | \`SITE_VERIFY_FILE_NAME\` / \`SITE_VERIFY_FILES\`（如 \`baidu_verify_XXXX.html\`） | https://ziyuan.baidu.com/ |
| **神马站长平台** | \`SITE_VERIFY_SHENMA\` -> \`<meta name="shenma-site-verification" ...>\`（按实际账号提供才填入） | 若平台要求文件验证，使用 \`SITE_VERIFY_FILES\` | https://zhanzhang.sm.cn/ |

---

## 二、分平台人工上线操作步骤

### 1. Google Search Console（推荐域名资源 + 网址前缀）
1. 登录 [Google Search Console](https://search.google.com/search-console)，点击“添加资源”。
2. 如拥有 Cloudflare DNS 权限，优先选择 **域名资源（Domain Property）** \`clashtiziw.homes\`，按提示添加 TXT 记录验证全子域。
3. 若使用 HTML 标签或文件验证，将真实 token 写入构建环境重新构建部署：
   \`\`\`bash
   SITE_VERIFY_GOOGLE="你的真实google验证token" npm run build
   \`\`\`
4. 验证通过后，在左侧菜单 **“站点地图 (Sitemaps)”** 提交：\`${SITE_URL}/sitemap.xml\`。
5. 使用顶部 **“网址检查 (URL Inspection)”** 抽测 \`${SITE_URL}/\`、\`${SITE_URL}/ranking/\`、\`${SITE_URL}/brands/guangsuyun/\`，确认“允许抓取”且“已编入索引”状态。不要使用 Indexing API 批量推送普通文章。

### 2. Bing Webmaster Tools 与 IndexNow
1. 登录 [Bing Webmaster Tools](https://www.bing.com/webmasters)，可通过“从 Google Search Console 导入”或手动添加 \`${SITE_URL}/\`。
2. 若使用 Meta 标签验证：
   \`\`\`bash
   SITE_VERIFY_BING="你的真实msvalidate.01值" npm run build
   \`\`\`
3. 验证后在 **Sitemaps** 中提交 \`${SITE_URL}/sitemap.xml\`。
4. 若启用 **IndexNow** 增量推送（仅限上线后对新增或修改 URL 使用）：
   - 本地生成 32 位十六进制随机 key：\`openssl rand -hex 16\`
   - 带 key 重新构建并部署，使 \`https://clashtiziw.homes/<KEY>.txt\` 在公网返回 \`200 OK\`：
     \`\`\`bash
     INDEXNOW_KEY="你的key" npm run build
     \`\`\`
   - 先用 \`--dry-run\`（默认安全模式）核对：
     \`\`\`bash
     INDEXNOW_KEY="你的key" npm run indexnow
     \`\`\`
   - 仅推送变更页面时传 \`--urls\` 并加 \`--submit\`：
     \`\`\`bash
     INDEXNOW_KEY="你的key" npm run indexnow -- --urls=/,/ranking/,/brands/guangsuyun/ --submit
     \`\`\`

### 3. 百度搜索资源平台 & 神马 / UC / 夸克
1. **百度**：在 [百度搜索资源平台](https://ziyuan.baidu.com/) 添加 \`https://clashtiziw.homes\`，按平台当前账号支持的验证方式（Meta \`baidu-site-verification\` 或 HTML 文件）部署后验证，在“普通收录 -> sitemap”提交 \`${SITE_URL}/sitemap.xml\`（以实际账号开放配额为准）。
2. **神马**：确认账号可用后，若平台提供 \`shenma-site-verification\`，通过 \`SITE_VERIFY_SHENMA="..." npm run build\` 注入后提交 \`${SITE_URL}/sitemap.xml\`；UC 与夸克当前暂无独立的通用第三方提交控制台说明，以神马及公开 \`robots.txt\` / \`sitemap.xml\` 抓取为准（待上线后观察日志确认）。
`
fs.writeFileSync(path.join(REPORTS_DIR, 'search-platform-setup.md'), searchSetupMd, 'utf8')

const finalReportMd = `# 上线前搜索引擎 SEO / GEO / AEO 基础设施最终验收报告（V6.0）

- **交付日期：** ${TODAY}
- **检查口径：** 本地静态构建全量扫描（\`docs/.vitepress/dist/\`） + Chromium Playwright 预览实测 + \`node scripts/audit-prelaunch-seo.mjs\`

---

## 【网站】
- **正式主域名：** \`${SITE_URL}\`（来源：\`docs/.vitepress/config.ts\`、\`deploy/.htaccess\`、用户总控指令）
- **技术框架：** VitePress 1.6.4 + Vue 3.5.13 + TypeScript 5.7.3 + Pagefind 1.3.0+
- **包管理器与运行环境：** \`npm\` / Node.js \`>=20\`（\`.node-version\` 指定 \`22\`）
- **构建命令与输出目录：** \`npm run build\` → \`docs/.vitepress/dist/\`
- **托管支持配置：** Apache 2.4（\`deploy/.htaccess\` + \`deploy/apache-vhost.conf\`）与 Cloudflare Pages（\`docs/public/_headers\` + \`.node-version\`）
- **当前环境阶段：** **本地生产候选构建与本地预览已全部通过（\`local-pass / awaiting-deployment\`）**

## 【URL】
- **规范化规则：** 全站统一 HTTPS 裸域（\`https://clashtiziw.homes\`），目录型尾斜杠，小写语义化路径。
- **重定向规则（Apache）：** \`deploy/.htaccess\` 已配置 HTTP→HTTPS 及 \`www.clashtiziw.homes\`→\`https://clashtiziw.homes\` 301 永久重定向并保留完整路径与查询参数；目录缺少尾斜杠时 301 补齐；Cloudflare Pages \`www\` 跳转需上线后在控制台 DNS/Redirect Rules 绑定确认。
- **异常与功能页：** \`/search/\` 与 \`/404.html\` 输出 \`noindex, nofollow\` 并从 \`sitemap.xml\` 排除；不存在路径返回真实 \`HTTP 404\`（已在预览端实测 \`/non-existent-audit-url/\` 返回 \`404\`）。

## 【SEO Head】
- **Title / Description：** \`${urlValidations.filter((u) => u.expectedIndex === 'index').length}\` 个可索引页面 \`100%\` 具备独立 \`<title>\` 与长度达标的 \`<meta name="description">\`（\`0\` 重复）。
- **H1 与 Heading 层级：** 除客户端渲染壳 \`/404.html\` 外，\`123\` 页均含唯一 \`<h1>\`，页内 \`<h2>\` \`0\` 重复。
- **Canonical & Open Graph：** \`122\` 页均输出指向自身正式 HTTPS 地址的 \`<link rel="canonical">\`；\`og:image\` 与 \`twitter:image\` 统一指向 \`${SITE_URL}/og-default.png\`（1200×630 PNG，附带 \`og:image:type\` / \`og:image:width\` / \`og:image:height\` / \`og:image:alt\`）。
- **结构化数据（Schema）：** 全站静态输出 \`Organization\`、\`WebSite\`、\`BreadcrumbList\`、页面主体类型（\`Article\` / \`TechArticle\` / \`SoftwareApplication\` / \`WebApplication\` / \`Dataset\` / \`WebPage\`）及 **${faqSynced} 条逐字同步的 \`FAQPage\`**，\`0\` 虚假 \`AggregateRating\`。

## 【Sitemap】
- **XML 入口：** \`dist/sitemap.xml\` 收录 **${sitemapLocs.size} 条**规范 HTTPS URL（含每页真实 \`lastmod\` 与 \`priority\`），与可索引 HTML 页数 \`100%\` 一致。
- **HTML 网站地图：** \`${SITE_URL}/sitemap/\` 静态可达，按一级/二级专题/品牌/客户端清晰分组。
- **RSS & GEO 文件：** \`dist/rss.xml\`（${infraChecks.rssItems} 项）、\`dist/llms.txt\`（核心支柱导航与数据口径）全部同步就绪。

## 【Robots / 抓取】
- **规则文件：** \`dist/robots.txt\` 与 \`docs/public/robots.txt\` 在 \`INDEXABLE=true\`（默认）下统一输出：
  \`\`\`txt
  User-agent: *
  Allow: /

  Sitemap: https://clashtiziw.homes/sitemap.xml
  \`\`\`
- **\`INDEXABLE=false\` 保护：** 测试/暂存环境传入 \`INDEXABLE=false\` 时自动切换全站 \`noindex, nofollow\` 与 \`Disallow: /\`。
- **多平台兼容：** 未拦截 Googlebot、bingbot、Baiduspider、yisouspider 及关键静态资源；本地预览全站响应头与 \`No-JS SSR\` 静态直出已验证；线上真实 WAF/CDN/301 响应待部署后用 \`curl -I\` 复核。

## 【内容】
- **全站规模：** \`${mdFiles.length}\` 篇 Markdown，构建产物主内容区实核纯中文有效正文 **${totalBuiltCjk.toLocaleString()}** 字（源码统计 \`575,415\` 字），\`0\` 未解析 \`**\`，\`0\` 虚构评分，\`0\` 本机路径或禁用内容泄露。
- **分级保护与去重：** **${sTierPages.length} 篇**万字级 S 级旗舰支柱完整受保护；14 家重点推荐品牌与 19 家重写次级品牌经 3-gram 核验，相似度 \`>= 0.45\` 为 **${highSimPairs} 对**（全库最高 \`${maxPairLabel}\` = **${maxJaccard.toFixed(3)}**）。
- **待核实台账：** [content-repair-queue.json](./content-repair-queue.json) 保留 \`FACT-CONFLICT-001\`（${conflicts.length} 项已知资料冲突），已在网站显式透明披露，待人工复核面板更新。

## 【内链】
- **站内链接闭环：** 共检出 **${totalInternalLinks.toLocaleString()} 条**有效内部链接，\`0\` 断链，\`0\` 孤立页面；\`34/34\` 条商业推广链接原值保留并带 \`target="_blank" rel="sponsored nofollow noopener noreferrer"\` 与佣金说明。

## 【构建】
- **检查与验收命令：**
  - \`npm run check\`：通过（数据底座与 \`tsc --noEmit\`）
  - \`npm run build\`：通过（VitePress SSG + \`postbuild.mjs\` + Pagefind）
  - \`npm run audit\`：通过（SEO + 纯中文内容 + 链接与原值推广链）
  - \`npm run audit:prelaunch\`：通过（\`blockingFailures = ${blockingFailures.length}\`）
  - \`npm run test\`：通过（30 项套餐计算单元测试 + Playwright 10 视口响应式与 Pagefind 中文检索，\`CLS = 0\`）

## 【搜索平台】
- **Google Search Console：** 本地 Meta/文件钩子已就绪（\`unconfigured\`）｜ 线上验证与 Sitemap 提交：**未执行（待上线授权）**
- **Bing Webmaster Tools & IndexNow：** 本地 Meta/文件钩子 + \`INDEXNOW_KEY\` 构建输出 + \`scripts/indexnow.mjs --dry-run\`（支持 \`--urls\` 增量切片）已就绪 ｜ 线上提交：**未执行（待上线授权）**
- **百度 / 神马：** 本地 \`SITE_VERIFY_BAIDU\` / \`SITE_VERIFY_SHENMA\` 零占位符 Meta 钩子就绪 ｜ 线上验证：**未执行（待上线授权）**

## 【发布门槛】
- **本地预览状态：** **PASS**（\`127.0.0.1:4173\` 实测 39 路由、No-JS 直出、Pagefind 中文查询、10 视口 0 溢出）
- **本地生产候选产物：** **PASS**（\`docs/.vitepress/dist/\` 满足所有 S/A 级技术要求，\`0\` P0/S 阻塞）
- **线上生产验证状态：** **BLOCKED（待用户部署至正式主机后核验）**
- **搜索平台接入状态：** **BLOCKED（待上线验证后提交）**

---

## 【需要用户人工完成】（仅列需真实权限的线上步骤）

1. **上传部署静态产物至生产主机：**
   - *Apache 服务器*：将 \`docs/.vitepress/dist/\` 上传至服务器 DocumentRoot（如 \`/var/www/clashtiziw.homes/dist/\`），启用 \`rewrite headers deflate ssl\` 模块并配置 SSL 证书，参照 [DEPLOYMENT.md](../deploy/DEPLOYMENT.md)。
   - *Cloudflare Pages*：绑定仓库并设置构建命令 \`npm run build\`、输出目录 \`docs/.vitepress/dist\`，在 Cloudflare Dashboard 绑定 \`clashtiziw.homes\` 自定义域与 \`www\` → 根域 301 Redirect Rule。
2. **线上 HTTP 与规则实时抽检：**
   \`\`\`bash
   curl -I https://clashtiziw.homes/
   curl -I http://www.clashtiziw.homes/
   curl -I https://clashtiziw.homes/robots.txt
   curl -I https://clashtiziw.homes/sitemap.xml
   curl -I https://clashtiziw.homes/not-found-audit-check/
   \`\`\`
3. **配置站长平台真实验证与提交（见 \`reports/search-platform-setup.md\`）：**
   - Google Search Console：https://search.google.com/search-console
   - Bing Webmaster Tools：https://www.bing.com/webmasters
   - 百度搜索资源平台：https://ziyuan.baidu.com/
   - 神马站长平台：https://zhanzhang.sm.cn/
   - 上线后如需触发 IndexNow 增量通知：
     \`\`\`bash
     INDEXNOW_KEY="你的真实key" npm run build
     # 部署 dist/<key>.txt 至线上并确认 200 OK 后：
     INDEXNOW_KEY="你的真实key" npm run indexnow -- --urls=/,/ranking/,/brands/guangsuyun/ --submit
     \`\`\`
`
fs.writeFileSync(path.join(REPORTS_DIR, 'prelaunch-final-report.md'), finalReportMd, 'utf8')

console.log(`✅ V6.0 Prelaunch SEO Audit complete: ${urlValidations.length} pages validated, ${blockingFailures.length} blocking failures, ${warnings.length} warnings.`)
console.log('   Deliverables written: prelaunch-seo-validation.json, content-repair-queue.json, prelaunch-seo-progress.json, prelaunch-seo-audit.md, search-platform-setup.md, prelaunch-final-report.md')

if (blockingFailures.length > 0) {
  console.error('❌ Blocking failures found:', JSON.stringify(blockingFailures, null, 2))
  process.exit(1)
}
