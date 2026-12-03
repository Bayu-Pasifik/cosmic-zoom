# Cosmic Zoom — Product Requirements Document

Nama kerja: **Cosmic Zoom**. Pengalaman web 3D interaktif: pengguna menggulir (scroll) untuk "zoom out" dari Tata Surya sampai alam semesta teramati. Dokumen pendamping: `DESIGN.md` (visual, gerak, suara) dan `TASKS.md` (daftar kerja).

Status: draf 1, 2026-12-03. Penulis: proyek turunan dari Portal Journey (struktur teknis dipakai ulang, konsep berbeda).

## 1. Ringkasan

Satu halaman, satu perjalanan vertikal. Setiap tahap skala adalah satu "dunia". Kamera tidak benar-benar terbang sejauh miliaran tahun cahaya; tiap dunia dirender dalam ruang koordinatnya sendiri, lalu dunia sebelumnya mengecil menjadi satu titik di dunia berikutnya. Hasilnya terasa seperti "Powers of Ten" yang bisa dikendalikan dengan scroll.

## 2. Tujuan dan Non-Tujuan

### Tujuan
1. Memberi rasa skala: pengguna merasakan lompatan besaran, bukan hanya membaca angka.
2. Berjalan mulus di laptop menengah dan ponsel (target 60 fps desktop, 30 fps ponsel).
3. Akurat secara garis besar (urutan struktur, perbandingan ukuran, posisi relatif yang dikenal) tanpa mengklaim presisi ilmiah.
4. Hosting statis gratis (GitHub Pages), tanpa backend.
5. Menjadi portofolio teknis: pipeline Blender + ComfyUI + React Three Fiber terdokumentasi.

### Non-Tujuan
- Bukan simulator ilmiah atau planetarium berbasis efemeris.
- Bukan gim; tidak ada skor, misi, atau akun.
- Tidak ada mode VR/AR pada versi 1.
- Tidak ada konten multi-bahasa pada versi 1 (Indonesia saja; Inggris dipertimbangkan setelah rilis).

## 3. Pengguna dan Skenario

| Persona | Kebutuhan | Skenario utama |
|---------|-----------|----------------|
| Penonton umum | Pengalaman memukau, singkat | Buka tautan, scroll 3–5 menit, bagikan |
| Pelajar | Memahami urutan skala | Berhenti di tiap dunia, baca ringkasan, lihat angka skala |
| Perekrut / sesama developer | Menilai kemampuan teknis | Lihat performa, kode, dokumentasi pipeline |

## 4. Konsep Pengalaman

Skala (urutan dunia, dari dekat ke jauh):

| # | Dunia | Skala tampilan | Isi utama |
|---|-------|----------------|-----------|
| 0 | Tata Surya | ~100 AU (1,5 × 10^13 m) | Matahari, 8 planet, sabuk asteroid, orbit |
| 1 | Ruang Antar Bintang | ~20 tahun cahaya | Heliosfer, Gelembung Lokal, bintang tetangga (Alpha Centauri, Sirius, dst.) |
| 2 | Bima Sakti | ~100.000 tahun cahaya | Cakram spiral, bulge, posisi Matahari, awan Magellan |
| 3 | Gugus Galaksi | ~500 juta tahun cahaya | Local Group, Gugus Virgo, jaringan ke Laniakea |
| 4 | Alam Semesta Teramati | ~93 miliar tahun cahaya | Jaring kosmik (cosmic web), latar gelombang mikro kosmik (CMB) |

Catatan: "Ruang Antar Bintang" dan "Gugus Galaksi" masing-masing menggabungkan dua tingkat skala. Jika waktu cukup, dipecah menjadi dunia sendiri (lihat `TASKS.md` Fase 6).

### Mekanik inti: Nested Scale (skala bersarang)
- Setiap dunia punya ruang lokal sendiri (satuan ~1000 unit three.js) sehingga presisi float32 aman.
- Di dunia N+1 ada sebuah penanda lokasi dunia N (mis. Matahari di Bima Sakti).
- Saat transisi, akar dunia N diskalakan turun ke titik di penanda itu, sementara akar dunia N+1 diskalakan dari besar ke 1. Kamera relatif tetap.
- Transisi dibantu kilatan cahaya dan perubahan fog, mengikuti pola world-change di Portal Journey.

### Alur
1. **Loader**: memuat aset kecil dulu (Tata Surya), sisanya dimuat malas.
2. **Hero**: Bumi di depan, judul, ajakan scroll.
3. **Perjalanan**: scroll menggeser parameter skala `s = log10(meter)`; HUD menampilkan skala, contoh: "1,5 × 10^13 m · 100 AU".
4. **Panel dunia**: kartu ringkas per dunia (nama, ukuran, satu fakta, satu pertanyaan rasa ingin tahu).
5. **Penutup**: alam semesta teramati, lalu ajakan "kembali ke Bumi" (scroll-jump ke awal) dan tautan bagikan.

## 5. Kebutuhan Fungsional

| ID | Kebutuhan | Prioritas |
|----|-----------|-----------|
| F1 | Scroll mengendalikan skala dan kamera secara kontinu, bisa mundur (zoom in) | Wajib |
| F2 | Lima dunia dengan transisi nested scale tanpa lompatan visual | Wajib |
| F3 | HUD skala logaritmik + penunjuk posisi (progress rail) yang bisa diklik untuk lompat dunia | Wajib |
| F4 | Panel informasi per dunia, muncul/memudar mengikuti scroll | Wajib |
| F5 | Soundscape sintetis (WebAudio), tombol mute, mati secara bawaan hingga interaksi | Wajib |
| F6 | Tingkat kualitas adaptif (jumlah partikel, bloom, resolusi) berdasarkan FPS | Wajib |
| F7 | Fallback statis jika WebGL tidak tersedia, serta dukungan `prefers-reduced-motion` | Wajib |
| F8 | Objek yang bisa disorot (hover/tap): planet, bintang bernama, galaksi bernama, dengan label | Sebaiknya |
| F9 | Mode "bandingkan" (mis. Bumi vs Matahari vs Betelgeuse) sebagai interlude | Opsional |
| F10 | Gambar OG dan metadata berbagi | Wajib |

## 6. Kebutuhan Non-Fungsional

| Aspek | Target |
|-------|--------|
| Performa | 60 fps di laptop iGPU generasi terbaru; 30 fps ponsel kelas menengah |
| Ukuran muat awal | ≤ 3 MB sebelum loader selesai (Bumi LOD1 + tekstur 2K); total aset ≤ 60 MB, dimuat bertahap per dunia (tekstur 4K dan LOD0 menyusul di latar) |
| Kualitas visual | Fotorealistik: PBR, LOD, atmosfer shader, tekstur 4K KTX2 untuk benda hero |
| Titik data | ≤ 300 rb titik partikel total di tingkat kualitas tinggi, ≤ 80 rb di rendah |
| Aksesibilitas | Konten teks setara untuk pembaca layar, kontras ≥ 4.5:1, gerak dikurangi jika diminta |
| Kompatibilitas | Chrome, Edge, Firefox, Safari terbaru; Android dan iOS 16+ |
| Hosting | Situs statis, GitHub Pages, tanpa server |
| Lisensi aset | Semua aset boleh dipakai ulang secara bebas; sumber dan lisensi dicatat di `credits.md` |

## 7. Pendekatan Teknis (ringkas)

- **Stack:** Vite, React, TypeScript, React Three Fiber, drei, postprocessing, zustand. Sama dengan Portal Journey sehingga `CameraRail`, `useWorldTheme`, loader, audio, dan tier kualitas bisa disalin dan disesuaikan.
- **Skala besar tanpa GLB:** galaksi, bintang, dan jaring kosmik dirender sebagai `THREE.Points` dengan shader kustom (ukuran titik, warna, kedip) dan data biner terkompresi. GLB hanya untuk aset hero.
- **Presisi:** nested scale (bagian 4). Tidak ada koordinat di atas ~10^4 unit di dalam satu dunia.
- **Pipeline data:** skrip Node/Python di `tools/` mengubah katalog publik menjadi `.bin` (Float32 posisi + warna), dengan fallback prosedural jika katalog tak dipakai.
- **Blender (lewat MCP):** modeling aset hero, pembuatan sebaran titik dengan Geometry Nodes (cakram spiral Bima Sakti), ekspor GLB lalu optimasi (`tools/optimize-glb.mjs`).
- **ComfyUI (Z-Image Turbo):** tekstur planet, sprite galaksi dan nebula, peta CMB, konsep seni per dunia, gambar OG. Model tidak menghasilkan alpha, jadi sprite dibuat di latar hitam dan dirender dengan additive blending.

Rincian ada di `DESIGN.md` §8 dan `TASKS.md`.

## 8. Sumber Data dan Aset

| Kebutuhan | Sumber utama | Lisensi / catatan |
|-----------|--------------|-------------------|
| Bintang terdekat | Katalog HYG v3 (derivasi Hipparcos/Yale/Gliese) | CC BY-SA; wajib atribusi, cek syarat sebelum pakai langsung |
| Galaksi terdekat | Daftar Messier + Local Group (data publik) | Fakta, bebas |
| Struktur skala besar | 2MRS atau data jaring kosmik publik; fallback prosedural (noise Voronoi/filament) | Cek lisensi; fallback tidak berisiko |
| Tekstur planet | Tekstur Solar System Scope (CC BY 4.0, turunan data NASA: Blue Marble, LROC, Viking, Cassini, dst.) sebagai dasar fotorealistik; ComfyUI untuk pelengkap (awan, variasi, bagian tanpa data) | Periksa halaman lisensi tiap berkas; catat di `credits.md`. Hindari tekstur pihak ketiga berlisensi tak jelas |
| Fakta teks | NASA / ESA, ditulis ulang dengan kata sendiri | Tidak menyalin kalimat |

## 9. Metrik Keberhasilan

- FPS rata-rata ≥ target pada 3 perangkat uji (laptop iGPU, laptop dGPU, ponsel Android).
- Lighthouse performa ≥ 80 (desktop), aksesibilitas ≥ 95.
- Tidak ada galat konsol pada alur lengkap (diuji Playwright).
- ≥ 60% pengunjung uji internal mencapai dunia terakhir.

## 10. Risiko dan Mitigasi

| Risiko | Dampak | Mitigasi |
|--------|--------|----------|
| Lompatan skala membingungkan | Pengguna hilang arah | HUD skala, penanda "Anda di sini", transisi dengan titik acuan |
| Presisi float / jitter | Visual bergetar | Nested scale, tiap dunia ≤ 10^4 unit |
| Performa ponsel | Patah-patah | Tier kualitas: LOD dipaksa lebih rendah, tekstur 2K, partikel berkurang, bloom dimatikan |
| Realisme menaikkan ukuran aset | Muat lambat | LOD, KTX2, muat bertahap, tekstur 4K hanya untuk benda yang pernah memenuhi layar |
| Tekstur ComfyUI kurang realistis untuk planet nyata | Terlihat palsu | Gunakan tekstur NASA domain publik (Blue Marble, LRO, dsb.) sebagai dasar; ComfyUI hanya untuk bagian yang tidak punya data (awan, sprite galaksi, nebula) |
| Klaim ilmiah salah | Reputasi | Frasa "ilustrasi, bukan skala penuh" di kredit; periksa angka terhadap NASA/ESA |
| Lisensi data | Masalah hukum | Catat sumber, utamakan data prosedural dan tekstur buatan sendiri |
| Sprite ComfyUI tanpa alpha | Tepi kotak terlihat | Latar hitam murni + additive blending + mask radial di shader |
| Ruang lingkup melebar | Tidak selesai | MVP 5 dunia, fitur F9 dan dunia tambahan setelah rilis |

## 11. Keputusan

1. **Nama:** `cosmic-zoom` (final untuk MVP; repo `Bayu-Pasifik/cosmic-zoom`).
2. **Gaya visual:** fotorealistik, bukan low-poly atau stilisasi (lihat `DESIGN.md` §1).
3. **Data:** campuran. Bintang terdekat dan galaksi bernama memakai data nyata (HYG v3, tabel Messier/Local Group; atribusi di `credits.md`). Jaring kosmik dan bintang latar prosedural.
4. **Narasi:** kartu ringkas per dunia, tanpa narasi suara.
5. **Jumlah dunia:** 5 untuk MVP; pemecahan jadi 6-7 tahap di Fase 8.

## 12. Tonggak

| Tonggak | Isi | Estimasi |
|---------|-----|----------|
| M0 | Prototipe presisi: Tata Surya ↔ Bima Sakti dengan nested scale | 1 minggu |
| M1 | 5 dunia kasar (placeholder), transisi lengkap | 2 minggu |
| M2 | Aset hero (Blender + ComfyUI), data nyata terpasang | 2 minggu |
| M3 | UI, audio, kualitas adaptif, aksesibilitas | 1 minggu |
| M4 | Uji, optimasi, deploy GitHub Pages | 1 minggu |
