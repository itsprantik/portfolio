import { useRef } from 'react'
import { experiments } from '../data/experiments'

const pad = (n: number) => String(n).padStart(2, '0')

function List({ lit }: { lit: boolean }) {
  return (
    <ul className={lit ? 'text-paper' : 'text-paper/35'}>
      {experiments.map((e, i) => (
        <li
          key={e.title}
          className={`grid grid-cols-12 items-end gap-4 border-t py-8 md:py-10 ${lit ? 'border-paper/60' : 'border-paper/15'}`}
        >
          <span className="col-span-2 font-mono text-[11px] tracking-[0.2em] md:col-span-1">
            {pad(i + 1)}
          </span>
          <h3 className="col-span-10 font-display text-[9vw] leading-none md:col-span-7 md:text-[6vw]">
            {e.title}
          </h3>
          <div className="col-span-12 md:col-span-4">
            <p className="font-sans text-base leading-snug md:text-lg">{e.blurb}</p>
            <p className="mt-3 font-mono text-[11px] tracking-[0.2em] uppercase">
              <span className={lit ? 'text-ember' : ''}>{e.tech}</span>
              {e.status && ` · ${e.status}`}
            </p>
          </div>
        </li>
      ))}
    </ul>
  )
}

export default function Experiments() {
  const box = useRef<HTMLDivElement>(null)

  // move the spotlight by writing CSS variables directly (no React re-render per move)
  const onMove = (e: React.PointerEvent) => {
    const el = box.current
    if (!el) return
    const r = el.getBoundingClientRect()
    el.style.setProperty('--x', `${e.clientX - r.left}px`)
    el.style.setProperty('--y', `${e.clientY - r.top}px`)
  }

  return (
    <section
      id="experiments"
      className="relative z-10 -mt-10 rounded-t-[2.5rem] bg-void px-5 pt-24 pb-44 text-paper md:-mt-14 md:rounded-t-[4rem] md:px-10 md:pt-36 md:pb-52"
    >
      <p className="font-mono text-[11px] tracking-[0.25em] uppercase">
        <span className="text-ember">03</span> / Experiments
      </p>
      <h2 className="mt-8 font-display text-[9vw] leading-[1.02] md:text-[7vw]">
        Side projects, <br />
        in the dark.
      </h2>

      <div ref={box} onPointerMove={onMove} className="relative mt-20 md:mt-28">
        <div aria-hidden className="spot-glow pointer-events-none absolute inset-0" />
        <List lit={false} />
        <div aria-hidden className="spot pointer-events-none absolute inset-0">
          <List lit />
        </div>
      </div>
    </section>
  )
}