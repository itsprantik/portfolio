import { useState } from 'react'
import { skills } from '../data/skills'

export default function Skills() {
  const [open, setOpen] = useState(0)

  return (
    <section id="skills" className="relative z-10 bg-paper px-6 py-24 text-ink md:px-14 md:py-32">
      <div className="mx-auto mb-14 max-w-2xl text-center">
        <p className="mb-4 font-mono text-[11px] uppercase tracking-widest text-black/50">Skills</p>
        <h2 className="font-display text-[clamp(2.2rem,6vw,5rem)] leading-[0.95] tracking-tight text-balance">
          What I build with
        </h2>
      </div>

      <div className="mx-auto flex max-w-4xl flex-col gap-3.5">
        {skills.map((g, i) => {
          const on = open === i
          return (
            <div
              key={g.title}
              className={`rounded-3xl border px-6 py-4 transition-all duration-300 ${
                on
                  ? 'scale-[1.01] border-ink bg-ink text-white shadow-xl'
                  : 'border-black/20 bg-white hover:border-black'
              }`}
            >
              <button
                type="button"
                aria-expanded={on}
                onClick={() => setOpen(on ? -1 : i)}
                className="flex w-full items-center justify-between text-left"
              >
                <span
                  className={`grid h-8 w-8 place-items-center rounded-full border font-mono text-xs ${
                    on ? 'border-white/30 text-white/70' : 'border-black/20 text-black/70'
                  }`}
                >
                  {i + 1}
                </span>
                <span className="font-mono text-xs font-bold uppercase tracking-widest md:text-sm">{g.title}</span>
                <span
                  className={`grid h-8 w-8 place-items-center rounded-full border transition-transform duration-300 ${
                    on ? 'rotate-90 border-white/30' : 'border-black/20'
                  }`}
                >
                  <svg className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                    <path d="M9 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
              </button>

              <div className={`grid transition-all duration-300 ${on ? 'mt-4 grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}>
                <div className="overflow-hidden">
                  <p className={`mb-4 max-w-2xl font-sans text-sm leading-relaxed ${on ? 'text-white/70' : 'text-black/60'}`}>
                    {g.note}
                  </p>
                  <div className="border-t border-white/15 pt-3 font-mono text-[11px] uppercase tracking-wider text-white/50">
                    {g.items.join(' · ')}
                  </div>
                </div>
              </div>
            </div>
          )
        })}
      </div>
    </section>
  )
}