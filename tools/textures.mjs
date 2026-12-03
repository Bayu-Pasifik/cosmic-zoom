// Mengubah tekstur mentah (data/raw) menjadi WebP ukuran target di public/textures.
// Usage: node tools/textures.mjs
import sharp from 'sharp'
import fs from 'node:fs'

const jobs = [
  // [sumber, tujuan, lebar, kualitas]
  ['8k_earth_daymap.jpg', 'earth-day', 4096, 88],
  ['8k_earth_nightmap.jpg', 'earth-night', 2048, 82],
  ['8k_earth_normal_map.tif', 'earth-normal', 4096, 90],
  ['8k_earth_specular_map.tif', 'earth-spec', 2048, 80],
  ['8k_moon.jpg', 'moon', 2048, 84],
  ['8k_sun.jpg', 'sun', 4096, 86],
  ['2k_mercury.jpg', 'mercury', 2048, 86],
  ['4k_venus_atmosphere.jpg', 'venus', 2048, 86],
  ['8k_mars.jpg', 'mars', 2048, 86],
  ['8k_jupiter.jpg', 'jupiter', 4096, 86],
  ['8k_saturn.jpg', 'saturn', 4096, 86],
  ['2k_uranus.jpg', 'uranus', 2048, 88],
  ['2k_neptune.jpg', 'neptune', 2048, 88],
]
for (const [src, name, w, q] of jobs) {
  const out = `public/textures/${name}.webp`
  await sharp(`data/raw/${src}`, { limitInputPixels: false }).resize({ width: w, withoutEnlargement: true }).webp({ quality: q }).toFile(out)
  console.log(name, (fs.statSync(out).size / 1024).toFixed(0) + ' KB')
}
// awan: tingkatkan kontras agar kabut tipis hilang dan hanya sistem awan yang tersisa
await sharp('data/raw/8k_earth_clouds.jpg', { limitInputPixels: false }).resize({ width: 2048 }).greyscale().linear(2.0, -0.55).webp({ quality: 55 }).toFile('public/textures/earth-clouds.webp')
// roughness Bumi = kebalikan specular (laut mengilap, daratan kasar)
await sharp('data/raw/8k_earth_specular_map.tif', { limitInputPixels: false }).resize({ width: 2048 }).greyscale().negate().webp({ quality: 82 }).toFile('public/textures/earth-rough.webp')
await sharp('data/raw/8k_saturn_ring_alpha.png').webp({ quality: 90, alphaQuality: 90 }).toFile('public/textures/saturn-ring.webp')
console.log('saturn-ring done')
