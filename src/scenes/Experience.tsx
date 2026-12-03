import { ScaleController } from './ScaleController'
import { NestedWorld } from './NestedWorld'
import { Solar } from './worlds/Solar'
import { MilkyWay } from './worlds/MilkyWay'
import { Interstellar } from './worlds/Interstellar'
import { Clusters } from './worlds/Clusters'
import { Universe } from './worlds/Universe'
import { CameraRig } from './CameraRig'
import { ThemeController } from './ThemeController'
import { PostFx } from './PostFx'

export function Experience() {
  return (
    <>
      <ScaleController />
      <ThemeController />
      <CameraRig />
      <NestedWorld index={0}>
        <Solar />
      </NestedWorld>
      <NestedWorld index={1}>
        <Interstellar />
      </NestedWorld>
      <NestedWorld index={2}>
        <MilkyWay />
      </NestedWorld>
      <NestedWorld index={3}>
        <Clusters />
      </NestedWorld>
      <NestedWorld index={4}>
        <Universe />
      </NestedWorld>
      <PostFx />
    </>
  )
}
