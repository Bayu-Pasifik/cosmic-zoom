import { useRef, useState } from 'react'
import { jumpTo } from '../lib/input'
import { useFrameLoop } from './useDwell'

/** Ajakan di akhir perjalanan: kembali ke Bumi atau bagikan. */
export function EndCta() {
  const ref = useRef<HTMLDivElement>(null)
  const [copied, setCopied] = useState(false)
  useFrameLoop((s) => {
    const l = s.loc
    const o = l.world === 4 && l.phase === 'dwell' ? Math.min(1, Math.max(0, (l.t - 0.72) / 0.2)) : 0
    if (ref.current) {
      ref.current.style.opacity = o.toFixed(3)
      ref.current.style.pointerEvents = o > 0.6 ? 'auto' : 'none'
    }
  })
  const share = async () => {
    const data = { title: 'Cosmic Zoom', text: 'Dari Tata Surya ke alam semesta teramati', url: location.href }
    if (navigator.share) {
      try { await navigator.share(data) } catch { /* dibatalkan */ }
    } else {
      await navigator.clipboard?.writeText(location.href)
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    }
  }
  return (
    <div ref={ref} className="end-cta">
      <button className="cta-main" onClick={() => jumpTo(0)}>Kembali ke Bumi</button>
      <button className="cta-ghost" onClick={share}>{copied ? 'Tautan disalin' : 'Bagikan'}</button>
    </div>
  )
}
