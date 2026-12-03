import { ScaleController } from './ScaleController'
import { NestedWorld } from './NestedWorld'
import { Solar } from './worlds/Solar'
import { MilkyWay } from './worlds/MilkyWay'

export function Experience() {
  return (
    <>
      <color attach="background" args={['#05060a']} />
      <ScaleController />
      <NestedWorld index={0}>
        <Solar />
      </NestedWorld>
      <NestedWorld index={2}>
        <MilkyWay />
      </NestedWorld>
    </>
  )
}
