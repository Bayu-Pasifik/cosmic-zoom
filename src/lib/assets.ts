/** Jalur aset statis yang sadar `base` Vite (GitHub Pages memakai subfolder). */
export const asset = (p: string) => `${import.meta.env.BASE_URL}${p.replace(/^\//, '')}`
export const TEX = (name: string) => asset(`textures/${name}.webp`)
export const MODEL = (name: string) => asset(`models/${name}.glb`)
