import { useEffect, useState } from 'react'
import { profile } from '../data/profile'

const links = ['about', 'work', 'experiments', 'skills', 'contact']

export default function Nav() {
  const [open, setOpen] = useState(false)

  // lock page scroll and allow Escape while the mobile menu is open
  useEffect(() => {
    if (!open) return
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const esc = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', esc)
    return () => {
      document.body.style.overflow = prev
      window.removeEventListener('keydown', esc)
    }
  }, [open])

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 flex items-center justify-between px-6 py-6 font-mono text-[11px] uppercase tracking-[0.25em] text-white mix-blend-difference md:px-10">
        <a href="#" aria-label="Back to top">
          {profile.name}
        </a>

        <nav className="hidden gap-8 md:flex" aria-label="Main">
          {links.map((l) => (
            <a key={l} href={`#${l}`} className="hover:opacity-60">
              {l}
            </a>
          ))}
        </nav>

        <button
          type="button"
          className="md:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((o) => !o)}
        >
          {open ? 'Close' : 'Menu'}
        </button>
      </header>

      {/* mobile menu: sits outside the blended header so its colours stay true */}
      <div
        id="mobile-menu"
        className={`fixed inset-0 z-40 flex flex-col justify-center gap-4 bg-void px-6 transition-opacity duration-300 md:hidden ${
          open ? 'opacity-100' : 'pointer-events-none opacity-0'
        }`}
        aria-hidden={!open}
      >
        {links.map((l, i) => (
          <a
            key={l}
            href={`#${l}`}
            tabIndex={open ? 0 : -1}
            onClick={() => setOpen(false)}
            className="font-display text-5xl leading-none text-paper"
          >
            <span className="mr-3 align-top font-mono text-[10px] tracking-widest text-ember">
              {String(i + 1).padStart(2, '0')}
            </span>
            {l}
          </a>
        ))}
      </div>
    </>
  )
}