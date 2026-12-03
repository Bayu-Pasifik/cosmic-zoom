import { useRef } from 'react'
import { jumpTo } from '../lib/input'
import { worldStart } from '../lib/scale'
import { useFrameLoop } from './useDwell'

/** Teks hero di awal perjalanan, memudar saat kamera menjauh dari Bumi. */
export function Hero() {
  const ref = useRef<HTMLDivElement>(null)
  useFrameLoop((s) => {
    const l = s.loc
    const o = l.world === 0 && l.phase === 'dwell' ? Math.max(0, 1 - l.t / 0.14) : 0
    if (ref.current) {
      ref.current.style.opacity = o.toFixed(3)
      ref.current.style.pointerEvents = o > 0.5 ? 'auto' : 'none'
    }
  })
  return (
    <div ref={ref} className="hero">
      <h1 className="hero-title">Cosmic<br />Zoom</h1>
      <p className="hero-sub">Gulir untuk menjauh dari Bumi sampai tepi alam semesta teramati.</p>
      <button className="hero-cue" onClick={() => jumpTo(worldStart(1))}>
        <span>Mulai</span>
        <i />
      </button>
    </div>
  )
}
