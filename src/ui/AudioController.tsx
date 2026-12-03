import { useEffect } from 'react'
import { useCosmos } from '../store/useCosmos'
import { setEnabled, setWorld, whoosh } from '../lib/audio'

const KEY = 'cosmic-zoom:audio'

/** Menjalankan audio sesuai store. Preferensi tersimpan, tetapi baru berbunyi setelah interaksi pertama (kebijakan browser). */
export function AudioController() {
  const audio = useCosmos((s) => s.audio)
  const world = useCosmos((s) => s.world)

  useEffect(() => {
    if (localStorage.getItem(KEY) !== 'on') return
    const resume = () => {
      if (!useCosmos.getState().audio) useCosmos.getState().toggleAudio()
    }
    window.addEventListener('pointerdown', resume, { once: true })
    window.addEventListener('keydown', resume, { once: true })
    return () => {
      window.removeEventListener('pointerdown', resume)
      window.removeEventListener('keydown', resume)
    }
  }, [])

  useEffect(() => {
    setEnabled(audio)
    localStorage.setItem(KEY, audio ? 'on' : 'off')
  }, [audio])

  useEffect(() => {
    setWorld(world)
    if (world > 0) whoosh()
  }, [world])

  return null
}
