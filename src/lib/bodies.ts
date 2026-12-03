import { Vector3 } from 'three'
import { EARTH, MOON, PLANETS, SUN_RADIUS, planetPos } from './solar'

/** Benda langit yang bisa diklik di dunia 0 (posisi dalam unit lokal dunia 0). */
export interface Body {
  id: string
  name: string
  sub: string
  fact: string
  pos: Vector3
  radius: number
}

const earth = planetPos(EARTH.orbit, EARTH.angle)
const moon: [number, number, number] = [earth[0] + MOON.dist * 0.8, 0.8, earth[2] + MOON.dist * 0.6]

const INFO: Record<string, { name: string; sub: string; fact: string }> = {
  sun: { name: 'Matahari', sub: 'bintang tipe G · 1,39 juta km', fact: 'Menampung 99,86% massa Tata Surya. Cahayanya butuh sekitar 8 menit 20 detik untuk sampai ke Bumi.' },
  mercury: { name: 'Merkurius', sub: '0,39 AU · 88 hari per orbit', fact: 'Planet terkecil dan terdekat dengan Matahari. Suhu siang sekitar 430 °C, malam turun sampai −180 °C.' },
  venus: { name: 'Venus', sub: '0,72 AU · 225 hari per orbit', fact: 'Atmosfer karbon dioksida tebal membuatnya planet terpanas, sekitar 465 °C. Berputar terbalik dan sangat lambat.' },
  earth: { name: 'Bumi', sub: '1 AU · 12.742 km', fact: 'Satu-satunya tempat yang kita tahu berkehidupan. Sekitar 71% permukaannya tertutup air.' },
  moon: { name: 'Bulan', sub: '384.400 km dari Bumi', fact: 'Selalu menghadapkan sisi yang sama ke Bumi. Menjauh sekitar 3,8 cm per tahun.' },
  mars: { name: 'Mars', sub: '1,5 AU · 687 hari per orbit', fact: 'Rumah gunung berapi Olympus Mons, hampir tiga kali tinggi Everest. Warna merahnya berasal dari besi oksida.' },
  jupiter: { name: 'Jupiter', sub: '5,2 AU · 11,9 tahun per orbit', fact: 'Raksasa gas terbesar. Bintik Merah Besarnya badai yang sudah berlangsung lebih dari 300 tahun.' },
  saturn: { name: 'Saturnus', sub: '9,6 AU · 29 tahun per orbit', fact: 'Cincinnya membentang ratusan ribu km tetapi tebalnya hanya sekitar belasan meter. Kerapatannya lebih kecil dari air.' },
  uranus: { name: 'Uranus', sub: '19 AU · 84 tahun per orbit', fact: 'Berputar miring hampir 98°, jadi seolah menggelinding mengitari Matahari.' },
  neptune: { name: 'Neptunus', sub: '30 AU · 165 tahun per orbit', fact: 'Angin tercepat di Tata Surya, sampai sekitar 2.100 km/jam. Ditemukan lewat perhitungan matematika sebelum terlihat teleskop.' },
}

const mk = (id: string, pos: [number, number, number], radius: number): Body => ({ id, ...INFO[id], pos: new Vector3(...pos), radius })

export const BODIES: Body[] = [
  mk('sun', [0, 0, 0], SUN_RADIUS),
  mk('earth', earth, EARTH.radius),
  mk('moon', moon, MOON.radius),
  ...PLANETS.map((p) => mk(p.id, planetPos(p.orbit, p.angle), p.radius)),
]

export const bodyById = (id: string | null) => (id ? BODIES.find((b) => b.id === id) ?? null : null)
