import { ArrowUpRight } from 'lucide-react'
import StoneSwatch from './StoneSwatch'
import { useEnquiry } from './EnquiryProvider'
import { PROJECTS } from '../data/content'

/**
 * Where each tile sits. Desktop: 4 columns – a 2×2 feature tile, four small tiles, then a full-width banner.
 * Tablet: 2 columns (feature and banner span both). Mobile: one column.
 */
const SLOT = [
  'sm:col-span-2 sm:row-span-2 lg:col-span-2 lg:row-span-2', // feature
  '',
  '',
  '',
  '',
  'sm:col-span-2 lg:col-span-4', // banner
]

/** Bento grid of past projects. Big tiles also show the description and call-to-action. */
export default function ProjectsBento() {
  const { openEnquiry } = useEnquiry()

  return (
    <div className="grid auto-rows-[260px] gap-4 sm:grid-cols-2 lg:auto-rows-[280px] lg:grid-cols-4 lg:grid-rows-[280px_280px_240px]">
      {PROJECTS.map((p, i) => {
        const big = i === 0 || i === 5
        return (
          <button
            key={p.name}
            onClick={() => openEnquiry()}
            aria-label={`Discuss a project similar to ${p.name}`}
            data-aos="fade-up"
            data-aos-delay={(i % 3) * 80}
            className={`group relative isolate overflow-hidden rounded-2xl bg-bronze text-left text-cream focus-visible:outline-2 focus-visible:outline-offset-4 ${SLOT[i] ?? ''}`}
          >
            <div className="absolute inset-0 -z-10 transition duration-700 group-hover:scale-105">
              <StoneSwatch colour={p.colour} pattern={p.pattern} seed={i * 6 + 1} />
            </div>
            <div className="absolute inset-0 -z-10 bg-gradient-to-t from-[#181009]/90 via-[#181009]/65 to-[#181009]/0 [background-size:100%_160%] [background-position:bottom]" />

            <span className="absolute left-4 top-4 max-w-[70%] rounded-full bg-cream/95 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.12em] text-gold-dark">
              {p.category}
            </span>
            <span className="absolute right-3 top-3 grid h-10 w-10 place-items-center rounded-full bg-[#181009]/65 text-cream transition duration-200 group-hover:translate-x-1 group-hover:bg-cream group-hover:text-gold-dark">
              <ArrowUpRight size={16} />
            </span>

            <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
              <p className="text-xs font-medium tracking-wide text-[#e3cfa8]">{p.location}</p>
              <h3 className={`mt-2 font-display font-semibold leading-[1.08] !text-cream ${big ? 'text-3xl sm:text-4xl lg:text-[2.6rem]' : 'text-2xl'}`}>{p.name}</h3>
              {big && (
                <>
                  <p className="mt-3 max-w-md text-sm leading-relaxed text-[#e2d6c0]">{p.description}</p>
                  <span className="mt-4 inline-block border-b border-gold-light pb-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#f0ddb8]">
                    Discuss a similar project →
                  </span>
                </>
              )}
            </div>
          </button>
        )
      })}
    </div>
  )
}
