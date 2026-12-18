import fs from 'node:fs'
import path from 'node:path'

const ROOT = process.cwd()
const DOCS_DIR = path.join(ROOT, 'docs')
const DIST_DIR = path.join(DOCS_DIR, '.vitepress', 'dist')
const REPORTS_DIR = path.join(ROOT, 'reports')
fs.mkdirSync(REPORTS_DIR, { recursive: true })

function walk(dir, ext, acc = []) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    if (['.vitepress', 'public', 'pagefind', 'assets'].includes(e.name)) continue
    const full = path.join(dir, e.name)
    if (e.isDirectory()) walk(full, ext, acc)
    else if (e.name.endsWith(ext)) acc.push(full)
  }
  return acc
}

function countPureChinese(mdText) {
  let body = mdText.replace(/^---[\s\S]*?---/, '')
  body = body.replace(/```[\s\S]*?```/g, '')
  body = body.replace(/<style[\s\S]*?<\/style>/gi, '')
  body = body.replace(/<[^>]+>/g, '')
  body = body.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
  const matches = body.match(/[\u4e00-\u9fff]/g)
  return matches ? matches.length : 0
}

const mdFiles = walk(DOCS_DIR, '.md')
const errors = []
const stats = []
let totalPureCjk = 0

for (const file of mdFiles) {
  const rel = path.relative(DOCS_DIR, file).split(path.sep).join('/')
  const raw = fs.readFileSync(file, 'utf8')
  const bodyNoFm = raw.replace(/^---[\s\S]*?---/, '')
  const cjk = countPureChinese(raw)
  totalPureCjk += cjk
  stats.push({ file: rel, pureCjkChars: cjk })

  // Check bare URL adjacent to CJK punctuation in markdown prose (outside code blocks & links)
  const stripped = bodyNoFm
    .replace(/```[\s\S]*?```/g, '')
    .replace(/`[^`]+`/g, '')
    .replace(/\[[^\]]*\]\([^)]+\)/g, '')
  if (/https?:\/\/[^\s"'<>]+[，。；：、！？）】》]/.test(stripped)) {
    errors.push(`${rel}: bare URL adjacent to CJK punctuation`)
  }
  if (raw.includes(['欲果', '短剧'].join(''))) {
    errors.push(`${rel}: forbidden AI short drama mention`)
  }
}

// Check built HTML for unparsed ** bold markers inside <main>
const htmlFiles = walk(DIST_DIR, '.html')
let unparsedBoldCount = 0
for (const file of htmlFiles) {
  const rel = path.relative(DIST_DIR, file).split(path.sep).join('/')
  const html = fs.readFileSync(file, 'utf8')
  const main = (html.match(/<main[\s\S]*?<\/main>/i)?.[0] || '')
    .replace(/<script[\s\S]*?<\/script>/gi, '')
    .replace(/<style[\s\S]*?<\/style>/gi, '')
    .replace(/<code[\s\S]*?<\/code>/gi, '')
    .replace(/<pre[\s\S]*?<\/pre>/gi, '')
  const textOnly = main.replace(/<[^>]+>/g, ' ')
  if (textOnly.includes('**')) {
    unparsedBoldCount++
    errors.push(`${rel}: unparsed ** markdown bold marker found in rendered HTML`)
  }
}

stats.sort((a, b) => b.pureCjkChars - a.pureCjkChars)
const tenKArticles = stats.filter((s) => s.pureCjkChars >= 8000)

const report = {
  auditedAt: '2026-12-17',
  totalMarkdownFiles: mdFiles.length,
  totalPureCjkChars: totalPureCjk,
  unparsedBoldPages: unparsedBoldCount,
  longFormPillarsOver8k: tenKArticles,
  top15ByLength: stats.slice(0, 15),
  errorCount: errors.length,
  errors
}
fs.writeFileSync(path.join(REPORTS_DIR, 'CONTENT-AUDIT.json'), JSON.stringify(report, null, 2), 'utf8')

if (errors.length > 0) {
  console.error(`❌ Content Audit failed (${errors.length} errors):\n` + errors.map((e) => `  - ${e}`).join('\n'))
  process.exit(1)
}

console.log(`✅ Content Audit passed: ${mdFiles.length} pages, ${totalPureCjk.toLocaleString()} pure Chinese characters, 0 unparsed ** markers, ${tenKArticles.length} S-tier flagship pillar(s) >= 8,000 chars.`)
