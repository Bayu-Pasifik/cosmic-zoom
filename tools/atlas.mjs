// Menyusun sprite ComfyUI (latar hitam) menjadi atlas grid. Usage: node tools/atlas.mjs <out.webp> <cols> <tile> <file1> <file2> ...
import sharp from 'sharp'
const [out, colsS, tileS, ...files] = process.argv.slice(2)
const cols = Number(colsS), tile = Number(tileS), rows = Math.ceil(files.length / cols)
const tiles = await Promise.all(files.map((f) => sharp(f).resize(tile, tile).removeAlpha().toBuffer()))
await sharp({ create: { width: cols * tile, height: rows * tile, channels: 3, background: '#000' } })
  .composite(tiles.map((input, i) => ({ input, left: (i % cols) * tile, top: Math.floor(i / cols) * tile })))
  .webp({ quality: 88 })
  .toFile(out)
console.log(out, `${cols}x${rows} tile ${tile}`)
