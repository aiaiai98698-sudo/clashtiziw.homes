import fs from 'node:fs'
import path from 'node:path'

const ROOT = process.cwd()
const readJson = (rel) => JSON.parse(fs.readFileSync(path.join(ROOT, rel), 'utf8'))

const brands = readJson('data/brands.json')
const plans = readJson('data/plans.json')
const affiliates = readJson('data/affiliates.json')
const evidence = readJson('data/evidence.json')
const clients = readJson('data/clients.json')
const aiTools = readJson('data/ai-tools.json')
const freeResources = readJson('data/free-resources.json')

const errors = []

if (brands.length !== 34) errors.push(`Expected 34 brands, got ${brands.length}`)
if (affiliates.length !== 34) errors.push(`Expected 34 affiliates, got ${affiliates.length}`)
if (clients.length !== 28) errors.push(`Expected 28 clients, got ${clients.length}`)
if (evidence.length !== 24) errors.push(`Expected 24 evidence assets, got ${evidence.length}`)

const gsyAff = affiliates.find((a) => a.brandId === 'guangsuyun')
if (!gsyAff || gsyAff.url !== 'https://sahude.gsyvipaff.com/#/?code=keqgvT5Y') {
  errors.push(`Guangsuyun exact affiliate URL mismatch: ${gsyAff?.url}`)
}
if (!gsyAff || gsyAff.promoCode !== 'AMM') {
  errors.push(`Guangsuyun promoCode mismatch: ${gsyAff?.promoCode}`)
}

const brandIds = new Set(brands.map((b) => b.brandId))
for (const b of brands) {
  if (!b.affiliateUrl || !/^https?:\/\//.test(b.affiliateUrl)) {
    errors.push(`Brand ${b.brandId} missing valid affiliateUrl`)
  }
  const mdPath = path.join(ROOT, 'docs', 'brands', b.brandId, 'index.md')
  if (!fs.existsSync(mdPath)) {
    errors.push(`Missing brand dossier markdown: docs/brands/${b.brandId}/index.md`)
  }
}

for (const p of plans) {
  if (!brandIds.has(p.brandId)) errors.push(`Plan ${p.planId} references unknown brandId ${p.brandId}`)
}

for (const ev of evidence) {
  if (!brandIds.has(ev.brandId)) errors.push(`Evidence ${ev.evidenceId} references unknown brandId ${ev.brandId}`)
  const imgFile = path.join(ROOT, 'docs', 'public', ev.imagePath.replace(/^\//, ''))
  if (!fs.existsSync(imgFile)) errors.push(`Missing evidence image file: ${ev.imagePath}`)
  if (!(ev.width > 0 && ev.height > 0)) errors.push(`Evidence ${ev.evidenceId} missing explicit width/height`)
}

for (const c of clients) {
  const mdPath = path.join(ROOT, 'docs', 'clients', c.clientId, 'index.md')
  if (!fs.existsSync(mdPath)) errors.push(`Missing client archive markdown: docs/clients/${c.clientId}/index.md`)
}

const FORBIDDEN_PATH = ['/', 'Users', '/'].join('')
const FORBIDDEN_TOPIC = ['欲果', '短剧'].join('')

// Check repo hygiene: zero machine-local paths & zero AI short drama references
function scanFiles(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (['node_modules', '.git', 'dist', 'cache'].includes(entry.name)) continue
    const full = path.join(dir, entry.name)
    if (entry.isDirectory()) {
      scanFiles(full)
    } else if (/\.(md|ts|vue|mjs|json|css|conf|htaccess)$/i.test(entry.name)) {
      const txt = fs.readFileSync(full, 'utf8')
      const rel = path.relative(ROOT, full)
      if (txt.includes(FORBIDDEN_PATH)) errors.push(`Machine-local absolute path found in ${rel}`)
      if (txt.includes(FORBIDDEN_TOPIC)) errors.push(`Forbidden AI short-drama brand found in ${rel}`)
    }
  }
}
scanFiles(ROOT)

if (errors.length > 0) {
  console.error('❌ Data check failed:\n' + errors.map((e) => `  - ${e}`).join('\n'))
  process.exit(1)
}

console.log(`✅ Data check passed: ${brands.length} brands, ${plans.length} plans, ${affiliates.length} affiliates, ${evidence.length} evidence images, ${clients.length} clients, ${aiTools.length} AI tools, ${freeResources.length} free resources.`)
