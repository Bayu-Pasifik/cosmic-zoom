// Uji: tanpa WebGL halaman statis tampil; dengan reduced-motion halaman tetap jalan tanpa galat.
import { chromium } from 'playwright-core'
const url = process.argv[2] ?? 'http://localhost:5190/'
let bad = 0
{
  const b = await chromium.launch({ args: ['--disable-gpu', '--disable-3d-apis', '--disable-webgl'] })
  const p = await b.newPage()
  await p.goto(url)
  await p.waitForTimeout(2000)
  const n = await p.locator('.static section').count()
  console.log('tanpa WebGL: bagian statis =', n, n === 5 ? 'OK' : 'GAGAL')
  if (n !== 5) bad++
  await b.close()
}
{
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] })
  const ctx = await b.newContext({ reducedMotion: 'reduce', viewport: { width: 1100, height: 650 } })
  const p = await ctx.newPage()
  const errs = []
  p.on('pageerror', (e) => errs.push(String(e)))
  await p.goto(url)
  await p.waitForSelector('.rail-dot')
  await p.waitForFunction(() => !document.querySelector('.loader'), null, { timeout: 120000 })
  await p.click('.rail-dot:nth-of-type(3)')
  await p.waitForFunction(() => window.__cz.world === 2, null, { timeout: 60000 })
  console.log('reduced-motion: lompat ke dunia 2 OK, galat =', errs.length)
  if (errs.length) bad++
  await b.close()
}
process.exit(bad ? 1 : 0)
