import { ScaleController } from './ScaleController'
import { NestedWorld } from './NestedWorld'
import { Solar } from './worlds/Solar'
import { CameraRig } from './CameraRig'
import { Interact } from './Interact'
import { ThemeController } from './ThemeController'
import { PostFx } from './PostFx'
import { Suspense, lazy } from 'react'
import { PerformanceMonitor } from '@react-three/drei'
import { useCosmos } from '../store/useCosmos'

const Interstellar = lazy(() => import('./worlds/Interstellar').then((m) => ({ default: m.Interstellar })))
const MilkyWay = lazy(() => import('./worlds/MilkyWay').then((m) => ({ default: m.MilkyWay })))
const Clusters = lazy(() => import('./worlds/Clusters').then((m) => ({ default: m.Clusters })))
const Universe = lazy(() => import('./worlds/Universe').then((m) => ({ default: m.Universe })))

/** Dunia dipasang hanya bila bersebelahan dengan dunia aktif; yang jauh dilepas agar memori dan muat awal kecil. */
function useMounted(i: number) {
  const w = useCosmos((s) => s.world)
  const ready = useCosmos((s) => s.ready)
  if (i === 0) return true
  return ready && Math.abs(w - i) <= 1
}

export function Experience() {
  const ready = useCosmos((s) => s.ready)
  const lowerQuality = useCosmos((s) => s.lowerQuality)
  const m1 = useMounted(1), m2 = useMounted(2), m3 = useMounted(3), m4 = useMounted(4)
  return (
    <>
      {ready && <PerformanceMonitor flipflops={2} onDecline={lowerQuality} />}
      <ScaleController />
      <ThemeController />
      <CameraRig />
      <Interact />
      <NestedWorld index={0}>
        <Solar />
      </NestedWorld>
      <NestedWorld index={1}>
        {m1 && <Suspense fallback={null}><Interstellar /></Suspense>}
      </NestedWorld>
      <NestedWorld index={2}>
        {m2 && <Suspense fallback={null}><MilkyWay /></Suspense>}
      </NestedWorld>
      <NestedWorld index={3}>
        {m3 && <Suspense fallback={null}><Clusters /></Suspense>}
      </NestedWorld>
      <NestedWorld index={4}>
        {m4 && <Suspense fallback={null}><Universe /></Suspense>}
      </NestedWorld>
      <PostFx />
    </>
  )
}
