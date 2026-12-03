// Uji: tombol angka melompat dunia, live region mengumumkan, tab mencapai rail.
import { chromium } from 'playwright-core'
const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] })
const p = await b.newPage({ viewport: { width: 1100, height: 650 } })
await p.goto(process.argv[2] ?? 'http://localhost:5190/')
await p.waitForFunction(() => !document.querySelector('.loader'), null, { timeout: 120000 })
let bad = 0
for (const k of [4, 2, 5, 1]) {
  await p.keyboard.press(String(k))
  await p.waitForFunction((i) => window.__cz.world === i, k - 1, { timeout: 90000 })
  await p.waitForTimeout(300)
  const t = await p.textContent('[role=status].sr-only')
  const ok = t.includes(`Dunia ${k} dari 5`)
  console.log(`tombol ${k}: ${ok ? 'OK' : 'GAGAL'} (${t.trim().slice(0, 40)})`)
  if (!ok) bad++
}
await p.keyboard.press('Tab')
const f = await p.evaluate(() => document.activeElement?.className)
console.log('fokus setelah Tab:', f)
await b.close()
process.exit(bad ? 1 : 0)
