import { useRef } from 'react'
import { experiments } from '../data/experiments'

function Rows({ lit }: { lit: boolean }) {
  return (
    <ul>
      {experiments.map((e, i) => (
        <li
          key={e.name}
          className={`grid grid-cols-[2rem_1fr] gap-x-4 border-t py-7 md:grid-cols-[3rem_1fr_minmax(0,22rem)] md:items-end md:py-10 ${
            lit ? 'border-transparent text-paper' : 'border-white/10 text-white/30'
          }`}
        >
          <span className={`pb-2 font-mono text-[10px] tracking-widest ${lit ? 'text-ember' : 'text-white/30'}`}>
            {String(i + 1).padStart(2, '0')}
          </span>
          <h3 className="font-display text-[clamp(1.7rem,4.2vw,4rem)] leading-[0.95] tracking-tight text-balance">
            {e.name}
          </h3>
          <div className="col-start-2 mt-3 md:col-start-3 md:mt-0">
            <p className={`font-sans text-sm leading-relaxed ${lit ? 'text-paper/85' : 'text-white/40'}`}>{e.blurb}</p>
            <p className={`mt-2 font-mono text-[10px] uppercase tracking-widest ${lit ? 'text-ember' : 'text-white/35'}`}>
              {e.tech}
              {e.status ? ` · ${e.status}` : ''}
            </p>
          </div>
        </li>
      ))}
    </ul>
  )
}

const MASK =
  '[mask-image:radial-gradient(circle_280px_at_var(--mx)_var(--my),#000_20%,transparent)] ' +
  '[-webkit-mask-image:radial-gradient(circle_280px_at_var(--mx)_var(--my),#000_20%,transparent)] ' +
  '[@media(hover:none)]:![mask-image:none] [@media(hover:none)]:![-webkit-mask-image:none]'

export default function Experiments() {
  const list = useRef<HTMLDivElement>(null)

  const move = (e: React.PointerEvent) => {
    const el = list.current
    if (!el) return
    const r = el.getBoundingClientRect()
    el.style.setProperty('--mx', `${e.clientX - r.left}px`)
    el.style.setProperty('--my', `${e.clientY - r.top}px`)
  }
  const leave = () => {
    list.current?.style.setProperty('--mx', '-999px')
    list.current?.style.setProperty('--my', '-999px')
  }

  return (
    <section id="experiments" className="relative overflow-hidden bg-void px-6 py-24 text-white md:px-14 md:py-32">
      {/* faint dot grid, like the ECHO dark sections */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-20"
        style={{
          backgroundImage: 'radial-gradient(rgba(255,255,255,0.07) 1px, transparent 1px)',
          backgroundSize: '40px 40px',
        }}
      />

      <div className="relative mx-auto max-w-[1400px]">
        <div className="mb-10 flex items-center justify-between border-b border-white/10 pb-4 font-mono text-[11px] uppercase tracking-widest text-white/50">
          <span>Experiments</span>
          <span>{String(experiments.length).padStart(2, '0')}</span>
        </div>

        <h2 className="mb-16 max-w-4xl font-display text-[clamp(2.2rem,6.5vw,6rem)] leading-[0.95] tracking-tight text-balance">
          Side projects, in the dark.
        </h2>

        <div
          ref={list}
          onPointerMove={move}
          onPointerLeave={leave}
          className="relative border-b border-white/10"
          style={{ ['--mx' as string]: '-999px', ['--my' as string]: '-999px' }}
        >
          {/* dim list */}
          <Rows lit={false} />

          {/* warm glow under the cursor */}
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 [background:radial-gradient(circle_380px_at_var(--mx)_var(--my),rgba(255,74,28,0.16),transparent)]"
          />

          {/* lit copy, revealed only around the cursor (always visible on touch screens) */}
          <div aria-hidden className={`pointer-events-none absolute inset-0 ${MASK}`}>
            <Rows lit />
          </div>
        </div>

        <p className="mt-6 hidden font-mono text-[10px] uppercase tracking-[0.3em] text-white/40 [@media(hover:hover)]:block">
          Move your cursor over the list
        </p>
      </div>
    </section>
  )
}