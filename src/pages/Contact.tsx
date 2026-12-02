import type { ReactNode } from 'react'
import { Clock, ExternalLink, Mail, MapPin, MessageCircle, Phone, type LucideIcon } from 'lucide-react'
import EnquiryForm from '../components/EnquiryForm'
import { SITE } from '../config'
import { useSeo } from '../hooks/useSeo'
import { waLink } from '../lib/utils'

interface TileProps {
  icon: LucideIcon
  label: string
  href?: string
  external?: boolean
  className: string
  iconClass: string
  labelClass: string
  children: ReactNode
  delay?: number
}

/** One bento tile: icon on top, label + value at the bottom. Renders as a link when `href` is given. */
function Tile({ icon: Icon, label, href, external, className, iconClass, labelClass, children, delay = 0 }: TileProps) {
  const base = `flex min-h-[170px] min-w-0 flex-col justify-between rounded-[22px] p-6 transition duration-300 lg:min-h-0 ${className}`
  const inner = (
    <>
      <span className={`grid h-11 w-11 shrink-0 place-items-center rounded-full ${iconClass}`}>
        <Icon size={20} />
      </span>
      <span className="block min-w-0">
        <span className={`mb-1 block text-[11px] font-semibold uppercase tracking-[0.16em] ${labelClass}`}>{label}</span>
        {children}
      </span>
    </>
  )
  return href ? (
    <a href={href} target={external ? '_blank' : undefined} rel={external ? 'noreferrer' : undefined} className={`${base} hover:-translate-y-0.5 hover:shadow-xl hover:shadow-bronze/25`} data-aos="fade-up" data-aos-delay={delay}>
      {inner}
    </a>
  ) : (
    <div className={base} data-aos="fade-up" data-aos-delay={delay}>
      {inner}
    </div>
  )
}

const VAL = 'block font-display text-2xl font-semibold leading-tight sm:text-[26px]'

export default function Contact() {
  useSeo('Contact Us', 'Contact Joys Marbles & Granites in Chennai for marble, granite, Kota stone, quartz and Kadapa stone enquiries and pricing.')
  const mapsLink = `https://maps.google.com/?q=${encodeURIComponent(SITE.address)}`
  // "Mon – Sat · 9:30 AM – 6:30 PM" → two lines
  const [days, time] = SITE.hours.split('·').map((x) => x.trim())

  return (
    <div className="bg-[#f3ecdf] pb-16 pt-28 sm:pb-20 sm:pt-36 lg:pb-24">
      <div className="container-x">
        <header className="mb-8 flex flex-wrap items-end justify-between gap-6 sm:mb-10" data-aos="fade-up">
          <div>
            <p className="eyebrow">Contact us</p>
            <h1 className="mt-3 text-5xl leading-none sm:text-6xl lg:text-7xl">
              Everything in
              <br />
              one place
            </h1>
          </div>
          <p className="max-w-sm leading-relaxed text-bronze/70 sm:text-base">Call, chat, write or visit. Or tell us about your project with the form and we will get back to you.</p>
        </header>

        <div className="grid grid-cols-[minmax(0,1fr)] items-start gap-4 lg:grid-cols-[1.05fr_1fr]">
          {/* tiles */}
          <div className="grid min-w-0 gap-4 sm:grid-cols-2 lg:grid-rows-[200px_190px_190px_300px]">
            <Tile icon={MapPin} label="Visit us" className="bg-[#eadfc9] text-[#3b2c1b] sm:col-span-2" iconClass="bg-[#5a4630] text-[#fbf4e6]" labelClass="text-gold">
              <span className="block font-display text-2xl font-semibold leading-snug sm:text-[28px] lg:text-[30px]">{SITE.address}</span>
            </Tile>

            <Tile icon={MessageCircle} label="WhatsApp" href={waLink()} external className="bg-[#d2b386] text-[#1f1812]" iconClass="bg-[#1f1812] text-[#d2b386]" labelClass="text-[#1f1812]/80" delay={60}>
              <span className={VAL}>Chat with our team</span>
            </Tile>

            <Tile icon={Mail} label="Email us" href={`mailto:${SITE.email}`} className="bg-white text-[#3b2c1b]" iconClass="bg-[#eadfc9] text-[#5a4630]" labelClass="text-gold" delay={120}>
              <span className="block break-words text-base leading-snug">{SITE.email}</span>
            </Tile>

            <Tile icon={Clock} label="Business hours" className="bg-[#1f1812] text-[#fbf4e6]" iconClass="bg-[#d2b386]/20 text-[#d2b386]" labelClass="text-[#d2b386]" delay={60}>
              <span className="block text-base leading-snug">
                {days}
                {time && (
                  <>
                    <br />
                    {time}
                  </>
                )}
              </span>
            </Tile>

            <Tile icon={Phone} label="Call us" delay={120} href={`tel:${SITE.phoneHref}`} className="bg-[#5a4630] text-[#fbf4e6]" iconClass="bg-[#d2b386] text-[#1f1812]" labelClass="text-[#e3cfa8]">
              <span className="block whitespace-nowrap font-display text-[1.9rem] font-medium leading-none sm:text-[26px] lg:text-[28px] xl:text-[32px]">{SITE.phoneDisplay}</span>
            </Tile>

            {/* map */}
            <div className="relative min-h-[280px] overflow-hidden rounded-[22px] bg-[#efe9dd] sm:col-span-2 lg:min-h-0" data-aos="fade-up">
              <iframe title="Joys Marbles & Granites location" src={SITE.mapEmbed} loading="lazy" referrerPolicy="no-referrer-when-downgrade" className="absolute inset-0 h-full w-full border-0 grayscale-[35%]" />
              <a href={mapsLink} target="_blank" rel="noreferrer" className="absolute bottom-4 left-4 inline-flex items-center gap-2 rounded-full bg-[#3b2c1b] px-4 py-2.5 text-xs font-semibold tracking-wider text-[#fbf4e6] shadow-lg transition hover:bg-bronze">
                <ExternalLink size={14} /> Open in Maps
              </a>
            </div>
          </div>

          {/* form */}
          <div
            className="rounded-[22px] bg-white p-6 sm:p-9 lg:p-10 [&_.field]:bg-cream [&_.field]:focus:bg-white [&_button[type=submit]]:mt-2 [&_button[type=submit]]:h-14 [&_button[type=submit]]:rounded-2xl [&_button[type=submit]]:bg-[#3b2c1b] [&_button[type=submit]]:shadow-none [&_button[type=submit]]:hover:bg-bronze"
            data-aos="fade-up"
            data-aos-delay="80"
          >
            <p className="eyebrow">Send an enquiry</p>
            <h2 className="mb-6 mt-2 text-4xl leading-[1.05] sm:text-[44px]">Get a quote</h2>
            <EnquiryForm mode="general" />
          </div>
        </div>
      </div>
    </div>
  )
}
