// Audio sintetis (WebAudio): tanpa berkas, jadi tanpa urusan lisensi dan tanpa tambahan unduhan.
let ctx: AudioContext | null = null
let master: GainNode
let noise: AudioBuffer
let drone: { o: OscillatorNode[]; lp: BiquadFilterNode; g: GainNode } | null = null
let enabled = false
let world = 0

// frekuensi dasar drone per dunia (Hz) dan kecerahan filter
const BASE = [55, 49, 41, 36.7, 32.7]
const BRIGHT = [500, 420, 700, 380, 300]
const MASTER = 0.126 // sekitar -18 dB

function build() {
  ctx = new AudioContext()
  master = ctx.createGain()
  master.gain.value = 0
  master.connect(ctx.destination)
  noise = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate)
  const d = noise.getChannelData(0)
  for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1

  const lp = ctx.createBiquadFilter()
  lp.type = 'lowpass'
  lp.frequency.value = BRIGHT[0]
  const g = ctx.createGain()
  g.gain.value = 0.6
  lp.connect(g).connect(master)
  const o: OscillatorNode[] = []
  for (const [type, mul, det] of [['sine', 1, 0], ['sine', 1.005, 3], ['triangle', 2, -4], ['sine', 1.5, 5]] as [OscillatorType, number, number][]) {
    const osc = ctx.createOscillator()
    osc.type = type
    osc.frequency.value = BASE[0] * mul
    osc.detune.value = det
    const og = ctx.createGain()
    og.gain.value = type === 'triangle' ? 0.12 : mul === 1.5 ? 0.1 : 0.4
    osc.connect(og).connect(lp)
    osc.start()
    o.push(osc)
  }
  // napas pelan pada kecerahan filter
  const l = ctx.createOscillator()
  l.frequency.value = 0.07
  const lg = ctx.createGain()
  lg.gain.value = 120
  l.connect(lg).connect(lp.frequency)
  l.start()
  // hembusan noise sangat halus
  const ns = ctx.createBufferSource()
  ns.buffer = noise
  ns.loop = true
  const nf = ctx.createBiquadFilter()
  nf.type = 'bandpass'
  nf.frequency.value = 900
  nf.Q.value = 0.5
  const ng = ctx.createGain()
  ng.gain.value = 0.015
  ns.connect(nf).connect(ng).connect(master)
  ns.start()
  drone = { o, lp, g }
}

export function setEnabled(on: boolean) {
  enabled = on
  if (on && !ctx) build()
  if (!ctx) return
  if (on) void ctx.resume()
  master.gain.cancelScheduledValues(ctx.currentTime)
  master.gain.linearRampToValueAtTime(on ? MASTER : 0, ctx.currentTime + 0.8)
}

export function setWorld(i: number) {
  world = i
  if (!ctx || !drone) return
  const t = ctx.currentTime
  const mul = [1, 1.005, 2, 1.5]
  drone.o.forEach((o, k) => o.frequency.exponentialRampToValueAtTime(BASE[i] * mul[k], t + 2.5))
  drone.lp.frequency.linearRampToValueAtTime(BRIGHT[i], t + 2.5)
}

/** Sapuan naik + denyut bass singkat saat berpindah dunia. */
export function whoosh() {
  if (!ctx || !enabled) return
  const t = ctx.currentTime
  const s = ctx.createBufferSource()
  s.buffer = noise
  const f = ctx.createBiquadFilter()
  f.type = 'bandpass'
  f.Q.value = 1.2
  f.frequency.setValueAtTime(200, t)
  f.frequency.exponentialRampToValueAtTime(3200, t + 1.1)
  const g = ctx.createGain()
  g.gain.setValueAtTime(0, t)
  g.gain.linearRampToValueAtTime(0.35, t + 0.5)
  g.gain.linearRampToValueAtTime(0, t + 1.3)
  s.connect(f).connect(g).connect(master)
  s.start(t)
  s.stop(t + 1.4)
  const b = ctx.createOscillator()
  b.type = 'sine'
  b.frequency.setValueAtTime(70 - world * 4, t + 0.45)
  b.frequency.exponentialRampToValueAtTime(30, t + 1.1)
  const bg = ctx.createGain()
  bg.gain.setValueAtTime(0, t + 0.45)
  bg.gain.linearRampToValueAtTime(0.7, t + 0.5)
  bg.gain.exponentialRampToValueAtTime(0.001, t + 1.2)
  b.connect(bg).connect(master)
  b.start(t + 0.45)
  b.stop(t + 1.3)
}

/** Tik halus untuk klik rail dan tombol. */
export function tick() {
  if (!ctx || !enabled) return
  const t = ctx.currentTime
  const o = ctx.createOscillator()
  o.type = 'sine'
  o.frequency.setValueAtTime(1400, t)
  o.frequency.exponentialRampToValueAtTime(900, t + 0.06)
  const g = ctx.createGain()
  g.gain.setValueAtTime(0.12, t)
  g.gain.exponentialRampToValueAtTime(0.001, t + 0.09)
  o.connect(g).connect(master)
  o.start(t)
  o.stop(t + 0.1)
}
