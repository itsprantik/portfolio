import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { projects } from '../data/projects'
import ProjectPoster from '../components/ProjectPoster'
import ProjectDialog from '../components/ProjectDialog'
import WorkStrip from '../components/WorkStrip'
import { useReducedMotion } from '../hooks/useReducedMotion'

gsap.registerPlugin(ScrollTrigger)

const pad = (n: number) => String(n).padStart(2, '0')

function useDesktop() {
  const q = '(min-width: 768px)'
  const [m, setM] = useState(() => window.matchMedia(q).matches)
  useEffect(() => {
    const mq = window.matchMedia(q)
    const f = () => setM(mq.matches)
    mq.addEventListener('change', f)
    return () => mq.removeEventListener('change', f)
  }, [])
  return m
}

export default function Work() {
  const reduced = useReducedMotion()
  const animated = useDesktop() && !reduced
  const root = useRef<HTMLElement>(null)
  const progress = useRef(0) // 0..1 scroll progress through the pinned section
  const [active, setActive] = useState(0)
  const [open, setOpen] = useState<number | null>(null)
  const [visible, setVisible] = useState(false)

  // pin the section and report scroll progress to the 3D strip
  useLayoutEffect(() => {
    if (!animated) return
    const st = ScrollTrigger.create({
      trigger: root.current,
      start: 'top top',
      end: () => `+=${Math.round(window.innerHeight * 0.9 * projects.length)}`,
      pin: true,
      invalidateOnRefresh: true,
      onUpdate: (self) => {
        progress.current = self.progress
      },
    })
    return () => st.kill()
  }, [animated])

  // stop rendering 3D when the section is off screen
  useEffect(() => {
    const el = root.current
    if (!el) return
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting))
    io.observe(el)
    return () => io.disconnect()
  }, [animated])

  const a = projects[active]

  return (
    <section
      id="work"
      ref={root}
      className={`relative bg-paper text-ink ${animated ? 'h-svh overflow-hidden' : 'px-5 py-24'}`}
    >
      {animated ? (
        <div className="flex h-full flex-col pt-20 pb-8">
          <div className="flex items-center justify-between px-10 font-mono text-[11px] tracking-[0.25em] uppercase">
            <p>
              <span className="text-ember">02</span> / Selected work
            </p>
            <p>
              {pad(active + 1)} / {pad(projects.length)}
            </p>
          </div>

          <div className="relative flex-1 cursor-pointer" onClick={() => setOpen(active)}>
            <WorkStrip
              projects={projects}
              progress={progress}
              onActive={setActive}
              paused={!visible}
            />
          </div>

                    <div className="relative flex items-end justify-between px-10">
            <p className="font-display text-[3.2vw] leading-none">Selected work</p>

            <div
              key={a.id}
              className="animate-rise absolute inset-x-0 bottom-1 mx-auto w-fit max-w-[40vw] text-center"
            >
              <h3 className="font-display text-2xl leading-none">{a.title}</h3>
              <p className="mt-2 font-sans text-sm text-ink/70">{a.tagline}</p>
              <p className="mt-2 font-mono text-[11px] tracking-[0.2em] text-ink/50">
                {pad(active + 1)} / {pad(projects.length)}
              </p>
            </div>

            <button
              type="button"
              onClick={() => setOpen(active)}
              className="rounded-full bg-ink px-5 py-2.5 font-mono text-[11px] tracking-[0.2em] text-paper uppercase transition-colors hover:bg-ember"
            >
              Details
            </button>
          </div>
        </div>
      ) : (
        <>
          <p className="font-mono text-[11px] tracking-[0.25em] uppercase">
            <span className="text-ember">02</span> / Selected work
          </p>
          <div className="mt-10 grid gap-14 md:grid-cols-2">
            {projects.map((p, i) => (
              <button
                key={p.id}
                type="button"
                onClick={() => setOpen(i)}
                aria-label={`Open ${p.title}`}
                className="block text-left"
              >
                <div className="aspect-[16/10] overflow-hidden">
                  <ProjectPoster project={p} />
                </div>
                <p className="mt-4 font-display text-3xl leading-none">{p.title}</p>
                <p className="mt-2 font-sans text-ink/70">{p.tagline}</p>
              </button>
            ))}
          </div>
        </>
      )}

      <ProjectDialog project={open === null ? null : projects[open]} onClose={() => setOpen(null)} />
    </section>
  )
}