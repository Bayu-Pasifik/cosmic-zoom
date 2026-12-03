import { Line } from '@react-three/drei'
import { useMemo } from 'react'

const PLANETS = [
  { r: 60, size: 2, color: '#b0a090' },
  { r: 120, size: 4, color: '#4a6fa5' },
  { r: 200, size: 6, color: '#c9a070' },
]

/** Placeholder dunia 0: Matahari, tiga planet, orbit. Diganti aset hero di Fase 5. */
export function Solar() {
  const orbits = useMemo(
    () => PLANETS.map((p) => Array.from({ length: 129 }, (_, i) => [Math.cos((i / 128) * Math.PI * 2) * p.r, 0, Math.sin((i / 128) * Math.PI * 2) * p.r] as [number, number, number])),
    [],
  )
  return (
    <>
      <mesh>
        <sphereGeometry args={[10, 48, 48]} />
        <meshBasicMaterial color="#ffc46b" />
      </mesh>
      {PLANETS.map((p, i) => (
        <group key={i}>
          <mesh position={[p.r * Math.cos(i * 2), 0, p.r * Math.sin(i * 2)]}>
            <sphereGeometry args={[p.size, 32, 32]} />
            <meshBasicMaterial color={p.color} />
          </mesh>
          <Line points={orbits[i]} color="#3a3f55" lineWidth={1} transparent opacity={0.6} />
        </group>
      ))}
    </>
  )
}
