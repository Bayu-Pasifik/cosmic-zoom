export interface WorldDef {
  id: string
  name: string
  /** eksponen log10 dari ukuran tampilan dalam meter */
  logMeters: number
  accent: string
  bg: string
  bloom: number
}

export const WORLDS: WorldDef[] = [
  { id: 'solar', name: 'Tata Surya', logMeters: 13.2, accent: '#FFC46B', bg: '#05060A', bloom: 0.7 },
  { id: 'interstellar', name: 'Ruang Antar Bintang', logMeters: 17.3, accent: '#8FB8FF', bg: '#04060C', bloom: 0.5 },
  { id: 'milkyway', name: 'Bima Sakti', logMeters: 21, accent: '#FFD9A0', bg: '#07050C', bloom: 0.9 },
  { id: 'clusters', name: 'Gugus Galaksi', logMeters: 24.2, accent: '#C8A0FF', bg: '#05070C', bloom: 0.6 },
  { id: 'universe', name: 'Alam Semesta Teramati', logMeters: 26.9, accent: '#FF7A45', bg: '#070403', bloom: 0.8 },
]
