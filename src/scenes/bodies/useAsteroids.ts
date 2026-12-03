import { useGLTF } from '@react-three/drei'
import type { BufferGeometry, Mesh } from 'three'
import { useCosmos } from '../../store/useCosmos'
import { MODEL } from '../../lib/assets'

/** Varian asteroid (6) pada LOD sesuai tier kualitas: tinggi -> LOD1 (1.3k tri), lainnya -> LOD2 (80 tri). */
export function useAsteroidGeometry() {
  const { nodes } = useGLTF(MODEL('asteroids')) as unknown as { nodes: Record<string, Mesh> }
  const q = useCosmos((s) => s.quality)
  const lod = q === 'low' ? 2 : 1
  const variants: BufferGeometry[] = [0, 1, 2, 3, 4, 5].map((i) => nodes[`ast${i}_LOD${lod}`].geometry)
  return { variants }
}
