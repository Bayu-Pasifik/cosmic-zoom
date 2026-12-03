import { BufferAttribute, BufferGeometry } from 'three'

export interface PointData {
  count: number
  positions: Float32Array // xyz
  colors: Float32Array // rgb 0..1
  sizes: Float32Array // 0..1
}

/** Mem-parse format 'CZP1': uint32 N | float32 scale | N*int16[3] | N*uint8[4] (r,g,b,ukuran). */
export function parsePoints(buf: ArrayBuffer): PointData {
  const dv = new DataView(buf)
  const count = dv.getUint32(0, true)
  const scale = dv.getFloat32(4, true)
  const positions = new Float32Array(count * 3)
  const colors = new Float32Array(count * 3)
  const sizes = new Float32Array(count)
  const p0 = 8
  const c0 = p0 + count * 6
  for (let i = 0; i < count; i++) {
    for (let k = 0; k < 3; k++) positions[i * 3 + k] = (dv.getInt16(p0 + i * 6 + k * 2, true) / 32767) * scale
    colors[i * 3] = dv.getUint8(c0 + i * 4) / 255
    colors[i * 3 + 1] = dv.getUint8(c0 + i * 4 + 1) / 255
    colors[i * 3 + 2] = dv.getUint8(c0 + i * 4 + 2) / 255
    sizes[i] = dv.getUint8(c0 + i * 4 + 3) / 255
  }
  return { count, positions, colors, sizes }
}

export function toGeometry(d: PointData): BufferGeometry {
  const g = new BufferGeometry()
  g.setAttribute('position', new BufferAttribute(d.positions, 3))
  g.setAttribute('color', new BufferAttribute(d.colors, 3))
  g.setAttribute('aSize', new BufferAttribute(d.sizes, 1))
  return g
}

const cache = new Map<string, Promise<PointData>>()
/** Mengambil dan mem-parse berkas titik sekali per URL. */
export function loadPoints(url: string): Promise<PointData> {
  let p = cache.get(url)
  if (!p) {
    p = fetch(url).then((r) => {
      if (!r.ok) throw new Error(`gagal memuat ${url}`)
      return r.arrayBuffer().then(parsePoints)
    })
    cache.set(url, p)
  }
  return p
}

/** Format 'CZS1': uint32 N | float32 scale | N*int16[3] | N*uint8[4] (indeks atlas, ukuran, rotasi, tint). */
export function parseSprites(buf: ArrayBuffer): { count: number; positions: Float32Array; data: Uint8Array } {
  const dv = new DataView(buf)
  const count = dv.getUint32(0, true)
  const scale = dv.getFloat32(4, true)
  const positions = new Float32Array(count * 3)
  for (let i = 0; i < count * 3; i++) positions[i] = (dv.getInt16(8 + i * 2, true) / 32767) * scale
  const data = new Uint8Array(buf.slice(8 + count * 6, 8 + count * 10))
  return { count, positions, data }
}

export function spritesToGeometry(d: { positions: Float32Array; data: Uint8Array }): BufferGeometry {
  const g = new BufferGeometry()
  g.setAttribute('position', new BufferAttribute(d.positions, 3))
  // idx dibaca sebagai 0..255 setelah dinormalisasi, jadi atribut dinormalkan (0..1) lalu dikalikan 255 di shader
  g.setAttribute('aData', new BufferAttribute(d.data, 4, true))
  return g
}

const spriteCache = new Map<string, Promise<ReturnType<typeof parseSprites>>>()
export function loadSprites(url: string) {
  let p = spriteCache.get(url)
  if (!p) {
    p = fetch(url).then((r) => {
      if (!r.ok) throw new Error(`gagal memuat ${url}`)
      return r.arrayBuffer().then(parseSprites)
    })
    spriteCache.set(url, p)
  }
  return p
}
