export interface WorldDef {
  id: string
  name: string
  /** eksponen log10 dari ukuran tampilan dalam meter */
  logMeters: number
  accent: string
  bg: string
  bloom: number
  /** posisi lokal titik "kita" (lokasi dunia sebelumnya) di dunia ini; menjadi origin frame kamera */
  entry: [number, number, number]
  /** teks di penanda "Anda di sini" untuk dunia ini */
  here: string
}

export const WORLDS: WorldDef[] = [
  { id: 'solar', name: 'Tata Surya', logMeters: 13.2, accent: '#FFC46B', bg: '#05060A', bloom: 0.7, entry: [0, 0, 0], here: 'Bumi' },
  { id: 'interstellar', name: 'Ruang Antar Bintang', logMeters: 17.3, accent: '#8FB8FF', bg: '#04060C', bloom: 0.5, entry: [0, 0, 0], here: 'Matahari' },
  { id: 'milkyway', name: 'Bima Sakti', logMeters: 21, accent: '#FFD9A0', bg: '#07050C', bloom: 0.45, entry: [3300, 0, 0], here: 'Lengan Orion' },
  { id: 'clusters', name: 'Gugus Galaksi', logMeters: 24.2, accent: '#C8A0FF', bg: '#05070C', bloom: 0.6, entry: [300, 120, -200], here: 'Bima Sakti · Local Group' },
  { id: 'universe', name: 'Alam Semesta Teramati', logMeters: 26.9, accent: '#FF7A45', bg: '#070403', bloom: 0.8, entry: [0, 0, 0], here: 'Supergugus Laniakea' },
]
