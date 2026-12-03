# Kredit dan Lisensi

Ilustrasi artistik. Ukuran dan jarak disederhanakan untuk keperluan visual.

## Alat
- Blender (modeling dan pemanggangan aset) lewat MCP for Blender
- ComfyUI + Z-Image Turbo (aset pelengkap: awan, sprite galaksi, nebula, peta CMB)
- React Three Fiber, drei, postprocessing, three.js, zustand (MIT)

## Data dan tekstur
Diisi saat aset dipakai. Format: berkas, sumber, lisensi, tanggal unduh.

| Berkas | Sumber | Lisensi | Catatan |
|--------|--------|---------|---------|
| public/textures/earth-*.webp, moon, sun, mercury, venus, mars, jupiter, saturn, uranus, neptune, saturn-ring | Solar System Scope, https://www.solarsystemscope.com/textures/ (turunan data NASA) | CC BY 4.0, atribusi wajib: "Textures: Solar System Scope (CC BY 4.0), based on NASA data" | diunduh 2026-12-03, dikonversi ke WebP oleh tools/textures.mjs |
| public/data/stars.bin, stars-named.json | HYG Database v4.1, https://github.com/astronexus/HYG-Database (turunan Hipparcos, Yale Bright Star, Gliese) | CC BY-SA 4.0; turunan ini dibagikan dengan lisensi sama | diolah tools/build-stars.mjs; jarak dipetakan secara non-linear (ilustrasi) |

| public/data/milkyway.bin | dibuat sendiri (Blender, tools/blender/milkyway.py) | milik proyek | titik lengan spiral prosedural, bukan data survei |
| public/data/galaxies.bin, galaxies-named.json | tabel galaksi bernama (Local Group, Messier terpilih; fakta) + sebaran prosedural | fakta tidak berhak cipta | tools/build-galaxies.mjs; posisi bernama disederhanakan |
| public/data/cosmicweb.bin | dibuat sendiri, tools/build-web.mjs | milik proyek | jaring kosmik prosedural |
| public/textures/galaxies-atlas.webp, nebulae-atlas.webp | dihasilkan ComfyUI (Z-Image Turbo) | mengikuti syarat model Z-Image Turbo; periksa sebelum penggunaan komersial | prompt di docs/prompts.md |
| public/textures/cmb.webp | dibuat prosedural, tools/cmb.mjs | milik proyek | peta anisotropi ilustratif, bukan data Planck |
| public/models/*.glb | dibuat sendiri di Blender (tools/blender/) | milik proyek | bola satuan LOD, cincin, asteroid |
| public/fallback/world-*.webp, public/og.jpg | dihasilkan ComfyUI sebagai konsep seni | sama dengan atlas di atas | hanya untuk fallback statis dan pratinjau tautan |
| @fontsource/fraunces, inter-tight, jetbrains-mono | Fontsource | SIL OFL 1.1 | di-host sendiri |
| public/favicon.svg | dibuat sendiri | milik proyek | |

## Pemeriksaan fakta (teks di `src/lib/content.ts`)

Angka dicocokkan dengan rujukan umum NASA/ESA dan publikasi ilmiah. Pemeriksaan ini dilakukan dari pengetahuan atas sumber-sumber tersebut, bukan dengan membuka halaman sumbernya satu per satu; verifikasi ulang sebelum dipakai sebagai rujukan resmi.

| Pernyataan | Nilai di teks | Rujukan |
|-----------|---------------|---------|
| Massa Matahari dibanding Tata Surya | > 99% (sebenarnya ≈ 99,86%) | NASA Solar System Exploration, halaman Matahari |
| Cahaya Matahari ke Bumi | ≈ 8 menit 20 detik (499 s) | NASA; 1 AU / c |
| Cahaya Matahari ke Neptunus | > 4 jam (30 AU ≈ 4,2 jam) | 30 AU / c |
| Bintang terdekat | Proxima Centauri ≈ 4,2 tahun cahaya (4,24) | ESA / ESO |
| Kecepatan Voyager 1 | ≈ 17 km/s (≈ 16,9) | NASA JPL Voyager |
| Waktu ke bintang terdekat | "puluhan ribu tahun" (≈ 75.000 tahun pada 17 km/s) | hitungan sendiri |
| Jumlah bintang Bima Sakti | 100–400 miliar | NASA / ESA Gaia |
| Jarak Matahari ke pusat galaksi | ≈ 26.000 tahun cahaya (kisaran 26.000–27.000) | NASA; ESA Gaia |
| Periode orbit Matahari | ≈ 230 juta tahun (kisaran 225–250) | NASA |
| Laniakea | ≈ 100.000 galaksi, mengalir ke Great Attractor | Tully dkk., Nature, 2014 |
| Kecepatan Andromeda | ≈ 110 km/s mendekat; tabrakan dalam beberapa miliar tahun | NASA, rilis Hubble 2012 |
| Diameter alam semesta teramati | ≈ 93 miliar tahun cahaya | kosmologi standar (Planck 2018) |
| Pelepasan CMB | ≈ 380.000 tahun setelah Big Bang | ESA Planck |
| Jumlah galaksi | ratusan miliar sampai ≈ 2 triliun | Conselice dkk., 2016, hanya perkiraan |

Catatan: batas Tata Surya "≈ 100 AU" di kartu dunia 0 adalah pembulatan; heliopause berada di ≈ 120 AU (Voyager 1 melintasinya pada 2012 di ≈ 121 AU).
