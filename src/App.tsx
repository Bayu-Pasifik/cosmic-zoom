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
import { ScreenReader } from './ui/ScreenReader'
import { BodyCard, HoverLabel } from './ui/BodyCard'
import { FpsMeter } from './ui/FpsMeter'
import { DPR, webglAvailable } from './lib/motion'
import { ErrorBoundary } from './ui/ErrorBoundary'
import { StaticFallback } from './ui/StaticFallback'
import { useCosmos } from './store/useCosmos'
import { EarthLab } from './scenes/lab/EarthLab'
import { PointsLab } from './scenes/lab/PointsLab'

const HAS_GL = webglAvailable()

export default function App() {
  const quality = useCosmos((s) => s.quality)
  const lab = import.meta.env.DEV ? new URLSearchParams(location.search).get("lab") : null
  if (lab === "earth") return <EarthLab />
  if (lab === "points") return <PointsLab />
  if (!HAS_GL) return <StaticFallback reason="Peramban ini tidak mendukung WebGL." />
  return (
    <ErrorBoundary fallback={<StaticFallback reason="Tampilan 3D gagal dimuat." />}>
      <Canvas camera={{ position: [0, 0, 30], fov: 50, near: 0.5, far: 1e6 }} gl={{ antialias: quality !== 'low', logarithmicDepthBuffer: true }} dpr={DPR[quality]}>
        <Experience />
      </Canvas>
      <ScrollLayer />
      <Hud />
      <ProgressRail />
      <TransitionFlash />
      <TitleCard />
      <WorldPanel />
      <BodyCard />
      <HoverLabel />
      <Hero />
      <EndCta />
      <AudioToggle />
      <AudioController />
      <ScreenReader />
      {new URLSearchParams(location.search).has('fps') && <FpsMeter />}
      <Loader />
    </ErrorBoundary>
  )
}
