// Galaksi bernama (Local Group, tetangga, gugus besar) + sebaran prosedural gugus/filamen -> public/data/galaxies.bin (CZS1) + galaxies-named.json
// Format CZS1 (little-endian): uint32 N | float32 scale | N*int16[3] posisi | N*uint8[4] (indeks atlas 0-11, ukuran, rotasi, tint)
// Satuan: 1 unit = 12.000 tahun cahaya; titik 'kita' (Bima Sakti) berada di ENTRY (lihat src/lib/worlds.ts).
// Usage: node tools/build-galaxies.mjs
import fs from 'node:fs'

const ENTRY = [300, 120, -200]
const LY = 12000
let seed = 987654
const rnd = () => ((seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296)
const gauss = () => (rnd() + rnd() + rnd() + rnd() - 2) * 1.73

// galaktik (l, b derajat, jarak juta ly) -> three (-xg, zg, yg), relatif ke Bima Sakti
function gal(l, b, dMly) {
  const L = (l * Math.PI) / 180, B = (b * Math.PI) / 180
  const r = (dMly * 1e6) / LY
  const xg = Math.cos(B) * Math.cos(L), yg = Math.cos(B) * Math.sin(L), zg = Math.sin(B)
  return [ENTRY[0] - xg * r, ENTRY[1] + zg * r, ENTRY[2] + yg * r]
}
// jenis: S = spiral (atlas 0-4), E = elips/lentikular (5-8), I = tak beraturan (9-11); size dalam unit visual (dilebihkan)
const NAMED = [
  ['Andromeda (M31)', 121.2, -21.6, 2.54, 'S', 26, 'Galaksi spiral terbesar di Local Group'],
  ['Triangulum (M33)', 133.6, -31.3, 2.73, 'S', 14, 'Galaksi spiral ketiga terbesar di Local Group'],
  ['Awan Magellan Besar', 280.5, -32.9, 0.163, 'I', 9, 'Satelit Bima Sakti'],
  ['Awan Magellan Kecil', 302.8, -44.3, 0.2, 'I', 7, 'Satelit Bima Sakti'],
  ['NGC 6822', 25.3, -18.4, 1.63, 'I', 7, 'Galaksi kerdil tak beraturan'],
  ['IC 1613', 129.7, -60.6, 2.38, 'I', 6, 'Galaksi kerdil tak beraturan'],
  ['Fornax Dwarf', 237.1, -65.7, 0.45, 'E', 5, 'Galaksi kerdil sferoidal'],
  ['Sculptor Dwarf', 287.5, -83.2, 0.29, 'E', 5, 'Galaksi kerdil sferoidal'],
  ['Messier 81', 142.1, 40.9, 11.8, 'S', 22, 'Galaksi spiral di Gugus M81'],
  ['Messier 82', 141.4, 40.6, 11.4, 'I', 14, 'Galaksi starburst'],
  ['Centaurus A', 309.5, 19.4, 13.0, 'E', 22, 'Galaksi elips dengan jalur debu'],
  ['NGC 253 (Sculptor)', 97.4, -88.0, 11.4, 'S', 20, 'Galaksi spiral starburst'],
  ['Messier 101', 102.0, 59.8, 20.9, 'S', 24, 'Galaksi Kincir Angin'],
  ['Messier 51', 104.9, 68.6, 23.0, 'S', 22, 'Galaksi Whirlpool'],
  ['Messier 104 (Sombrero)', 298.5, 51.1, 29.0, 'E', 20, 'Galaksi Sombrero'],
  ['Messier 87', 283.8, 74.5, 53.5, 'E', 34, 'Galaksi elips raksasa di pusat Gugus Virgo'],
]
const CLUSTERS = [
  { name: 'Gugus Virgo', l: 283.8, b: 74.5, d: 53.5, n: 1800, sigma: 900 },
  { name: 'Gugus Fornax', l: 236.7, b: -53.6, d: 62, n: 500, sigma: 450 },
  { name: 'Gugus Perseus', l: 150.6, b: -13.3, d: 240, n: 1600, sigma: 1100 },
  { name: 'Great Attractor (Norma)', l: 325, b: -7, d: 220, n: 1800, sigma: 1700 },
  { name: 'Gugus Coma', l: 58, b: 88, d: 321, n: 1900, sigma: 1300 },
  { name: 'Gugus Hydra', l: 269.6, b: 26.5, d: 160, n: 900, sigma: 900 },
  { name: 'Gugus Centaurus', l: 302.4, b: 21.6, d: 150, n: 900, sigma: 900 },
  { name: 'Gugus Leo', l: 226, b: 49, d: 400, n: 1000, sigma: 1200 },
]
const out = []
const named = []
const push = (p, kind, size) => {
  const idx = kind === 'S' ? Math.floor(rnd() * 5) : kind === 'E' ? 5 + Math.floor(rnd() * 4) : 9 + Math.floor(rnd() * 3)
  out.push({ p, idx, size, rot: rnd(), tint: rnd() })
}
for (const [name, l, b, d, kind, size, note] of NAMED) {
  const p = gal(l, b, d)
  push(p, kind, size)
  named.push({ name, dMly: d, note, pos: p.map((v) => +v.toFixed(1)) })
}
const centers = []
for (const c of CLUSTERS) {
  const cp = gal(c.l, c.b, c.d)
  centers.push({ ...c, p: cp })
  named.push({ name: c.name, dMly: c.d, note: 'Gugus galaksi', pos: cp.map((v) => +v.toFixed(1)) })
  for (let i = 0; i < c.n; i++) {
    const k = rnd()
    push([cp[0] + gauss() * c.sigma, cp[1] + gauss() * c.sigma * 0.8, cp[2] + gauss() * c.sigma], k < 0.45 ? 'E' : k < 0.85 ? 'S' : 'I', 2.2 + rnd() * rnd() * 7)
  }
}
// filamen: galaksi tersebar di sepanjang garis antar gugus berdekatan, ditambah medan latar
const link = (a, b, n) => {
  for (let i = 0; i < n; i++) {
    const t = rnd()
    const j = 260
    push([a[0] + (b[0] - a[0]) * t + gauss() * j, a[1] + (b[1] - a[1]) * t + gauss() * j, a[2] + (b[2] - a[2]) * t + gauss() * j], rnd() < 0.7 ? 'S' : 'I', 1.8 + rnd() * rnd() * 4)
  }
}
const lgP = ENTRY
for (const c of centers) link(lgP, c.p, 260)
for (let i = 0; i < centers.length; i++) for (let j = i + 1; j < centers.length; j++) {
  const d = Math.hypot(...centers[i].p.map((v, k) => v - centers[j].p[k]))
  if (d < 22000) link(centers[i].p, centers[j].p, Math.round(d / 25))
}
for (let i = 0; i < 4000; i++) {
  const r = Math.cbrt(rnd()) * 36000, th = rnd() * Math.PI * 2, ph = Math.acos(2 * rnd() - 1)
  push([r * Math.sin(ph) * Math.cos(th), r * Math.cos(ph) * 0.7, r * Math.sin(ph) * Math.sin(th)], rnd() < 0.6 ? 'S' : rnd() < 0.5 ? 'E' : 'I', 1.5 + rnd() * rnd() * 3)
}
// Local Group sendiri: ~40 galaksi kerdil di sekitar Bima Sakti dan Andromeda
for (let i = 0; i < 40; i++) push([ENTRY[0] + gauss() * 150, ENTRY[1] + gauss() * 100, ENTRY[2] + gauss() * 150], 'I', 2 + rnd() * 2.5)

const N = out.length
const scale = Math.ceil(Math.max(...out.flatMap((o) => o.p.map(Math.abs))) * 1.001)
const buf = Buffer.alloc(8 + N * 6 + N * 4)
buf.writeUInt32LE(N, 0)
buf.writeFloatLE(scale, 4)
out.forEach((o, i) => {
  for (let k = 0; k < 3; k++) buf.writeInt16LE(Math.round((o.p[k] / scale) * 32767), 8 + i * 6 + k * 2)
  const q = 8 + N * 6 + i * 4
  buf[q] = o.idx
  buf[q + 1] = Math.round(Math.min(1, o.size / 36) * 255)
  buf[q + 2] = Math.round(o.rot * 255)
  buf[q + 3] = Math.round(o.tint * 255)
})
fs.writeFileSync('public/data/galaxies.bin', buf)
fs.writeFileSync('public/data/galaxies-named.json', JSON.stringify(named))
console.log('galaxies.bin', N, 'galaksi,', buf.length, 'bytes, scale', scale, '| bernama:', named.length)
