import markGold from '../assets/brand/logo-mark.png'
import markDeep from '../assets/brand/logo-mark-dark.png'

interface Props {
  /** true on dark backgrounds (gold mark, cream text); false on light ones (deeper gold mark, dark text) */
  light?: boolean
  className?: string
}

/** JMG house monogram (transparent PNG) beside the company name. */
export default function Logo({ light = false, className = '' }: Props) {
  const main = light ? 'text-cream' : 'text-gold-dark'
  const sub = light ? 'text-gold-soft' : 'text-gold'
  return (
    <span className={`inline-flex items-center gap-2.5 sm:gap-3 ${className}`}>
      <img src={light ? markGold : markDeep} alt="" width={480} height={413} className="h-10 w-auto shrink-0 sm:h-12" />
      <span className="flex flex-col whitespace-nowrap leading-none">
        <span className={`font-display text-xl font-bold tracking-[0.18em] sm:text-2xl ${main}`}>JOYS</span>
        <span className={`mt-1 text-[9px] font-semibold uppercase tracking-[0.22em] sm:text-[10px] ${sub}`}>
          Marbles &amp; Granites
        </span>
      </span>
      <span className="sr-only">Joys Marbles &amp; Granites</span>
    </span>
  )
}
