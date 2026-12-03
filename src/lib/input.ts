// Input bersama di luar React: dibaca setiap frame oleh kamera.
export const input = {
  scroll: 0, // target 0..1 dari layer scroll
  pointerX: 0, // -1..1
  pointerY: 0,
  el: null as HTMLElement | null,
  // drag orbit: offset sudut tambahan di atas orbit otomatis (rad), plus kecepatan untuk inersia
  dragAz: 0,
  dragEl: 0,
  velAz: 0,
  velEl: 0,
  dragging: false,
  // posisi kursor dalam piksel layar (dipakai hover/klik)
  px: -1,
  py: -1,
  // bobot fokus kamera 0..1 (naik saat terbang ke benda terpilih)
  focusW: 0,
  // dipanggil ScrollLayer saat ketukan/klik (bukan drag)
  tap: null as ((x: number, y: number) => void) | null,
}

/** Gulir halus ke progres tertentu (0..1). */
export function jumpTo(p: number) {
  const el = input.el
  if (!el) return
  const max = el.scrollHeight - el.clientHeight
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  el.scrollTo({ top: p * max, behavior: reduce ? 'auto' : 'smooth' })
}
