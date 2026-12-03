import { useGLTF } from '@react-three/drei'
import type { BufferGeometry, Mesh } from 'three'
import { MODEL } from '../../lib/assets'

export type Lod = 0 | 1 | 2

/** Geometri bola satuan (3 LOD) dan cincin Saturnus dari solar-bodies.glb. */
export function useSolarGeometry() {
  const { nodes } = useGLTF(MODEL('solar-bodies')) as unknown as { nodes: Record<string, Mesh> }
  const sphere = [0, 1, 2].map((i) => nodes[`sphere_LOD${i}`].geometry as BufferGeometry)
  return { sphere, ring: nodes['saturn_ring'].geometry as BufferGeometry }
}
