// Peta anisotropi CMB prosedural (medan acak Gaussian pendekatan) dengan palet ala Planck.
// Noise 3D disampel pada bola sehingga tidak ada jahitan atau distorsi kutub. Usage: node tools/cmb.mjs
import sharp from 'sharp'

const W = 2048, H = 1024
let seed = 20261203
function hash(x, y, z) {
  let h = (x * 374761393 + y * 668265263 + z * 2147483647 + seed) | 0
  h = Math.imul(h ^ (h >>> 13), 1274126177)
  h ^= h >>> 16
  return ((h >>> 0) / 4294967295) * 2 - 1
}
const sm = (t) => t * t * (3 - 2 * t)
function noise3(x, y, z) {
  const xi = Math.floor(x), yi = Math.floor(y), zi = Math.floor(z)
  const fx = sm(x - xi), fy = sm(y - yi), fz = sm(z - zi)
  let r = 0
  for (let dz = 0; dz < 2; dz++)
    for (let dy = 0; dy < 2; dy++)
      for (let dx = 0; dx < 2; dx++) {
        const w = (dx ? fx : 1 - fx) * (dy ? fy : 1 - fy) * (dz ? fz : 1 - fz)
        r += w * hash(xi + dx, yi + dy, zi + dz)
      }
  return r
}
// frekuensi (per radian) dan amplitudo: puncak spektrum di skala ~1 derajat
const OCT = [[8, 0.45, 11], [22, 0.8, 23], [50, 1.0, 37], [105, 0.65, 51], [210, 0.35, 67]]
const PALETTE = [
  [-1.0, [0, 0, 80]], [-0.55, [0, 70, 255]], [-0.2, [120, 200, 255]], [0.0, [235, 242, 235]],
  [0.2, [255, 235, 140]], [0.55, [255, 120, 0]], [1.0, [140, 0, 0]],
]
function color(v) {
  v = Math.max(-1, Math.min(1, v))
  for (let i = 1; i < PALETTE.length; i++) {
    if (v <= PALETTE[i][0]) {
      const [a, ca] = PALETTE[i - 1], [b, cb] = PALETTE[i]
      const t = (v - a) / (b - a)
      return ca.map((c, k) => c + (cb[k] - c) * t)
    }
  }
  return PALETTE[PALETTE.length - 1][1]
}
const out = Buffer.alloc(W * H * 3)
const vals = new Float32Array(W * H)
let sum = 0, sum2 = 0
for (let y = 0; y < H; y++) {
  const lat = (0.5 - (y + 0.5) / H) * Math.PI
  for (let x = 0; x < W; x++) {
    const lon = ((x + 0.5) / W) * Math.PI * 2
    const dx = Math.cos(lat) * Math.cos(lon), dy = Math.sin(lat), dz = Math.cos(lat) * Math.sin(lon)
    let v = 0
    for (const [f, a, off] of OCT) v += a * noise3(dx * f + off, dy * f + off, dz * f + off)
    vals[y * W + x] = v
    sum += v
    sum2 += v * v
  }
}
const mean = sum / vals.length
const sd = Math.sqrt(sum2 / vals.length - mean * mean)
for (let i = 0; i < vals.length; i++) {
  const c = color(((vals[i] - mean) / sd) * 0.42)
  out[i * 3] = c[0]; out[i * 3 + 1] = c[1]; out[i * 3 + 2] = c[2]
}
await sharp(out, { raw: { width: W, height: H, channels: 3 } }).webp({ quality: 88 }).toFile('public/textures/cmb.webp')
console.log('cmb.webp', W + 'x' + H)
