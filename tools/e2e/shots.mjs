// Usage: node tools/e2e/shots.mjs <url> <p1,p2,...> [outPrefix]
// Mengambil screenshot pada progres scroll tertentu, mencatat galat konsol dan state skala.
import { chromium } from 'playwright-core'
import fs from 'node:fs'

const [url = 'http://localhost:5190/', plist = '0,0.5,1', prefix = 'shot'] = process.argv.slice(2)
const browser = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] })
const page = await browser.newPage({ viewport: { width: 1280, height: 720 } })
const errors = []
page.on('console', (m) => m.type() === 'error' && errors.push(m.text()))
page.on('pageerror', (e) => errors.push(String(e)))
await page.goto(url)
await page.waitForSelector('.scroll-layer')
await page.waitForTimeout(2500)
fs.mkdirSync('comfy/output/shots', { recursive: true })
for (const p of plist.split(',').map(Number)) {
  await page.evaluate((p) => {
    const el = document.querySelector('.scroll-layer')
    el.scrollTo({ top: p * (el.scrollHeight - el.clientHeight), behavior: 'instant' })
  }, p)
  await page.waitForFunction(() => { const el = document.querySelector(".scroll-layer"); return Math.abs(window.__cz.p - el.scrollTop / (el.scrollHeight - el.clientHeight)) < 1e-4 }, null, { timeout: 120000 })
  await page.waitForTimeout(1200)
  await page.screenshot({ path: `comfy/output/shots/${prefix}-${p}.png` })
}
console.log('errors:', errors.filter((e) => !e.includes('favicon')))
await browser.close()
