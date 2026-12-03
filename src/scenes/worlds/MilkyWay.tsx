import { useMemo } from 'react'
import { BufferAttribute, BufferGeometry } from 'three'
import { rng } from '../../lib/rng'

const RADIUS = 6000
const COUNT = 60000

/** Placeholder dunia 2: cakram spiral dari titik acak. Diganti data hasil Blender di Fase 3/5. */
export function MilkyWay() {
  const geo = useMemo(() => {
    const r = rng(7)
    const pos = new Float32Array(COUNT * 3)
    for (let i = 0; i < COUNT; i++) {
      const rad = Math.pow(r(), 0.6) * RADIUS
      const arm = Math.floor(r() * 4)
      const ang = (rad / RADIUS) * 5 + (arm * Math.PI) / 2 + (r() - 0.5) * 0.6
      pos[i * 3] = Math.cos(ang) * rad
      pos[i * 3 + 1] = (r() - 0.5) * 150 * (1 - rad / RADIUS * 0.6)
      pos[i * 3 + 2] = Math.sin(ang) * rad
    }
    const g = new BufferGeometry()
    g.setAttribute('position', new BufferAttribute(pos, 3))
    return g
  }, [])
  return (
    <points geometry={geo}>
      <pointsMaterial color="#ffd9a0" size={1.6} sizeAttenuation={false} transparent depthWrite={false} />
    </points>
  )
}
