// Usage: node tools/e2e/lab.mjs <lab> <outfile> [camX,camY,camZ]
import { chromium } from 'playwright-core'
const [lab = 'earth', out = 'comfy/output/shots/lab.png'] = process.argv.slice(2)
const browser = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] })
const page = await browser.newPage({ viewport: { width: 1100, height: 700 } })
const errors = []
page.on('console', (m) => m.type() === 'error' && errors.push(m.text()))
page.on('pageerror', (e) => errors.push(String(e)))
await page.goto(`http://localhost:5190/?lab=${lab}`)
await page.waitForSelector('canvas')
await page.waitForTimeout(9000)
await page.screenshot({ path: out })
console.log('errors:', errors.filter((e) => !e.includes('favicon')))
await browser.close()
