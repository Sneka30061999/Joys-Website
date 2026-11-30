import { useState, type CSSProperties } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'

export interface Faq {
  q: string
  a: string
}

const num = (i: number) => String(i + 1).padStart(2, '0')

/** Questions orbit on a rotating 3D cylinder; the front card's answer shows beneath. */
export default function StoneRing({ items }: { items: readonly Faq[] }) {
  const [a, setA] = useState(0) // running rotation step (can go negative)
  const n = items.length
  const cur = ((a % n) + n) % n
  const step = 360 / n

  return (
    <div>
      <div className="relative overflow-hidden py-6" style={{ perspective: 1500 }}>
        <div
          className="ring"
          style={{ ['--n' as string]: n, ['--step' as string]: `${step}deg`, transform: `translateZ(calc(var(--r) * -1)) rotateY(${-a * step}deg)` } as CSSProperties}
        >
          {items.map((f, i) => {
            const front = i === cur
            return (
              <button
                key={f.q}
                className={`ring-card flex flex-col justify-between rounded-2xl border p-4 text-left shadow-xl sm:p-5 ${front ? 'border-gold bg-gold text-cream' : 'border-mist bg-white/90 text-gold-dark'}`}
                style={{ ['--i' as string]: i, opacity: front ? 1 : 0.55 } as CSSProperties}
                onClick={() => setA(a + (((i - cur + n + n / 2) % n) - n / 2))}
                aria-label={f.q}
                aria-current={front}
              >
                <span className={`font-display text-3xl font-bold sm:text-4xl ${front ? 'text-gold-soft' : 'text-gold/30'}`}>{num(i)}</span>
                <span className="font-display text-base font-semibold leading-snug sm:text-xl lg:text-2xl">{f.q}</span>
              </button>
            )
          })}
        </div>
      </div>

      <div className="mt-4 flex items-center justify-center gap-4">
        <button onClick={() => setA(a - 1)} aria-label="Previous question" className="grid h-12 w-12 place-items-center rounded-full border border-gold text-gold transition hover:bg-gold hover:text-cream">
          <ChevronLeft />
        </button>
        <span className="min-w-16 text-center text-xs font-semibold uppercase tracking-[0.25em] text-gold">
          {num(cur)} / {n}
        </span>
        <button onClick={() => setA(a + 1)} aria-label="Next question" className="grid h-12 w-12 place-items-center rounded-full border border-gold text-gold transition hover:bg-gold hover:text-cream">
          <ChevronRight />
        </button>
      </div>

      <div key={cur} className="rise-3d mx-auto mt-8 max-w-2xl rounded-3xl border border-gold/30 bg-white p-6 shadow-2xl shadow-gold/10 sm:p-8" style={{ perspective: 800 }} aria-live="polite">
        <h3 className="text-2xl sm:text-3xl">{items[cur].q}</h3>
        <p className="mt-3 leading-relaxed text-bronze/75">{items[cur].a}</p>
      </div>
    </div>
  )
}
