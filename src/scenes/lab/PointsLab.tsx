import { useEffect, useState } from 'react'
import { Canvas } from '@react-three/fiber'
import { OrbitControls } from '@react-three/drei'
import type { BufferGeometry } from 'three'
import { asset } from '../../lib/assets'
import { loadPoints, toGeometry } from '../../lib/pointdata'

/** Halaman uji lokal: /?lab=points&file=milkyway. Pratinjau berkas .bin. */
export function PointsLab() {
  const [geo, setGeo] = useState<BufferGeometry | null>(null)
  const file = new URLSearchParams(location.search).get('file') ?? 'milkyway'
  useEffect(() => {
    loadPoints(asset(`data/${file}.bin`)).then((d) => setGeo(toGeometry(d)))
  }, [file])
  return (
    <Canvas camera={{ position: [0, 5000, 9000].map((v) => v * (file === 'cosmicweb' ? 20 : file === 'galaxies' ? 4 : 1)) as [number, number, number], fov: 45, near: 1, far: 1e7 }}>
      <color attach="background" args={['#05060a']} />
      {geo && (
        <points geometry={geo}>
          <pointsMaterial vertexColors size={file === 'cosmicweb' ? 1.4 : 1.8} sizeAttenuation={false} transparent opacity={0.9} depthWrite={false} />
        </points>
      )}
      <OrbitControls />
    </Canvas>
  )
}
