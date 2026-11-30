import { ClipboardList, Globe2, Layers, Users } from 'lucide-react'
import { CtaBand, PageHero } from '../components/ui'
import { useSeo } from '../hooks/useSeo'

const BLOCKS = [
  { icon: ClipboardList, t: 'Requirement-Based Sourcing', d: 'Share your preferred stone category, colour, finish, quantity and application — we source around your requirement.' },
  { icon: Layers, t: 'Multiple Stone Categories', d: 'We deal in marbles, granites, Kota stones, quartz and Kadapa stones.' },
  { icon: Users, t: 'Project-Specific Assistance', d: 'We assist you in identifying suitable material options for your project needs.' },
  { icon: Globe2, t: 'Sourcing Across India', d: 'Materials can be sourced from different parts of India depending on the required stone and project specifications.' },
]
const STEPS = ['Share your requirements', 'We review & shortlist options', 'Receive pricing & guidance', 'Material sourced for your project']

export default function Sourcing() {
  useSeo('Our Sourcing Capabilities', 'Joys Marbles & Granites sources natural stones from across India based on customer and project requirements.')
  return (
    <>
      <PageHero eyebrow="Our Sourcing Capabilities" title="The right stone. Sourced for your requirements." text="Joys Marbles & Granites sources natural stones from different parts of India based on customer and project requirements." colour="Yellow" pattern="veined" />
      <section className="section-y">
        <div className="container-x">
          <div className="grid gap-5 sm:grid-cols-2">
            {BLOCKS.map((b, i) => (
              <div key={b.t} className="card card-hover p-8" data-aos="fade-up" data-aos-delay={i * 80}>
                <span className="grid h-14 w-14 place-items-center rounded-2xl bg-gold-soft text-gold"><b.icon size={26} /></span>
                <h2 className="mt-5 text-3xl">{b.t}</h2>
                <p className="mt-2 leading-relaxed text-bronze/70">{b.d}</p>
              </div>
            ))}
          </div>

          <h2 className="mb-10 mt-20 text-center text-4xl sm:text-5xl" data-aos="fade-up">How it works</h2>
          <ol className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {STEPS.map((s, i) => (
              <li key={s} className="relative rounded-2xl border border-gold/25 bg-white/60 p-6 pt-10" data-aos="fade-up" data-aos-delay={i * 80}>
                <span className="absolute -top-5 left-6 grid h-10 w-10 place-items-center rounded-full bg-gold font-display text-xl font-bold text-cream shadow-lg">{i + 1}</span>
                <p className="font-medium text-gold-dark">{s}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <CtaBand title="Share your requirements." text="Tell us the stone, finish, quantity and location — we'll help you find the right material." primary="Share Your Requirements" />
    </>
  )
}
