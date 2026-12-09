import { skills } from '../data/skills'

export default function Skills() {
  return (
    <section
      id="skills"
      className="relative z-10 -mt-10 rounded-t-[2.5rem] bg-paper px-5 pt-24 pb-32 text-ink md:-mt-14 md:rounded-t-[4rem] md:px-10 md:pt-36 md:pb-44"
    >
      <p className="font-mono text-[11px] tracking-[0.25em] uppercase">
        <span className="text-ember">04</span> / Skills &amp; technologies
      </p>

      <div className="mt-16 md:mt-24">
        {skills.map((g) => (
          <div key={g.label} className="grid gap-4 border-t border-ink/20 py-8 md:grid-cols-12 md:py-10">
            <p className="font-mono text-[11px] tracking-[0.2em] uppercase md:col-span-3">{g.label}</p>
            <p className="font-display text-[8vw] leading-[1.05] md:col-span-9 md:text-[4.6vw]">
              {g.items.map((t, i) => (
                <span key={t}>
                  <span className="transition-colors hover:text-ember">{t}</span>
                  {i < g.items.length - 1 && <span className="text-ink/25"> / </span>}
                </span>
              ))}
            </p>
          </div>
        ))}
        <div className="border-t border-ink/20" />
      </div>
    </section>
  )
}   