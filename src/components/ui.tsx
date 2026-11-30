import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import StoneSwatch from './StoneSwatch'
import { useEnquiry } from './EnquiryProvider'
import type { Pattern } from '../data/products'

export function SectionHeading({
  eyebrow,
  title,
  text,
  align = 'center',
  light = false,
}: {
  eyebrow?: string
  title: ReactNode
  text?: string
  align?: 'center' | 'left'
  light?: boolean
}) {
  return (
    <div className={`mb-10 sm:mb-14 ${align === 'center' ? 'mx-auto max-w-3xl text-center' : 'max-w-2xl'}`} data-aos="fade-up">
      {eyebrow && <p className={`eyebrow ${light ? '!text-gold-light' : ''}`}>{eyebrow}</p>}
      <h2 className={`mt-3 text-4xl leading-[1.05] sm:text-5xl lg:text-6xl ${light ? '!text-cream' : ''}`}>{title}</h2>
      <span className={`mt-5 block h-px w-20 bg-gradient-to-r from-gold to-transparent ${align === 'center' ? 'mx-auto' : ''}`} />
      {text && <p className={`mt-5 text-base leading-relaxed sm:text-lg ${light ? 'text-cream/70' : 'text-bronze/70'}`}>{text}</p>}
    </div>
  )
}

/** Compact hero banner for inner pages. */
export function PageHero({
  eyebrow,
  title,
  text,
  colour = 'Beige',
  pattern = 'veined',
}: {
  eyebrow: string
  title: ReactNode
  text?: string
  colour?: string
  pattern?: Pattern
}) {
  return (
    <section className="relative isolate overflow-hidden bg-bronze pb-16 pt-32 sm:pb-20 sm:pt-40 lg:pb-24 lg:pt-48">
      <div className="absolute inset-0 -z-10 opacity-25">
        <StoneSwatch colour={colour} pattern={pattern} seed={7} />
      </div>
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-bronze/70 via-bronze/80 to-bronze" />
      <div className="container-x max-w-4xl text-center" data-aos="fade-up">
        <p className="eyebrow !text-gold-light">{eyebrow}</p>
        <h1 className="mt-4 text-5xl !text-cream sm:text-6xl lg:text-7xl">{title}</h1>
        <span className="mx-auto mt-6 block h-px w-24 bg-gradient-to-r from-transparent via-gold-light to-transparent" />
        {text && <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-cream/75 sm:text-lg">{text}</p>}
      </div>
    </section>
  )
}

/** Dark call-to-action band reused across pages. */
export function CtaBand({
  title = 'Looking for the perfect stone for your project?',
  text = 'Tell us what you are looking for. Our team will help you explore suitable options and provide pricing based on your requirements.',
  primary = 'Request Pricing',
  secondary,
}: {
  title?: string
  text?: string
  primary?: string
  secondary?: { to: string; label: string }
}) {
  const { openEnquiry } = useEnquiry()
  return (
    <section className="relative isolate overflow-hidden bg-bronze section-y">
      <div className="absolute inset-0 -z-10 opacity-20">
        <StoneSwatch colour="Brown" pattern="veined" seed={11} />
      </div>
      <div className="container-x max-w-3xl text-center" data-aos="zoom-in-up">
        <h2 className="text-4xl !text-cream sm:text-5xl lg:text-6xl">{title}</h2>
        <p className="mx-auto mt-5 max-w-xl text-cream/70 sm:text-lg">{text}</p>
        <div className="mt-8 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center">
          <button onClick={() => openEnquiry()} className="btn-light">
            {primary.toUpperCase()}
          </button>
          <Link to={secondary?.to ?? '/contact'} className="btn-outline-light">
            {(secondary?.label ?? 'Contact Our Team').toUpperCase()} <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </section>
  )
}
