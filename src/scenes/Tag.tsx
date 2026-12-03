import { useRef } from 'react'
import { Html } from '@react-three/drei'
import { useFrame } from '@react-three/fiber'
import { scaleState } from '../lib/scale'

/** Label teks 3D (DOM) yang memudar mengikuti fade dunianya. */
export function Tag({ world, position, title, sub, minFade = 0.6 }: { world: number; position: [number, number, number]; title: string; sub?: string; minFade?: number }) {
  const ref = useRef<HTMLDivElement>(null)
  useFrame(() => {
    const f = scaleState.fade[world]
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
