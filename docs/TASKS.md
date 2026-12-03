# Cosmic Zoom — Tasks

Legenda: `[ ]` belum, `[~]` berjalan, `[x]` selesai, `[-]` ditunda/dibatalkan. Estimasi dalam jam kerja efektif.
Item **(blokir)** menunggu keputusan di `PRD.md` §11.

## Fase 0 — Persiapan

- [x] T0.1 Putuskan nama final, gaya visual, data nyata vs prosedural (PRD §11) — 1 jam **(blokir)**
- [x] T0.2 Verifikasi Blender MCP (Blender 5.3.0 terhubung; addon protokol 16 vs 17 hanya peringatan) — 0,5 jam
- [x] T0.3 Verifikasi ComfyUI + Z-Image Turbo hidup, salin `comfy/run.mjs` dan workflow dari Portal Journey — 1 jam
- [x] T0.4 Scaffold Vite + React + TS + R3F + drei + postprocessing + zustand; salin `ScrollLayer`, loader, audio, tier kualitas dari Portal Journey — 2 jam
- [x] T0.5 Init git, `.gitignore` (termasuk `blender/export/`), repo GitHub, workflow GitHub Pages — 1 jam
- [x] T0.6 Tulis `credits.md` dan `prompts.md` awal — 0,5 jam

## Fase 1 — Prototipe Presisi (M0)

- [x] T1.1 `ScaleController`: scroll → `worldIndex` + `t`, `rootScale` per dunia — 3 jam
- [x] T1.2 `NestedWorld`: akar dengan skala, hanya mount dunia aktif ± 1 — 2 jam
- [x] T1.3 Dunia 0 placeholder (bola Matahari + 3 planet) dan Dunia 2 placeholder (cakram titik acak) — 3 jam
- [x] T1.4 Transisi Tata Surya → Bima Sakti: dunia 0 mengecil ke penanda Matahari di dunia 2; uji tanpa jitter — 4 jam
- [x] T1.5 Zoom out dan zoom in (scroll mundur) konsisten, tanpa lompatan — 2 jam
- [x] T1.6 HUD skala sederhana (angka eksponen interpolasi) — 2 jam

**Selesai bila:** scroll maju-mundur melewati transisi tanpa getar atau lompatan; kamera tidak pernah jauh dari origin lokal.

## Fase 2 — Kerangka Lima Dunia (M1)

- [x] T2.1 Dunia 1 placeholder: titik bintang tetangga + heliosfer — 3 jam
- [x] T2.2 Dunia 3 placeholder: sprite kotak acak sebagai galaksi — 3 jam
- [x] T2.3 Dunia 4 placeholder: titik + garis acak, bola CMB warna datar — 3 jam
- [x] T2.4 Transisi 0→1→2→3→4 lengkap, penanda lokasi tiap dunia — 6 jam
- [x] T2.5 Zustand store: dunia aktif, progress, audio, kualitas — 1 jam
- [x] T2.6 `useWorldTheme`: lerp fog, latar, bloom per dunia — 2 jam
- [x] T2.7 Uji Playwright: pemetaan scroll → dunia, tanpa galat konsol — 2 jam

**Selesai bila:** lima dunia placeholder dapat dilalui dari awal sampai akhir dan sebaliknya.

## Fase 3 — Aset: Blender

- [x] T3.1 Skrip `tools/blender/solar_bodies.py`: Matahari, 8 planet, Bulan, cincin Saturnus (UV dan material) — 4 jam
- [x] T3.2 Skrip `tools/blender/asteroids.py`: 6 varian batu bermesh detail (subdivisi tinggi + displace + kawah), bake normal map, LOD 3 tingkat — 4 jam
- [x] T3.2b LOD planet: LOD0 ~250 rb, LOD1 ~60 rb, LOD2 ~8 rb (Decimate/remesh), bake relief ke normal map 4K — 3 jam
- [x] T3.2c Atmosfer: shader scattering Rayleigh + Mie untuk Bumi, Venus, Titan; uji terhadap foto rujukan — 4 jam
- [x] T3.3 Skrip `tools/blender/milkyway.py`: Geometry Nodes titik lengan spiral + bulge + ketebalan; ekspor posisi dan warna ke `.bin` lewat Python — 5 jam
- [-] T3.4 Skrip `tools/blender/cosmicweb.py` (cadangan) — dibatalkan: jaring kosmik dibuat prosedural di Node (T5.3), kualitasnya cukup
- [x] T3.5 Model `hero-earth.glb` detail untuk hero (laut, awan, atmosfer rim) — 3 jam
- [x] T3.6 Ekspor GLB mentah ke `blender/export/`, optimasi `tools/optimize-glb.mjs` ke `public/models/` — 1 jam
- [x] T3.7 Verifikasi tampilan di `look` (Blender) dan di browser — 1 jam

## Fase 4 — Aset: ComfyUI

- [x] T4.1 Tulis awalan gaya dan prompt di `docs/prompts.md` — 1 jam
- [x] T4.2 Tekstur planet: kumpulkan peta NASA domain publik 4K (Bumi, Bulan, Mars, Jupiter, Saturnus, Matahari) + 2K sisanya; ComfyUI hanya untuk awan, variasi, dan benda tanpa data; jahit kiri-kanan dan kutub — 6 jam
- [x] T4.3 Sprite galaksi (spiral, elips, tak beraturan) 512×512, latar hitam, ~12 varian terpilih — 3 jam
- [x] T4.4 Atlas nebula 1024×1024 (4 varian) — 1,5 jam
- [x] T4.5 Peta CMB 2048×1024 — 1 jam
- [x] T4.6 Konsep seni per dunia 1344×768 sebagai rujukan — 2 jam
- [x] T4.7 Pasca-proses: normal Bulan/Mars/Merkurius (tools/relief.mjs), roughness Bumi, WebP. KTX2 ditunda: `toktx` tidak terpasang; WebP dipakai (dievaluasi lagi di T7.3)
- [x] T4.8 Gambar OG 1200×630 — 1 jam

## Fase 5 — Data dan Dunia Nyata (M2)

- [x] T5.1 Unduh HYG v3, tulis `tools/build-stars.mjs` → `stars.bin` (radius 20 ly + 5000 terang) — 3 jam **(blokir: cek lisensi dan keputusan data)**
- [x] T5.2 Tabel galaksi bernama (Local Group, Messier terpilih) dan `tools/build-galaxies.mjs` — 3 jam
- [x] T5.3 `tools/build-web.mjs`: simpul + filamen jaring kosmik prosedural — 3 jam
- [x] T5.4 Shader `PointCloud` (atenuasi, magnitudo, warna, kedip) — 4 jam
- [x] T5.5 Shader `SpriteField` (atlas, additive, mask radial) — 3 jam
- [x] T5.6 Pasang dunia 0: planet GLB dengan `<Detailed>` LOD, atmosfer, bayangan cincin dan gerhana, orbit, sabuk asteroid, Matahari + korona — 8 jam
- [x] T5.7 Pasang dunia 1: bintang tetangga, label bintang bernama, heliosfer — 4 jam
- [x] T5.8 Pasang dunia 2: cakram Bima Sakti, debu, nebula, penanda "Anda di sini", Awan Magellan — 6 jam
- [x] T5.9 Pasang dunia 3: galaksi sprite, Local Group, Virgo, filamen — 5 jam
- [x] T5.10 Pasang dunia 4: jaring kosmik, cangkang CMB — 4 jam
- [x] T5.11 Bloom, grading, butiran film, kilatan transisi, aberasi kromatik — 3 jam

## Fase 6 — UI, Audio, Aksesibilitas (M3)

- [x] T6.1 Muat font self-host (Fraunces/Instrument Serif, Inter Tight, JetBrains Mono) — 1 jam
- [x] T6.2 HUD skala lengkap: angka, ekuivalen manusia, batang logaritmik — 3 jam
- [x] T6.3 Progress rail klik-lompat, scroll-jump helper — 2 jam
- [x] T6.4 Title card dunia dan panel dunia dengan garis penghubung — 4 jam
- [x] T6.5 Penanda "Anda di sini" terproyeksi 3D — 3 jam
- [x] T6.6 Label objek bernama (Matahari, planet, bintang, galaksi, gugus) yang muncul pada rentang jarak kamera; hover/tap tidak dipakai karena layer scroll menutup kanvas
- [x] T6.7 Soundscape WebAudio per dunia, tombol suara — 3 jam
- [x] T6.8 Loader, ready flag, preload bertahap per dunia — 2 jam
- [x] T6.9 Tier kualitas adaptif, `prefers-reduced-motion`, fallback statis, error boundary — 3 jam
- [x] T6.10 Konten pembaca layar, navigasi keyboard, cek kontras — 2 jam
- [x] T6.11 Teks fakta lima dunia, diperiksa terhadap NASA/ESA — 3 jam

## Fase 7 — Uji, Optimasi, Rilis (M4)

- [x] T7.1 Uji Playwright alur penuh (desktop, portrait, reduced-motion, tanpa WebGL) — 3 jam
- [~] T7.2 Uji FPS di 3 perangkat; atur jumlah titik dan tier — alat siap: buka situs dengan `?fps` (FPS, minimum, tier). Pengukuran di perangkat nyata belum dilakukan; headless SwiftShader tidak mewakili GPU
- [x] T7.3 Audit bundle: muat awal 1,85 MB (target ≤ 2 MB; sebelumnya 7,96), total perjalanan ≈ 12 MB (≤ 60 MB). GLB dipecah core 0,35 MB + LOD0 0,95 MB (tools/split-solar.mjs), Matahari dan awan Bumi dimuat setelah ready, dunia 1-4 lazy. Normal Bulan tetap WebP 2K (0,66 MB), KTX2 tidak perlu
- [~] T7.4 Lighthouse (performa ≥ 80, aksesibilitas ≥ 95) — aksesibilitas 100, praktik terbaik 100, SEO 100 tercapai. Performa 63 (seluler) dan 70 (desktop) hanya terukur dengan WebGL perangkat lunak SwiftShader di headless (TBT 1,6–6,8 dtk dari rendering CPU); FCP/LCP 0,2–0,8 dtk, CLS 0,01. Perlu diukur ulang di perangkat dengan GPU nyata
- [x] T7.5 SEO, Open Graph, kartu Twitter, noscript, favicon SVG, robots.txt, canonical — Lighthouse SEO 100
- [x] T7.6 README, `credits.md` final, catatan lisensi data — 1,5 jam
- [x] T7.7 Deploy GitHub Pages, verifikasi situs langsung — 1 jam
- [x] T7.8 Uji Firefox dan WebKit (build Playwright, bukan Safari asli di macOS/iOS) pada situs langsung: 3D tampil, loader selesai, rail melompat, tanpa galat halaman (tools/e2e/browsers.mjs). Kendala Firefox via 127.0.0.1 tidak diuji; Safari iOS sungguhan belum

## Fase 8 — Pasca-MVP (opsional)

- [ ] T8.1 Pecah menjadi 7 dunia: Bumi–Bulan, Antar Bintang, Laniakea terpisah — 10 jam
- [ ] T8.2 Mode bandingkan (Bumi, Matahari, Betelgeuse, dst.) — 6 jam
- [ ] T8.3 Versi bahasa Inggris — 4 jam
- [ ] T8.4 Penjelajahan bebas (orbit bebas) di tiap dunia — 8 jam

## Ringkasan Estimasi

| Fase | Jam |
|------|-----|
| 0 Persiapan | ±6 |
| 1 Prototipe presisi | ±16 |
| 2 Kerangka lima dunia | ±20 |
| 3 Blender | ±28 |
| 4 ComfyUI | ±18,5 |
| 5 Data dan dunia nyata | ±46 |
| 6 UI, audio, aksesibilitas | ±29 |
| 7 Uji dan rilis | ±16,5 |
| **Total MVP** | **±180** |

## Urutan Kerja yang Disarankan

1. Fase 0 → Fase 1 (buktikan nested scale dulu; jika gagal, rancang ulang sebelum aset dibuat).
2. Fase 2 (kerangka) paralel dengan Fase 4.1–4.3 (prompt dan sprite awal).
3. Fase 3 dan 4 selesai sebelum Fase 5 (aset siap sebelum dipasang).
4. Fase 6 dan 7 menutup.

## Risiko Eksekusi

- Fase 1 adalah gerbang: jika nested scale terasa buruk, alternatif adalah logaritmik murni dengan satu kamera dan `logarithmicDepthBuffer`.
- Sprite ComfyUI tanpa alpha: selesaikan T4.3 lebih awal, uji additive blending di T2.2.
- Data HYG berlisensi CC BY-SA: putuskan di T0.1 sebelum T5.1.
