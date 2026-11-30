import { CtaBand } from '../components/ui'
import { useSeo } from '../hooks/useSeo'

interface Person {
  initial: string
  name: string
  role: string
  focus: string
  bio: string[]
  theme: 'sand' | 'dark' | 'beige'
}

/** Per-person colour theme: band background, text, role colour, and the big watermark letter. */
const THEME = {
  sand: { band: 'bg-[#F3ECDC] text-[#5F5446]', name: 'text-[#4A3B28]', role: 'text-[#8A6A2B]', mark: 'text-[#8A6A2B]/[.12]' },
  dark: { band: 'bg-[#1E1D1D] text-[#CFC4B0]', name: 'text-[#F6EEDC]', role: 'text-[#D8BE86]', mark: 'text-[#D8BE86]/10' },
  beige: { band: 'bg-[#E8DCBF] text-[#4F4435]', name: 'text-[#3B2F20]', role: 'text-[#6E531E]', mark: 'text-[#3B2F20]/[.08]' },
} as const

const PEOPLE: Person[] = [
  {
    initial: 'D',
    name: 'Daniel',
    role: 'Managing Director & Partner',
    focus: 'Industry Expertise',
    theme: 'sand',
    bio: [
      'With over 25 years of experience in the marble and granite trading industry, Daniel is one of the key pillars behind Joys Marbles & Granites.',
      "His journey in the industry, beginning in 1998, has given him an extensive understanding of natural stone trading, sourcing, market dynamics, and supplier relationships. Over the years, he has developed a valuable network of industry connections and built the practical expertise that continues to guide the company's operations and business relationships.",
      'His experience, industry knowledge, and commitment have been instrumental in establishing the foundation on which the company stands today.',
    ],
  },
  {
    initial: 'N',
    name: 'K. Natarajan',
    role: 'Founding Partner',
    focus: 'Financial Leadership',
    theme: 'dark',
    bio: [
      "A key contributor to the foundation and growth of Joys Marbles & Granites, K. Natarajan has played an important role in strengthening the company's financial foundation.",
      'Through his financial commitment, strategic support, and belief in the business, he has contributed to building the stability and resources necessary for its continued development.',
      "His contribution represents an important part of the company's journey, reflecting the trust, foresight, and family values that have shaped the business.",
    ],
  },
  {
    initial: 'S',
    name: 'Sanjana',
    role: 'Director',
    focus: 'Marketing & Business Development',
    theme: 'beige',
    bio: [
      'Representing the next generation of leadership at Joys Marbles & Granites, Sanjana brings a contemporary business perspective and a forward-looking vision to the company.',
      "As Director, she oversees marketing, brand development, business development, and strategic growth initiatives. Her focus lies in strengthening the company's market presence, expanding business opportunities, building meaningful industry relationships, and positioning the brand for its next phase of growth.",
      "Combining the company's established industry experience with modern business strategies and evolving market opportunities, she is committed to taking the legacy forward while creating a distinct identity for the future.",
    ],
  },
]

const MARBLE =
  'linear-gradient(112deg,transparent 38%,rgba(120,108,90,.28) 40%,transparent 44%),linear-gradient(68deg,transparent 55%,rgba(120,108,90,.22) 57%,transparent 62%),radial-gradient(ellipse at 30% 20%,#fff,#ECE6DA 55%,#CFC7B6)'
const GRANITE =
  'radial-gradient(circle at 20% 30%,rgba(255,255,255,.35) 0 1px,transparent 1.5px) 0 0/9px 9px,radial-gradient(circle at 70% 60%,rgba(255,255,255,.3) 0 1px,transparent 1.5px) 0 0/13px 13px,#1E1D1D'

export default function About() {
  useSeo('About Us', 'Founded in 1998, Joys Marbles & Granites is a family-led natural stone trading company in Chennai with over 25 years of experience in marble, granite, Kota stone, quartz and Kadapa stone.')

  return (
    <div className="overflow-x-clip bg-cream">
      {/* Hero */}
      <div className="container-x">
        <section className="pb-14 pt-32 sm:pb-16 sm:pt-40 lg:pt-44" data-aos="fade-up">
          <p className="eyebrow mb-6 sm:mb-7">About Us</p>
          <h1 className="text-[2.7rem] leading-none tracking-tight sm:text-6xl lg:text-7xl xl:text-[5.6rem]">
            A Legacy Carved in Stone.
            <em className="mt-1 block not-italic text-gold-light sm:mt-2">A Vision Built for Generations.</em>
          </h1>
        </section>

        {/* Intro */}
        <section className="grid items-start gap-10 pb-16 sm:pb-20 lg:grid-cols-[1.15fr_1fr] lg:gap-16 lg:pb-24">
          <div className="space-y-5 leading-relaxed text-bronze/75" data-aos="fade-right">
            <p className="font-display text-2xl leading-snug text-gold-dark sm:text-3xl">
              Some businesses are built on opportunities. Others are built on years of trust, relationships, and an unwavering commitment to excellence. Joys Marbles &amp; Granites is a reflection of the latter.
            </p>
            <p>
              Established in 1998, Joys Marbles &amp; Granites has grown through decades of experience in the natural stone trading industry. What began with a strong understanding of the marble and granite trade has evolved into a family-led enterprise, bringing together industry expertise, financial strength, and a progressive vision for the future.
            </p>
            <p>Over the years, we have cultivated valuable industry relationships, developed an extensive understanding of natural stone, and built a business grounded in trust, reliability, and quality.</p>
            <p className="font-medium text-gold-dark">Behind this journey are three individuals whose distinct strengths and shared vision continue to shape our story.</p>
          </div>

          <div className="mx-auto flex w-full max-w-md items-start justify-center gap-4 sm:gap-5 lg:max-w-none" data-aos="fade-left" data-aos-delay="150">
            <div
              role="img"
              aria-label="White marble swatch"
              className="aspect-[3/4.4] w-[46%] rounded-[20px] shadow-[0_18px_40px_rgba(74,59,40,.14)] motion-safe:animate-[about-float-a_6s_ease-in-out_infinite]"
              style={{ background: MARBLE }}
            />
            <div
              role="img"
              aria-label="Black granite swatch"
              className="mt-10 aspect-[3/4.4] w-[46%] rounded-[20px] shadow-[0_18px_40px_rgba(74,59,40,.2)] motion-safe:animate-[about-float-b_7.5s_ease-in-out_infinite] sm:mt-14"
              style={{ background: GRANITE }}
            />
          </div>
        </section>
      </div>

      {/* Leadership */}
      <section className="overflow-hidden">
        <div className="mx-auto max-w-[1100px] px-5 pb-14 pt-16 text-center sm:px-8 sm:pb-20 sm:pt-24 lg:pb-24 lg:pt-28" data-aos="fade-up">
          <p className="eyebrow mb-3">Leadership</p>
          <h2 className="mb-4 text-4xl leading-[1.04] sm:text-6xl lg:text-[4rem]">The People Behind Our Legacy</h2>
          <p className="mx-auto max-w-[640px] leading-relaxed text-bronze/75">Behind this journey are three individuals whose distinct strengths and shared vision continue to shape our story.</p>
        </div>

        {PEOPLE.map((p) => {
          const t = THEME[p.theme]
          return (
            <article key={p.name} className={`relative overflow-hidden py-16 sm:py-20 lg:py-24 ${t.band}`}>
              <div aria-hidden="true" className={`pointer-events-none absolute -top-6 -right-[2%] select-none font-display text-[300px] leading-none sm:right-[4%] sm:-top-10 sm:text-[420px] lg:text-[520px] ${t.mark}`}>
                {p.initial}
              </div>
              <div className="relative mx-auto grid max-w-[1100px] gap-8 px-5 sm:px-8 md:grid-cols-[minmax(240px,1fr)_2fr] md:gap-x-12 lg:gap-x-[72px]">
                <div data-aos="fade-right">
                  <h3 className={`text-5xl leading-[1.02] sm:text-6xl lg:text-[4.25rem] ${t.name}`}>{p.name}</h3>
                  <p className={`mb-1 mt-4 text-xs font-semibold uppercase tracking-[0.16em] ${t.role}`}>{p.role}</p>
                  <p className="text-[15px]">{p.focus}</p>
                </div>
                <div className="space-y-4 leading-relaxed" data-aos="fade-left" data-aos-delay="150">
                  {p.bio.map((para) => (
                    <p key={para}>{para}</p>
                  ))}
                </div>
              </div>
            </article>
          )
        })}
      </section>

      {/* Closing */}
      <section className="mx-auto max-w-[880px] px-5 py-16 text-center sm:px-8 sm:py-24 lg:py-28" data-aos="zoom-in">
        <p className="eyebrow mb-3">Our Journey Continues</p>
        <h2 className="mb-8 text-3xl leading-tight sm:text-5xl">Our Journey Continues</h2>
        <div className="space-y-5 leading-relaxed text-bronze/75">
          <p>At Joys Marbles &amp; Granites, we believe that a lasting legacy is built through more than business transactions. It is built through trust, relationships, experience, and the courage to evolve.</p>
          <p>With a foundation established in 1998 and a vision that continues to move forward, we remain committed to delivering quality natural stones and dependable service to every project and partnership we undertake.</p>
        </div>
        <div className="mx-auto my-8 h-px w-[72px] bg-gold" />
        <p className="font-display text-2xl italic leading-snug text-gold-dark sm:text-3xl lg:text-4xl">Rooted in experience. Strengthened by trust. Driven by the vision of tomorrow.</p>
      </section>

      <CtaBand title="Let's build something exceptional." />
    </div>
  )
}
