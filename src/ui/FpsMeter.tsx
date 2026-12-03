import { useEffect, useRef } from 'react'
import { useCosmos } from '../store/useCosmos'

/** Penghitung FPS untuk uji perangkat: buka dengan `?fps`. Tidak dipasang tanpa parameter itu. */
export function FpsMeter() {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    let raf = 0, frames = 0, last = performance.now(), min = 999
    const tick = (t: number) => {
      frames++
      if (t - last >= 1000) {
        const fps = (frames * 1000) / (t - last)
        min = Math.min(min, fps)
        const s = useCosmos.getState()
        if (ref.current) ref.current.textContent = `${fps.toFixed(0)} fps · min ${min.toFixed(0)} · tier ${s.quality} · dunia ${s.world}`
        frames = 0
        last = t
      }
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [])
  return <div ref={ref} className="fps" aria-hidden="true" />
}
