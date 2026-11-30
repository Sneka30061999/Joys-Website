import { Link } from 'react-router-dom'
import { ArrowRight, MapPin } from 'lucide-react'
import StoneSwatch from './StoneSwatch'
import { SectionHeading } from './ui'
import { PROJECTS } from '../data/content'

const SHOWN = PROJECTS.slice(0, 6)

/**
 * "Crafted Projects" – project cards pin under the navbar and stack over each other as you scroll.
 * Uses CSS `position: sticky`, so no ancestor may have `overflow: hidden`.
 */
export default function ProjectsStacking() {
  return (
    <section className="section-y">
      <div className="container-x">
        <SectionHeading eyebrow="Crafted Projects · A Legacy in Stone" title="Stone That Becomes Part of a Legacy." />

        <div className="mx-auto max-w-4xl">
          {SHOWN.map((p, i) => (
            // top offset grows per card so earlier cards keep peeking out underneath (clears the fixed navbar)
            <div key={p.name} className="sticky pb-5 sm:pb-6" style={{ top: `${84 + i * 18}px` }}>
              <Link
                to="/projects"
                className="group grid overflow-hidden rounded-3xl border border-gold/20 bg-white shadow-2xl shadow-gold/15 transition-shadow hover:shadow-gold/30 sm:grid-cols-[1fr_1.2fr]"
                style={{ transform: `scale(${1 - (SHOWN.length - 1 - i) * 0.012})` }}
              >
                <div className="relative isolate h-40 overflow-hidden sm:h-auto sm:min-h-[230px]">
                  <div className="absolute inset-0 -z-10 transition duration-700 group-hover:scale-110">
                    <StoneSwatch colour={p.colour} pattern={p.pattern} seed={i * 5 + 2} />
                  </div>
                  <div className="absolute inset-0 -z-10 bg-gradient-to-t from-bronze/60 to-transparent" />
                  <span className="absolute bottom-3 left-5 font-display text-5xl font-bold leading-none text-cream sm:text-6xl">0{i + 1}</span>
                </div>
                <div className="flex flex-col justify-center p-6 sm:p-8 lg:p-9">
                  <p className="eyebrow !text-[10px]">{p.category}</p>
                  <h3 className="mt-2 text-2xl sm:text-3xl">{p.name}</h3>
                  <p className="mt-2 flex items-center gap-1.5 text-sm text-bronze/70"><MapPin size={14} className="shrink-0 text-gold" />{p.location}</p>
                  <p className="mt-3 text-sm leading-relaxed text-bronze/70 sm:text-base">{p.description}</p>
                  <span className="mt-4 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-gold transition-all group-hover:gap-4">
                    View Project <ArrowRight size={14} />
                  </span>
                </div>
              </Link>
            </div>
          ))}
        </div>

        <div className="mt-10 text-center" data-aos="fade-up"><Link to="/projects" className="btn-outline">VIEW ALL PROJECTS</Link></div>
      </div>
    </section>
  )
}
