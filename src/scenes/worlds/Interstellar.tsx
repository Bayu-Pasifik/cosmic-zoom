import { useMemo } from 'react'
import { BufferAttribute, BufferGeometry } from 'three'
import { Bubble } from '../Bubble'
import { PointCloud } from '../PointCloud'
import { Tag } from '../Tag'
import { useJson, usePointGeometry } from '../usePointData'

interface Named { name: string; dLy: number; pos: [number, number, number] }
const LABELS: Record<string, string> = {
  'Rigil Kentaurus': 'Alpha Centauri',
  "Barnard's Star": "Bintang Barnard",
  'Wolf 359': 'Wolf 359',
  Sirius: 'Sirius',
  Procyon: 'Procyon',
  'Epsilon Eridani': 'Epsilon Eridani',
  'Tau Ceti': 'Tau Ceti',
  Altair: 'Altair',
  Vega: 'Vega',
}

/** Dunia 1: Matahari, heliosfer, 5 rb bintang HYG (jarak dipetakan non-linear), label bintang tetangga. */
export function Interstellar() {
  const stars = usePointGeometry('stars')
  const named = useJson<Named[]>('stars-named')
  const sun = useMemo(() => {
    const g = new BufferGeometry()
    g.setAttribute('position', new BufferAttribute(new Float32Array([0, 0, 0]), 3))
    g.setAttribute('color', new BufferAttribute(new Float32Array([1, 0.85, 0.6]), 3))
    g.setAttribute('aSize', new BufferAttribute(new Float32Array([1]), 1))
    return g
  }, [])
  const labeled = (named ?? []).filter((s) => LABELS[s.name])
  return (
    <>
      <PointCloud geometry={sun} size={14} gain={1.6} />
      <Bubble radius={46} scale={[1.35, 0.9, 1]} color="#8fb8ff" power={2.2} />
      {stars && <PointCloud geometry={stars} size={4.5} twinkle={1} gain={1.4} />}
      {labeled.map((s) => (
        <Tag key={s.name} world={1} position={s.pos} title={LABELS[s.name]} sub={`${s.dLy.toLocaleString('id-ID', { maximumFractionDigits: 1 })} th. cahaya`} />
      ))}
    </>
  )
}
