// Uji: pemetaan scroll -> dunia aktif, plus tanpa galat konsol selama penyapuan penuh maju-mundur.
import { chromium } from 'playwright-core'

const url = process.argv[2] ?? 'http://localhost:5190/'
const cases = [[0, 0], [0.05, 0], [0.3, 1], [0.5, 2], [0.7, 3], [1, 4], [0.7, 3], [0.3, 1], [0, 0]]
const browser = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] })
const page = await browser.newPage({ viewport: { width: 960, height: 540 } })
const errors = []
page.on('console', (m) => m.type() === 'error' && errors.push(m.text()))
page.on('pageerror', (e) => errors.push(String(e)))
await page.goto(url)
await page.waitForSelector('.scroll-layer')
await page.waitForTimeout(2000)
let bad = 0
for (const [p, expected] of cases) {
  await page.evaluate((p) => {
    const el = document.querySelector('.scroll-layer')
    el.scrollTo({ top: p * (el.scrollHeight - el.clientHeight), behavior: 'instant' })
  }, p)
  await page.waitForFunction(() => { const el = document.querySelector('.scroll-layer'); return Math.abs(window.__cz.p - el.scrollTop / (el.scrollHeight - el.clientHeight)) < 1e-4 }, null, { timeout: 90000 })
  await page.waitForTimeout(300)
  const world = await page.evaluate(() => window.__cz.world)
  const ok = world === expected
  if (!ok) bad++
  console.log(`p=${p} dunia=${world} harapan=${expected} ${ok ? 'OK' : 'GAGAL'}`)
}
const real = errors.filter((e) => !e.includes('favicon'))
console.log('galat konsol:', real.length ? real : 'tidak ada')
await browser.close()
process.exit(bad || real.length ? 1 : 0)
