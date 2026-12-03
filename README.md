# Cosmic Zoom

Perjalanan 3D satu gulir dari Bumi sampai tepi alam semesta teramati: Tata Surya, ruang antar bintang, Bima Sakti, gugus galaksi, dan jaring kosmik. Skala bertambah 27 orde besaran. Ilustrasi artistik; ukuran dan jarak disederhanakan agar terlihat.

Situs: https://bayu-pasifik.github.io/cosmic-zoom/

## Cara kerja

Setiap dunia memiliki skala sendiri. Saat transisi, dunia lama mengecil ke satu titik penanda di dunia berikutnya (faktor 100 per langkah), jadi kamera tidak pernah jauh dari origin dan presisi float tetap aman. Penjelasan lengkap ada di `docs/DESIGN.md`.

- React, TypeScript, Vite, React Three Fiber, drei, postprocessing, zustand
- Planet: model Blender (3 LOD) + tekstur PBR; atmosfer Rayleigh/Mie dengan shader sendiri
- Bima Sakti, gugus, dan jaring kosmik: data titik biner (`public/data/*.bin`) dengan shader titik dan sprite sendiri
- Audio: sintetis lewat WebAudio, tanpa berkas suara

## Menjalankan

```bash
npm install
npm run dev          # http://localhost:5173
npm run build        # hasil di dist/
```

Gulir atau tombol panah untuk bergerak; tombol angka 1 sampai 5 melompat antar dunia. Tambahkan `?fps` pada URL untuk penghitung FPS.

## Uji

Butuh dev server berjalan di port 5190 (`npm run dev -- --port 5190`):

```bash
npm run e2e          # worlds, rail, keyboard, portrait, reduced-motion, tanpa WebGL
node tools/e2e/payload.mjs http://localhost:5191/   # ukuran muat awal (pakai `vite preview --port 5191`)
```

## Membuat ulang aset

Aset mentah (`data/raw/`, `blender/export/`, `comfy/output/`) tidak ikut git. Skrip ada di `tools/` (Node), `tools/blender/` (Python untuk Blender) dan `comfy/` (ComfyUI). Prompt dan seed dicatat di `docs/prompts.md`.

## Dokumen

`docs/PRD.md`, `docs/DESIGN.md`, `docs/TASKS.md` (daftar kerja dengan centang), `docs/credits.md` (lisensi dan pemeriksaan fakta).

## Lisensi

Lisensi kode belum ditetapkan oleh pemilik repo. Aset pihak ketiga punya syarat sendiri dan wajib diberi atribusi; lihat `docs/credits.md`.
