import { profile } from '../data/profile'

const links = ['About', 'Work', 'Experiments', 'Skills', 'Contact']

export default function Nav() {
  return (
    <header className="fixed inset-x-0 top-0 z-40 flex items-center justify-between px-5 py-5 font-mono text-[11px] tracking-[0.2em] text-paper uppercase mix-blend-difference md:px-10">
      <a href="#hero">{profile.name}</a>
      <nav aria-label="Primary" className="hidden md:block">
        <ul className="flex gap-8">
          {links.map((l) => (
            <li key={l}>
              <a href={`#${l.toLowerCase()}`} className="hover:underline">
                {l}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  )
}