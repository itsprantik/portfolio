import { useEffect, useRef } from 'react'
import type { Project } from '../types/project'
import ProjectPoster from './ProjectPoster'

type Props = { project: Project | null; onClose: () => void }

export default function ProjectDialog({ project, onClose }: Props) {
  const ref = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const d = ref.current
    if (!d) return
    if (project && !d.open) d.showModal()
    if (!project && d.open) d.close()
  }, [project])

  return (
    <dialog
      ref={ref}
      onClose={onClose}
      onClick={(e) => e.target === ref.current && onClose()}
      aria-labelledby="project-title"
      className="m-auto max-h-[92svh] w-[min(94vw,980px)] overflow-y-auto bg-paper p-0 text-ink backdrop:bg-void/85"
    >
      {project && (
        <div className="relative">
          <div className="aspect-[16/10]">
            <ProjectPoster project={project} />
          </div>
          <button
            type="button"
            onClick={onClose}
            className="absolute top-4 right-4 rounded-full bg-void px-4 py-2 font-mono text-[11px] tracking-[0.2em] text-paper uppercase hover:bg-ember"
          >
            Close
          </button>

          <div className="grid gap-8 p-6 md:grid-cols-12 md:p-10">
            <div className="md:col-span-7">
              <h3 id="project-title" className="font-display text-4xl leading-none md:text-6xl">
                {project.title}
              </h3>
              {project.status && (
                <p className="mt-4 font-mono text-[11px] tracking-[0.2em] text-ember uppercase">
                  {project.status}
                </p>
              )}
              <p className="mt-6 font-sans text-lg leading-snug">{project.description}</p>
            </div>

            <div className="font-mono text-[11px] tracking-[0.2em] uppercase md:col-span-4 md:col-start-9">
              <p className="text-ink/50">Built with</p>
              <ul className="mt-3">
                {project.tech.map((t) => (
                  <li key={t} className="border-t border-ink/20 py-2">
                    {t}
                  </li>
                ))}
              </ul>
              <p className="mt-8 text-ink/50">Links</p>
              {project.links.length ? (
                <ul className="mt-3">
                  {project.links.map((l) => (
                    <li key={l.href} className="border-t border-ink/20 py-2">
                      <a href={l.href} target="_blank" rel="noreferrer" className="hover:text-ember">
                        {l.label} ↗
                      </a>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="mt-3 border-t border-ink/20 py-2 text-ink/60">No public links yet</p>
              )}
            </div>
          </div>
        </div>
      )}
    </dialog>
  )
}