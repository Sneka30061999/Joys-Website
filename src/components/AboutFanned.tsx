import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import StoneSwatch from './StoneSwatch'

const POINTS = [
  'Established business history',
  'Natural stone expertise',
  'Product diversity',
  'Sourcing capabilities',
  'Residential & commercial requirements',
]

/** About section – three stone slabs fan out in 3D on hover / tap / focus; copy on the right. */
export default function AboutFanned() {
  return (
    <section className="section-y">
      <div className="container-x grid grid-cols-1 items-center gap-14 lg:grid-cols-2 lg:gap-20">
        {/* stone stack */}
        <div
          className="group relative mx-auto h-[380px] w-full max-w-sm rounded-3xl outline-none sm:h-[480px] sm:max-w-md lg:h-[520px]"
          style={{ perspective: 1200 }}
          tabIndex={0}
          aria-label="Stack of natural stone slabs – hover, tap or focus to fan them out"
          data-aos="fade-right"
        >
          <div className="preserve-3d absolute inset-0 transition-transform duration-700 group-hover:[transform:rotateY(-8deg)] group-focus:[transform:rotateY(-8deg)]">
            {/* back slab */}
            <div className="absolute inset-x-6 bottom-10 top-0 origin-bottom overflow-hidden rounded-3xl shadow-xl transition duration-700 [transform:rotate(-9deg)_translateZ(-60px)] group-hover:[transform:rotate(-16deg)_translate(-40px,0)_translateZ(-60px)] group-focus:[transform:rotate(-16deg)_translate(-40px,0)_translateZ(-60px)]">
              <StoneSwatch colour="Green" pattern="veined" seed={6} />
            </div>
            {/* middle slab */}
            <div className="absolute inset-x-6 bottom-10 top-0 origin-bottom overflow-hidden rounded-3xl shadow-xl transition duration-700 [transform:rotate(7deg)_translateZ(-30px)] group-hover:[transform:rotate(14deg)_translate(40px,0)_translateZ(-30px)] group-focus:[transform:rotate(14deg)_translate(40px,0)_translateZ(-30px)]">
              <StoneSwatch colour="Black" pattern="speckled" seed={14} />
            </div>
            {/* front slab */}
            <div className="absolute inset-x-6 bottom-10 top-0 overflow-hidden rounded-3xl shadow-2xl shadow-gold/30 transition duration-700 group-hover:[transform:translateZ(40px)] group-focus:[transform:translateZ(40px)]">
              <StoneSwatch colour="Beige" pattern="veined" seed={31} label="Natural marble" />
            </div>
            {/* badge */}
            <div className="absolute -bottom-2 right-0 rounded-2xl bg-gold px-5 py-4 text-cream shadow-2xl [transform:translateZ(80px)] sm:px-6 sm:py-5">
              <p className="font-display text-4xl font-bold leading-none sm:text-5xl">25+</p>
              <p className="mt-1 text-[10px] uppercase tracking-[0.2em]">Years in stone</p>
            </div>
          </div>
        </div>

        {/* copy */}
        <div data-aos="fade-left">
          <p className="eyebrow">About Joys Marbles &amp; Granites</p>
          <h2 className="mt-3 text-4xl sm:text-5xl lg:text-6xl">A legacy built on stone.</h2>
          <p className="mt-6 leading-relaxed text-bronze/75">
            Founded in 1998, Joys Marbles &amp; Granites has built its presence in the natural stone trading industry through years of experience, product knowledge and customer relationships.
          </p>
          <ul className="mt-6 grid gap-3 text-sm text-bronze/80 sm:grid-cols-2">
            {POINTS.map((p) => (
              <li key={p} className="flex items-center gap-3"><span className="h-1.5 w-1.5 shrink-0 rotate-45 bg-gold" />{p}</li>
            ))}
          </ul>
          <Link to="/about" className="btn-gold mt-8">DISCOVER OUR STORY <ArrowRight size={16} /></Link>
        </div>
      </div>
    </section>
  )
}
