import { useEffect, useRef } from 'react'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import gsap from 'gsap'
import { profile } from '../data/profile'

gsap.registerPlugin(ScrollTrigger)

export default function AboutReveal() {
  const root = useRef<HTMLElement>(null)

  useEffect(() => {
    const el = root.current!
    const q = (k: string) => el.querySelector<HTMLElement>(`[data-r="${k}"]`)!
    const bg = q('bg'), card = q('card'), blur = q('blur'), shade = q('shade')
    const a = q('a'), b = q('b'), hint = q('hint'), info = q('info')
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    // p = 0 (small card) → 1 (full-screen spotlight)
    const apply = (p: number) => {
      const mobile = window.innerWidth < 768
      const w0 = mobile ? 280 : 300
      const h0 = mobile ? 360 : 400
      card.style.width = `${w0 + p * (window.innerWidth - w0)}px`
      card.style.height = `${h0 + p * (window.innerHeight - h0)}px`
      card.style.borderRadius = `${16 * (1 - p)}px`
      card.style.borderColor = `rgba(255,255,255,${0.1 + (1 - p) * 0.25})`

      bg.style.opacity = String(Math.max(0, 1 - p * 1.3))
      blur.style.opacity = p < 0.45 ? String(Math.max(0, 1 - p * 2.3)) : '0'
      shade.style.opacity = String(Math.max(0.3, 0.8 - p * 0.4))

      const x = p * (mobile ? 180 : 150)
      const t = String(Math.max(0, 1 - p * 1.6))
      a.style.transform = `translateX(-${x}vw)`
      b.style.transform = `translateX(${x}vw)`
      a.style.opacity = b.style.opacity = t
      hint.style.opacity = String(Math.max(0, 1 - p * 2.8))

      const f = p >= 0.85 ? Math.min(1, (p - 0.85) / 0.15) : 0
      info.style.opacity = String(f)
      info.style.transform = `translateY(${(1 - f) * 12}px)`
      info.style.pointerEvents = f > 0.5 ? 'auto' : 'none'
    }

    if (reduce) {
      el.style.height = '100dvh'
      apply(1)
      return
    }

    apply(0)
    const st = ScrollTrigger.create({
      trigger: el,
      start: 'top top',
      end: 'bottom bottom',
      scrub: true,
      onUpdate: (s) => apply(Math.min(s.progress / 0.9, 1)),
      onRefresh: (s) => apply(Math.min(s.progress / 0.9, 1)),
    })
    return () => st.kill()
  }, [])

  return (
    <section ref={root} id="about" className="relative h-[260dvh] bg-void text-white">
      <div className="sticky top-0 h-dvh w-full overflow-hidden">
        {/* night-sky background */}
        <div data-r="bg" className="absolute inset-0 bg-[#0b1020]">
          <img src="/images/about/castle.jpg" alt="" className="h-full w-full object-cover" />
          <div className="absolute inset-0 bg-black/25" />
        </div>

        {/* growing card */}
        <div className="absolute inset-0 grid place-items-center">
          <div
            data-r="card"
            className="relative overflow-hidden border bg-[#07090e] shadow-2xl"
            style={{ width: 300, height: 400, maxWidth: '100vw', maxHeight: '100dvh' }}
          >
            <img src="/images/about/light.png" alt="" className="absolute inset-0 h-full w-full object-cover" />
            <img
              data-r="blur"
              src="/images/about/light.png"
              alt=""
              aria-hidden
              className="absolute inset-0 h-full w-full scale-110 object-cover blur-[18px]"
            />
            <div data-r="shade" className="absolute inset-0 bg-gradient-to-b from-black/75 via-transparent to-black/85" />

            {/* final spotlight content */}
            <div
              data-r="info"
              className="absolute inset-0 flex flex-col justify-between p-5 opacity-0 sm:p-7 md:p-10"
            >
              <div className="flex items-baseline justify-between gap-3 border-b border-white/10 pb-3">
                <h3 className="font-sans text-xs uppercase tracking-wide sm:text-sm md:text-base">
                  {profile.roles.join(' · ')}
                </h3>
                <span className="shrink-0 font-mono text-[10px] uppercase tracking-widest text-white/50">
                  About
                </span>
              </div>

              <div className="flex flex-col justify-between gap-4 border-t border-white/10 pt-3 md:flex-row md:items-end">
                <p className="max-w-xl font-sans text-xs uppercase leading-relaxed tracking-wider text-white/75">
                  {profile.about}
                </p>
                <div className="flex shrink-0 gap-3">
                  <a href="#work" className="rounded-full bg-white px-5 py-2.5 font-mono text-xs uppercase tracking-wider text-black">
                    Work
                  </a>
                  <a href="#skills" className="rounded-full border border-white/50 px-5 py-2.5 font-mono text-xs uppercase tracking-wider hover:border-white">
                    Skills
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ABOUT / ME slide apart */}
        <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center gap-2 sm:gap-4">
          <h2 data-r="a" className="font-display text-6xl uppercase sm:text-7xl lg:text-9xl">About</h2>
          <h2 data-r="b" className="font-display text-6xl uppercase sm:text-7xl lg:text-9xl">Me</h2>
          <p data-r="hint" className="absolute bottom-10 font-mono text-[10px] uppercase tracking-[0.3em] text-white/50">
            Scroll to expand
          </p>
        </div>
      </div>
    </section>
  )
}