import { useEffect, useState } from 'react'
import { useGLTF } from '@react-three/drei'
import type { BufferGeometry, Mesh } from 'three'
import { MODEL } from '../../lib/assets'

export type Lod = 0 | 1 | 2

let hi: BufferGeometry | null = null
const listeners = new Set<(g: BufferGeometry) => void>()

/** Dipasang (di dalam Suspense) setelah loader selesai: memuat LOD0 261 rb segitiga lalu memberitahu pemakai. */
export function HiLodLoader() {
  const { nodes } = useGLTF(MODEL('solar-hi')) as unknown as { nodes: Record<string, Mesh> }
  useEffect(() => {
    hi = nodes['sphere_LOD0'].geometry
    listeners.forEach((f) => f(hi!))
  }, [nodes])
  return null
}

function useHiLod(): BufferGeometry | null {
  const [g, setG] = useState<BufferGeometry | null>(hi)
  useEffect(() => {
    if (hi) return setG(hi)
    listeners.add(setG)
    return () => void listeners.delete(setG)
  }, [])
  return g
}

/** Geometri bola satuan (3 LOD) dan cincin Saturnus. Sampai LOD0 tiba, LOD1 dipakai di jarak dekat. */
export function useSolarGeometry() {
  const { nodes } = useGLTF(MODEL('solar-core')) as unknown as { nodes: Record<string, Mesh> }
  const top = useHiLod()
  const l1 = nodes['sphere_LOD1'].geometry as BufferGeometry
  const l2 = nodes['sphere_LOD2'].geometry as BufferGeometry
  return { sphere: [top ?? l1, l1, l2], ring: nodes['saturn_ring'].geometry as BufferGeometry }
}
