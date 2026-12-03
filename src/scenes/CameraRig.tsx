import { useFrame } from '@react-three/fiber'
import { Vector3 } from 'three'
import { scaleState, smooth } from '../lib/scale'
import { EARTH, earthPos, sunDirFrom, planetPos } from '../lib/solar'
import { useCosmos } from '../store/useCosmos'
import { input } from '../lib/input'
import { reducedMotion } from '../lib/motion'

const ELEV = 0.35
const UP = new Vector3(0, 1, 0)
const ep = earthPos()
const sunDir = sunDirFrom(planetPos(EARTH.orbit, EARTH.angle))
const tangent = new Vector3().crossVectors(UP, sunDir).normalize()
/** Kamera hero: dekat Bumi, sisi yang diterangi Matahari terlihat, miring. */
const heroCam = ep.clone().add(sunDir.clone().multiplyScalar(4.5)).add(tangent.clone().multiplyScalar(5.2)).add(new Vector3(0, 1.6, 0))
const heroTmp = new Vector3()
const tmpPos = new Vector3()
const tmpLook = new Vector3()

/** Kamera mengorbit titik entri dengan jarak dari `scaleState.dist`; azimut bergeser pelan mengikuti progress. */
export function CameraRig() {
  useFrame(({ camera, size, clock }) => {
    const p = useCosmos.getState().progress
    // idle: kamera mengorbit pelan + naik-turun tipis supaya adegan tidak beku saat scroll berhenti
    const t = reducedMotion ? 0 : clock.elapsedTime
    const az = p * Math.PI * 1.2 + input.pointerX * 0.15 + t * 0.035
    const el = ELEV + input.pointerY * 0.08 + Math.sin(t * 0.12) * 0.05
    const d = scaleState.dist
    tmpPos.set(Math.sin(az) * Math.cos(el) * d, Math.sin(el) * d, Math.cos(az) * Math.cos(el) * d)
    tmpLook.set(0, 0, 0)
    const loc = scaleState.loc
    if (loc.world === 0 && loc.phase === 'dwell') {
      // hero: mulai dekat Bumi, lalu menjauh dan beralih mengorbit Matahari
      const b = smooth(0, 0.5, loc.t)
      // hero idle: kamera berayun pelan mengitari Bumi (kiri-kanan + naik-turun tipis)
      heroTmp.copy(heroCam).sub(ep).applyAxisAngle(UP, Math.sin(t * 0.18) * 0.22).add(ep)
      heroTmp.y += Math.sin(t * 0.13) * 0.35
      tmpPos.lerpVectors(heroTmp, tmpPos, b)
      tmpLook.lerpVectors(ep, tmpLook, b)
    }
    camera.position.copy(tmpPos)
    camera.lookAt(tmpLook)
    // hero: Bumi digeser ke kanan agar judul di kiri tidak menimpa; tidak di layar potret
    const heroK = loc.world === 0 && loc.phase === "dwell" ? 1 - smooth(0, 0.5, loc.t) : 0
    const w = size.width, h = size.height
    if (heroK > 0.002 && w > h) camera.setViewOffset(w, h, -w * 0.2 * heroK, 0, w, h)
    else if (camera.view?.enabled) camera.clearViewOffset()
  })
  return null
}
