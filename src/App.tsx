import { Canvas } from '@react-three/fiber'
import { Experience } from './scenes/Experience'
import { ScrollLayer } from './ui/ScrollLayer'
import { Loader } from './ui/Loader'
import { Hud } from './ui/Hud'
import { ProgressRail } from './ui/ProgressRail'
import { TransitionFlash } from './ui/TransitionFlash'
import { TitleCard } from './ui/TitleCard'
import { WorldPanel } from './ui/WorldPanel'
import { Hero } from './ui/Hero'
import { EndCta } from './ui/EndCta'
import { AudioToggle } from './ui/Controls'
import { AudioController } from './ui/AudioController'
import { DPR } from './lib/motion'
import { useCosmos } from './store/useCosmos'
import { EarthLab } from './scenes/lab/EarthLab'
import { PointsLab } from './scenes/lab/PointsLab'

export default function App() {
  const quality = useCosmos((s) => s.quality)
  const lab = import.meta.env.DEV ? new URLSearchParams(location.search).get("lab") : null
  if (lab === "earth") return <EarthLab />
  if (lab === "points") return <PointsLab />
  return (
    <>
      <Canvas camera={{ position: [0, 0, 30], fov: 50, near: 0.5, far: 1e6 }} gl={{ antialias: quality !== 'low', logarithmicDepthBuffer: true }} dpr={DPR[quality]}>
        <Experience />
      </Canvas>
      <ScrollLayer />
      <Hud />
      <ProgressRail />
      <TransitionFlash />
      <TitleCard />
      <WorldPanel />
      <Hero />
      <EndCta />
      <AudioToggle />
      <AudioController />
      <Loader />
    </>
  )
}
