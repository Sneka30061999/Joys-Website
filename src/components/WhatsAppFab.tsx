import { useLocation } from 'react-router-dom'
import { productBySlug } from '../data/products'
import { productWaMessage, waLink } from '../lib/utils'

/**
 * Floating WhatsApp button on every public page and screen size: brown disc with a gold ring,
 * a gentle bounce, a pulsing halo and a green "online" dot. Respects reduced-motion (see index.css).
 * On a product page the message is pre-filled with the stone's name.
 */
export default function WhatsAppFab() {
  const { pathname } = useLocation()
  const match = pathname.match(/^\/products\/([^/]+)/)
  const product = match ? productBySlug(match[1]) : undefined

  return (
    <a
      href={waLink(product ? productWaMessage(product.name) : undefined)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      className="group fixed bottom-4 right-4 z-40 rounded-full focus-visible:outline-[3px] focus-visible:outline-offset-[4px] focus-visible:outline-[#c9a45c] sm:bottom-6 sm:right-6"
    >
      <span className="wa-bounce relative flex h-14 w-14 items-center justify-center rounded-full border-2 border-[#c9a45c] bg-[#6b4f2a] text-[#f3e6c8] shadow-lg shadow-black/30 transition-colors duration-200 group-hover:bg-[#7d5c31] sm:h-[60px] sm:w-[60px]">
        <span className="wa-ring pointer-events-none absolute -inset-0.5 rounded-full border-2 border-[#c9a45c]" aria-hidden="true" />
        <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="relative">
          <path d="M3 21l1.65-3.8a9 9 0 1 1 3.4 2.9L3 21" />
          <path d="M9 10a.5.5 0 0 0 1 0V9a.5.5 0 0 0-1 0v1a5 5 0 0 0 5 5h1a.5.5 0 0 0 0-1h-1a.5.5 0 0 0 0 1" />
        </svg>
        <span className="absolute -right-0.5 -top-0.5 h-3.5 w-3.5 rounded-full border-2 border-[#1b1612] bg-[#25d366]" aria-hidden="true" />
      </span>
    </a>
  )
}
