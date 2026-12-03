import { useEffect } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import { PerspectiveCamera, Vector3 } from 'three'
import { BODIES } from '../lib/bodies'
import { input } from '../lib/input'
import { scaleState } from '../lib/scale'
import { useCosmos } from '../store/useCosmos'

const v = new Vector3()
const coarse = typeof window !== 'undefined' && window.matchMedia('(pointer: coarse)').matches

/** Benda di Tata Surya yang paling dekat dengan titik layar (px), atau null. Hanya aktif saat dwell dunia 0. */
function pick(camera: PerspectiveCamera, w: number, h: number, x: number, y: number): string | null {
  const loc = scaleState.loc
  if (loc.world !== 0 || loc.phase !== 'dwell') return null
  camera.updateMatrixWorld()
  const f = (h / 2) / Math.tan((camera.fov * Math.PI) / 360)
  let best: string | null = null
  let bestScore = 1
  for (const b of BODIES) {
    v.copy(b.pos).project(camera)
    if (v.z > 1 || v.z < -1) continue
    const sx = (v.x * 0.5 + 0.5) * w
    const sy = (-v.y * 0.5 + 0.5) * h
    const dist = camera.position.distanceTo(b.pos)
    const rpx = (b.radius / dist) * f
    const thr = Math.max(coarse ? 34 : 22, rpx)
    const score = Math.hypot(sx - x, sy - y) / thr
    if (score < bestScore) {
      bestScore = score
      best = b.id
    }
  }
  return best
}

/** Hover dan klik pada benda langit (dunia 0). Layer scroll menutupi canvas, jadi raycast dilakukan manual lewat proyeksi. */
export function Interact() {
  const camera = useThree((s) => s.camera) as PerspectiveCamera
  const size = useThree((s) => s.size)

  useEffect(() => {
    input.tap = (x, y) => {
      const st = useCosmos.getState()
      const id = pick(camera, size.width, size.height, x, y)
      if (id) st.setFocus(id === st.focusId ? null : id)
      else if (st.focusId) st.setFocus(null)
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') useCosmos.getState().setFocus(null)
    }
    window.addEventListener('keydown', onKey)
    return () => {
      input.tap = null
      window.removeEventListener('keydown', onKey)
    }
  }, [camera, size.width, size.height])

  useFrame(() => {
    const st = useCosmos.getState()
    const id = input.dragging || input.px < 0 || coarse ? null : pick(camera, size.width, size.height, input.px, input.py)
    st.setHover(id)
    if (input.el) input.el.style.cursor = input.dragging ? 'grabbing' : id ? 'pointer' : 'grab'
  })
  return null
}
