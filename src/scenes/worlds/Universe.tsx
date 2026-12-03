import { useTexture } from '@react-three/drei'
import { BackSide, Color, SRGBColorSpace } from 'three'
import { TEX } from '../../lib/assets'
import { PointCloud } from '../PointCloud'
import { Tag } from '../Tag'
import { usePointGeometry } from '../usePointData'

/** Dunia 4: jaring kosmik prosedural (120k titik) di dalam cangkang CMB (peta anisotropi bergaya Planck). */
export function Universe() {
  const web = usePointGeometry('cosmicweb')
  const cmb = useTexture(TEX('cmb'))
  cmb.colorSpace = SRGBColorSpace
  return (
    <>
      {web && <PointCloud geometry={web} size={3.2} attenuate={120000} gain={0.95} maxSize={10} />}
      <mesh>
        <sphereGeometry args={[600000, 96, 64]} />
        <meshBasicMaterial map={cmb} color={new Color('#241610')} side={BackSide} depthWrite={false} toneMapped={false} />
      </mesh>
      <Tag world={4} position={[0, 0, 0]} title="Supergugus Laniakea" sub="Rumah Bima Sakti, sekitar 500 juta th. cahaya" />
      <Tag world={4} position={[260000, 90000, -300000]} title="Latar gelombang mikro kosmik" sub="cahaya tertua, 380.000 tahun setelah Big Bang" minFade={0.2} />
    </>
  )
}
