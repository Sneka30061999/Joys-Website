import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { Menu, X } from 'lucide-react'
import Logo from './Logo'
import { useEnquiry } from './EnquiryProvider'
import { NAV_LINKS } from '../config'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menu, setMenu] = useState(false)
  const { pathname } = useLocation()
  const { openEnquiry } = useEnquiry()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => setMenu(false), [pathname])

  useEffect(() => {
    document.body.style.overflow = menu ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [menu])

  const darkHero =
    ['/', '/products', '/projects', '/industries', '/sourcing', '/faqs', '/privacy-policy', '/terms-and-conditions'].includes(pathname)
  const light = darkHero && !scrolled && !menu

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled || menu ? 'border-b border-mist bg-cream/90 py-2.5 shadow-sm backdrop-blur-md' : 'bg-transparent py-4'
      }`}
    >
      <div className="container-x flex items-center justify-between gap-4">
        <Link to="/" aria-label="Joys Marbles & Granites – home">
          <Logo light={light} />
        </Link>

        <nav className="hidden items-center gap-0.5 xl:flex" aria-label="Primary">
          {NAV_LINKS.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              end={l.to === '/'}
              className={({ isActive }) =>
                `relative whitespace-nowrap rounded-full px-3 py-2 text-sm 2xl:px-4 font-medium tracking-wide transition ${
                  isActive ? `${light ? 'text-cream after:bg-gold-light' : 'text-gold-dark after:bg-gold'} after:absolute after:inset-x-3 2xl:after:inset-x-4 after:bottom-1 after:h-px` : light ? 'text-cream/80 hover:text-cream' : 'text-bronze/75 hover:text-gold'
                }`
              }
            >
              {l.label}
            </NavLink>
          ))}
        </nav>

        <div className="hidden items-center gap-3 xl:flex">
          <button onClick={() => openEnquiry()} className="btn-gold px-5 py-2.5 text-xs">
            REQUEST A QUOTE
          </button>
        </div>

        <button
          className={`grid h-11 w-11 place-items-center rounded-full border xl:hidden ${light ? 'border-cream/50 text-cream' : 'border-gold/40 text-gold'}`}
          onClick={() => setMenu((m) => !m)}
          aria-label={menu ? 'Close menu' : 'Open menu'}
          aria-expanded={menu}
        >
          {menu ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* Mobile / tablet drawer */}
      <div
        className={`fixed inset-x-0 top-[var(--nav-h,64px)] h-[calc(100dvh-var(--nav-h,64px))] overflow-y-auto bg-cream transition-all duration-300 xl:hidden ${
          menu ? 'visible opacity-100' : 'invisible opacity-0'
        }`}
        style={{ ['--nav-h' as string]: '64px' }}
      >
        <nav className="container-x flex flex-col py-6" aria-label="Mobile">
          {NAV_LINKS.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              end={l.to === '/'}
              className={({ isActive }) =>
                `border-b border-mist py-4 font-display text-3xl ${isActive ? 'text-gold' : 'text-gold-dark'}`
              }
            >
              {l.label}
            </NavLink>
          ))}
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <button onClick={() => { setMenu(false); openEnquiry() }} className="btn-gold flex-1">
              REQUEST A QUOTE
            </button>
          </div>
        </nav>
      </div>
    </header>
  )
}
