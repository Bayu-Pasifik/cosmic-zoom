import { useEffect, useState } from 'react'
import { Canvas } from '@react-three/fiber'
import { OrbitControls, useTexture } from '@react-three/drei'
import type { BufferGeometry } from 'three'
import { asset, TEX } from '../../lib/assets'
import { loadPoints, loadSprites, spritesToGeometry, toGeometry } from '../../lib/pointdata'
import { PointCloud } from '../PointCloud'
import { SpriteField } from '../SpriteField'

const CAM: Record<string, number> = { milkyway: 1, stars: 0.08, galaxies: 4, cosmicweb: 20 }

function Galaxies({ geo }: { geo: BufferGeometry }) {
  const atlas = useTexture(TEX('galaxies-atlas'))
  return <SpriteField geometry={geo} atlas={atlas} scale={25} />
}

/** Halaman uji lokal: /?lab=points&file=milkyway|stars|galaxies|cosmicweb. */
export function PointsLab() {
  const [geo, setGeo] = useState<BufferGeometry | null>(null)
  const file = new URLSearchParams(location.search).get('file') ?? 'milkyway'
  useEffect(() => {
    if (file === 'galaxies') loadSprites(asset('data/galaxies.bin')).then((d) => setGeo(spritesToGeometry(d)))
    else loadPoints(asset(`data/${file}.bin`)).then((d) => setGeo(toGeometry(d)))
  }, [file])
  const k = CAM[file] ?? 1
  return (
    <Canvas camera={{ position: [0, 5000 * k, 9000 * k], fov: 45, near: 0.5, far: 1e7 }} gl={{ logarithmicDepthBuffer: true }}>
      <color attach="background" args={['#05060a']} />
      {geo && (file === 'galaxies' ? <Galaxies geo={geo} /> : <PointCloud geometry={geo} size={file === 'milkyway' ? 2.6 : 2.2} twinkle={file === 'stars' ? 1 : 0} gain={file === 'cosmicweb' ? 0.9 : 1.2} />)}
      <OrbitControls />
    </Canvas>
  )
}
