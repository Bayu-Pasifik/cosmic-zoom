// Uji: klik titik rail melompat ke dunia yang benar.
import { chromium } from 'playwright-core'
const browser = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] })
const page = await browser.newPage({ viewport: { width: 1100, height: 650 } })
const errors = []
page.on('console', (m) => m.type() === 'error' && errors.push(m.text()))
page.on('pageerror', (e) => errors.push(String(e)))
await page.goto('http://localhost:5190/')
await page.waitForSelector('.rail-dot')
await page.waitForTimeout(2500)
let bad = 0
for (const i of [3, 1, 4, 0, 2]) {
  await page.click(`.rail-dot:nth-of-type(${i + 1})`)
  await page.waitForFunction((i) => window.__cz.world === i, i, { timeout: 90000 })
  const ok = await page.evaluate((i) => document.querySelectorAll('.rail-dot')[i].classList.contains('on'), i)
  console.log(`klik dunia ${i}: aktif=${ok ? 'OK' : 'GAGAL'}`)
  if (!ok) bad++
}
const real = errors.filter((e) => !e.includes('favicon'))
console.log('galat konsol:', real.length ? real : 'tidak ada')
await browser.close()
process.exit(bad || real.length ? 1 : 0)
