import { useEffect, useState } from 'react'
import type { BufferGeometry } from 'three'
import { asset } from '../lib/assets'
import { loadPoints, loadSprites, spritesToGeometry, toGeometry } from '../lib/pointdata'

/** Memuat berkas titik biner (CZP1) menjadi geometri; null sampai selesai. */
export function usePointGeometry(file: string): BufferGeometry | null {
  const [g, setG] = useState<BufferGeometry | null>(null)
  useEffect(() => {
    let live = true
    loadPoints(asset(`data/${file}.bin`)).then((d) => live && setG(toGeometry(d)))
    return () => { live = false }
  }, [file])
  return g
}

export function useSpriteGeometry(file: string): BufferGeometry | null {
  const [g, setG] = useState<BufferGeometry | null>(null)
  useEffect(() => {
    let live = true
    loadSprites(asset(`data/${file}.bin`)).then((d) => live && setG(spritesToGeometry(d)))
    return () => { live = false }
  }, [file])
  return g
}

export function useJson<T>(file: string): T | null {
  const [v, setV] = useState<T | null>(null)
  useEffect(() => {
    let live = true
    fetch(asset(`data/${file}.json`)).then((r) => r.json()).then((j) => live && setV(j))
    return () => { live = false }
  }, [file])
  return v
}
