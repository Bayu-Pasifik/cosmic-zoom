import { useMemo } from 'react'
import { BufferAttribute, BufferGeometry } from 'three'
import { rng } from '../../lib/rng'

const CLUMPS: { c: [number, number, number]; r: number; n: number }[] = [
  { c: [300, 120, -200], r: 700, n: 500 }, // Local Group
  { c: [2500, 300, -1800], r: 1500, n: 2500 }, // Virgo
  { c: [-9000, 2000, 8000], r: 3000, n: 3000 }, // Coma
  { c: [14000, -3000, 5000], r: 2500, n: 1800 },
  { c: [-6000, -2500, -12000], r: 2800, n: 2000 },
]

/** Placeholder dunia 3: gumpalan galaksi sebagai titik persegi, ditambah sebaran latar. Diganti sprite di T5.9. */
export function Clusters() {
  const geo = useMemo(() => {
    const r = rng(23)
    const bg = 6000
    const total = CLUMPS.reduce((a, c) => a + c.n, 0) + bg
    const pos = new Float32Array(total * 3)
    let k = 0
    const gauss = () => (r() + r() + r() + r() - 2) * 1.7
    for (const c of CLUMPS)
      for (let i = 0; i < c.n; i++) {
        pos[k++] = c.c[0] + gauss() * c.r
        pos[k++] = c.c[1] + gauss() * c.r * 0.7
        pos[k++] = c.c[2] + gauss() * c.r
      }
    for (let i = 0; i < bg; i++) {
      const rad = Math.cbrt(r()) * 40000
      const th = r() * Math.PI * 2
      const ph = Math.acos(2 * r() - 1)
      pos[k++] = rad * Math.sin(ph) * Math.cos(th)
      pos[k++] = rad * Math.cos(ph)
      pos[k++] = rad * Math.sin(ph) * Math.sin(th)
    }
    const g = new BufferGeometry()
    g.setAttribute('position', new BufferAttribute(pos, 3))
    return g
  }, [])
  return (
    <points geometry={geo}>
      <pointsMaterial color="#c8a0ff" size={2.5} sizeAttenuation={false} transparent depthWrite={false} />
    </points>
  )
}
