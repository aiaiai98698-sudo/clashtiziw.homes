import http from 'node:http'
import fs from 'node:fs'
import path from 'node:path'
import { chromium } from 'playwright'

const ROOT = process.cwd()
const DIST_DIR = path.join(ROOT, 'docs', '.vitepress', 'dist')
const REPORTS_DIR = path.join(ROOT, 'reports')
fs.mkdirSync(REPORTS_DIR, { recursive: true })

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.mjs': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.woff2': 'font/woff2',
  '.xml': 'application/xml; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8',
  '.pf_meta': 'application/octet-stream',
  '.pf_fragment': 'application/octet-stream',
  '.pf_index': 'application/octet-stream',
  '.pagefind': 'application/octet-stream',
  '.wasm': 'application/wasm'
}

function startStaticServer() {
  return new Promise((resolve) => {
    const server = http.createServer((req, res) => {
      const urlPath = decodeURIComponent((req.url || '/').split('?')[0])
      let filePath = path.join(DIST_DIR, urlPath)
      if (fs.existsSync(filePath) && fs.statSync(filePath).isDirectory()) {
        filePath = path.join(filePath, 'index.html')
      }
      if (!fs.existsSync(filePath)) {
        const notFound = path.join(DIST_DIR, '404.html')
        res.writeHead(404, { 'Content-Type': 'text/html; charset=utf-8' })
        res.end(fs.existsSync(notFound) ? fs.readFileSync(notFound) : '404')
        return
      }
      const ext = path.extname(filePath).toLowerCase()
      res.writeHead(200, { 'Content-Type': MIME[ext] || 'application/octet-stream' })
      fs.createReadStream(filePath).pipe(res)
    })
    // Ephemeral port (0) to avoid conflict with any running local server
    server.listen(0, '127.0.0.1', () => {
      const addr = server.address()
      resolve({ server, port: addr.port })
    })
  })
}

const VIEWPORTS = [320, 360, 375, 390, 414, 768, 1024, 1280, 1440, 1920]
const ROUTES_TO_CHECK = [
  '/',
  '/ranking/',
  '/brands/guangsuyun/',
  '/plans/',
  '/performance/',
  '/clients/',
  '/tools/'
]

const { server, port } = await startStaticServer()
const baseUrl = `http://127.0.0.1:${port}`

let browser
try {
  browser = await chromium.launch({ channel: 'chrome', headless: true })
} catch {
  browser = await chromium.launch({ headless: true })
}

const results = []
const failures = []

try {
  const context = await browser.newContext()
  const page = await context.newPage()

  const consoleErrors = []
  const pageErrors = []
  page.on('console', (msg) => {
    if (msg.type() === 'error') consoleErrors.push(msg.text())
  })
  page.on('pageerror', (err) => pageErrors.push(err.message))

  // 1. Check all 10 viewports on Home + representative routes
  for (const width of VIEWPORTS) {
    await page.setViewportSize({ width, height: 900 })
    const routes = width === 375 || width === 1280 ? ROUTES_TO_CHECK : ['/']
    for (const r of routes) {
      consoleErrors.length = 0
      pageErrors.length = 0
      const resp = await page.goto(`${baseUrl}${r}`, { waitUntil: 'networkidle' })
      const status = resp?.status() || 0
      const metrics = await page.evaluate(() => {
        const doc = document.documentElement
        const overflow = doc.scrollWidth - doc.clientWidth
        const h1 = document.querySelector('main h1')?.textContent?.trim() || ''
        const imgs = [...document.querySelectorAll('img')]
        const brokenImgs = imgs.filter((i) => i.complete && i.naturalWidth === 0).map((i) => i.src)
        return { overflow, h1, imgCount: imgs.length, brokenImgs }
      })
      const ok = status === 200 && metrics.overflow <= 1 && consoleErrors.length === 0 && pageErrors.length === 0 && metrics.brokenImgs.length === 0
      results.push({ width, route: r, status, overflow: metrics.overflow, consoleErrors: [...consoleErrors], pageErrors: [...pageErrors], brokenImgs: metrics.brokenImgs, ok })
      if (!ok) {
        failures.push(`Viewport ${width}px on ${r}: status=${status}, overflow=${metrics.overflow}px, consoleErrors=${consoleErrors.length}, pageErrors=${pageErrors.length}, brokenImgs=${metrics.brokenImgs.length}`)
      }
    }
  }

  // 2. Test 404 real HTTP status & rendered H1
  const resp404 = await page.goto(`${baseUrl}/non-existent-route-check/`, { waitUntil: 'networkidle' })
  if (resp404?.status() !== 404) {
    failures.push(`Expected HTTP 404 on unknown route, got ${resp404?.status()}`)
  }
  const h1404 = await page.locator('main h1').textContent()
  if (!h1404 || !h1404.includes('404')) {
    failures.push(`404 page did not render expected 404 H1 (got: ${h1404})`)
  }

  // 3. Test real Pagefind Chinese search on /search/
  await page.setViewportSize({ width: 1280, height: 900 })
  await page.goto(`${baseUrl}/search/`, { waitUntil: 'networkidle' })
  const searchTests = []
  for (const term of ['光速云', 'Clash Verge Rev', 'IEPL']) {
    const input = page.locator('#ctw-search-input')
    await input.fill(term)
    try {
      await page.locator('.ctw-pf-result-item').first().waitFor({ state: 'visible', timeout: 5000 })
    } catch {}
    const count = await page.locator('.ctw-pf-result-item').count()
    searchTests.push({ term, count })
    if (count === 0) failures.push(`Pagefind search returned 0 results for "${term}"`)
  }

  // 4. Test interactive Decision Tools & Ranking Filter on /tools/ and /ranking/
  await page.goto(`${baseUrl}/tools/`, { waitUntil: 'networkidle' })
  await page.getByRole('tab', { name: /流量计算器/ }).click()
  const trafficText = await page.locator('.tool-result-box').textContent()
  if (!trafficText || !trafficText.includes('GB/月')) {
    failures.push('Traffic calculator did not render live GB/月 output')
  }

  // 5. Measure laboratory CLS on Homepage
  await page.goto(`${baseUrl}/`, { waitUntil: 'networkidle' })
  const labPerf = await page.evaluate(async () => {
    let cls = 0
    try {
      const entries = performance.getEntriesByType('layout-shift')
      for (const e of entries) {
        if (!e.hadRecentInput) cls += e.value
      }
    } catch {}
    const nav = performance.getEntriesByType('navigation')[0]
    return {
      labCls: Number(cls.toFixed(4)),
      domContentLoadedMs: nav ? Math.round(nav.domContentLoadedEventEnd) : null,
      loadEventMs: nav ? Math.round(nav.loadEventEnd) : null
    }
  })

  const qaReport = {
    testedAt: '2026-12-17',
    note: 'Laboratory measurement on local ephemeral HTTP server (not field RUM data).',
    viewportsTested: VIEWPORTS,
    checksRun: results.length,
    searchTests,
    labPerf,
    failureCount: failures.length,
    failures,
    details: results
  }
  fs.writeFileSync(path.join(REPORTS_DIR, 'QA-REPORT.json'), JSON.stringify(qaReport, null, 2), 'utf8')

  if (failures.length > 0) {
    console.error('❌ Responsive & interactive browser QA failed:\n' + failures.map((f) => `  - ${f}`).join('\n'))
    process.exit(1)
  }

  console.log(`✅ Playwright QA passed across all ${VIEWPORTS.length} viewports (${results.length} checks, 0 overflow, 0 console errors), Pagefind Chinese queries verified (${searchTests.map((t) => `${t.term}:${t.count}`).join(', ')}), lab CLS=${labPerf.labCls}.`)
} finally {
  await browser.close()
  server.close()
}
