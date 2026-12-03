// Uji zoom out lalu zoom in: screenshot pada progres yang sama harus identik (tanpa lompatan/drift).
import { chromium } from 'playwright-core'
import fs from 'node:fs'
import sharp from 'sharp'

// Bandingkan setelah diperkecil 8x: titik sub-piksel boleh bergeser, struktur tidak boleh.
async function blockDiff(a, b) {
  const small = (buf) => sharp(buf).resize(120, 68).removeAlpha().raw().toBuffer()
  const [x, y] = await Promise.all([small(a), small(b)])
  let max = 0
  for (let i = 0; i < x.length; i++) max = Math.max(max, Math.abs(x[i] - y[i]))
  return max
}

const url = process.argv[2] ?? 'http://localhost:5190/'
const stops = [0.12, 0.39, 0.5, 0.75, 0.95]
const browser = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] })
const page = await browser.newPage({ viewport: { width: 960, height: 540 } })
const errors = []
page.on('console', (m) => m.type() === 'error' && errors.push(m.text()))
page.on('pageerror', (e) => errors.push(String(e)))
await page.goto(url)
await page.waitForSelector('.scroll-layer')
await page.waitForTimeout(2500)
const go = async (p) => {
  await page.evaluate((p) => {
    const el = document.querySelector('.scroll-layer')
    el.scrollTo({ top: p * (el.scrollHeight - el.clientHeight), behavior: 'instant' })
  }, p)
  await page.waitForFunction(() => { const el = document.querySelector('.scroll-layer'); return Math.abs(window.__cz.p - el.scrollTop / (el.scrollHeight - el.clientHeight)) < 1e-7 }, null, { timeout: 90000 })
  await page.waitForTimeout(400)
}
const fwd = {}
for (const p of stops) { await go(p); fwd[p] = await page.screenshot() }
const back = {}
for (const p of [...stops].reverse()) { await go(p); back[p] = await page.screenshot() }
let bad = 0
for (const p of stops) {
  const d = await blockDiff(fwd[p], back[p])
  const same = d <= 24
  console.log("selisih blok maks", d)
  if (!same) bad++
  console.log(p, same ? 'identik' : 'BEDA')
  if (!same) { fs.mkdirSync('comfy/output/shots', { recursive: true }); fs.writeFileSync(`comfy/output/shots/rt-${p}-fwd.png`, fwd[p]); fs.writeFileSync(`comfy/output/shots/rt-${p}-back.png`, back[p]) }
}
console.log('errors:', errors.filter((e) => !e.includes('favicon')))
await browser.close()
process.exit(bad ? 1 : 0)
