// Uji situs langsung: memuat, loader selesai, lompat dunia lewat rail, tanpa galat dan tanpa 404.
import { chromium } from 'playwright-core'
const url = process.argv[2] ?? 'https://bayu-pasifik.github.io/cosmic-zoom/'
const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] })
const p = await b.newPage({ viewport: { width: 1280, height: 720 } })
const bad = []
p.on('pageerror', (e) => bad.push('pageerror ' + e))
p.on('response', (r) => r.status() >= 400 && bad.push(`${r.status()} ${r.url()}`))
await p.goto(url)
await p.waitForFunction(() => !document.querySelector('.loader'), null, { timeout: 180000 })
for (const i of [4, 2, 1, 3]) {
  await p.click(`.rail-dot:nth-of-type(${i + 1})`)
  await p.waitForFunction((i) => document.querySelectorAll('.rail-dot')[i].classList.contains('on'), i, { timeout: 120000 })
  console.log('live: dunia', i, 'OK')
}
await p.screenshot({ path: 'comfy/output/shots/live.png' })
console.log('masalah:', bad.length ? bad : 'tidak ada')
await b.close()
process.exit(bad.length ? 1 : 0)
