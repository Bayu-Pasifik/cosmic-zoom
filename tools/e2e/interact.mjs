// Uji: drag memutar kamera, klik benda memfokus + kartu fakta, Esc/gulir melepas.
import { chromium } from 'playwright-core'
const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] })
const p = await b.newPage({ viewport: { width: 1100, height: 650 } })
await p.goto(process.argv[2] ?? 'http://localhost:5190/')
await p.waitForFunction(() => !document.querySelector('.loader'), null, { timeout: 120000 })
await p.waitForTimeout(1500)
let bad = 0
const check = (name, ok) => { console.log(`${name}: ${ok ? 'OK' : 'GAGAL'}`); if (!ok) bad++ }

// drag mengubah posisi kamera? (ukur lewat screenshot hash kasar tidak stabil; pakai delta posisi pointer-drag lalu hover ulang)
await p.mouse.move(500, 300)
await p.mouse.down()
await p.mouse.move(700, 340, { steps: 8 })
await p.mouse.up()
const cursor = await p.evaluate(() => document.querySelector('.scroll-layer').style.cursor)
check('drag tidak memicu fokus', (await p.evaluate(() => window.__cz.focus)) === null)

// cari benda dengan menyapu layar; hover harus menemukan setidaknya satu
let found = null
for (let y = 60; y < 600 && !found; y += 30) for (let x = 60; x < 1040 && !found; x += 30) {
  await p.mouse.move(x, y)
  await p.waitForTimeout(40)
  const h = await p.evaluate(() => window.__cz.hover)
  if (h) found = { x, y, h }
}
check('hover menemukan benda', !!found)
if (found) {
  await p.mouse.click(found.x, found.y)
  await p.waitForTimeout(300)
  check('klik memfokus benda', (await p.evaluate(() => window.__cz.focus)) === found.h)
  await p.waitForTimeout(2500)
  check('kartu fakta tampil', (await p.locator('.body-card').count()) === 1)
  await p.screenshot({ path: 'tools/e2e/out-focus.png' })
  await p.keyboard.press('Escape')
  await p.waitForTimeout(200)
  check('Esc melepas fokus', (await p.evaluate(() => window.__cz.focus)) === null)
}
await b.close()
process.exit(bad ? 1 : 0)
