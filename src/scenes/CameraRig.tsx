import { useFrame } from '@react-three/fiber'
import { scaleState } from '../lib/scale'
import { useCosmos } from '../store/useCosmos'
import { input } from '../lib/input'

const ELEV = 0.35

/** Kamera mengorbit titik entri dengan jarak dari `scaleState.dist`; azimut bergeser pelan mengikuti progress. */
export function CameraRig() {
  useFrame(({ camera }) => {
    const p = useCosmos.getState().progress
    const az = p * Math.PI * 1.2 + input.pointerX * 0.15
    const el = ELEV + input.pointerY * 0.08
    const d = scaleState.dist
    camera.position.set(Math.sin(az) * Math.cos(el) * d, Math.sin(el) * d, Math.cos(az) * Math.cos(el) * d)
    camera.lookAt(0, 0, 0)
  })
  return null
}
