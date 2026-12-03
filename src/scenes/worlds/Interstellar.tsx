import { useMemo } from 'react'
import { BufferAttribute, BufferGeometry } from 'three'
import { rng } from '../../lib/rng'

/** Placeholder dunia 1 (diganti data HYG di T5.7): Matahari kecil, heliosfer transparan, titik bintang acak dalam bola. */
export function Interstellar() {
  const geo = useMemo(() => {
    const r = rng(11)
    const n = 600
    const pos = new Float32Array(n * 3)
    for (let i = 0; i < n; i++) {
      const rad = Math.cbrt(r()) * 2000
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
      <mesh>
        <sphereGeometry args={[4, 24, 24]} />
        <meshBasicMaterial color="#ffc46b" />
      </mesh>
      <mesh scale={[1.3, 0.9, 1]}>
        <sphereGeometry args={[40, 48, 32]} />
        <meshBasicMaterial color="#8fb8ff" transparent opacity={0.1} depthWrite={false} />
      </mesh>
      <mesh scale={[1.3, 0.9, 1]}>
        <sphereGeometry args={[40.2, 48, 32]} />
        <meshBasicMaterial color="#8fb8ff" wireframe transparent opacity={0.12} depthWrite={false} />
      </mesh>
      <points geometry={geo}>
        <pointsMaterial color="#8fb8ff" size={3} sizeAttenuation={false} transparent depthWrite={false} />
      </points>
    </>
  )
}
