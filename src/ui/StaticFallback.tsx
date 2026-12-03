import { CONTENT } from '../lib/content'
import { asset } from '../lib/assets'

/** Halaman statis bila WebGL tidak ada atau kanvas gagal: lima dunia sebagai artikel biasa. */
export function StaticFallback({ reason }: { reason: string }) {
  return (
    <main className="static">
      <header>
        <h1>Cosmic Zoom</h1>
        <p>Perjalanan dari Tata Surya ke tepi alam semesta teramati.</p>
        <p className="static-note">{reason} Berikut ringkasan tanpa tampilan 3D.</p>
      </header>
      {CONTENT.map((c, i) => (
        <section key={c.n}>
          <img src={asset(`fallback/world-${i}.webp`)} alt={`Ilustrasi konsep: ${c.name}`} loading={i ? 'lazy' : 'eager'} width={1344} height={768} />
          <div className="panel-meta">{c.n} · {c.size}</div>
          <h2>{c.name}: {c.title}</h2>
          <p>{c.body}</p>
          <p className="panel-fact">{c.fact}</p>
        </section>
      ))}
    </main>
  )
}
