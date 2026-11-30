interface Props {
  light?: boolean
  className?: string
}

/**
 * Placeholder wordmark. To use the real logo, replace the contents with:
 *   <img src="/logo.png" alt="Joys Marbles & Granites" className="h-10 w-auto" />
 */
export default function Logo({ light = false, className = '' }: Props) {
  const main = light ? 'text-cream' : 'text-gold-dark'
  const sub = light ? 'text-gold-soft' : 'text-gold'
  return (
    <span className={`inline-flex items-center gap-3 ${className}`}>
      <svg viewBox="0 0 48 48" className="h-10 w-10 shrink-0" aria-hidden="true">
        <rect x="3" y="3" width="42" height="42" rx="10" fill="none" stroke={light ? '#e9dfcb' : '#735a37'} strokeWidth="2" />
        <path d="M10 36 L24 10 L38 36 Z" fill="none" stroke={light ? '#a58a5c' : '#a58a5c'} strokeWidth="1.5" />
        <text x="24" y="33" textAnchor="middle" fontFamily="Cormorant Garamond, Georgia, serif" fontWeight="700" fontSize="19" fill={light ? '#fcf9f3' : '#735a37'}>
          JM
        </text>
      </svg>
      <span className="flex flex-col leading-none">
        <span className={`font-display text-xl font-bold tracking-[0.18em] sm:text-2xl ${main}`}>JOYS</span>
        <span className={`mt-1 text-[9px] font-semibold uppercase tracking-[0.22em] sm:text-[10px] ${sub}`}>
          Marbles &amp; Granites
        </span>
      </span>
    </span>
  )
}
