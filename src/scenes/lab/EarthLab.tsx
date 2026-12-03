import { Suspense } from 'react'
import { Canvas } from '@react-three/fiber'
import { OrbitControls } from '@react-three/drei'
import { Earth } from '../bodies/Earth'

/** Halaman uji lokal: /?lab=earth. Tidak dipakai di produksi. */
export function EarthLab() {
  return (
    <Canvas camera={{ position: [0, 0.4, 3.2], fov: 40, near: 0.01, far: 100 }} gl={{ antialias: true }}>
      <color attach="background" args={['#02030a']} />
      <Suspense fallback={null}>
        <Earth />
      </Suspense>
      <OrbitControls enablePan={false} minDistance={1.1} maxDistance={8} />
    </Canvas>
  )
}
