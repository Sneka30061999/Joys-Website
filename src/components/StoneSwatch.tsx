import { useId } from 'react'
import { PALETTE, type Pattern } from '../data/products'

interface Props {
  colour?: string
  pattern?: Pattern
  seed?: number
  className?: string
  label?: string
}

/**
 * Procedural stone texture (SVG feTurbulence) – a lightweight stand-in for
 * product photography. Once real photos exist, swap this for <img>.
 */
export default function StoneSwatch({ colour = 'Beige', pattern = 'veined', seed = 3, className = '', label }: Props) {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, '')
  const { base, vein } = PALETTE[colour] ?? PALETTE.Beige
  const id = `s${uid}`

  const hex = (h: string) => {
    const n = parseInt(h.slice(1), 16)
    return [(n >> 16) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255]
  }
  const [vr, vg, vb] = hex(vein)

  let filter: React.ReactNode
  switch (pattern) {
    case 'veined':
      filter = (
        <>
          <feTurbulence type="fractalNoise" baseFrequency="0.006 0.018" numOctaves="4" seed={seed} />
          <feColorMatrix values={`0 0 0 0 ${vr}  0 0 0 0 ${vg}  0 0 0 0 ${vb}  1 0 0 0 0`} />
          <feComponentTransfer>
            <feFuncA type="table" tableValues="0 0 0 0 0.08 0.95 0.08 0 0 0 0" />
          </feComponentTransfer>
        </>
      )
      break
    case 'grain':
      filter = (
        <>
          <feTurbulence type="fractalNoise" baseFrequency="0.035 0.5" numOctaves="3" seed={seed} />
          <feColorMatrix values={`0 0 0 0 ${vr}  0 0 0 0 ${vg}  0 0 0 0 ${vb}  1.2 0 0 0 -0.35`} />
        </>
      )
      break
    case 'sparkle':
      filter = (
        <>
          <feTurbulence type="fractalNoise" baseFrequency="1.1" numOctaves="1" seed={seed} />
          <feColorMatrix values={`0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 9 -6.4`} />
        </>
      )
      break
    default: // slate
      filter = (
        <>
          <feTurbulence type="fractalNoise" baseFrequency="0.012 0.06" numOctaves="5" seed={seed} />
          <feColorMatrix values={`0 0 0 0 ${vr}  0 0 0 0 ${vg}  0 0 0 0 ${vb}  1.4 0 0 0 -0.55`} />
        </>
      )
  }

  // Speckled granite drives alpha straight from high-frequency noise.
  const speckle = pattern === 'speckled'

  return (
    <svg
      viewBox="0 0 400 300"
      preserveAspectRatio="xMidYMid slice"
      className={`block h-full w-full ${className}`}
      role={label ? 'img' : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
    >
      <defs>
        <filter id={id} x="0" y="0" width="100%" height="100%" colorInterpolationFilters="sRGB">
          {speckle ? (
            <>
              <feTurbulence type="fractalNoise" baseFrequency="1.15" numOctaves="1" seed={seed} />
              <feColorMatrix values={`0 0 0 0 ${vr}  0 0 0 0 ${vg}  0 0 0 0 ${vb}  0 0 0 34 -19.6`} />
            </>
          ) : (
            filter
          )}
        </filter>
        <linearGradient id={`${id}g`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#fff" stopOpacity=".18" />
          <stop offset=".5" stopColor="#fff" stopOpacity="0" />
          <stop offset="1" stopColor="#000" stopOpacity=".22" />
        </linearGradient>
      </defs>
      <rect width="400" height="300" fill={base} />
      <rect width="400" height="300" filter={`url(#${id})`} />
      <rect width="400" height="300" fill={`url(#${id}g)`} />
    </svg>
  )
}
