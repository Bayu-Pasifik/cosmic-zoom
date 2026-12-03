// Mengukur byte yang ditransfer sebelum loader selesai dan total setelah menyapu seluruh perjalanan.
// Usage: node tools/e2e/payload.mjs [url]   (disarankan build produksi lewat `vite preview`)
import { chromium } from 'playwright-core'

const url = process.argv[2] ?? 'http://localhost:5191/'
const browser = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] })
const page = await browser.newPage({ viewport: { width: 1280, height: 720 } })
await page.addInitScript(() => {
  window.__readyAt = 0
  new MutationObserver(() => {
    if (!window.__readyAt && document.querySelector('.loader.leaving')) window.__readyAt = performance.now()
  }).observe(document, { subtree: true, attributes: true, childList: true })
})
await page.goto(url)
await page.waitForFunction(() => window.__readyAt > 0, null, { timeout: 120000 })
const mb = (n) => (n / 1048576).toFixed(2) + ' MB'
const snapshot = () =>
  page.evaluate(() =>
    performance.getEntriesByType('resource').map((e) => ({
      url: e.name.replace(/^https?:\/\/[^/]+/, ''),
      end: e.responseEnd,
      bytes: e.encodedBodySize + 300,
    })),
  )
const readyAt = await page.evaluate(() => window.__readyAt)
const first = await snapshot()
const before = first.filter((r) => r.end <= readyAt)
console.log('muat awal (hingga loader selesai):', mb(before.reduce((a, f) => a + f.bytes, 0)), `${before.length} berkas`)
for (const f of [...before].sort((a, b) => b.bytes - a.bytes).slice(0, 8)) console.log('  ', mb(f.bytes).padStart(8), f.url)
for (const p of [0.1, 0.3, 0.5, 0.7, 1]) {
  await page.evaluate((p) => {
    const el = document.querySelector('.scroll-layer')
    el.scrollTo({ top: p * (el.scrollHeight - el.clientHeight), behavior: 'instant' })
  }, p)
  await page.waitForTimeout(4000)
}
const all = await snapshot()
console.log('total setelah menyapu perjalanan:', mb(all.reduce((a, f) => a + f.bytes, 0)), `${all.length} berkas`)
await browser.close()
