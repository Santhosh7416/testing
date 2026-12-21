import { useState } from 'react'
import { FiMenu, FiX } from 'react-icons/fi'

const links = [
  ['Home', 'home'],
  ['About', 'about'],
  ['Skills', 'skills'],
  ['Projects', 'projects'],
  ['Experience', 'experience'],
  ['Contact', 'contact'],
] as const

export default function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/8 bg-[#090b10]/80 backdrop-blur-xl">
      <nav className="section-shell flex h-20 items-center justify-between" aria-label="Primary navigation">
        <a href="#home" className="text-lg font-bold tracking-tight" aria-label="Go to home">
          <span className="text-indigo-400">&lt;</span> Santhosh <span className="text-indigo-400">/&gt;</span>
        </a>
        <div className="hidden items-center gap-7 md:flex">
          {links.map(([label, id]) => (
            <a key={id} href={`#${id}`} className="text-sm text-slate-300 transition hover:text-white">{label}</a>
          ))}
        </div>
        <a href="#contact" className="hidden rounded-full border border-indigo-400/40 px-4 py-2 text-sm text-indigo-300 transition hover:bg-indigo-400 hover:text-white md:inline-flex">
          Let&apos;s talk
        </a>
        <button type="button" className="grid size-10 place-items-center rounded-lg border border-white/10 md:hidden" onClick={() => setOpen(!open)} aria-expanded={open} aria-label="Toggle navigation">
          {open ? <FiX /> : <FiMenu />}
        </button>
      </nav>
      {open && (
        <div className="border-t border-white/8 bg-[#090b10] px-4 py-4 md:hidden">
          {links.map(([label, id]) => (
            <a key={id} href={`#${id}`} className="block rounded-lg px-3 py-3 text-slate-300 hover:bg-white/5" onClick={() => setOpen(false)}>{label}</a>
          ))}
        </div>
      )}
    </header>
  )
}
