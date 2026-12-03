// Membuat gambar OG 1200x630 dari konsep seni + judul. Usage: node tools/og.mjs
import sharp from 'sharp'
const svg = `<svg width="1200" height="630" xmlns="http://www.w3.org/2000/svg">
  <defs><linearGradient id="g" x1="0" x2="1"><stop offset="0" stop-color="#05060a" stop-opacity="0.92"/><stop offset="0.65" stop-color="#05060a" stop-opacity="0.2"/></linearGradient></defs>
  <rect width="1200" height="630" fill="url(#g)"/>
  <text x="64" y="330" font-family="Georgia, 'Times New Roman', serif" font-size="104" fill="#eceef6">Cosmic Zoom</text>
  <text x="68" y="392" font-family="Consolas, 'Courier New', monospace" font-size="24" letter-spacing="5" fill="#ffb45c">10^13 m → 10^27 m</text>
  <text x="68" y="560" font-family="Arial, sans-serif" font-size="26" fill="#8a90a8">Gulir dari Tata Surya sampai alam semesta teramati</text>
</svg>`
await sharp('docs/concepts/world-2.webp').resize(1200, 630, { fit: 'cover', position: 'right' }).composite([{ input: Buffer.from(svg) }]).jpeg({ quality: 86 }).toFile('public/og.jpg')
console.log('public/og.jpg')
