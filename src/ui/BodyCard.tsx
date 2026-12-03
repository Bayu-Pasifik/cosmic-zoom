import { useEffect, useRef } from 'react'
import { bodyById } from '../lib/bodies'
import { useCosmos } from '../store/useCosmos'

/** Label kecil yang mengikuti kursor saat melayang di atas benda langit. */
export function HoverLabel() {
  const id = useCosmos((s) => s.hoverId)
  const focus = useCosmos((s) => s.focusId)
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const move = (e: PointerEvent) => {
      if (ref.current) ref.current.style.transform = `translate(${e.clientX + 16}px, ${e.clientY + 14}px)`
    }
    window.addEventListener('pointermove', move)
    return () => window.removeEventListener('pointermove', move)
  }, [])
  const b = bodyById(id)
  return (
    <div ref={ref} className="hover-label" style={{ opacity: b && id !== focus ? 1 : 0 }} aria-hidden="true">
      {b && <><b>{b.name}</b><i>klik untuk mendekat</i></>}
    </div>
  )
}

/** Kartu fakta benda terpilih; kamera sedang terbang ke benda itu. Esc, tombol Kembali, atau gulir untuk melepas. */
export function BodyCard() {
  const id = useCosmos((s) => s.focusId)
  const setFocus = useCosmos((s) => s.setFocus)
  const b = bodyById(id)
  useEffect(() => {
    document.body.classList.toggle('focus-on', !!id)
    return () => document.body.classList.remove('focus-on')
  }, [id])
  if (!b) return null
  return (
    <aside className="body-card" role="dialog" aria-label={b.name}>
      <div className="panel-meta">{b.sub}</div>
      <h2>{b.name}</h2>
      <p>{b.fact}</p>
      <button className="cta-ghost" style={{ height: 36 }} onClick={() => setFocus(null)}>Kembali · Esc</button>
    </aside>
  )
}
