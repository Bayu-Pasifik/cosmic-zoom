import { useTexture } from '@react-three/drei'
import { TEX } from '../../lib/assets'
import { SpriteField } from '../SpriteField'
import { Tag } from '../Tag'
import { useJson, useSpriteGeometry } from '../usePointData'

interface Named { name: string; dMly: number; pos: [number, number, number] }
const SHOW = ['Andromeda (M31)', 'Messier 81', 'Gugus Virgo', 'Great Attractor (Norma)', 'Gugus Perseus', 'Gugus Coma']

/** Dunia 3: Local Group, Gugus Virgo, Great Attractor, Perseus, Coma. 22,5 rb sprite galaksi dari atlas ComfyUI. */
export function Clusters() {
  const geo = useSpriteGeometry('galaxies')
  const named = useJson<Named[]>('galaxies-named')
  const atlas = useTexture(TEX('galaxies-atlas'))
  return (
    <>
      {geo && <SpriteField geometry={geo} atlas={atlas} scale={30} minPx={2.5} maxPx={200} />}
      {(named ?? []).filter((n) => SHOW.includes(n.name)).map((n) => (
        <Tag key={n.name} world={3} position={n.pos} title={n.name} sub={`${n.dMly.toLocaleString('id-ID', { maximumFractionDigits: 1 })} juta th. cahaya`} />
      ))}
    </>
  )
}
