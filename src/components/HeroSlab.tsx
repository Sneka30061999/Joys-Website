import StoneSwatch from './StoneSwatch'

/** Pure-CSS 3D marble slab that rotates slowly. Lightweight – no WebGL needed. */
export default function HeroSlab() {
  return (
    <div className="relative mx-auto flex h-[400px] w-full items-center justify-center sm:h-[520px] lg:h-[600px]" aria-hidden="true">
      {/* soft glow */}
      <div className="absolute h-[70%] w-[70%] rounded-full bg-gold/15 blur-3xl" />

      {/* floating stone chips */}
      <div className="float-y absolute left-[4%] top-[8%] h-14 w-14 overflow-hidden rounded-lg shadow-xl sm:h-20 sm:w-20" style={{ ['--r' as string]: '-12deg' }}>
        <StoneSwatch colour="Green" pattern="veined" seed={5} />
      </div>
      <div className="float-y absolute bottom-[10%] right-[2%] h-16 w-16 overflow-hidden rounded-lg shadow-xl [animation-delay:-3s] sm:h-24 sm:w-24" style={{ ['--r' as string]: '10deg' }}>
        <StoneSwatch colour="Black" pattern="speckled" seed={9} />
      </div>
      <div className="float-y absolute bottom-[22%] left-[0%] h-10 w-10 overflow-hidden rounded-md shadow-lg [animation-delay:-5s] sm:h-14 sm:w-14" style={{ ['--r' as string]: '6deg' }}>
        <StoneSwatch colour="Pink" pattern="veined" seed={14} />
      </div>

      {/* gold line art */}
      <svg viewBox="0 0 400 600" className="absolute inset-0 h-full w-full" fill="none" preserveAspectRatio="xMidYMid meet">
        <path className="draw-line" d="M20 560 C 120 520, 160 300, 200 280 S 300 80, 380 40" stroke="#a58a5c" strokeWidth="1.2" />
        <path className="draw-line" style={{ animationDelay: '0.9s' }} d="M380 580 C 300 500, 260 420, 210 360 S 100 140, 30 60" stroke="#735a37" strokeOpacity=".5" strokeWidth="1" />
      </svg>

      <div className="slab-stage">
        <div className="slab drop-shadow-2xl">
          <div className="slab-front">
            <StoneSwatch colour="White" pattern="veined" seed={21} />
            <div className="slab-shine" />
          </div>
          <div className="slab-back">
            <StoneSwatch colour="White" pattern="veined" seed={34} />
          </div>
          <div className="slab-right" />
          <div className="slab-left" />
          <div className="slab-top" />
          <div className="slab-bottom" />
        </div>
      </div>
    </div>
  )
}
