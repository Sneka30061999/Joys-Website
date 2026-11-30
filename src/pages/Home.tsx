import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import ProjectsStacking from '../components/ProjectsStacking'
import WhyStickySplit from '../components/WhyStickySplit'
import AboutFanned from '../components/AboutFanned'
import MarqueeStrip from '../components/MarqueeStrip'
import HeroVideo from '../components/HeroVideo'
import CollectionRing from '../components/CollectionRing'
import StoneSwatch from '../components/StoneSwatch'
import TrustTree from '../components/TrustTree'
import { CtaBand, SectionHeading } from '../components/ui'
import { useSeo } from '../hooks/useSeo'

const STATS = [
  { v: '1998', l: 'Established' },
  { v: '25+', l: 'Years of Experience' },
  { v: '5', l: 'Product Categories' },
  { v: 'India', l: 'Geographic Reach' },
]

export default function Home() {
  useSeo(undefined, 'Explore premium marbles, granites, Kota stones, quartz and Kadapa stones at Joys Marbles & Granites. Natural stone sourcing and supply for residential, commercial and construction projects.')

  return (
    <>
      {/* 1 ─ HERO */}
      <HeroVideo />

      {/* 2 ─ STATS */}
      <section className="relative z-10 -mt-1 border-y border-gold/20 bg-bronze text-cream">
        <div className="container-x grid grid-cols-2 gap-y-8 py-10 lg:grid-cols-4 lg:py-12">
          {STATS.map((s, i) => (
            <div key={s.l} className="text-center lg:border-r lg:border-cream/10 lg:last:border-0" data-aos="fade-up" data-aos-delay={i * 80}>
              <p className="font-display text-4xl font-bold text-gold-soft sm:text-5xl lg:text-6xl">{s.v}</p>
              <p className="mt-2 text-[11px] uppercase tracking-[0.22em] text-cream/60 sm:text-xs">{s.l}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 3 ─ ABOUT */}
      <AboutFanned />

      {/* 4 ─ COLLECTIONS */}
      <section className="section-y bg-mist/60">
        <div className="container-x">
          <SectionHeading eyebrow="Our Collections" title="Explore Our Collections" text="Five families of natural stone, each with its own character, strength and application." />
          <CollectionRing />
        </div>
      </section>

      <MarqueeStrip />

      {/* 5 ─ WHY US */}
      <WhyStickySplit />

      {/* 6 ─ TRUSTED PARTNERS */}
      <section className="section-y bg-mist/60">
        <div className="container-x">
          <SectionHeading eyebrow="Trusted Partners · A Tree of Trust" title="Built on Trust. Strengthened by Relationships." text="Companies and organisations that have been part of our professional journey." />
          <TrustTree />
        </div>
      </section>

      {/* 7 ─ PROJECTS */}
      <ProjectsStacking />

      {/* 8 ─ SOURCING */}
      <section className="relative isolate overflow-hidden bg-gold section-y text-cream">
        <div className="absolute inset-0 -z-10 opacity-15"><StoneSwatch colour="Beige" pattern="veined" seed={17} /></div>
        <div className="container-x grid items-center gap-8 lg:grid-cols-[1.2fr_1fr]">
          <div data-aos="fade-right">
            <p className="eyebrow !text-gold-soft">Our Sourcing Capabilities</p>
            <h2 className="mt-3 text-4xl !text-cream sm:text-5xl lg:text-6xl">The right stone. Sourced for your requirements.</h2>
            <p className="mt-5 max-w-xl text-cream/80">Joys Marbles &amp; Granites sources natural stones from different parts of India based on customer and project requirements.</p>
            <Link to="/sourcing" className="btn-light mt-8">DISCUSS YOUR REQUIREMENTS <ArrowRight size={16} /></Link>
          </div>
          <ul className="grid gap-3 sm:grid-cols-2" data-aos="fade-left">
            {['Requirement-based sourcing', 'Diverse material selection', 'Project-specific assistance', 'Residential and commercial requirements'].map((x) => (
              <li key={x} className="rounded-2xl border border-cream/25 bg-cream/10 p-5 text-sm font-medium backdrop-blur">{x}</li>
            ))}
          </ul>
        </div>
      </section>

      {/* 9 ─ CTA */}
      <CtaBand title="Looking for the perfect stone for your project?" />
    </>
  )
}
