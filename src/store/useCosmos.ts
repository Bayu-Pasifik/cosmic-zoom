import { create } from 'zustand'
import { QUALITY_ORDER, initialQuality, type Quality } from '../lib/motion'

interface CosmosState {
  progress: number // 0..1 seluruh perjalanan
  world: number // indeks dunia aktif
  audio: boolean
  ready: boolean
  quality: Quality
  focusId: string | null
  hoverId: string | null
  setFocus: (id: string | null) => void
  setHover: (id: string | null) => void
  setProgress: (p: number) => void
  setWorld: (w: number) => void
  setReady: () => void
  lowerQuality: () => void
  toggleAudio: () => void
}

export const useCosmos = create<CosmosState>((set) => ({
  progress: 0,
  world: 0,
  audio: false,
  ready: false,
  quality: initialQuality(),
  focusId: null,
  hoverId: null,
  setFocus: (focusId) => set({ focusId }),
  setHover: (hoverId) => set((s) => (s.hoverId === hoverId ? s : { hoverId })),
  setProgress: (progress) => set({ progress }),
  setWorld: (world) => set({ world }),
  setReady: () => set({ ready: true }),
  lowerQuality: () => set((s) => ({ quality: QUALITY_ORDER[Math.min(QUALITY_ORDER.length - 1, QUALITY_ORDER.indexOf(s.quality) + 1)] })),
  toggleAudio: () => set((s) => ({ audio: !s.audio })),
}))
