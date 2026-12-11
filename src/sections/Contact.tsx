import { contact } from '../data/contact'
import { profile } from '../data/profile'

const pill =
  'rounded-full border border-white/30 px-6 py-3 font-mono text-xs uppercase tracking-wider transition-colors hover:border-white hover:bg-white hover:text-black'

export default function Contact() {
  const links = contact.links.filter((l) => l.href)

  return (
    <section id="contact" className="relative overflow-hidden bg-void px-6 pb-10 pt-28 text-white md:px-14 md:pt-40">
      {/* ember glow, same colour as the hero */}
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-1/3 h-[60vmin] w-[60vmin] -translate-x-1/2 -translate-y-1/2 rounded-full bg-ember/20 blur-[120px]"
      />

      <div className="relative mx-auto max-w-[1400px]">
        <p className="mb-6 font-mono text-[11px] uppercase tracking-widest text-white/50">Contact</p>
        <h2 className="font-display text-[clamp(3rem,13vw,13rem)] leading-[0.9] tracking-tight">
          Let&apos;s talk.
        </h2>

        <div className="mt-12 flex flex-wrap gap-3">
          {contact.email && (
            <a href={`mailto:${contact.email}`} className={`${pill} bg-white text-black hover:bg-ember hover:border-ember hover:text-white`}>
              {contact.email}
            </a>
          )}
          {links.map((l) => (
            <a key={l.label} href={l.href} target="_blank" rel="noreferrer" className={pill}>
              {l.label} ↗
            </a>
          ))}
        </div>

        <div className="mt-24 flex items-center justify-between border-t border-white/10 pt-6 font-mono text-[10px] uppercase tracking-widest text-white/40">
          <span>© {new Date().getFullYear()} {profile.name}</span>
          <a href="#" className="hover:text-white">Back to top ↑</a>
        </div>
      </div>
    </section>
  )
}