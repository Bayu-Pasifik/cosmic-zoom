import { useEffect, useState } from 'react'
import { CONTENT } from '../lib/content'
import { useCosmos } from '../store/useCosmos'

/** Kartu judul dunia: tampil besar sekitar 1,4 detik saat memasuki dunia, lalu menyusut ke pojok kiri atas. */
export function TitleCard() {
  const world = useCosmos((s) => s.world)
  const ready = useCosmos((s) => s.ready)
  const [big, setBig] = useState(true)
  useEffect(() => {
    if (!ready) return
    setBig(world > 0) // dunia 0 sudah punya hero
    const t = setTimeout(() => setBig(false), 1400)
    return () => clearTimeout(t)
  }, [world, ready])
  const c = CONTENT[world]
  return (
    <div className={`title-card ${big && ready ? 'big' : ''}`} key={world} aria-hidden="true">
      <span className="tc-n">{c.n}</span>
      <h1 className="tc-name">{c.name}</h1>
      <span className="tc-tag">{c.tagline}</span>
    </div>
  )
}
