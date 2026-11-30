import { Check } from 'lucide-react'

/** Highlight phrases shown in the strip. Edit freely. */
const HIGHLIGHTS = [
  'Wide variety of imported & Indian stones',
  'Bulk supply for projects',
  'Custom sizing available',
  'Reliable delivery timelines',
  'Precision cutting & finishing',
  'Trusted since 1998',
]

function Row({ hidden = false }: { hidden?: boolean }) {
  return (
    <div className="flex shrink-0 items-center" aria-hidden={hidden || undefined}>
      {HIGHLIGHTS.map((t) => (
        <span key={t} className="flex items-center gap-2.5 whitespace-nowrap pr-10 font-display text-base font-semibold text-gold-soft sm:pr-14 sm:text-lg lg:text-xl">
          <Check size={18} strokeWidth={3} className="shrink-0 text-gold-light" /> {t}
        </span>
      ))}
    </div>
  )
}

/** Gold-on-dark scrolling strip. Content is rendered twice and slid by -50% for a seamless loop. */
export default function MarqueeStrip() {
  return (
    <div className="mq overflow-hidden border-y border-gold/40 bg-[#101010] py-3.5 sm:py-4" aria-label="Highlights">
      <div className="mq-track" style={{ ['--dur' as string]: '38s' }}>
        <Row />
        {/* duplicate for the seamless loop – hidden from screen readers */}
        <Row hidden />
      </div>
    </div>
  )
}
