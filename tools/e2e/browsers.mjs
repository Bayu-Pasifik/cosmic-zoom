// Uji lintas mesin: Firefox dan WebKit memuat situs, loader selesai, rail melompat, tanpa galat halaman.
// Usage: node tools/e2e/browsers.mjs [url]
import { firefox, webkit } from 'playwright-core'
const url = process.argv[2] ?? 'https://bayu-pasifik.github.io/cosmic-zoom/'
let fail = 0
for (const [name, type] of [['firefox', firefox], ['webkit', webkit]]) {
  const errs = []
  try {
    const b = await type.launch()
    const p = await b.newPage({ viewport: { width: 1280, height: 720 } })
    p.on('pageerror', (e) => errs.push(String(e).slice(0, 160)))
    await p.goto(url, { timeout: 60000 })
    await p.waitForTimeout(4000)
    const mode = await p.evaluate(() => (document.querySelector('.static') ? 'fallback statis (tanpa WebGL)' : document.querySelector('.rail') ? '3D' : 'kosong'))
    if (mode === '3D') {
      await p.waitForFunction(() => !document.querySelector('.loader'), null, { timeout: 120000 })
      await p.click('.rail-dot:nth-of-type(3)')
      await p.waitForFunction(() => document.querySelectorAll('.rail-dot')[2].classList.contains('on'), null, { timeout: 90000 })
    }
    console.log(`${name}: mode=${mode}, galat=${errs.length ? errs : 'tidak ada'}`)
    if (mode === 'kosong' || errs.length) fail++
    await b.close()
  } catch (e) {
    console.log(`${name}: GAGAL ${String(e).slice(0, 200)}`)
    fail++
  }
}
process.exit(fail ? 1 : 0)
