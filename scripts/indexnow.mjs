import fs from 'node:fs'
import path from 'node:path'

const ROOT = process.cwd()
const DIST_DIR = path.join(ROOT, 'docs', '.vitepress', 'dist')
const SITEMAP = path.join(DIST_DIR, 'sitemap.xml')
const INDEXABLE = process.env.INDEXABLE !== 'false'
const SUBMIT = process.argv.includes('--submit')
const KEY = (process.env.INDEXNOW_KEY || '').trim()
const HOST = 'clashtiziw.homes'
const SITE_URL = `https://${HOST}`

if (!fs.existsSync(SITEMAP)) {
  console.error('Missing built sitemap.xml. Run `npm run build` first.')
  process.exit(1)
}

const xml = fs.readFileSync(SITEMAP, 'utf8')
const sitemapUrls = [...new Set([...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]))]

const urlsArg = process.argv.find((a) => a.startsWith('--urls='))
let targetUrls = sitemapUrls
if (urlsArg) {
  const requested = urlsArg
    .slice('--urls='.length)
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean)
    .map((u) => (u.startsWith('http') ? u : `${SITE_URL}${u.startsWith('/') ? u : `/${u}`}`))
  const sitemapSet = new Set(sitemapUrls)
  targetUrls = [...new Set(requested)].filter((u) => sitemapSet.has(u))
  if (targetUrls.length === 0) {
    console.error('❌ None of the requested --urls matched canonical indexable URLs in sitemap.xml.')
    process.exit(1)
  }
}

if (!INDEXABLE) {
  console.log('ℹ️ INDEXABLE=false: skipping IndexNow submission (non-production build).')
  process.exit(0)
}

if (!SUBMIT) {
  console.log(`🧪 IndexNow --dry-run (default safe mode): prepared ${targetUrls.length} canonical URL(s) for ${HOST}.`)
  console.log('   Host:', HOST)
  console.log('   KeyLocation:', KEY ? `${SITE_URL}/${KEY}.txt` : '(set INDEXNOW_KEY at build & submit time)')
  console.log('   Sample URLs:', targetUrls.slice(0, 5))
  console.log('   Tip: pass --urls=/path1/,/path2/ to submit only changed/new pages instead of full site.')
  console.log('   To submit after production deployment & live HTTP check, pass `--submit`.')
  process.exit(0)
}

if (!KEY || !/^[A-Za-z0-9-]{8,128}$/.test(KEY)) {
  console.error('❌ Valid INDEXNOW_KEY env var (8-128 alphanumeric/hyphen chars) is required with --submit.')
  process.exit(1)
}

const keyFile = path.join(DIST_DIR, `${KEY}.txt`)
if (!fs.existsSync(keyFile)) {
  fs.writeFileSync(keyFile, `${KEY}\n`, 'utf8')
  console.log(`ℹ️ Generated key file in dist/: ${KEY}.txt (ensure https://${HOST}/${KEY}.txt returns HTTP 200 before calling --submit).`)
}

// Batch into chunks of <= 10,000 per IndexNow spec
const CHUNK_SIZE = 10000
for (let i = 0; i < targetUrls.length; i += CHUNK_SIZE) {
  const chunk = targetUrls.slice(i, i + CHUNK_SIZE)
  const payload = {
    host: HOST,
    key: KEY,
    keyLocation: `${SITE_URL}/${KEY}.txt`,
    urlList: chunk
  }
  const resp = await fetch('https://api.indexnow.org/indexnow', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
    body: JSON.stringify(payload)
  })
  console.log(`IndexNow batch ${Math.floor(i / CHUNK_SIZE) + 1} (${chunk.length} URLs) -> HTTP ${resp.status}`)
  if (!resp.ok) {
    console.error(await resp.text())
    process.exit(1)
  }
}
