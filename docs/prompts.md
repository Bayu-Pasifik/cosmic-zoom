# Prompt ComfyUI

Model: Z-Image Turbo (`z_image_turbo_bf16.safetensors`) + `qwen_3_4b_fp8_mixed` (CLIP, type `lumina2`) + `ae.safetensors`.
Workflow: `comfy/workflows/zimage-txt2img.json` (disalin dari Portal Journey). Jalankan: `node comfy/run.mjs <prefix> <seed> <lebar> <tinggi> "<prompt>"`.
Setelan: 8 langkah, cfg 1, `res_multistep` / `simple`, shift 3. Tidak ada LoRA gaya; konsistensi lewat awalan.

## Awalan gaya

`photorealistic astronomy photograph, NASA and ESA telescope imagery style, deep black space, high dynamic range, natural colors, sharp detail, subtle film grain, not stylized, not illustration,`

## Rencana prompt (belum dijalankan)

| Prefix | Ukuran | Prompt (setelah awalan) |
|--------|--------|-------------------------|
Tekstur planet utama **tidak** dibuat dari prompt: dasarnya peta NASA domain publik (lihat PRD §8). Prompt di bawah hanya untuk pelengkap (awan, variasi, benda tanpa data).

| tex-clouds | 2048×1024 | equirectangular cloud layer map of an earth-like planet, white clouds on pure black background, realistic weather systems, no land |
| tex-ice-giant | 2048×1024 | equirectangular texture map of an ice giant, subtle pale blue banding, soft haze, photorealistic, flat lighting |
| tex-sun-detail | 2048×1024 | equirectangular texture map of the sun photosphere, realistic granulation, dark sunspots, flat emissive look |
| gal-spiral | 512×512 | a face-on spiral galaxy centered on pure black background, glowing yellow core, blue arms, dust lanes, nothing else |
| gal-elliptical | 512×512 | an elliptical galaxy centered on pure black background, smooth warm glow, no stars around |
| gal-irregular | 512×512 | an irregular dwarf galaxy centered on pure black background, clumpy blue star forming regions |
| neb-atlas | 1024×1024 | four separate soft nebula clouds in a 2x2 grid, each on pure black background, faint colors |
| cmb-map | 2048×1024 | cosmic microwave background anisotropy map, mottled warm orange and cool blue speckles, equirectangular |
| concept-w0..w4 | 1344×768 | concept art per world (lihat DESIGN §5) |

## Log

| Tanggal | Prefix | Seed | Ukuran | Prompt |
|---------|--------|------|--------|--------|
| 2026-12-03 | gal-spiral | 1–5 | 512×512 | a face-on spiral galaxy centered on pure black background, bright yellow core, blue spiral arms with dust lanes, nothing else in frame |
| 2026-12-03 | gal-ell | 1–4 | 512×512 | an elliptical galaxy centered on pure black background, smooth warm yellow glow fading outward, no other objects (hasil: spiral miring/lentikular; dipakai sebagai varian) |
| 2026-12-03 | gal-irr | 1–3 | 512×512 | an irregular dwarf galaxy centered on pure black background, clumpy blue star forming regions, no other objects |
| 2026-12-03 | neb | 1–4 | 512×512 | (emisi merah muda / reflektif biru / planetari teal-emas / debu gelap tepi oranye) centered on pure black background, faint, smooth edges fading to black, no stars |
| 2026-12-03 | cmb | 7 | 2048×1024 | **gagal**: model menggambar peta dunia. CMB dibuat prosedural di tools/cmb.mjs |
| 2026-12-03 | concept-w0..w4 | 3 | 1344×768 | konsep per dunia (rujukan, tidak dipakai langsung) |

Atlas: `tools/atlas.mjs` -> `public/textures/galaxies-atlas.webp` (4 kolom x 3 baris, 512 px/ubin; urutan spiral 0-4, elips 5-8, tak beraturan 9-11). Bintang latar di sudut ubin dibuang oleh mask radial di shader.

Catatan: model tidak menghasilkan alpha. Sprite dibuat di latar hitam murni dan dirender dengan additive blending.
