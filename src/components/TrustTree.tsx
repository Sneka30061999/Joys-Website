import { CLIENT_LOGOS, CLIENT_NAMES_ONLY } from '../data/content'

/** "A Tree of Trust" – partner logos over a subtle tree line-art. */
export default function TrustTree() {
  return (
    <div className="relative">
      {/* decorative tree */}
      <svg
        viewBox="0 0 800 500"
        className="pointer-events-none absolute left-1/2 top-1/2 -z-0 hidden w-[min(900px,95%)] -translate-x-1/2 -translate-y-1/2 opacity-[0.12] md:block"
        fill="none"
        stroke="#735a37"
        strokeWidth="1.5"
        aria-hidden="true"
      >
        <path d="M400 500 V 260" />
        <path d="M400 330 C 330 300, 270 280, 190 220 M400 300 C 480 270, 540 250, 620 190 M400 260 C 380 200, 360 150, 300 90 M400 260 C 420 200, 450 150, 510 80 M400 260 V 40" />
        <path d="M190 220 C 150 200, 110 190, 70 150 M620 190 C 660 170, 700 160, 740 120 M300 90 C 270 70, 240 60, 200 40 M510 80 C 540 60, 570 50, 610 30" />
        <circle cx="400" cy="40" r="6" /><circle cx="70" cy="150" r="6" /><circle cx="740" cy="120" r="6" /><circle cx="200" cy="40" r="6" /><circle cx="610" cy="30" r="6" />
      </svg>

      <ul className="relative z-10 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-5 lg:grid-cols-5">
        {CLIENT_LOGOS.map((c, i) => (
          <li
            key={c.name}
            data-aos="zoom-in"
            data-aos-delay={(i % 5) * 70}
            className="group flex aspect-[3/2] items-center justify-center overflow-hidden rounded-2xl border border-mist bg-white p-3 shadow-sm transition duration-500 hover:-translate-y-1 hover:border-gold/40 hover:shadow-lg"
          >
            <img
              src={c.logo}
              alt={c.name}
              loading="lazy"
              className="max-h-full max-w-full object-contain mix-blend-multiply grayscale-0 transition duration-500 lg:grayscale lg:group-hover:grayscale-0"
            />
          </li>
        ))}
      </ul>

      <ul className="relative z-10 mt-8 flex flex-wrap justify-center gap-2 sm:gap-3" data-aos="fade-up">
        {CLIENT_NAMES_ONLY.map((n) => (
          <li key={n} className="rounded-full border border-gold/30 bg-white/70 px-4 py-2 text-xs font-medium text-gold-dark sm:text-sm">
            {n}
          </li>
        ))}
        <li className="rounded-full bg-gold px-4 py-2 text-xs font-medium text-cream sm:text-sm">&amp; many more</li>
      </ul>
    </div>
  )
}
