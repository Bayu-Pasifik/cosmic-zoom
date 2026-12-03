import { useEffect, useRef } from 'react'
import { scaleState } from '../lib/scale'
import { WORLDS } from '../lib/worlds'

const MIN = 7
const MAX = 27.5

const ANCHORS: [number, string][] = [
  [7, 'sekitar selebar Bumi'],
  [9, 'sekitar 7 kali lebar Matahari'],
  [11, 'sekitar satu jarak Bumi–Matahari'],
  [12.5, 'sekitar 20 kali jarak Bumi–Matahari'],
  [13.5, 'sekitar 200 kali jarak Bumi–Matahari'],
  [15, 'sekitar 0,1 tahun cahaya'],
  [16, 'sekitar 1 tahun cahaya'],
  [17, 'sekitar 10 tahun cahaya'],
  [19, 'sekitar 1.000 tahun cahaya'],
  [20.5, 'sekitar 30.000 tahun cahaya'],
  [21, 'sekitar 100.000 tahun cahaya, selebar Bima Sakti'],
  [22, 'sekitar 1 juta tahun cahaya'],
  [23.5, 'sekitar 30 juta tahun cahaya'],
  [24.5, 'sekitar 300 juta tahun cahaya'],
  [25.5, 'sekitar 3 miliar tahun cahaya'],
  [26.5, 'sekitar 30 miliar tahun cahaya'],
  [27.2, 'seluruh alam semesta teramati, sekitar 93 miliar tahun cahaya'],
]

export function humanScale(logM: number): string {
  let out = ANCHORS[0][1]
  for (const [l, t] of ANCHORS) if (logM >= l) out = t
  return out
}

/** HUD skala: eksponen mono yang bergeser mulus, ekuivalen manusia, dan batang skala logaritmik. */
export function Hud() {
  const exp = useRef<HTMLSpanElement>(null)
  const eq = useRef<HTMLDivElement>(null)
  const bar = useRef<HTMLElement>(null)

  useEffect(() => {
    let raf = 0
    let shown = scaleState.logM
    let lastEq = ''
    const tick = () => {
      shown += (scaleState.logM - shown) * 0.2
      if (exp.current) exp.current.textContent = shown.toFixed(1)
      const t = humanScale(Math.round(shown * 10) / 10)
      if (t !== lastEq && eq.current) {
        eq.current.textContent = t
        lastEq = t
      }
      if (bar.current) bar.current.style.left = `${(Math.min(1, Math.max(0, (shown - MIN) / (MAX - MIN))) * 100).toFixed(2)}%`
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [])

  return (
    <div className="hud" aria-hidden="true">
      <div className="hud-label">Skala tampilan</div>
      <div className="hud-num">
        10<sup><span ref={exp}>13.0</span></sup> m
      </div>
      <div className="hud-eq" ref={eq} />
      <div className="hud-bar">
        {WORLDS.map((w) => (
          <b key={w.id} className="hud-tick" style={{ left: `${((w.logMeters - MIN) / (MAX - MIN)) * 100}%` }} title={w.name} />
        ))}
        <i ref={bar} />
      </div>
      <div className="hud-ends">
        <span>10⁷ m</span>
        <span>10²⁷ m</span>
      </div>
    </div>
  )
}
