import { useRef, type ReactNode } from 'react'
import { useFrame } from '@react-three/fiber'
import type { Group, Material, Mesh } from 'three'
import { WORLDS } from '../lib/worlds'
import { scaleState } from '../lib/scale'
import { Marker } from './Marker'

/**
 * Akar satu dunia. Skala dan opasitas diambil dari `scaleState`.
 * Posisi = -entry * skala, sehingga titik entri (tempat dunia sebelumnya berada) selalu berada di origin frame.
 */
export function NestedWorld({ index, children }: { index: number; children: ReactNode }) {
  const ref = useRef<Group>(null)
  const lastFade = useRef(-1)
  const entry = WORLDS[index].entry

  useFrame(() => {
    const g = ref.current
    if (!g) return
    const sc = scaleState.scale[index]
    const fade = scaleState.fade[index]
    g.visible = fade > 0.002
    if (!g.visible) {
      lastFade.current = -1
      return
    }
    g.scale.setScalar(sc)
    g.position.set(-entry[0] * sc, -entry[1] * sc, -entry[2] * sc)
    if (Math.abs(fade - lastFade.current) > 0.002) {
      lastFade.current = fade
      g.traverse((o) => {
        const m = (o as Mesh).material as Material | Material[] | undefined
        if (!m) return
        for (const mat of Array.isArray(m) ? m : [m]) {
          const base = (mat.userData.baseOpacity ??= mat.opacity)
          mat.transparent = true
          mat.opacity = base * fade
        }
      })
    }
  })

  return <group ref={ref}>
      {children}
      {index > 0 && <Marker position={entry} color={WORLDS[index - 1].accent} />}
    </group>
}
