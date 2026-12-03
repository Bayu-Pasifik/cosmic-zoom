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

Rencana sumber: katalog HYG v3 (CC BY-SA, atribusi wajib); tekstur planet Solar System Scope (CC BY 4.0, turunan NASA); tabel Messier/Local Group (fakta).
