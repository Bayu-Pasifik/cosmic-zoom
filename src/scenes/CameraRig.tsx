import { useFrame } from '@react-three/fiber'
import { Vector3 } from 'three'
import { scaleState, smooth } from '../lib/scale'
import { EARTH, earthPos, sunDirFrom, planetPos } from '../lib/solar'
import { bodyById, type Body } from '../lib/bodies'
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
const fPos = new Vector3()
const fDir = new Vector3()
const fTan = new Vector3()
let lastBody: Body | null = null

/** Kamera mengorbit titik entri dengan jarak dari `scaleState.dist`; azimut bergeser pelan mengikuti progress. */
export function CameraRig() {
  useFrame(({ camera, size, clock }, delta) => {
    const dt = Math.min(delta, 0.1)
    const p = useCosmos.getState().progress
    // idle: kamera mengorbit pelan + naik-turun tipis supaya adegan tidak beku saat scroll berhenti
    const t = reducedMotion ? 0 : clock.elapsedTime
    // inersia drag: kecepatan lepas meredam sendiri
    if (!input.dragging && (input.velAz || input.velEl)) {
      if (reducedMotion) input.velAz = input.velEl = 0
      input.dragAz += input.velAz * dt
      input.dragEl = Math.max(-1.1, Math.min(1.1, input.dragEl + input.velEl * dt))
      const k = Math.exp(-dt * 3.5)
      input.velAz *= k
      input.velEl *= k
      if (Math.abs(input.velAz) < 0.001 && Math.abs(input.velEl) < 0.001) input.velAz = input.velEl = 0
    }
    const az = p * Math.PI * 1.2 + input.pointerX * 0.15 + t * 0.035 + input.dragAz
    const el = Math.max(-1.3, Math.min(1.3, ELEV + input.pointerY * 0.08 + Math.sin(t * 0.12) * 0.05 + input.dragEl))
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
    // fokus ke benda terpilih: kamera terbang mendekat, sisi yang disinari terlihat, drag memutar di sekitarnya
    const fb = bodyById(useCosmos.getState().focusId)
    if (fb) lastBody = fb
    input.focusW += ((fb ? 1 : 0) - input.focusW) * (1 - Math.exp(-dt * (reducedMotion ? 30 : 2.6)))
    if (input.focusW < 0.001) input.focusW = 0
    const fw = input.focusW * input.focusW * (3 - 2 * input.focusW)
    if (fw > 0 && lastBody) {
      const b = lastBody
      if (b.id === 'sun') fDir.set(0.3, 0.25, 1)
      else {
        fDir.copy(b.pos).negate().normalize()
        fTan.crossVectors(UP, fDir).normalize()
        fDir.multiplyScalar(Math.cos(0.5)).addScaledVector(fTan, Math.sin(0.5))
        fDir.y += 0.25
      }
      fDir.normalize().applyAxisAngle(UP, input.dragAz + Math.sin(t * 0.2) * 0.08)
      fDir.y += Math.sin(input.dragEl) + Math.sin(t * 0.15) * 0.04
      fDir.normalize()
      fPos.copy(b.pos).addScaledVector(fDir, Math.max(b.radius * (b.id === 'sun' ? 3.4 : 4.4), 2.4))
      tmpPos.lerp(fPos, fw)
      tmpLook.lerp(b.pos, fw)
    }
    camera.position.copy(tmpPos)
    camera.lookAt(tmpLook)
    // hero: Bumi digeser ke kanan agar judul di kiri tidak menimpa; tidak di layar potret
    const heroK = (loc.world === 0 && loc.phase === "dwell" ? 1 - smooth(0, 0.5, loc.t) : 0) * (1 - fw)
    const w = size.width, h = size.height
    if ((heroK > 0.002 || fw > 0.002) && w > h) camera.setViewOffset(w, h, -w * 0.2 * heroK + w * 0.17 * fw, 0, w, h)
    else if (camera.view?.enabled) camera.clearViewOffset()
  })
  return null
}
