import { useState } from 'react'
import { NavLink } from 'react-router-dom'
import { Menu, X, Zap } from 'lucide-react'

const links = [
  { to: '/',         label: 'Home' },
  { to: '/about',    label: 'About' },
  { to: '/services', label: 'Services' },
  { to: '/contact',  label: 'Contact' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 bg-dark/80 backdrop-blur-md border-b border-white/5">
      <nav className="max-w-6xl mx-auto px-4 py-4 flex flex-wrap items-center justify-between gap-3">
        {/* Logo */}
        <NavLink to="/" className="flex items-center gap-2 group min-w-0">
          <div className="w-9 h-9 rounded-lg bg-blue-600 flex items-center justify-center group-hover:bg-blue-500 transition-colors">
            <Zap size={20} className="text-white" />
          </div>
          <span className="text-lg sm:text-xl font-heading font-800 tracking-tight leading-snug min-w-0">
            VK <span className="block sm:inline text-blue-400">Engineering Tech Solutions</span>
          </span>
        </NavLink>

        {/* Desktop Links */}
        <ul className="hidden md:flex items-center gap-8">
          {links.map(l => (
            <li key={l.to}>
              <NavLink
                to={l.to}
                className={({ isActive }) =>
                  `text-sm font-medium tracking-wide transition-colors ${
                    isActive ? 'text-blue-400' : 'text-slate-300 hover:text-white'
                  }`
                }
              >
                {l.label}
              </NavLink>
            </li>
          ))}
        </ul>

        <NavLink
          to="/contact"
          className="hidden md:inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-500 text-sm font-semibold transition-colors"
        >
          Get a Quote
        </NavLink>

        {/* Mobile toggle */}
        <button
          className="md:hidden text-white"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {/* Mobile Menu */}
      {open && (
        <div className="md:hidden bg-surface border-t border-white/5 px-4 py-6 flex flex-col gap-4">
          {links.map(l => (
            <NavLink
              key={l.to}
              to={l.to}
              onClick={() => setOpen(false)}
              className={({ isActive }) =>
                `text-base font-medium ${isActive ? 'text-blue-400' : 'text-slate-300'}`
              }
            >
              {l.label}
            </NavLink>
          ))}
          <NavLink
            to="/contact"
            onClick={() => setOpen(false)}
            className="mt-2 text-center px-4 py-2 rounded-lg bg-blue-600 text-sm font-semibold"
          >
            Get a Quote
          </NavLink>
        </div>
      )}
    </header>
  )
}