import { useEffect, useRef, useState } from 'react'
import { projects } from '../data/projects'
import type { Project } from '../types/project'
import { initFlexCarousel } from '../lib/flexCarousel'
import '../lib/flexCarousel.css'

export default function Work() {
  const box = useRef<HTMLDivElement>(null)
  const dlg = useRef<HTMLDialogElement>(null)
  const [open, setOpen] = useState<Project | null>(null)

  useEffect(() => {
    const el = box.current!
    const phone = window.matchMedia('(max-width: 767px)').matches
    if (phone) el.style.setProperty('--flex-carousel-lift', '1.45') // caption sits lower on phones

    // Wheel: only clearly sideways gestures reach the carousel; the rest scrolls the page.
    const wheelGuard = (e: WheelEvent) => {
      if (Math.abs(e.deltaX) < Math.abs(e.deltaY) * 2) e.stopImmediatePropagation()
    }
    // Keys: the carousel keeps only Left/Right/Enter/Escape; the rest scrolls the page.
    const keyGuard = (e: KeyboardEvent) => {
      if (['ArrowUp', 'ArrowDown', 'Home', 'End', ' '].includes(e.key)) e.stopImmediatePropagation()
    }
    el.addEventListener('wheel', wheelGuard, { capture: true })
    el.addEventListener('keydown', keyGuard, { capture: true })

    const items = projects.map((p) => ({
      src: p.image ?? '',
      alt: p.title,
      title: p.title,
      subtitle: p.tagline,
      description: p.description,
    }))

    const c = initFlexCarousel(el, {
      items,
      preset: 'liquid',
      intro: 'rise',
      cardHeight: phone ? 0.36 : 0.5,
      gap: 12,
      squeeze: 0.2,
      focusOnClick: true,
      captions: true,
      captureWheel: false,
      onSelect: (i: number) => setOpen(projects[i]),
    })

    return () => {
      el.removeEventListener('wheel', wheelGuard, { capture: true })
      el.removeEventListener('keydown', keyGuard, { capture: true })
      c.destroy()
    }
  }, [])

  useEffect(() => {
    if (open) dlg.current?.showModal()
  }, [open])

  return (
    <section id="work" className="relative z-10 bg-paper px-6 py-20 text-ink md:px-14">
      <h2 className="mb-8 font-display text-5xl uppercase md:text-8xl">Selected work</h2>
      <div
        ref={box}
        className="h-[560px] overflow-hidden rounded-3xl border border-black/10 bg-[#efefef] text-neutral-900"
      />
      <p className="mt-4 font-mono text-[10px] uppercase tracking-[0.3em] text-black/50">
        Drag or use left/right arrows · click a project for details
      </p>

      <dialog
        ref={dlg}
        onClose={() => setOpen(null)}
        onClick={(e) => e.target === dlg.current && dlg.current?.close()}
        className="m-auto w-[min(92vw,640px)] rounded-2xl bg-void p-0 text-white backdrop:bg-black/70"
      >
        {open && (
          <div className="p-6 md:p-8">
            {open.image && <img src={open.image} alt="" className="mb-5 w-full rounded-xl" />}
            <p className="font-mono text-[10px] uppercase tracking-widest text-white/50">
              {open.status ?? 'Project'}
            </p>
            <h3 className="mt-1 font-display text-4xl uppercase">{open.title}</h3>
            <p className="mt-1 text-white/60">{open.tagline}</p>
            <p className="mt-4 leading-relaxed text-white/80">{open.description}</p>
            <p className="mt-4 font-mono text-xs text-white/60">{open.tech.join(' · ')}</p>
            <div className="mt-5 flex flex-wrap gap-3">
              {open.links.length ? (
                open.links.map((l) => (
                  <a
                    key={l.href}
                    href={l.href}
                    target="_blank"
                    rel="noreferrer"
                    className="rounded-full bg-white px-5 py-2 font-mono text-xs uppercase text-black"
                  >
                    {l.label}
                  </a>
                ))
              ) : (
                <span className="font-mono text-xs text-white/50">No public links yet</span>
              )}
              <button
                onClick={() => dlg.current?.close()}
                className="rounded-full border border-white/40 px-5 py-2 font-mono text-xs uppercase"
              >
                Close
              </button>
            </div>
          </div>
        )}
      </dialog>
    </section>
  )
} 