import { Link } from 'react-router-dom'
import { Mail, MapPin, MessageCircle, Phone } from 'lucide-react'
import logoFull from '../assets/brand/logo-full.png'
import { NAV_LINKS, SITE } from '../config'
import { CATEGORIES } from '../data/products'
import { waLink } from '../lib/utils'

const SOCIALS = [
  { label: 'Instagram', href: SITE.social.instagram, icon: <><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r=".6" fill="currentColor" /></> },
  { label: 'Facebook', href: SITE.social.facebook, icon: <path d="M14 8h3V4h-3a4 4 0 0 0-4 4v3H7v4h3v6h4v-6h3l1-4h-4V8z" /> },
  { label: 'LinkedIn', href: SITE.social.linkedin, icon: <><path d="M7 10v8M7 6.5v.01M11 18v-8M11 13a3 3 0 0 1 6 0v5" /><rect x="3" y="3" width="18" height="18" rx="3" /></> },
]

export default function Footer() {
  return (
    <footer className="bg-bronze text-cream/80">
      <div className="container-x grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-4 lg:py-20">
        <div className="sm:col-span-2 lg:col-span-1">
          <img src={logoFull} alt="Joys Marbles & Granites – Luxury Marble & Granite" width={900} height={562} className="h-auto w-44 sm:w-52" />
          <p className="mt-5 max-w-xs text-sm leading-relaxed text-cream/65">
            Natural stone trading and supply since {SITE.established}. Marbles, granites, Kota stones, quartz and Kadapa stones, sourced across India for residential, commercial and large-scale projects.
          </p>
          <div className="mt-5 flex gap-3">
            {SOCIALS.map((so) => (
              <a key={so.label} href={so.href} aria-label={so.label} className="grid h-10 w-10 place-items-center rounded-full border border-cream/25 transition hover:border-gold-light hover:bg-gold hover:text-cream">
                <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{so.icon}</svg>
              </a>
            ))}
          </div>
        </div>

        <div>
          <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.25em] text-gold-light">Quick Links</h3>
          <ul className="mt-5 space-y-3 text-sm">
            {NAV_LINKS.map((l) => (
              <li key={l.to}>
                <Link to={l.to} className="transition hover:text-gold-light">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.25em] text-gold-light">Collections</h3>
          <ul className="mt-5 space-y-3 text-sm">
            {CATEGORIES.map((c) => (
              <li key={c.id}>
                <Link to={`/products?category=${c.id}`} className="transition hover:text-gold-light">
                  {c.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.25em] text-gold-light">Get in touch</h3>
          <ul className="mt-5 space-y-4 text-sm">
            <li className="flex gap-3"><MapPin size={16} className="mt-0.5 shrink-0 text-gold-light" />{SITE.address}</li>
            <li className="flex gap-3"><Phone size={16} className="mt-0.5 shrink-0 text-gold-light" /><a href={`tel:${SITE.phoneHref}`} className="hover:text-gold-light">{SITE.phoneDisplay}</a></li>
            <li className="flex gap-3"><Mail size={16} className="mt-0.5 shrink-0 text-gold-light" /><a href={`mailto:${SITE.email}`} className="break-all hover:text-gold-light">{SITE.email}</a></li>
            <li className="flex gap-3"><MessageCircle size={16} className="mt-0.5 shrink-0 text-gold-light" /><a href={waLink()} target="_blank" rel="noreferrer" className="hover:text-gold-light">WhatsApp us</a></li>
          </ul>
        </div>
      </div>

      <div className="border-t border-cream/10">
        <div className="container-x flex flex-col items-center justify-between gap-3 py-6 text-xs text-cream/50 sm:flex-row">
          <p>© {new Date().getFullYear()} {SITE.name}. All rights reserved.</p>
          <div className="flex gap-5">
            <Link to="/privacy-policy" className="hover:text-gold-light">Privacy Policy</Link>
            <Link to="/terms-and-conditions" className="hover:text-gold-light">Terms &amp; Conditions</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
