import { useEffect } from 'react'
import { CONTENT } from '../lib/content'
import { WORLDS } from '../lib/worlds'
import { jumpTo } from '../lib/input'
import { worldStart } from '../lib/scale'
import { useCosmos } from '../store/useCosmos'

/** Teks lengkap untuk pembaca layar, pengumuman dunia aktif, dan pintasan angka 1-5 untuk melompat. */
export function ScreenReader() {
  const world = useCosmos((s) => s.world)
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.ctrlKey || e.metaKey || e.altKey) return
      const n = Number(e.key)
      if (n >= 1 && n <= WORLDS.length) jumpTo(worldStart(n - 1))
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])
  return (
    <>
      <p className="sr-only" role="status" aria-live="polite">
        Dunia {world + 1} dari {WORLDS.length}: {CONTENT[world].name}. {CONTENT[world].tagline}
      </p>
      <div className="sr-only">
        <h1>Cosmic Zoom: dari Tata Surya ke alam semesta teramati</h1>
        <p>Gulir, tombol panah, PageUp/PageDown, atau tombol angka 1 sampai 5 untuk berpindah dunia.</p>
        {CONTENT.map((c) => (
          <section key={c.n}>
            <h2>{c.name}: {c.title}</h2>
            <p>Skala sekitar {c.size}. {c.body}</p>
            <p>{c.fact}</p>
          </section>
        ))}
      </div>
    </>
  )
}
