// Uji: viewport potret (ponsel) memuat, panel tidak keluar layar, tanpa galat konsol.
import { chromium } from 'playwright-core'
const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] })
const p = await b.newPage({ viewport: { width: 390, height: 844 }, hasTouch: true })
const errs = []
p.on('pageerror', (e) => errs.push(String(e)))
p.on('console', (m) => m.type() === 'error' && !m.text().includes('favicon') && errs.push(m.text()))
await p.goto(process.argv[2] ?? 'http://localhost:5190/')
await p.waitForFunction(() => !document.querySelector('.loader'), null, { timeout: 120000 })
let bad = 0
for (const i of [0, 2, 4]) {
  await p.click(`.rail-dot:nth-of-type(${i + 1})`)
  await p.waitForFunction((i) => window.__cz.world === i, i, { timeout: 90000 })
  await p.waitForTimeout(2500)
  const r = await p.evaluate(() => {
    const e = document.querySelector('.panel').getBoundingClientRect()
    return { l: e.left, r: e.right, t: e.top, b: e.bottom, w: innerWidth, h: innerHeight, o: +getComputedStyle(document.querySelector('.panel')).opacity }
  })
  const ok = r.l >= 0 && r.r <= r.w && r.t >= 0 && r.b <= r.h
  console.log(`potret dunia ${i}: panel ${ok ? 'di dalam layar' : 'KELUAR LAYAR'}`, JSON.stringify(r))
  if (!ok) bad++
}
console.log('galat:', errs.length ? errs : 'tidak ada')
await b.close()
process.exit(bad || errs.length ? 1 : 0)
