import { useMemo } from 'react'
import { useTexture } from '@react-three/drei'
import { BufferAttribute, BufferGeometry } from 'three'
import { TEX } from '../../lib/assets'
import { rng } from '../../lib/rng'
import { PointCloud } from '../PointCloud'
import { SpriteField } from '../SpriteField'
import { Tag } from '../Tag'
import { usePointGeometry } from '../usePointData'

const ARMS = 4
const PITCH = Math.tan((13 * Math.PI) / 180)

/** ~70 nebula besar di sepanjang lengan, memakai atlas 2x2 dari ComfyUI. */
function useNebulae() {
  return useMemo(() => {
    const r = rng(404)
    const n = 70
    const pos = new Float32Array(n * 3)
    const data = new Uint8Array(n * 4)
    for (let i = 0; i < n; i++) {
      const arm = Math.floor(r() * ARMS)
      const rad = 1400 + r() * 3600
      const theta = Math.log(rad / 700) / PITCH + arm * ((2 * Math.PI) / ARMS) + (r() - 0.5) * 0.25
      pos[i * 3] = Math.cos(theta) * rad
      pos[i * 3 + 1] = (r() - 0.5) * 120
      pos[i * 3 + 2] = Math.sin(theta) * rad
      data[i * 4] = Math.floor(r() * 4)
      data[i * 4 + 1] = Math.round((0.35 + r() * 0.65) * 255 * 0.55)
      data[i * 4 + 2] = Math.round(r() * 255)
      data[i * 4 + 3] = Math.round(r() * 255)
    }
    const g = new BufferGeometry()
    g.setAttribute('position', new BufferAttribute(pos, 3))
    g.setAttribute('aData', new BufferAttribute(data, 4, true))
    return g
  }, [])
}

/** Dunia 2: Bima Sakti (120k titik hasil Blender) + nebula + penanda pusat galaksi dan Matahari. */
export function MilkyWay() {
  const pts = usePointGeometry('milkyway')
  const neb = useNebulae()
  const atlas = useTexture(TEX('nebulae-atlas'))
  return (
    <>
      {pts && <PointCloud geometry={pts} size={3.1} attenuate={9000} gain={0.62} maxSize={12} />}
      <SpriteField geometry={neb} atlas={atlas} grid={[2, 2]} scale={25} minPx={4} maxPx={260} />
      <Tag world={2} position={[0, 0, 0]} title="Pusat galaksi" sub="Sagittarius A*, 26.000 th. cahaya" />
      <Tag world={2} position={[3300, 0, 0]} title="Matahari" sub="Lengan Orion" />
    </>
  )
}
