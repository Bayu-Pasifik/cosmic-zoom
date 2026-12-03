import { useEffect, useRef } from 'react'
import { reducedMotion } from '../lib/motion'
import { scaleState } from '../lib/scale'

/** Kilatan hangat singkat di puncak transisi skala. Dimatikan bila pengguna meminta gerak dikurangi. */
export function TransitionFlash() {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    if (reducedMotion) return
    let raf = 0
    const tick = () => {
      const l = scaleState.loc
      const k = l.phase === 'trans' ? Math.pow(Math.max(0, Math.sin(Math.PI * l.u)), 8) : 0
      if (ref.current) ref.current.style.opacity = (k * 0.38).toFixed(3)
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [])
  return <div ref={ref} className="flash" aria-hidden="true" />
}
