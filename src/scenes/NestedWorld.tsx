import { useRef, type ReactNode } from 'react'
import { useFrame } from '@react-three/fiber'
import type { Group, Material, Mesh } from 'three'
import { WORLDS } from '../lib/worlds'
import { scaleState } from '../lib/scale'
import { Marker } from './Marker'
import { Tag } from './Tag'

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
    const f = fade > 0.999 ? 1 : fade
    if (Math.abs(f - lastFade.current) > 0.002 || (f === 1) !== (lastFade.current === 1)) {
      lastFade.current = f
      g.traverse((o) => {
        const m = (o as Mesh).material as Material | Material[] | undefined
        if (!m) return
        for (const mat of Array.isArray(m) ? m : [m]) {
          const base = (mat.userData.baseOpacity ??= mat.opacity)
          const baseT = (mat.userData.baseTransparent ??= mat.transparent)
          const t = baseT || f < 1 // material buram tetap buram saat dunia penuh (hemat sorting)
          if (mat.transparent !== t) {
            mat.transparent = t
            mat.needsUpdate = true
          }
          mat.opacity = base * f
        }
      })
    }
  })

  return <group ref={ref}>
      {children}
      {index > 0 && (
        <>
          <Marker position={entry} color={WORLDS[index - 1].accent} />
          <Tag world={index} position={entry} title="Anda di sini" sub={WORLDS[index].here} minFade={0.3} />
        </>
      )}
    </group>
}
