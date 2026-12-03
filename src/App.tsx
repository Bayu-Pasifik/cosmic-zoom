import { Canvas } from '@react-three/fiber'
import { Experience } from './scenes/Experience'
import { ScrollLayer } from './ui/ScrollLayer'
import { Loader } from './ui/Loader'
import { DPR } from './lib/motion'
import { useCosmos } from './store/useCosmos'

export default function App() {
  const quality = useCosmos((s) => s.quality)
  return (
    <>
      <Canvas camera={{ position: [0, 0, 4], fov: 50 }} gl={{ antialias: quality !== 'low' }} dpr={DPR[quality]}>
        <Experience />
      </Canvas>
      <ScrollLayer />
      <div className="brand">Cosmic Zoom</div>
      <Loader />
    </>
  )
}
