import { useMemo } from 'react'
import { BackSide, BufferAttribute, BufferGeometry } from 'three'
import { rng } from '../../lib/rng'

/** Placeholder dunia 4: titik jaring kosmik acak di dalam cangkang CMB berwarna datar. Diganti prosedural/Fase 5 di T5.10. */
export function Universe() {
  const geo = useMemo(() => {
    const r = rng(31)
    const n = 40000
    const pos = new Float32Array(n * 3)
    for (let i = 0; i < n; i++) {
      const rad = Math.cbrt(r()) * 150000
      const th = r() * Math.PI * 2
      const ph = Math.acos(2 * r() - 1)
      pos[i * 3] = rad * Math.sin(ph) * Math.cos(th)
      pos[i * 3 + 1] = rad * Math.cos(ph)
      pos[i * 3 + 2] = rad * Math.sin(ph) * Math.sin(th)
    }
    const g = new BufferGeometry()
    g.setAttribute('position', new BufferAttribute(pos, 3))
    return g
  }, [])
  return (
    <>
      <points geometry={geo}>
        <pointsMaterial color="#ff9a6a" size={1.6} sizeAttenuation={false} transparent depthWrite={false} />
      </points>
      <mesh>
        <sphereGeometry args={[450000, 48, 32]} />
        <meshBasicMaterial color="#ff7a45" side={BackSide} transparent opacity={0.22} depthWrite={false} />
      </mesh>
    </>
  )
}
