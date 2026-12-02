import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { useEnquiry } from './EnquiryProvider'
import heroVideo from '../assets/bacground.mp4'

/**
 * Landing-page hero with a looping dark-marble background video.
 * Video: src/assets/bacground.mp4 (bundled by Vite).
 * Until the video loads (or if the file is missing) a dark marble texture shows instead,
 * and visitors with "reduce motion" turned on never see the video.
 */
export default function HeroVideo() {
  const { openEnquiry } = useEnquiry()
  const [ready, setReady] = useState(false)
  const [failed, setFailed] = useState(false)
  const vid = useRef<HTMLVideoElement>(null)

  // Start as early as possible: cached/already-buffered video shows at once, and autoplay is forced if the browser skipped it.
  useEffect(() => {
    const v = vid.current
    if (!v) return
    v.muted = true
    if (v.readyState >= 2) setReady(true)
    void v.play().catch(() => {})
  }, [])

  return (
    <section className="relative isolate overflow-hidden bg-bronze pt-28 sm:pt-32 lg:min-h-screen lg:pt-0">
      {/* background: marble fallback + video that fades in once playable */}
      <div aria-hidden className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,#4a3a2a,#1f1812_70%)]" />
        {!failed && (
          <video
            ref={vid}
            className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 motion-reduce:hidden ${ready ? 'opacity-100' : 'opacity-0'}`}
            src={heroVideo}
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            onLoadedData={() => setReady(true)}
            onPlaying={() => setReady(true)}
            onError={() => setFailed(true)}
          />
        )}
        {/* scrim keeps the text readable on every screen size */}
        <div className="absolute inset-0 bg-gradient-to-r from-bronze/80 via-bronze/45 to-bronze/10 max-lg:from-bronze/70 max-lg:via-bronze/55 max-lg:to-bronze/50" />
        <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-bronze to-transparent" />
      </div>

      <div className="container-x grid items-center gap-6 pb-12 lg:min-h-screen lg:grid-cols-2 lg:items-start lg:gap-10 lg:pb-16 lg:pt-[7.25rem]">
        <div className="text-center lg:text-left">
          <p className="eyebrow !text-gold-light" data-aos="fade-down">Natural Stone · Since 1998</p>
          <h1 className="mt-5 text-[2.6rem] leading-[1.02] !text-cream sm:text-6xl lg:text-7xl xl:text-[5.2rem]" data-aos="fade-up">
            Elevating Iconic Architecture With{' '}
            <span className="bg-gradient-to-r from-gold-soft via-gold-light to-[#d9c395] bg-clip-text text-transparent">Premium Stone.</span>
          </h1>
          <p className="mx-auto mt-6 max-w-xl text-lg font-medium text-gold-soft lg:mx-0" data-aos="fade-up" data-aos-delay="100">
            Discover premium natural marbles, granites and architectural stones backed by decades of industry experience.
          </p>
          <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-cream/75 sm:text-base lg:mx-0" data-aos="fade-up" data-aos-delay="180">
            Established in 1998, Joys Marbles &amp; Granites specialises in natural stone trading and supply, offering a diverse selection of materials sourced from across India to meet residential, commercial and large-scale project requirements.
          </p>
          <div className="mt-8 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center lg:justify-start" data-aos="fade-up" data-aos-delay="260">
            <Link to="/products" className="btn-gold">EXPLORE OUR COLLECTION <ArrowRight size={16} /></Link>
            <button onClick={() => openEnquiry()} className="btn-outline-light">REQUEST PRICING</button>
          </div>
        </div>
      </div>
    </section>
  )
}
