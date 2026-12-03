// Jaring kosmik prosedural: simpul berkelompok hierarkis + filamen antar simpul tetangga -> public/data/cosmicweb.bin (CZP1)
// Satuan dunia 4: radius alam semesta teramati ~ 150.000 unit. Usage: node tools/build-web.mjs
import fs from 'node:fs'

const R = 150000
let seed = 4242
const rnd = () => ((seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296)
const gauss = () => (rnd() + rnd() + rnd() + rnd() - 2) * 1.73
const inBall = () => {
  for (;;) {
    const p = [rnd() * 2 - 1, rnd() * 2 - 1, rnd() * 2 - 1]
    if (Math.hypot(...p) <= 1) return p.map((v) => v * R)
  }
}
// simpul: 3 tingkat pengelompokan
const nodes = []
for (let i = 0; i < 70; i++) {
  const c = inBall()
  for (let j = 0; j < 6; j++) {
    const c2 = c.map((v) => v + gauss() * 14000)
    for (let k = 0; k < 3; k++) nodes.push(c2.map((v) => v + gauss() * 4500))
  }
}
const dist = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2])
// filamen: tiap simpul ke 3 tetangga terdekat dalam batas jarak
const edges = new Set()
nodes.forEach((a, i) => {
  const ds = nodes.map((b, j) => [dist(a, b), j]).filter(([d, j]) => j !== i && d < 26000).sort((x, y) => x[0] - y[0]).slice(0, 3)
  for (const [, j] of ds) edges.add(i < j ? `${i}-${j}` : `${j}-${i}`)
})
const pts = []
const col = (d) => [255, 150 + 90 * d, 100 + 120 * d] // oranye -> krem pada kerapatan tinggi
for (const n of nodes) {
  for (let i = 0; i < 16; i++) pts.push([n[0] + gauss() * 1500, n[1] + gauss() * 1500, n[2] + gauss() * 1500, ...col(0.8 + rnd() * 0.2), 0.5 + rnd() * 0.5])
}
for (const e of edges) {
  const [i, j] = e.split('-').map(Number)
  const a = nodes[i], b = nodes[j]
  const n = Math.round(dist(a, b) / 260)
  for (let k = 0; k < n; k++) {
    const t = rnd(), s = 700 + 600 * Math.sin(t * Math.PI)
    pts.push([a[0] + (b[0] - a[0]) * t + gauss() * s, a[1] + (b[1] - a[1]) * t + gauss() * s, a[2] + (b[2] - a[2]) * t + gauss() * s, ...col(0.2 + rnd() * 0.4), 0.2 + rnd() * 0.45])
  }
}
// galaksi latar di rongga (sangat jarang)
for (let i = 0; i < 3000; i++) pts.push([...inBall(), 255, 130, 90, 0.12 + rnd() * 0.2])

const keep = pts.filter((p) => Math.hypot(p[0], p[1], p[2]) < R * 1.1)
const N = keep.length
const scale = Math.ceil(keep.reduce((m, p) => Math.max(m, Math.abs(p[0]), Math.abs(p[1]), Math.abs(p[2])), 0) * 1.001)
const buf = Buffer.alloc(8 + N * 6 + N * 4)
buf.writeUInt32LE(N, 0)
buf.writeFloatLE(scale, 4)
keep.forEach((p, i) => {
  for (let k = 0; k < 3; k++) buf.writeInt16LE(Math.round((p[k] / scale) * 32767), 8 + i * 6 + k * 2)
  const o = 8 + N * 6 + i * 4
  buf[o] = Math.min(255, p[3]); buf[o + 1] = Math.min(255, p[4]); buf[o + 2] = Math.min(255, p[5]); buf[o + 3] = Math.round(p[6] * 255)
})
fs.writeFileSync('public/data/cosmicweb.bin', buf)
console.log('cosmicweb.bin', N, 'titik,', buf.length, 'bytes;', nodes.length, 'simpul,', edges.size, 'filamen')
