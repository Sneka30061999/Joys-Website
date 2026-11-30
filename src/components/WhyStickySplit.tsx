import { Award, Building2, HandHelping, Layers, MapPinned, MessageCircle } from 'lucide-react'
import StoneSwatch from './StoneSwatch'
import { waLink } from '../lib/utils'

const WHY = [
  { icon: Award, t: 'Experience Since 1998', d: 'Decades of experience in the natural stone trading industry.', colour: 'Beige', pattern: 'veined' },
  { icon: Layers, t: 'Diverse Stone Selection', d: 'Multiple natural stone categories to meet different architectural and construction requirements.', colour: 'Green', pattern: 'veined' },
  { icon: MapPinned, t: 'Requirement-Based Sourcing', d: 'Ability to source materials from different parts of India based on project requirements.', colour: 'Brown', pattern: 'veined' },
  { icon: Building2, t: 'Residential & Commercial', d: 'Serving individual customers as well as larger construction and institutional requirements.', colour: 'Black', pattern: 'speckled' },
  { icon: HandHelping, t: 'Personalised Assistance', d: 'Helping customers identify suitable materials based on their project needs.', colour: 'Grey', pattern: 'grain' },
] as const

const TAG = 'Premium materials. Decades of experience.'

/**
 * Why Choose Us – on desktop the heading stays pinned on the left while the five reasons scroll past on the right.
 * On mobile and tablet it falls back to a normal stacked layout. Needs no `overflow: hidden` ancestor.
 */
export default function WhyStickySplit() {
  return (
    <section className="section-y">
      <div className="container-x">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.35fr] lg:gap-16">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <div className="mb-6 max-w-3xl sm:mb-8" data-aos="fade-up">
              <p className="eyebrow">Why Choose Us</p>
              <h2 className="mt-3 text-4xl leading-[1.05] sm:text-5xl lg:text-6xl">Stone, sourced with care.</h2>
              <span className="mt-5 block h-px w-20 bg-gradient-to-r from-gold to-transparent" />
            </div>
            <p className="max-w-md text-bronze/70" data-aos="fade-up">
              Five reasons builders, architects and homeowners keep coming back to Joys Marbles &amp; Granites.
            </p>
            <p className="mt-6 font-display text-2xl text-gold-dark sm:mt-8 sm:text-3xl">{TAG}</p>
            <div className="mt-6">
              <a href={waLink()} target="_blank" rel="noreferrer" className="btn-gold">
                <MessageCircle size={16} /> WHATSAPP US
              </a>
            </div>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 sm:gap-6 lg:block lg:space-y-6">
            {WHY.map((w, i) => (
              <article key={w.t} className="card card-hover group overflow-hidden" data-aos="fade-up">
                <div className="relative isolate h-28 overflow-hidden">
                  <div className="absolute inset-0 -z-10 transition duration-700 group-hover:scale-110">
                    <StoneSwatch colour={w.colour} pattern={w.pattern} seed={i * 2 + 9} />
                  </div>
                  <span className="absolute inset-0 -z-10 bg-gradient-to-r from-bronze/70 to-transparent" />
                  <span className="absolute bottom-3 left-5 font-display text-5xl font-bold text-cream sm:left-6">{String(i + 1).padStart(2, '0')}</span>
                </div>
                <div className="flex items-start gap-4 p-5 sm:gap-5 sm:p-6">
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-gold text-cream">
                    <w.icon size={22} />
                  </span>
                  <div>
                    <h3 className="text-2xl">{w.t}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-bronze/70">{w.d}</p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
