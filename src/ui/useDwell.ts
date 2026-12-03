import { useEffect } from 'react'
import { scaleState } from '../lib/scale'

/** Memanggil cb setiap frame dengan state skala terbaru, tanpa re-render React. */
export function useFrameLoop(cb: (s: typeof scaleState) => void) {
  useEffect(() => {
    let raf = 0
    const tick = () => {
      cb(scaleState)
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])
}

/** Opasitas panel: muncul saat dwell berada di [a,b] dan memudar di akhir dwell. */
export function dwellOpacity(s: typeof scaleState, a = 0.18, b = 0.3, c = 0.82, d = 0.95): number {
  const l = s.loc
  if (l.phase !== 'dwell') return 0
  const sm = (lo: number, hi: number, x: number) => {
    const t = Math.min(1, Math.max(0, (x - lo) / (hi - lo)))
    return t * t * (3 - 2 * t)
  }
  return sm(a, b, l.t) * (1 - sm(c, d, l.t))
}
