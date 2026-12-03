// HYG v4.1 (CC BY-SA 4.0, github.com/astronexus/HYG-Database) -> public/data/stars.bin (CZP1) + stars-named.json
// Usage: node tools/build-stars.mjs   (butuh data/raw/hyg.csv)
import fs from 'node:fs'

const PC_LY = 3.26156
const lines = fs.readFileSync('data/raw/hyg.csv', 'utf8').split('\n')
const head = lines[0].replaceAll('"', '').split(',')
const col = Object.fromEntries(head.map((h, i) => [h, i]))
function parseRow(l) {
  const out = []
  let cur = '', q = false
  for (const ch of l) {
    if (ch === '"') q = !q
    else if (ch === ',' && !q) { out.push(cur); cur = '' } else cur += ch
  }
  out.push(cur)
  return out
}
// ekuator J2000 -> galaktik (matriks standar IAU)
const M = [
  [-0.0548755604, -0.8734370902, -0.4838350155],
  [0.4941094279, -0.4448296300, 0.7469822445],
  [-0.8676661490, -0.1980763734, 0.4559837762],
]
const mul = (x, y, z) => [M[0][0] * x + M[0][1] * y + M[0][2] * z, M[1][0] * x + M[1][1] * y + M[1][2] * z, M[2][0] * x + M[2][1] * y + M[2][2] * z]

function bvToRgb(bv) {
  // Ballesteros: T dari B-V, lalu warna benda hitam aproksimasi
  const t = 4600 * (1 / (0.92 * bv + 1.7) + 1 / (0.92 * bv + 0.62))
  const T = t / 100
  let r, g, b
  r = T <= 66 ? 255 : 329.698727446 * Math.pow(T - 60, -0.1332047592)
  g = T <= 66 ? 99.4708025861 * Math.log(T) - 161.1195681661 : 288.1221695283 * Math.pow(T - 60, -0.0755148492)
  b = T >= 66 ? 255 : T <= 19 ? 0 : 138.5177312231 * Math.log(T - 10) - 305.0447927307
  const c = (v) => Math.max(0, Math.min(255, v))
  return [c(r), c(g), c(b)]
}
let seed = 12345
const rnd = () => ((seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296)

const stars = []
for (let i = 1; i < lines.length; i++) {
  if (!lines[i]) continue
  const r = parseRow(lines[i])
  const id = Number(r[col.id])
  if (id === 0) continue // Matahari digambar terpisah
  const dist = Number(r[col.dist])
  if (!(dist > 0) || dist >= 100000) continue
  stars.push({
    name: r[col.proper], x: Number(r[col.x]), y: Number(r[col.y]), z: Number(r[col.z]),
    dLy: dist * PC_LY, mag: Number(r[col.mag]), ci: Number(r[col.ci]) || 0.6, spect: r[col.spect],
  })
}
const R_NEAR = 150, EXP = 0.9, R_FAR_MIN = 2300, R_FAR_RANGE = 700
function place(s) {
  const g = mul(s.x, s.y, s.z)
  const n = Math.hypot(...g)
  const d = [g[0] / n, g[1] / n, g[2] / n]
  const t = [-d[0], d[2], d[1]] // galaktik -> three: (-xg, zg, yg), rotasi proper
  const r = Math.min(R_NEAR * Math.pow(s.dLy, EXP), R_FAR_MIN + R_FAR_RANGE * rnd())
  return [t[0] * r, t[1] * r, t[2] * r]
}
const near = stars.filter((s) => s.dLy <= 25)
const bright = stars.filter((s) => s.dLy > 25).sort((a, b) => a.mag - b.mag).slice(0, 5000)
const pick = [...near, ...bright]

const N = pick.length
const scale = 3300
const buf = Buffer.alloc(8 + N * 6 + N * 4)
buf.writeUInt32LE(N, 0)
buf.writeFloatLE(scale, 4)
pick.forEach((s, i) => {
  const p = place(s)
  s.pos = p
  for (let k = 0; k < 3; k++) buf.writeInt16LE(Math.round(Math.max(-1, Math.min(1, p[k] / scale)) * 32767), 8 + i * 6 + k * 2)
  const [r, g, b] = bvToRgb(s.ci)
  const o = 8 + N * 6 + i * 4
  buf[o] = r; buf[o + 1] = g; buf[o + 2] = b
  buf[o + 3] = Math.round(Math.max(0.12, Math.min(1, (8.5 - s.mag) / 9)) * 255)
})
fs.mkdirSync('public/data', { recursive: true })
fs.writeFileSync('public/data/stars.bin', buf)

const named = pick.filter((s) => s.name && s.dLy <= 25).sort((a, b) => a.dLy - b.dLy).map((s) => ({
  name: s.name, dLy: +s.dLy.toFixed(2), spect: s.spect, mag: s.mag, pos: s.pos.map((v) => +v.toFixed(1)),
}))
fs.writeFileSync('public/data/stars-named.json', JSON.stringify(named))
console.log('stars.bin', N, 'bintang,', buf.length, 'bytes; bernama <=25 ly:', named.length)
console.log(named.slice(0, 12).map((s) => `${s.name} ${s.dLy}ly`).join(', '))
