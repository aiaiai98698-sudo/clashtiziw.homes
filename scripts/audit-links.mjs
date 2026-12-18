import fs from 'node:fs'
import path from 'node:path'

const ROOT = process.cwd()
const DIST_DIR = path.join(ROOT, 'docs', '.vitepress', 'dist')
const REPORTS_DIR = path.join(ROOT, 'reports')
fs.mkdirSync(REPORTS_DIR, { recursive: true })

const affiliates = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'affiliates.json'), 'utf8'))
const affUrls = new Set(affiliates.map((a) => a.url))

function walkHtml(dir, acc = []) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    if (['pagefind', 'assets'].includes(e.name)) continue
    const full = path.join(dir, e.name)
    if (e.isDirectory()) walkHtml(full, acc)
    else if (e.name.endsWith('.html')) acc.push(full)
  }
  return acc
}

const htmlFiles = walkHtml(DIST_DIR)
const existingRoutes = new Set()
for (const file of htmlFiles) {
  const rel = path.relative(DIST_DIR, file).split(path.sep).join('/')
  if (rel === 'index.html') existingRoutes.add('/')
  else if (rel === '404.html') existingRoutes.add('/404.html')
  else existingRoutes.add('/' + rel.replace(/index\.html$/, ''))
}

const inbound = new Map([...existingRoutes].map((r) => [r, 0]))
const errors = []
const foundAffiliateUrls = new Set()
let internalChecked = 0
let externalChecked = 0

for (const file of htmlFiles) {
  const rel = path.relative(DIST_DIR, file).split(path.sep).join('/')
  const html = fs.readFileSync(file, 'utf8')
  const links = [...html.matchAll(/<a\b([^>]*)>/gi)]

  for (const m of links) {
    const attrs = m[1]
    const hrefMatch = attrs.match(/\bhref="([^"]+)"/i)
    if (!hrefMatch) continue
    const rawHref = hrefMatch[1].replace(/&amp;/g, '&')

    if (rawHref.startsWith('#') || rawHref.startsWith('mailto:') || rawHref.startsWith('javascript:')) continue

    if (/^https?:\/\//i.test(rawHref)) {
      externalChecked++
      if (rawHref.startsWith('https://clashtiziw.homes')) continue
      const relMatch = attrs.match(/\brel="([^"]*)"/i)
      const relVal = relMatch ? relMatch[1] : ''
      if (affUrls.has(rawHref)) {
        foundAffiliateUrls.add(rawHref)
        for (const token of ['sponsored', 'nofollow', 'noopener']) {
          if (!relVal.includes(token)) {
            errors.push(`${rel}: affiliate link missing rel="${token}": ${rawHref}`)
          }
        }
        if (!/\btarget="_blank"/i.test(attrs)) {
          errors.push(`${rel}: affiliate link missing target="_blank": ${rawHref}`)
        }
      } else {
        if (!relVal.includes('noopener')) {
          errors.push(`${rel}: external link missing rel="noopener": ${rawHref}`)
        }
      }
      continue
    }

    // Internal link check
    internalChecked++
    const cleanPath = rawHref.split('#')[0].split('?')[0]
    if (!cleanPath) continue
    if (['/sitemap.xml', '/rss.xml', '/robots.txt'].includes(cleanPath) || cleanPath.startsWith('/evidence/') || cleanPath.startsWith('/brand/')) {
      const f = path.join(DIST_DIR, cleanPath.replace(/^\//, ''))
      if (!fs.existsSync(f)) errors.push(`${rel}: broken static asset link ${cleanPath}`)
      continue
    }
    const norm = cleanPath.endsWith('/') ? cleanPath : `${cleanPath}/`
    if (!existingRoutes.has(norm) && !existingRoutes.has(cleanPath)) {
      errors.push(`${rel}: broken internal link "${rawHref}"`)
    } else {
      const key = existingRoutes.has(norm) ? norm : cleanPath
      inbound.set(key, (inbound.get(key) || 0) + 1)
    }
  }
}

// Check all 34 affiliate URLs rendered verbatim in production HTML
for (const a of affiliates) {
  if (!foundAffiliateUrls.has(a.url)) {
    errors.push(`Affiliate URL not rendered verbatim in any built page: ${a.brandName} (${a.url})`)
  }
}

// Check orphan pages (excluding /, /404.html, /search/)
const orphans = []
for (const [route, count] of inbound.entries()) {
  if (route === '/' || route === '/404.html' || route === '/search/') continue
  if (count === 0) orphans.push(route)
}
if (orphans.length > 0) {
  errors.push(`Found ${orphans.length} orphan page(s): ${orphans.join(', ')}`)
}

const report = {
  auditedAt: '2026-12-17',
  internalLinksChecked: internalChecked,
  externalLinksChecked: externalChecked,
  affiliatesExpected: affiliates.length,
  affiliatesVerifiedVerbatim: foundAffiliateUrls.size,
  orphanCount: orphans.length,
  orphans,
  errorCount: errors.length,
  errors
}
fs.writeFileSync(path.join(REPORTS_DIR, 'LINKS-AUDIT.json'), JSON.stringify(report, null, 2), 'utf8')

if (errors.length > 0) {
  console.error(`❌ Links Audit failed (${errors.length} error(s)):\n` + errors.slice(0, 30).map((e) => `  - ${e}`).join('\n'))
  process.exit(1)
}

console.log(`✅ Links Audit passed: ${internalChecked} internal links (0 broken, 0 orphans), ${externalChecked} external links, ${foundAffiliateUrls.size}/${affiliates.length} affiliate URLs verified verbatim with sponsored/nofollow/noopener.`)
