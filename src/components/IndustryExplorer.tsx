import { useEffect, useRef, useState, type CSSProperties } from 'react'
import { Building2, Hammer, Home as HomeIcon, Landmark, X } from 'lucide-react'
import StoneSwatch from './StoneSwatch'
import { useEnquiry } from './EnquiryProvider'
import { INDUSTRIES } from '../data/content'
import { PALETTE } from '../data/products'
import residentialVideo from '../assets/industries/residential.mp4'
import commercialVideo from '../assets/industries/commercial.mp4'
import constructionVideo from '../assets/industries/construction.mp4'
import institutionalVideo from '../assets/industries/institutional.mp4'

const ICONS = { home: HomeIcon, building: Building2, hammer: Hammer, landmark: Landmark }

/**
 * Background clip per industry. Residential is bundled from src/assets/industries/.
 * Add more by importing a file and listing it here, or drop /public/videos/industries/<id>.mp4.
 * Industries without a clip fall back to the stone texture.
 */
const BUNDLED: Record<string, string> = { residential: residentialVideo, commercial: commercialVideo, construction: constructionVideo, institutional: institutionalVideo }
/** Cheap two-tone stone gradient (no SVG filter) for small or temporary backgrounds. */
const stoneGradient = (colour: string) => {
  const { base, vein } = PALETTE[colour] ?? PALETTE.Beige
  return `linear-gradient(135deg, ${base}, ${vein} 55%, ${base})`
}
const videoFor = (id: string) => BUNDLED[id] ?? `/videos/industries/${id}.mp4`

type Insets = { t: number; r: number; b: number; l: number }
/** The auto-tour moves on when a clip ends. If a clip can't play (blocked, missing, stalled) it moves on after this long. */
const TOUR_STALL_MS = 6500
const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms))
const frame = () => new Promise<void>((r) => requestAnimationFrame(() => requestAnimationFrame(() => r())))

/**
 * "Which stone for your project?" – tap an industry: its stone swatch slides across the pill,
 * then the pill opens into a full-card reveal with details. Esc or the close button closes it.
 */
export default function IndustryExplorer() {
  const { openEnquiry } = useEnquiry()
  const stageRef = useRef<HTMLDivElement>(null)
  const rowRefs = useRef<(HTMLButtonElement | null)[]>([])
  const busy = useRef(false)
  const openRef = useRef(false) // mirrors `open` so the auto-tour can read it between awaits
  const touched = useRef(false) // the visitor clicked something – stop auto-playing
  const stop = useRef(false)
  const touring = useRef(false)
  const inView = useRef(false)
  const videoRef = useRef<HTMLVideoElement>(null)
  const scrolled = useRef(false) // the visitor has scrolled – the tour waits for that, so it starts when they MOVE to the section

  const [go, setGo] = useState<number | null>(null) // row whose swatch is sliding
  const [run, setRun] = useState(0) // slide distance (px)
  const [active, setActive] = useState<number | null>(null) // industry shown in the reveal
  const [open, setOpen] = useState(false)
  const [anim, setAnim] = useState(true)
  const [insets, setInsets] = useState<Insets>({ t: 0, r: 0, b: 0, l: 0 })
  const [videoOn, setVideoOn] = useState(false)
  const [auto, setAuto] = useState(false) // auto-tour running: clips play once instead of looping

  async function openAt(i: number) {
    if (busy.current) return
    busy.current = true
    const row = rowRefs.current[i]
    const stage = stageRef.current
    if (!row || !stage) {
      busy.current = false
      return
    }
    setRun(row.offsetWidth - row.offsetHeight - 6)
    setVideoOn(false)
    setGo(i)
    await sleep(1100)
    const s = stage.getBoundingClientRect()
    const p = row.getBoundingClientRect()
    setAnim(false) // position the closed clip over the pill without animating there
    setInsets({ t: p.top - s.top, r: s.right - p.right, b: s.bottom - p.bottom, l: p.left - s.left })
    setActive(i)
    await frame()
    setAnim(true)
    setOpen(true)
    openRef.current = true
    busy.current = false
  }

  async function close() {
    if (!openRef.current) return
    openRef.current = false
    setOpen(false)
    await sleep(800)
    setActive(null)
    setGo(null)
    setVideoOn(false)
  }

  /** Waits `ms`, returning early (true) if the tour was stopped. */
  async function pause(ms: number) {
    for (let t = 0; t < ms && !stop.current; t += 100) await sleep(100)
    return stop.current
  }

  /** Plays the open clip from the start and resolves when it finishes; true if the tour was stopped. */
  async function playThrough() {
    const first = videoRef.current
    if (first) {
      first.currentTime = 0 // it began loading during the slide, so rewind now that it's visible
      first.play().catch(() => {}) // autoplay refused (e.g. low-power mode) → the stall timer moves us on
    }
    let last = -1
    let stalled = 0
    while (!stop.current) {
      await sleep(200)
      const v = videoRef.current
      if (v?.ended) break
      const t = v?.currentTime ?? 0
      stalled = t === last ? stalled + 200 : 0
      last = t
      if (stalled >= TOUR_STALL_MS) break
    }
    return stop.current
  }

  /** Auto-tour: when the section scrolls into view, open each industry in turn, play its video, then move on. */
  useEffect(() => {
    const stage = stageRef.current
    if (!stage || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    async function tour() {
      if (touring.current) return
      touring.current = true
      stop.current = false
      setAuto(true)
      for (let i = 0; i < INDUSTRIES.length; i++) {
        if (stop.current) break
        while (busy.current) await sleep(100)
        await openAt(i)
        if (await playThrough()) break
        await close()
        if (await pause(500)) break
      }
      while (busy.current) await sleep(100)
      if (!touched.current) await close() // left mid-tour: leave the card tidy
      touring.current = false
      setAuto(false)
    }
    const tryStart = () => {
      if (inView.current && scrolled.current && !touched.current && !touring.current) void tour()
    }
    const io = new IntersectionObserver(
      ([e]) => {
        inView.current = e.isIntersecting
        if (e.isIntersecting) tryStart()
        else if (touring.current) {
          // scrolled away mid-tour: stop, tidy up, and replay next time the section is reached
          stop.current = true
          void close()
        }
      },
      { threshold: 0.35 },
    )
    io.observe(stage)
    scrolled.current = window.scrollY > 0 // e.g. the browser restored a scrolled position on reload
    const onScroll = () => {
      scrolled.current = true
      tryStart()
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      stop.current = true
      io.disconnect()
      window.removeEventListener('scroll', onScroll)
    }
    // openAt / close only use refs and state setters, so the first-render versions are safe to keep
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') void close()
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  })

  const cur = active !== null ? INDUSTRIES[active] : null
  const vid = active ?? go // the video starts loading on tap, during the slide
  const Icon = cur ? ICONS[cur.icon] : null
  const clip = open ? 'inset(0 0 0 0 round 24px)' : `inset(${insets.t}px ${insets.r}px ${insets.b}px ${insets.l}px round 40px)`

  return (
    <div
      ref={stageRef}
      onClickCapture={() => {
        touched.current = true // a click/tap hands control to the visitor (scroll swipes don't count)
        stop.current = true
        setAuto(false)
      }}
      className="relative mx-auto h-[640px] w-full max-w-md select-none overflow-hidden rounded-3xl bg-[#2f2d2b] shadow-2xl shadow-bronze/40 sm:h-[660px] sm:max-w-xl lg:max-w-2xl"
      style={{
        backgroundImage:
          'radial-gradient(circle at 30% 20%, rgba(255,255,255,.06), transparent 60%), repeating-radial-gradient(circle at 50% 50%, rgba(255,255,255,.02) 0 1px, transparent 1px 3px)',
      }}
    >
      {/* grey panel with the four industries */}
      <div className="absolute inset-x-4 bottom-6 top-6 flex flex-col justify-center rounded-[28px] bg-[#838383]/90 px-4 py-6 shadow-2xl shadow-black/40 sm:inset-x-8 sm:px-8 lg:inset-x-14">
        <svg viewBox="0 0 58 46" className="mx-auto mb-3 h-9 w-11 text-gold-light" fill="none" stroke="currentColor" strokeWidth="4" aria-hidden="true">
          <path d="M6 44V14L29 2l23 12v30M18 44V22h22v22" />
        </svg>
        <h2 className="text-center font-display text-3xl font-bold leading-tight !text-white drop-shadow-md sm:text-4xl">
          Which Stone
          <br />
          for Your Project?
        </h2>
        <div className="mt-6 flex flex-col gap-5 sm:gap-6">
          {INDUSTRIES.map((s, i) => (
            <button
              key={s.id}
              ref={(el) => {
                rowRefs.current[i] = el
              }}
              onClick={() => void openAt(i)}
              aria-label={`${s.title} – open details`}
              className="group relative block h-14 w-full text-left sm:h-16"
              style={{ ['--run' as string]: `${run}px` } as CSSProperties}
            >
              <span className="absolute inset-0 overflow-hidden rounded-full shadow-lg shadow-black/40 ring-1 ring-white/10 transition duration-300 group-hover:brightness-110">
                <span className="absolute inset-0">
                  <StoneSwatch colour={s.colour} pattern={s.pattern} seed={i * 13 + 3} />
                </span>
                <span className="absolute inset-0 bg-gradient-to-r from-black/10 via-black/30 to-black/60" />
              </span>
              <span
                className={`pointer-events-none absolute inset-y-0 left-[4.4rem] right-4 flex items-center text-sm font-semibold leading-tight tracking-wide text-white drop-shadow transition-opacity duration-500 sm:left-[5rem] sm:text-base ${go === i ? 'opacity-0' : 'opacity-100'}`}
              >
                {s.title}
              </span>
              <span
                className="absolute -top-[3px] left-0 grid aspect-square h-[calc(100%+6px)] place-items-center overflow-hidden rounded-full border-2 border-white/60 shadow-lg shadow-black/50 transition-transform duration-[1300ms] ease-[cubic-bezier(.65,0,.25,1)]"
                style={{ transform: go === i ? 'translateX(var(--run))' : 'none' }}
              >
                <span className="absolute inset-0" style={{ background: stoneGradient(s.colour) }} />
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* full-card reveal */}
      <div
        className="absolute inset-0 z-10 overflow-hidden bg-bronze"
        style={{ clipPath: clip, transition: anim ? 'clip-path .75s cubic-bezier(.7,0,.2,1)' : 'none', pointerEvents: open ? 'auto' : 'none', visibility: open || active !== null ? 'visible' : 'hidden' }}
        aria-hidden={!open}
      >
        {vid !== null && (
          <>
            <div className="absolute inset-0" style={{ background: stoneGradient(INDUSTRIES[vid].colour) }} />
            <video
              key={INDUSTRIES[vid].id}
              className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ${videoOn ? 'opacity-100' : 'opacity-0'}`}
              src={videoFor(INDUSTRIES[vid].id)}
              ref={videoRef}
              muted
              loop={!auto}
              playsInline
              autoPlay
              preload="auto"
              onCanPlay={() => setVideoOn(true)}
              onError={() => setVideoOn(false)}
            />
          </>
        )}
        {cur && (
          <>
            <div className="absolute inset-0 bg-gradient-to-b from-[#140e06]/45 via-[#140e06]/55 to-[#140e06]/90" />
            <div className={`absolute inset-x-6 bottom-8 text-white transition duration-500 sm:inset-x-10 lg:inset-x-14 ${open ? 'translate-y-0 opacity-100 delay-500' : 'translate-y-4 opacity-0'}`}>
              {Icon && (
                <span className="mb-4 grid h-11 w-11 place-items-center rounded-xl bg-gold shadow-lg shadow-black/40">
                  <Icon size={22} />
                </span>
              )}
              <h3 className="font-display text-3xl font-bold leading-tight !text-white sm:text-4xl">{cur.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-white/90 sm:text-base">{cur.blurb}</p>
              <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2.5 text-[13px] sm:text-sm">
                {cur.items.map((it) => (
                  <li key={it} className="flex items-start gap-2 leading-snug">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rotate-45 bg-gold-light" />
                    {it}
                  </li>
                ))}
              </ul>
              <button onClick={() => openEnquiry()} className="btn-gold mt-6">
                ENQUIRE NOW
              </button>
            </div>
          </>
        )}
      </div>
      <button
        onClick={() => void close()}
        aria-label="Close details"
        className={`absolute right-4 top-4 z-20 grid h-10 w-10 place-items-center rounded-full bg-black/45 text-white backdrop-blur transition hover:bg-black/65 ${open ? 'opacity-100' : 'pointer-events-none opacity-0'}`}
      >
        <X size={20} />
      </button>
    </div>
  )
}
