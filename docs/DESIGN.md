# Cosmic Zoom — Design

Dokumen desain visual, gerak, suara, UI, dan pipeline aset. Kebutuhan ada di `PRD.md`; daftar kerja di `TASKS.md`.

## 1. Arah Visual

**Kata kunci:** sinematik, hening, skala besar, gelap dengan satu aksen hangat per dunia, tipografi editorial.

**Beda dari Portal Journey:** tidak anime, tidak cel-shaded, **tidak low-poly**. Target fotorealistik: material PBR, normal/displacement map, atmosfer volumetrik, pencahayaan fisik (satu sumber cahaya Matahari, tanpa ambient palsu), tone mapping ACES/AgX, bloom halus, butiran film tipis. UI tetap tajam dan teknis agar terasa seperti instrumen ilmiah.

**Standar realisme:**
- Mesh hero tinggi-poli dengan LOD (lihat §8.1), bukan bentuk geometris sederhana.
- Tekstur 4K untuk benda yang pernah mengisi layar (Bumi, Matahari, Jupiter, Saturnus, Bulan), 2K untuk sisanya, dikompres KTX2.
- Atmosfer Bumi/Venus/Titan lewat shader scattering (Rayleigh + Mie), bukan bola transparan.
- Bayangan dan gerhana nyata: planet menutupi cahaya, cincin Saturnus menjatuhkan bayangan.
- Warna mengikuti rujukan foto NASA/ESA, bukan palet stilisasi.

**Dihindari:** nebula ungu-biru generik di semua tempat, font default, emoji, kartu bulat bayangan lembut, teks rata tengah semua, efek "bintang berkedip" berlebihan.

### Prinsip
1. Ruang kosong adalah bagian desain; objek langka dan bermakna.
2. Satu dunia = satu warna dominan + satu aksen.
3. Skala harus terbaca: selalu ada pembanding atau penanda "Anda di sini".
4. Gerak lambat dan berbobot; percepatan terasa saat melewati transisi.
5. Angka dan label mono di pinggir memberi kesan instrumen.

## 2. Palet Warna

### Global (UI)
| Token | Hex | Pakai untuk |
|-------|-----|-------------|
| `--bg` | `#05060A` | latar |
| `--surface` | `#0E1018` | panel |
| `--line` | `#262A3A` | garis tipis |
| `--text` | `#ECEEF6` | teks utama |
| `--muted` | `#8A90A8` | teks sekunder |
| `--accent` | `#FFB45C` | penanda "Anda di sini", fokus |

### Per Dunia
| # | Dunia | Dominan | Aksen | Fog/latar | Bloom |
|---|-------|---------|-------|-----------|-------|
| 0 | Tata Surya | `#06070D` | `#FFC46B` (Matahari) | `#05060A` | 0.7 |
| 1 | Antar Bintang | `#05070F` | `#8FB8FF` | `#04060C` | 0.5 |
| 2 | Bima Sakti | `#0A0710` | `#FFD9A0` (bulge) + `#7FA8FF` (lengan) | `#07050C` | 0.9 |
| 3 | Gugus Galaksi | `#070A10` | `#C8A0FF` | `#05070C` | 0.6 |
| 4 | Alam Semesta | `#0A0504` | `#FF7A45` (CMB) | `#070403` | 0.8 |

Kontras teks: `--text` di atas `--surface` opasitas 85% minimal 4.5:1 (dicek skrip seperti Portal Journey).

## 3. Tipografi

| Peran | Font (usulan) | Gaya |
|-------|---------------|------|
| Display | Fraunces atau Instrument Serif | huruf besar, kontras tinggi, kesan editorial |
| Body | Inter Tight | 16–18 px, line-height 1.55 |
| Mono / label | JetBrains Mono | 11–12 px kapital, tracking lebar, angka skala |

Skala: 12 / 14 / 18 / 28 / 56 / 120 px. Judul dunia 120 px dengan `clamp()`. Self-host woff2 subset latin (paket `@fontsource`), tanpa permintaan pihak ketiga.

## 4. Layout dan UI

- **Grid:** 12 kolom, margin 24 px mobile, 64 px desktop.
- **HUD skala (kiri bawah):** angka besar mono `10^13 m`, di bawahnya ekuivalen manusia ("sekitar 100 kali jarak Bumi–Matahari"), batang skala logaritmik kecil. Angka berubah mulus (interpolasi pada eksponen).
- **Progress rail (kanan):** 5 titik vertikal; titik aktif beraksen, bisa diklik untuk lompat. Tooltip nama dunia.
- **Title card dunia:** nomor besar (`02`), nama, satu kalimat; muncul 1,2 detik lalu menyusut ke kiri atas.
- **Panel dunia:** kartu lebar maks 420 px, bergantian kiri/kanan, garis penghubung tipis ke objek 3D yang dibahas.
- **Penanda "Anda di sini":** cincin tipis + label mono, mengikuti proyeksi 3D lokasi Matahari/Bumi/Local Group.
- **Label objek:** muncul saat hover/tap dan saat objek dekat pusat layar; teks mono kecil + garis.
- **Hero:** judul serif besar kiri bawah, Bumi di kanan, indikator scroll kanan bawah, hanya logo kecil dan tombol mute di atas.
- **CTA akhir:** tombol "Kembali ke Bumi" (scroll-jump), tombol bagikan.

## 5. Dunia dan Isi Visual

### 0 Tata Surya
- Matahari: bola emisif + korona (billboard additive), pencahayaan titik untuk planet.
- Planet: bola dengan tekstur ComfyUI/Blender; Saturnus dengan cincin (Blender, alpha dari tekstur radial).
- Orbit: garis tipis `--line`, bukan skala sejati (planet dibesarkan, ditandai "ilustrasi").
- Sabuk asteroid: instancing 3–5 rb batu bermesh detail (6 varian, displacement + normal map kawah) dengan LOD; yang jauh jadi `Points`.
- Kamera: mulai dekat Bumi, lalu menjauh sampai seluruh orbit terlihat.

### 1 Ruang Antar Bintang
- Heliosfer sebagai gelembung tipis transparan di sekitar Matahari yang mengecil.
- Bintang tetangga (HYG, radius ~20 ly) sebagai titik berwarna menurut indeks warna, label untuk 8 bintang bernama.
- Debu halus: partikel jarang dengan paralaks kuat untuk rasa kedalaman.

### 2 Bima Sakti
- Cakram spiral: ~120–200 rb titik dari Geometry Nodes Blender (lengan logaritmik, ketebalan cakram, bulge Gaussian), warna menurut jarak ke pusat.
- Lapisan debu gelap (sprite) di sepanjang lengan, awan nebula billboard (ComfyUI).
- Penanda "Anda di sini" di Lengan Orion; Awan Magellan sebagai gugus titik kecil.

### 3 Gugus Galaksi
- Galaksi sebagai sprite berorientasi acak: spiral, elips, tidak beraturan (ComfyUI, ~12 varian, atlas tekstur).
- Local Group (Bima Sakti, Andromeda, Triangulum + kerdil), Gugus Virgo sebagai kepadatan tinggi, filamen penghubung ke Laniakea.
- Panah aliran gerak menuju Great Attractor (opsional, garis tipis).

### 4 Alam Semesta Teramati
- Jaring kosmik: simpul + filamen dari noise Voronoi/filament prosedural, digambar sebagai `Points` + `LineSegments` tipis.
- Cangkang CMB: bola besar di sekeliling dengan peta anisotropi (ComfyUI, dilihat dari dalam), warna hangat aksen oranye.
- Penutup: kamera berhenti, titik "Anda di sini" nyaris tak terlihat.

## 6. Gerak

| Elemen | Durasi/Kurva | Catatan |
|--------|--------------|---------|
| Scroll → skala | damping 0,08–0,12 | `s = lerp` dengan inersia, tanpa lompatan |
| Transisi dunia | 1,4 detik, `easeInOutCubic` | kilatan putih-hangat 120 ms, kick chromatic aberration kecil |
| Title card | 1,2 detik tampil | masuk dari kiri 24 px + opasitas |
| Angka HUD | interpolasi pada eksponen | tidak melompat, tidak berkedip |
| Objek hover | 160 ms | cincin menyala |

`prefers-reduced-motion`: kamera tetap bergerak oleh scroll, tetapi kilatan, aberasi, dan parallax dimatikan; title card muncul tanpa gerak.

## 7. Suara

Seluruhnya sintetis (WebAudio), tanpa file. Aman dari lisensi, ringan.
- Drone dasar: dua osilator sine rendah + noise tersaring, frekuensi bergeser halus per dunia.
- Transisi: sapuan filter naik + denyut bass pendek.
- Interaksi: tik halus untuk hover dan klik rail.
- Mati secara bawaan; hidup setelah klik tombol suara. Volume master maks −18 dB.

## 8. Pipeline Aset

### 8.1 Blender (lewat MCP, `execute_blender_code`)
Skala 1 unit = 1 satuan lokal dunia (bukan meter). Ekspor GLB mentah ke `blender/export/` (tidak di-commit), lalu optimasi ke `public/models/`.

| Aset | Cara | Keluaran |
|------|------|----------|
| Matahari, planet | UV sphere + material emisif/prinsip BSDF, tekstur dari ComfyUI | `solar-bodies.glb` |
| Cincin Saturnus | disk dengan lubang, UV radial, alpha dari tekstur | di `solar-bodies.glb` |
| Batu asteroid | 6 varian: sphere subdivisi tinggi + displace noise + kawah, dipanggang ke normal map; LOD 3 tingkat | `asteroids.glb` (instancing di R3F) |
| Cakram Bima Sakti | Geometry Nodes: titik pada lengan spiral logaritmik + jitter + ketebalan; baca posisi lewat Python | `milkyway.bin` (Float32 xyz + warna) |
| Jaring kosmik (cadangan) | Geometry Nodes dengan Voronoi + filamen | `cosmicweb.bin` |
| Bentuk Matahari/Bumi hero | model detail untuk close-up hero | `hero-earth.glb` |

Aturan realisme:
- Material PBR penuh (albedo, normal, roughness, AO bila perlu); node rumit dipanggang ke tekstur sebelum ekspor.
- Planet hero: LOD0 ~250 rb segitiga (close-up hero), LOD1 ~60 rb, LOD2 ~8 rb; benda yang hanya terlihat jauh langsung LOD1–2.
- Relief nyata (gunung Bulan, kawah) lewat normal map 4K + displacement kecil di LOD0.
- Tekstur 4096×2048 untuk Bumi, Matahari, Jupiter, Saturnus, Bulan; 2048×1024 untuk lainnya; ditransfer sebagai KTX2 (Basis Universal).
- Kompresi geometri meshopt/Draco lewat `tools/optimize-glb.mjs`; LOD ditukar oleh `drei <Detailed>` berdasarkan jarak layar.
- Anggaran total GLB + tekstur: lihat PRD §6.

### 8.2 ComfyUI (Z-Image Turbo, workflow `comfy/workflows/zimage-txt2img.json`)
Model: `z_image_turbo_bf16` + `qwen_3_4b_fp8_mixed` + `ae`. Runner: `node comfy/run.mjs <prefix> <seed> <w> <h> "<prompt>"`. Tidak ada LoRA, jadi konsistensi lewat awalan prompt (lihat `prompts.md`).

| Aset | Ukuran | Catatan |
|------|--------|---------|
| Tekstur planet (Merkurius…Neptunus, Bulan) | 2048×1024 | prompt "equirectangular texture map", cek sambungan kiri-kanan, perbaiki dengan cermin/blend |
| Tekstur Matahari | 2048×1024 | granulasi + titik matahari |
| Sprite galaksi (spiral, elips, tak beraturan) | 512×512 | latar hitam murni; additive blending; mask radial di shader |
| Atlas nebula | 1024×1024 | 4 varian dalam satu atlas |
| Peta CMB | 2048×1024 | bintik anisotropi warna hangat-dingin, dipetakan ke bola |
| Konsep seni per dunia | 1344×768 | rujukan visual, tidak dipakai langsung |
| Gambar OG | 1200×630 | komposisi akhir + judul di tahap komposit |

Kelemahan yang diketahui: tidak ada alpha dan bukan equirect sejati (pelajaran Portal Journey, `MirroredRepeatWrapping`). Tekstur planet dijahit dengan cermin dan dihaluskan di sambungan; kutub diperbaiki dengan blend gradien.

### 8.3 Data
- `tools/build-stars.mjs`: HYG v3 → `stars.bin` (xyz parsec→unit, warna dari B−V, magnitudo) untuk radius 20 ly (~100 bintang) + 5000 bintang paling terang untuk latar.
- `tools/build-galaxies.mjs`: tabel galaksi bernama + prosedural.
- `tools/build-web.mjs`: noise Voronoi → simpul + filamen.
- Semua `.bin` ≤ 1 MB total, dimuat malas per dunia.

## 9. Sistem Render Teknis

- **`ScaleController`**: menyimpan `scrollProgress` → `worldIndex` + `t` (0–1 dalam transisi). Memberi `rootScale` tiap dunia: dunia aktif 1; dunia keluar `lerp(1 → 1e-3)`; dunia masuk `lerp(1e3 → 1)`.
- **`NestedWorld`**: grup akar dengan `scale` dan `visible`; hanya mount dunia aktif ± 1.
- **`PointCloud` shader**: ukuran titik berdasarkan jarak (atenuasi) + magnitudo, warna per titik, kedip halus berbasis waktu, mask bulat lembut.
- **`SpriteField` shader**: atlas, rotasi acak, additive, depthWrite mati.
- **`CameraRail`**: kurva per dunia, FOV adaptif portrait (diwarisi dari Portal Journey).
- **Tier kualitas**: tinggi/sedang/rendah mengatur jumlah titik, bloom, DPR (`PerformanceMonitor`).
- **Fallback**: halaman statis dengan gambar per dunia + teks (diwarisi).

## 10. Aksesibilitas

- Konten teks setara di DOM tersembunyi untuk pembaca layar (tiap dunia: nama, skala, fakta).
- Navigasi keyboard: panah/PageUp/PageDown berpindah dunia; Tab ke rail dan tombol suara.
- Kontras 4.5:1; HUD tidak bergantung pada warna saja.
- `prefers-reduced-motion` dihormati (bagian 6).

## 11. Kredit dan Kejujuran Ilmiah

- Tampilkan di halaman kredit: "Ilustrasi artistik. Ukuran dan jarak disederhanakan."
- Catat sumber data (HYG, dst.), versi, lisensi, dan alat (Blender, ComfyUI + Z-Image Turbo) di `credits.md`.
