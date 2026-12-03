import { useRef } from 'react'
import { CONTENT } from '../lib/content'
import { useCosmos } from '../store/useCosmos'
import { dwellOpacity, useFrameLoop } from './useDwell'

/** Kartu ringkas per dunia, bergantian kiri/kanan, muncul di tengah dwell. */
export function WorldPanel() {
  const world = useCosmos((s) => s.world)
  const ref = useRef<HTMLElement>(null)
  useFrameLoop((s) => {
    const el = ref.current
    if (!el) return
    const o = dwellOpacity(s)
    el.style.opacity = o.toFixed(3)
    el.style.transform = `translateY(${((1 - o) * 14).toFixed(1)}px)`
    el.style.pointerEvents = o > 0.6 ? 'auto' : 'none'
  })
  const c = CONTENT[world]
  const side = world % 2 === 0 ? 'right' : 'left'
  return (
    <aside ref={ref} className={`panel panel-${side}`} aria-hidden="true">
      <div className="panel-meta">{c.n} · {c.size}</div>
      <h2>{c.title}</h2>
      <p>{c.body}</p>
      <p className="panel-fact">{c.fact}</p>
      <p className="panel-q">{c.question}</p>
    </aside>
  )
}
