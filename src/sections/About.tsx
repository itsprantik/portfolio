import { useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { profile } from '../data/profile'
import { useReducedMotion } from '../hooks/useReducedMotion'

gsap.registerPlugin(ScrollTrigger)

export default function About() {
  const root = useRef<HTMLElement>(null)
  const reduced = useReducedMotion()

  useLayoutEffect(() => {
    if (reduced) return
    const ctx = gsap.context(() => {
      // headline lines rise out of a mask
      gsap.from('.headline-line', {
        yPercent: 110,
        duration: 1.1,
        stagger: 0.12,
        ease: 'power3.out',
        scrollTrigger: { trigger: '.about-headline', start: 'top 80%' },
      })
      // paragraph words light up as you scroll
      gsap.fromTo(
        '.word',
        { opacity: 0.15 },
        {
          opacity: 1,
          stagger: 0.1,
          ease: 'none',
          scrollTrigger: { trigger: '.about-text', start: 'top 80%', end: 'bottom 45%', scrub: true },
        },
      )
    }, root)
    return () => ctx.revert()
  }, [reduced])

  return (
    <section
      id="about"
      ref={root}
      className="relative z-10 -mt-10 rounded-t-[2.5rem] bg-paper px-5 pt-24 pb-32 text-ink md:-mt-14 md:rounded-t-[4rem] md:px-10 md:pt-36 md:pb-44"
    >
      <p className="font-mono text-[11px] tracking-[0.25em] uppercase">
        <span className="text-ember">01</span> / About
      </p>

      <h2 className="about-headline mt-8 font-display text-[7vw] leading-[1.02]">
        {profile.headline.map((line) => (
          <span key={line} className="block overflow-hidden">
            <span className="headline-line block">{line}</span>
          </span>
        ))}
      </h2>

      <div className="mt-20 grid gap-14 md:mt-32 md:grid-cols-12">
        <p className="about-text font-sans text-2xl leading-[1.2] font-medium md:col-span-7 md:text-[2.6vw]">
          {profile.about.split(' ').map((w, i) => (
            <span key={i}>
              <span className="word inline-block">{w}</span>{' '}
            </span>
          ))}
        </p>

        <ul className="font-mono text-[11px] tracking-[0.2em] uppercase md:col-span-4 md:col-start-9">
          {profile.interests.map((item) => (
            <li key={item} className="border-t border-ink/20 py-3 last:border-b">
              {item}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}