import { useEffect, useMemo, useRef, type PointerEvent } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import StoneSwatch from './StoneSwatch'
import { CATEGORIES, PRODUCTS } from '../data/products'

const CARDS = CATEGORIES.map((c, i) => {
  const list = PRODUCTS.filter((p) => p.category === c.id)
  return { ...c, colour: list[0].colour, count: list.length, seed: i * 9 + 4 }
})
type Card = (typeof CARDS)[number]
const STEP = 360 / CARDS.length // degrees between cards

/**
 * Spins the ring by writing the transform straight to the DOM (no React re-render per frame).
 * It starts turning as soon as the section scrolls into view and keeps turning, easing to a stop
 * only while the pointer is over a card (or a card has keyboard focus), then easing back up.
 */
function useSpin(speed: number) {
  const wrap = useRef<HTMLDivElement>(null)
  const ring = useRef<HTMLDivElement>(null)
  const hold = useRef(false)
  const vis = useRef(false)

  useEffect(() => {
    const io = new IntersectionObserver(([e]) => { vis.current = e.isIntersecting }, { threshold: 0.1 })
    if (wrap.current) io.observe(wrap.current)
    let angle = 0
    let factor = 0 // 0 = stopped, 1 = full speed (eased)
    let last = -1
    let raf = 0
    const tick = (t: number) => {
      const dt = last < 0 ? 0 : Math.min(Math.max((t - last) / 1000, 0), 0.05)
      last = t
      const target = vis.current && !hold.current ? 1 : 0
      factor += (target - factor) * Math.min(1, dt * 6)
      if (factor > 0.002 && ring.current) {
        angle += speed * factor * dt
        ring.current.style.transform = `translateZ(calc(var(--r) * -1)) rotateY(${angle}deg)`
      }
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => { cancelAnimationFrame(raf); io.disconnect() }
  }, [speed])

  /** Spread onto each card: pauses only while that card is hovered / focused. */
  const bind = {
    onPointerEnter: (e: PointerEvent) => { if (e.pointerType === 'mouse') hold.current = true },
    onPointerLeave: () => { hold.current = false },
    onFocus: () => { hold.current = true },
    onBlur: () => { hold.current = false },
  }
  return { wrap, ring, bind }
}

function Face({ c, className = '' }: { c: Card; className?: string }) {
  return (
    <Link to={`/products?category=${c.id}`} className={`group relative isolate flex flex-col justify-end overflow-hidden rounded-3xl shadow-2xl ${className}`}>
      <div className="absolute inset-0 -z-10 transition duration-700 group-hover:scale-110">
        <StoneSwatch colour={c.colour} pattern={c.pattern} seed={c.seed} />
      </div>
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-bronze/90 via-bronze/35 to-transparent" />
      <div className="p-5 text-cream sm:p-6 lg:p-7">
        <p className="text-[10px] uppercase tracking-[0.25em] text-gold-soft">{c.count} {c.count === 1 ? 'variety' : 'varieties'}</p>
        <h3 className="mt-1 text-3xl !text-cream sm:text-4xl">{c.name}</h3>
        <p className="mt-2 max-w-xs text-sm text-cream/75">{c.short}</p>
        <span className="mt-4 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-gold-soft transition group-hover:gap-4">
          Explore Collection <ArrowRight size={14} />
        </span>
      </div>
    </Link>
  )
}

/** Plain grid for visitors who prefer reduced motion. */
function StaticGrid() {
  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {CARDS.map((c) => <Face key={c.id} c={c} className="min-h-[300px]" />)}
    </div>
  )
}

function Ring() {
  const { wrap, ring, bind } = useSpin(14) // degrees per second
  return (
    <div ref={wrap}>
      {/* --cw = card width, --r = ring radius: mobile → tablet (640px) → desktop (1024px) */}
      <div
        className="relative h-[420px] [--cw:230px] [--r:215px] sm:h-[470px] sm:[--cw:290px] sm:[--r:270px] lg:h-[520px] lg:[--cw:330px] lg:[--r:310px]"
        style={{ perspective: 1700 }}
      >
        <div className="preserve-3d absolute left-1/2 top-1/2 h-[340px] w-[var(--cw)] -translate-x-1/2 -translate-y-1/2 sm:h-[390px] lg:h-[430px]" style={{ transform: 'rotateX(-9deg)' }}>
          <div ref={ring} className="preserve-3d absolute inset-0" style={{ transform: 'translateZ(calc(var(--r) * -1))' }}>
            {CARDS.map((c, i) => (
              <div key={c.id} {...bind} className="bf-hidden absolute inset-0" style={{ transform: `rotateY(${i * STEP}deg) translateZ(var(--r))` }}>
                <Face c={c} className="h-full" />
              </div>
            ))}
          </div>
        </div>
      </div>
      {/* floor shadow */}
      <div aria-hidden className="mx-auto -mt-4 h-8 w-2/3 max-w-xl rounded-full bg-bronze/25 blur-2xl" />
      <p className="mt-6 text-center text-xs uppercase tracking-[0.25em] text-gold/80">Hover a stone to pause · Tap to explore</p>
    </div>
  )
}

export default function CollectionRing() {
  const reduced = useMemo(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches, [])
  return reduced ? <StaticGrid /> : <Ring />
}
