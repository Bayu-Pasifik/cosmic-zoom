import { WORLDS } from './worlds'

/**
 * Nested scale. Satu perjalanan p (0..1) dipetakan ke urutan: dwell(0), trans(0→1), dwell(1), ...
 * Dwell: kamera bergerak di dalam satu dunia. Trans: dunia lama mengecil menjadi titik, dunia baru
 * membesar dari R kali ukurannya ke ukuran 1. Semua dunia berada di ruang lokal sendiri (< ~1e5 unit).
 */
export const N = WORLDS.length
/** Faktor kompresi visual per transisi (bukan rasio fisik; HUD menampilkan angka fisik). */
export const R = 100
const DWELL = 1
const TRANS = 0.5
const TOTAL = N * DWELL + (N - 1) * TRANS

/** Jarak kamera dari titik entri; dunia i bergerak DIST[i] → DIST[i+1]. */
export const DIST = [30, 700, 3500, 12000, 60000, 200000]

export interface Locator {
  world: number // dunia dwell atau dunia asal saat transisi
  phase: 'dwell' | 'trans'
  t: number // 0..1 dalam dwell
  u: number // 0..1 dalam transisi
}

export function locate(p: number): Locator {
  let x = Math.min(1, Math.max(0, p)) * TOTAL
  for (let i = 0; i < N; i++) {
    if (x <= DWELL || i === N - 1) return { world: i, phase: 'dwell', t: Math.min(1, x / DWELL), u: 0 }
    x -= DWELL
    if (x < TRANS) return { world: i, phase: 'trans', t: 1, u: x / TRANS }
    x -= TRANS
  }
  return { world: N - 1, phase: 'dwell', t: 1, u: 0 }
}

/** Awal rentang p (0..1) untuk dwell dunia i, dipakai untuk lompat dari progress rail. */
export function worldStart(i: number): number {
  return (i * (DWELL + TRANS) + (i > 0 ? 0.004 : 0)) / TOTAL // sedikit melewati akhir transisi agar pasti masuk dwell
}

export const smooth = (a: number, b: number, x: number) => {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)))
  return t * t * (3 - 2 * t)
}
export const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2)

export interface ScaleState {
  loc: Locator
  /** skala akar tiap dunia di frame kamera */
  scale: number[]
  /** opasitas tiap dunia 0..1 */
  fade: number[]
  /** jarak kamera dari titik entri (unit frame) */
  dist: number
  /** log10 meter yang ditampilkan di HUD */
  logM: number
}

export const scaleState: ScaleState = {
  loc: { world: 0, phase: 'dwell', t: 0, u: 0 },
  scale: new Array(N).fill(1),
  fade: [1, ...new Array(N - 1).fill(0)],
  dist: DIST[0],
  logM: WORLDS[0].logMeters - 1.6,
}

const Lstart = (i: number) => (i === 0 ? WORLDS[0].logMeters - 1.6 : WORLDS[i].logMeters - 1)

export function updateScale(p: number): ScaleState {
  const loc = locate(p)
  const s = scaleState
  s.loc = loc
  for (let i = 0; i < N; i++) {
    s.scale[i] = 1
    s.fade[i] = 0
  }
  const i = loc.world
  if (loc.phase === 'dwell') {
    s.fade[i] = 1
    const e = ease(loc.t)
    s.dist = DIST[i] + (DIST[i + 1] - DIST[i]) * e
    s.logM = Lstart(i) + (WORLDS[i].logMeters - Lstart(i)) * e
  } else {
    const u = ease(loc.u)
    s.scale[i] = Math.pow(R, -u)
    s.scale[i + 1] = Math.pow(R, 1 - u)
    s.fade[i] = 1 - smooth(0.55, 1, u)
    s.fade[i + 1] = smooth(0, 0.45, u)
    s.dist = DIST[i + 1]
    s.logM = WORLDS[i].logMeters + (Lstart(i + 1) - WORLDS[i].logMeters) * u
  }
  return s
}
