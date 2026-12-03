import { useEffect, useRef } from 'react'
import { WORLDS } from '../lib/worlds'
import { input } from '../lib/input'
import { useCosmos } from '../store/useCosmos'

export const PAGES = WORLDS.length * 3

/** Layer scroll native di atas canvas. Hanya mengisi `input.scroll`; kamera meredamnya sendiri. */
export function ScrollLayer() {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const el = ref.current!
    input.el = el
    const onScroll = () => {
      const max = el.scrollHeight - el.clientHeight
      const next = max > 0 ? el.scrollTop / max : 0
      // gulir = kembali ke perjalanan: lepas fokus benda
      if (Math.abs(next - input.scroll) > 0.0015 && useCosmos.getState().focusId) useCosmos.getState().setFocus(null)
      input.scroll = next
    }
    // drag untuk orbit; ketukan singkat tanpa geser dianggap klik pada benda
    let down: { x: number; y: number; id: number; moved: boolean } | null = null
    let last = { x: 0, y: 0, t: 0 }
    const onDown = (e: PointerEvent) => {
      if (e.button !== 0) return
      down = { x: e.clientX, y: e.clientY, id: e.pointerId, moved: false }
      last = { x: e.clientX, y: e.clientY, t: performance.now() }
      input.velAz = input.velEl = 0
    }
    const onDrag = (e: PointerEvent) => {
      input.px = e.clientX
      input.py = e.clientY
      if (!down || e.pointerId !== down.id) return
      if (!down.moved && Math.hypot(e.clientX - down.x, e.clientY - down.y) > 6) {
        down.moved = true
        input.dragging = true
        try { el.setPointerCapture(e.pointerId) } catch { /* abaikan */ }
      }
      if (!down.moved) return
      const now = performance.now()
      const dt = Math.max(1, now - last.t) / 1000
      const dAz = -(e.clientX - last.x) * 0.005
      const dEl = (e.clientY - last.y) * 0.004
      input.dragAz += dAz
      input.dragEl = Math.max(-1.1, Math.min(1.1, input.dragEl + dEl))
      input.velAz = dAz / dt
      input.velEl = dEl / dt
      last = { x: e.clientX, y: e.clientY, t: now }
    }
    const onUp = (e: PointerEvent) => {
      if (!down || e.pointerId !== down.id) return
      const wasMoved = down.moved
      down = null
      input.dragging = false
      if (!wasMoved) input.tap?.(e.clientX, e.clientY)
      else if (performance.now() - last.t > 90) input.velAz = input.velEl = 0 // berhenti dulu sebelum lepas: tanpa inersia
    }
    const onMove = (e: PointerEvent) => {
      input.pointerX = (e.clientX / window.innerWidth) * 2 - 1
      input.pointerY = -((e.clientY / window.innerHeight) * 2 - 1)
    }
    el.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('pointermove', onMove)
    el.addEventListener('pointerdown', onDown)
    el.addEventListener('pointermove', onDrag)
    el.addEventListener('pointerup', onUp)
    el.addEventListener('pointercancel', onUp)
    onScroll()
    el.focus({ preventScroll: true })
    return () => {
      el.removeEventListener('scroll', onScroll)
      window.removeEventListener('pointermove', onMove)
      el.removeEventListener('pointerdown', onDown)
      el.removeEventListener('pointermove', onDrag)
      el.removeEventListener('pointerup', onUp)
      el.removeEventListener('pointercancel', onUp)
    }
  }, [])
  return (
    <div ref={ref} className="scroll-layer" tabIndex={0} role="region" aria-label="Gulir atau tekan panah untuk menjelajah, tombol 1 sampai 5 melompat antar dunia">
      <div style={{ height: `${PAGES * 100}vh` }} />
    </div>
  )
}
