import { WORLDS } from '../lib/worlds'
import { jumpTo } from '../lib/input'
import { tick } from '../lib/audio'
import { worldStart } from '../lib/scale'
import { useCosmos } from '../store/useCosmos'

/** Rel progres di kanan: satu titik per dunia, klik untuk melompat dengan gulir halus. */
export function ProgressRail() {
  const world = useCosmos((s) => s.world)
  const progress = useCosmos((s) => s.progress)
  return (
    <nav className="rail" aria-label="Dunia">
      <div className="rail-line"><i style={{ transform: `scaleY(${progress})` }} /></div>
      {WORLDS.map((w, i) => (
        <button key={w.id} className={`rail-dot ${i === world ? 'on' : ''}`} onClick={() => { tick(); jumpTo(worldStart(i)) }} aria-label={`Ke ${w.name}`} aria-current={i === world ? 'true' : undefined}>
          <span className="rail-n">{String(i).padStart(2, '0')}</span>
          <span className="rail-name">{w.name}</span>
        </button>
      ))}
    </nav>
  )
}
