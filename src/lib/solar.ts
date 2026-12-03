import { Vector3 } from 'three'

/** Tata letak ilustratif dunia 0 (unit lokal; bukan skala sejati). Matahari di origin. */
export interface PlanetDef {
  id: string
  orbit: number
  angle: number
  radius: number
  map: string
  normalMap?: string
  normalScale?: number
  tilt: number
  spin: number
  atmosphere?: { color: string; power?: number; intensity?: number; radius?: number }
  ring?: boolean
}

export const SUN_RADIUS = 10

export const PLANETS: PlanetDef[] = [
  { id: 'mercury', orbit: 40, angle: 0.5, radius: 0.9, map: 'mercury', normalMap: 'mercury-normal', normalScale: 0.8, tilt: 0.0, spin: 0.02 },
  { id: 'venus', orbit: 56, angle: 3.6, radius: 1.7, map: 'venus', tilt: 3.1, spin: -0.01, atmosphere: { color: '#ffd9a0', power: 2.6, intensity: 1.1, radius: 1.04 } },
  { id: 'mars', orbit: 100, angle: 5.3, radius: 1.2, map: 'mars', normalMap: 'mars-normal', normalScale: 0.9, tilt: 0.44, spin: 0.04, atmosphere: { color: '#d88a6a', power: 4, intensity: 0.5, radius: 1.02 } },
  { id: 'jupiter', orbit: 250, angle: 1.2, radius: 6.2, map: 'jupiter', tilt: 0.05, spin: 0.08 },
  { id: 'saturn', orbit: 340, angle: 2.4, radius: 5.2, map: 'saturn', tilt: 0.47, spin: 0.07, ring: true },
  { id: 'uranus', orbit: 430, angle: 4.5, radius: 3.2, map: 'uranus', tilt: 1.7, spin: 0.05, atmosphere: { color: '#a8e6ee', power: 3, intensity: 0.7, radius: 1.03 } },
  { id: 'neptune', orbit: 520, angle: 0.2, radius: 3.1, map: 'neptune', tilt: 0.49, spin: 0.05, atmosphere: { color: '#4d7bff', power: 3, intensity: 0.9, radius: 1.03 } },
]

export const EARTH = { orbit: 76, angle: 2.0, radius: 2 }
export const MOON = { dist: 6.5, radius: 0.55 }
export const BELT = { inner: 150, outer: 195 }

export const planetPos = (orbit: number, angle: number): [number, number, number] => [Math.cos(angle) * orbit, 0, Math.sin(angle) * orbit]
export const earthPos = () => new Vector3(...planetPos(EARTH.orbit, EARTH.angle))
/** Arah dari titik p ke Matahari (origin). */
export const sunDirFrom = (p: [number, number, number]) => new Vector3(-p[0], -p[1], -p[2]).normalize()
