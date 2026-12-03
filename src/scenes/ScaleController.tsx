import { useFrame } from '@react-three/fiber'
import { input } from '../lib/input'
import { updateScale } from '../lib/scale'
import { useCosmos } from '../store/useCosmos'

let smoothed = 0
if (import.meta.env.DEV) (window as unknown as { __cz: unknown }).__cz = { get p() { return smoothed }, get world() { return useCosmos.getState().world }, get focus() { return useCosmos.getState().focusId }, get hover() { return useCosmos.getState().hoverId } }

/** Meredam scroll lalu menghitung state skala sekali per frame (prioritas -10, sebelum dunia dan kamera). */
export function ScaleController() {
  useFrame((_, dt) => {
    smoothed += (input.scroll - smoothed) * (1 - Math.exp(-Math.min(dt, 0.1) * 6))
    const s = updateScale(smoothed)
    const st = useCosmos.getState()
    if (st.world !== s.loc.world) st.setWorld(s.loc.world)
    if (Math.abs(st.progress - smoothed) > 0.0005) st.setProgress(smoothed)
  }, -10)
  return null
}
