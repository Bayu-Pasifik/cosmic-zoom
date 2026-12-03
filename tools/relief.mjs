// Normal map relief dari luminansi albedo (pendekatan: bukan topografi nyata) untuk benda berbatu.
// Gradien horizontal diskalakan 1/cos(lintang) terbatas agar tidak meledak di kutub (peta equirectangular).
// Usage: node tools/relief.mjs
import sharp from 'sharp'

const jobs = [
  ['moon', 2048, 2.6],
  ['mars', 2048, 2.0],
  ['mercury', 2048, 3.0],
]
for (const [name, width, strength] of jobs) {
  const src = `public/textures/${name}.webp`
  const { data, info } = await sharp(src).resize({ width }).blur(1.0).greyscale().raw().toBuffer({ resolveWithObject: true })
  const w = info.width, h = info.height
  const at = (x, y) => data[Math.min(h - 1, Math.max(0, y)) * w + ((x + w) % w)] / 255
  const out = Buffer.alloc(w * h * 3)
  for (let y = 0; y < h; y++) {
    const lat = ((y + 0.5) / h - 0.5) * Math.PI
    const kx = Math.min(6, 1 / Math.max(0.05, Math.cos(lat)))
    for (let x = 0; x < w; x++) {
      const dx = at(x + 1, y - 1) + 2 * at(x + 1, y) + at(x + 1, y + 1) - (at(x - 1, y - 1) + 2 * at(x - 1, y) + at(x - 1, y + 1))
      const dy = at(x - 1, y + 1) + 2 * at(x, y + 1) + at(x + 1, y + 1) - (at(x - 1, y - 1) + 2 * at(x, y - 1) + at(x + 1, y - 1))
      let nx = (-dx * strength) / kx, ny = dy * strength, nz = 1
      const l = Math.hypot(nx, ny, nz)
      const o = (y * w + x) * 3
      out[o] = Math.round(((nx / l) * 0.5 + 0.5) * 255)
      out[o + 1] = Math.round(((ny / l) * 0.5 + 0.5) * 255)
      out[o + 2] = Math.round(((nz / l) * 0.5 + 0.5) * 255)
    }
  }
  await sharp(out, { raw: { width: w, height: h, channels: 3 } }).webp({ quality: 78 }).toFile(`public/textures/${name}-normal.webp`)
  console.log(name, w + 'x' + h)
}
