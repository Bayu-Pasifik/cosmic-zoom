import { Canvas } from '@react-three/fiber'
import { Experience } from './scenes/Experience'
import { ScrollLayer } from './ui/ScrollLayer'
import { Loader } from './ui/Loader'
import { Hud } from './ui/Hud'
import { DPR } from './lib/motion'
import { useCosmos } from './store/useCosmos'

export default function App() {
  const quality = useCosmos((s) => s.quality)
  return (
    <>
      <Canvas camera={{ position: [0, 0, 30], fov: 50, near: 0.5, far: 1e6 }} gl={{ antialias: quality !== 'low', logarithmicDepthBuffer: true }} dpr={DPR[quality]}>
        <Experience />
      </Canvas>
      <ScrollLayer />
      <Hud />
      <div className="brand">Cosmic Zoom</div>
      <Loader />
    </>
  )
}
