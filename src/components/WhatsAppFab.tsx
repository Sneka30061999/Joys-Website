import { useLocation } from 'react-router-dom'
import { productBySlug } from '../data/products'
import { productWaMessage, waLink } from '../lib/utils'

/**
 * Floating WhatsApp button on every page and screen size: gold outline circle
 * with a soft dark backing. On a product page the message is pre-filled with the stone's name.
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
      className="fixed bottom-4 right-4 z-40 flex h-14 w-14 items-center justify-center rounded-full border-[1.5px] border-[#D2B386] bg-[#120D09]/55 text-[#D2B386] backdrop-blur-md transition duration-200 hover:scale-105 hover:bg-[#D2B386] hover:text-[#120D09] focus-visible:outline-[3px] focus-visible:outline-offset-[3px] focus-visible:outline-[#D2B386] sm:bottom-6 sm:right-6 sm:h-[60px] sm:w-[60px]"
    >
      <svg width="28" height="28" viewBox="0 0 24 24" aria-hidden="true">
        <path
          d="M21 11.5a8.4 8.4 0 0 1-9 8.4 8.5 8.5 0 0 1-3.8-.9L3 21l1.9-5.1A8.4 8.4 0 0 1 3 11.5 8.5 8.5 0 0 1 12 3a8.4 8.4 0 0 1 9 8.5z"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="8.5" cy="11.5" r="1.1" fill="currentColor" />
        <circle cx="12" cy="11.5" r="1.1" fill="currentColor" />
        <circle cx="15.5" cy="11.5" r="1.1" fill="currentColor" />
      </svg>
    </a>
  )
}
