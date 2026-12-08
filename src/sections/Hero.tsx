import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import ParticleBust from '../components/ParticleBust'
import { useReducedMotion } from '../hooks/useReducedMotion'
import { profile } from '../data/profile'

function hasWebGL() {
  try {
    const c = document.createElement('canvas')
    return !!(c.getContext('webgl2') || c.getContext('webgl'))
  } catch {
    return false
  }
}

export default function Hero() {
  const reduced = useReducedMotion()
  const [webgl] = useState(hasWebGL)
  const [revealed, setRevealed] = useState(false)
  const [ready, setReady] = useState(false)
  const [visible, setVisible] = useState(true)

  const section = useRef<HTMLElement>(null)
  const redWord = useRef<HTMLSpanElement>(null)
  const info = useRef<HTMLDivElement>(null)
  const reveal = useRef({ v: 0 }) // 0 = dots, 1 = solid; read by the 3D scene every frame

  const apply = () => {
    const v = reveal.current.v
    if (redWord.current) redWord.current.style.opacity = String(v)
    if (info.current) {
      info.current.style.opacity = String(v)
      info.current.style.transform = `translateY(${(1 - v) * 24}px)`
    }
  }

  // no WebGL: skip the 3D and show the final lit state
  useEffect(() => {
    if (!webgl) {
      reveal.current.v = 1
      apply()
    }
  }, [webgl])

  // stop rendering when the hero is scrolled out of view
  useEffect(() => {
    const el = section.current
    if (!el) return
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting))
    io.observe(el)
    return () => io.disconnect()
  }, [])

  const toggle = () => {
    const target = revealed ? 0 : 1
    setRevealed(!revealed)
    gsap.killTweensOf(reveal.current)
    if (reduced) {
      reveal.current.v = target
      apply()
    } else {
      gsap.to(reveal.current, { v: target, duration: 1.8, ease: 'power3.inOut', onUpdate: apply })
    }
  }

  return (
    <section
      id="hero"
      ref={section}
      className="relative h-svh min-h-[560px] overflow-hidden bg-void"
    >
      {/* soft ember glow behind the bust */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(60% 55% at 50% 72%, rgba(255,74,28,0.16), transparent 70%)',
        }}
      />

      {/* giant background word: grey by default, lights up red on REVEAL */}
      <div aria-hidden className="absolute inset-0 flex items-center justify-center select-none">
        <div className="relative -translate-y-[8%] font-display text-[10.8vw] leading-none whitespace-nowrap">
          <span className="block bg-gradient-to-b from-[#d9d2c4] to-[#d9d2c4]/10 bg-clip-text text-transparent">
            {profile.heroWord}
          </span>
          <span
            ref={redWord}
            className="absolute inset-0 block bg-gradient-to-b from-ember to-[#7a1405]/40 bg-clip-text text-transparent"
            style={{ opacity: 0 }}
          >
            {profile.heroWord}
          </span>
        </div>
      </div>

      {/* particle bust */}
      {webgl && (
        <div className="pointer-events-none absolute inset-0 z-10">
          <ParticleBust
            reveal={reveal}
            revealed={revealed}
            paused={!visible}
            still={reduced}
            onReady={() => setReady(true)}
          />
        </div>
      )}

      {/* name + role, fade in on REVEAL */}
      <div
        ref={info}
        className="absolute bottom-24 left-5 z-20 md:bottom-28 md:left-10"
        style={{ opacity: 0, transform: 'translateY(24px)' }}
      >
        <p className="font-display text-[8vw] leading-none text-paper md:text-[4.5vw]">
          {profile.name}
        </p>
        <p className="mt-3 font-mono text-[11px] tracking-[0.2em] text-paper/70 uppercase">
          {profile.roles.join(' / ')}
        </p>
      </div>

      <p className="absolute right-5 bottom-8 z-20 hidden font-mono text-[11px] tracking-[0.25em] text-paper/40 uppercase md:block md:right-10">
        Scroll
      </p>

      {webgl && (
        <button
          type="button"
          onClick={toggle}
          aria-pressed={revealed}
          className="absolute bottom-8 left-1/2 z-20 inline-flex -translate-x-1/2 items-center gap-3 rounded-full border border-paper/25 bg-void/70 px-5 py-2.5 font-mono text-[11px] tracking-[0.25em] text-paper/85 uppercase transition-colors hover:border-ember hover:text-ember focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ember"
        >
          <span
            className={`size-1.5 rounded-full transition-colors ${revealed ? 'bg-ember' : 'bg-paper/50'}`}
          />
          {revealed ? 'Back to dots' : 'Reveal'}
        </button>
      )}

      {/* loading cover, fades away once the 3D canvas exists */}
      {webgl && (
        <div
          className={`absolute inset-0 z-30 grid place-items-center bg-void transition-opacity duration-700 ${ready ? 'pointer-events-none opacity-0' : 'opacity-100'}`}
        >
          <p className="font-mono text-[11px] tracking-[0.3em] text-paper/50 uppercase">Loading</p>
        </div>
      )}
    </section>
  )
}