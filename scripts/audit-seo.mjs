import fs from 'node:fs'
import path from 'node:path'

const ROOT = process.cwd()
const DIST_DIR = path.join(ROOT, 'docs', '.vitepress', 'dist')
const REPORTS_DIR = path.join(ROOT, 'reports')
fs.mkdirSync(REPORTS_DIR, { recursive: true })

const INDEXABLE = process.env.INDEXABLE !== 'false'
const SITE_URL = 'https://clashtiziw.homes'

function walkHtml(dir, acc = []) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    if (e.name === 'pagefind' || e.name === 'assets') continue
    const full = path.join(dir, e.name)
    if (e.isDirectory()) walkHtml(full, acc)
    else if (e.name.endsWith('.html')) acc.push(full)
  }
  return acc
}

function decodeHtml(s) {
  return s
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

const htmlFiles = walkHtml(DIST_DIR)
const errors = []
const titles = new Map()
let indexableCount = 0
let faqChecked = 0
let faqMismatches = 0
let imagesChecked = 0

for (const file of htmlFiles) {
  const rel = path.relative(DIST_DIR, file).split(path.sep).join('/')
  const html = fs.readFileSync(file, 'utf8')
  const isNoindexFile = rel === '404.html' || rel === 'search/index.html'

  // Robots check (dynamic per INDEXABLE)
  const robotsMatch = html.match(/<meta\s+name="robots"\s+content="([^"]+)"/i)
  const expectedRobots = !INDEXABLE || isNoindexFile ? 'noindex, nofollow' : 'index, follow'
  if (!robotsMatch || robotsMatch[1].replace(/\s+/g, '') !== expectedRobots.replace(/\s+/g, '')) {
    errors.push(`${rel}: robots meta mismatch (got ${robotsMatch?.[1]}, expected ${expectedRobots})`)
  }
  if (!isNoindexFile && INDEXABLE) indexableCount++

  // Title & description
  const titleMatch = html.match(/<title>([^<]+)<\/title>/i)
  if (!titleMatch || !titleMatch[1].trim()) {
    errors.push(`${rel}: missing <title>`)
  } else if (!isNoindexFile) {
    const t = titleMatch[1].trim()
    if (titles.has(t)) errors.push(`${rel}: duplicate <title> with ${titles.get(t)}: ${t}`)
    else titles.set(t, rel)
  }

  const descMatch = html.match(/<meta\s+name="description"\s+content="([^"]*)"/i)
  if (!descMatch || descMatch[1].trim().length < 20) {
    errors.push(`${rel}: missing or too short meta description`)
  }

  // Canonical
  if (!isNoindexFile) {
    const canMatch = html.match(/<link\s+rel="canonical"\s+href="([^"]+)"/i)
    const expectedPath = rel === 'index.html' ? '/' : `/${rel.replace(/index\.html$/, '')}`
    const expectedCan = `${SITE_URL}${expectedPath}`
    if (!canMatch || canMatch[1] !== expectedCan) {
      errors.push(`${rel}: canonical mismatch (got ${canMatch?.[1]}, expected ${expectedCan})`)
    }
  }

  // Extract main content for semantic checks
  const mainMatch = html.match(/<main[\s\S]*?<\/main>/i)
  const mainHtml = mainMatch ? mainMatch[0] : html

  // Single H1 (skip static SSR check for VitePress client-hydrated 404.html, verified in Playwright)
  if (rel !== '404.html') {
    const h1s = [...mainHtml.matchAll(/<h1[^>]*>([\s\S]*?)<\/h1>/gi)]
    if (h1s.length !== 1) errors.push(`${rel}: expected 1 <h1> in <main>, found ${h1s.length}`)
  }

  // Zero duplicate H2 in same page
  const h2s = [...mainHtml.matchAll(/<h2[^>]*>([\s\S]*?)<\/h2>/gi)].map((m) => decodeHtml(m[1]).replace(/\u200B/g, '').trim())
  const seenH2 = new Set()
  for (const h2 of h2s) {
    if (seenH2.has(h2)) errors.push(`${rel}: duplicate <h2> "${h2}"`)
    seenH2.add(h2)
  }

  // Explicit width/height on images
  const imgs = [...html.matchAll(/<img\b([^>]*)>/gi)]
  for (const im of imgs) {
    imagesChecked++
    const attrs = im[1]
    if (!/\bwidth=/.test(attrs) || !/\bheight=/.test(attrs)) {
      errors.push(`${rel}: <img> missing explicit width/height: <img${attrs.slice(0, 80)}>`)
    }
  }

  // No raw ISO timestamps or leaked internal enum words in visible body
  const bodyOnly = (html.match(/<body[\s\S]*?<\/body>/i)?.[0] || '').replace(/<script[\s\S]*?<\/script>/gi, '')
  if (/T00:00:00\.000Z/.test(bodyOnly)) errors.push(`${rel}: leaked raw ISO timestamp T00:00:00.000Z`)
  if (/\b(user_supplied|vendor_reported)\b/.test(bodyOnly)) errors.push(`${rel}: leaked unlocalized internal enum word`)

  // JSON-LD checks & verbatim FAQPage sync
  const ldMatches = [...html.matchAll(/<script[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/gi)]
  if (!isNoindexFile && ldMatches.length === 0) {
    errors.push(`${rel}: missing JSON-LD structured data`)
  }
  for (const ld of ldMatches) {
    try {
      const parsed = JSON.parse(ld[1])
      if (ld[1].includes('AggregateRating')) errors.push(`${rel}: forbidden fake AggregateRating in JSON-LD`)
      const graph = parsed['@graph'] || [parsed]
      for (const node of graph) {
        if (node['@type'] === 'FAQPage' && Array.isArray(node.mainEntity)) {
          const h3Texts = [...mainHtml.matchAll(/<h3[^>]*>([\s\S]*?)<\/h3>/gi)].map((m) => decodeHtml(m[1]))
          for (const qItem of node.mainEntity) {
            faqChecked++
            const qText = String(qItem.name || '').trim()
            if (!h3Texts.includes(qText)) {
              faqMismatches++
              errors.push(`${rel}: FAQPage JSON-LD question not verbatim in visible <h3>: "${qText}"`)
            }
          }
        }
      }
    } catch (e) {
      errors.push(`${rel}: invalid JSON-LD (${e.message})`)
    }
  }
}

// Check sitemap.xml, robots.txt, rss.xml, pagefind
const sitemapFile = path.join(DIST_DIR, 'sitemap.xml')
const robotsFile = path.join(DIST_DIR, 'robots.txt')
const rssFile = path.join(DIST_DIR, 'rss.xml')
const pfEntry = path.join(DIST_DIR, 'pagefind', 'pagefind.js')

if (!fs.existsSync(sitemapFile)) errors.push('Missing dist/sitemap.xml')
if (!fs.existsSync(robotsFile)) errors.push('Missing dist/robots.txt')
if (!fs.existsSync(rssFile)) errors.push('Missing dist/rss.xml')
if (!fs.existsSync(pfEntry)) errors.push('Missing dist/pagefind/pagefind.js')

const sitemapContent = fs.existsSync(sitemapFile) ? fs.readFileSync(sitemapFile, 'utf8') : ''
const sitemapUrls = (sitemapContent.match(/<loc>/g) || []).length
if (sitemapUrls !== indexableCount && INDEXABLE) {
  errors.push(`Sitemap URL count (${sitemapUrls}) != indexable HTML count (${indexableCount})`)
}
if (fs.existsSync(robotsFile)) {
  const robotsTxt = fs.readFileSync(robotsFile, 'utf8')
  if (INDEXABLE) {
    if (!robotsTxt.includes('Allow: /') || !robotsTxt.includes(`Sitemap: ${SITE_URL}/sitemap.xml`)) {
      errors.push('dist/robots.txt missing Allow: / or canonical Sitemap declaration')
    }
    if (robotsTxt.includes('Disallow: /')) {
      errors.push('dist/robots.txt must not Disallow paths covered by meta noindex when INDEXABLE=true')
    }
  } else if (!robotsTxt.includes('Disallow: /')) {
    errors.push('dist/robots.txt must Disallow: / when INDEXABLE=false')
  }
}

const report = {
  auditedAt: '2026-12-17',
  indexable: INDEXABLE,
  totalBuiltHtmlPages: htmlFiles.length,
  indexablePages: indexableCount,
  sitemapUrls,
  faqQuestionsChecked: faqChecked,
  faqMismatches,
  imagesChecked,
  pagefindReady: fs.existsSync(pfEntry),
  errorCount: errors.length,
  errors
}
fs.writeFileSync(path.join(REPORTS_DIR, 'SEO-AUDIT.json'), JSON.stringify(report, null, 2), 'utf8')

if (errors.length > 0) {
  console.error(`❌ SEO Audit failed with ${errors.length} error(s):\n` + errors.slice(0, 30).map((e) => `  - ${e}`).join('\n'))
  process.exit(1)
}

console.log(`✅ SEO Audit passed: ${htmlFiles.length} built pages, ${indexableCount} indexable URLs, ${sitemapUrls} sitemap URLs, ${faqChecked} FAQPage verbatim syncs (0 mismatches), ${imagesChecked} sized images, Pagefind ready.`)
