import { useRef } from 'react'
import { Html } from '@react-three/drei'
import { useFrame } from '@react-three/fiber'
import { scaleState, smooth } from '../lib/scale'

/** Label teks 3D (DOM) yang memudar mengikuti fade dunianya. */
export function Tag({ world, position, title, sub, minFade = 0.6, dist }: { world: number; position: [number, number, number]; title: string; sub?: string; minFade?: number; dist?: [number, number] }) {
  const ref = useRef<HTMLDivElement>(null)
  useFrame(() => {
    let f = scaleState.fade[world]
    if (dist) f *= smooth(dist[0], dist[0] * 1.3, scaleState.dist) * (1 - smooth(dist[1] * 0.8, dist[1], scaleState.dist)) // hanya terlihat pada rentang jarak kamera
    if (ref.current) ref.current.style.opacity = String(f >= minFade ? f : f * f)
  })
  return (
    <Html position={position} center zIndexRange={[5, 0]} style={{ pointerEvents: 'none' }}>
      <div ref={ref} className="tag">
        <span className="tag-dot" />
        <b>{title}</b>
        {sub && <i>{sub}</i>}
      </div>
    </Html>
  )
}
