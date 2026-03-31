import { useState, useEffect } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { Menu, X, BookOpen } from 'lucide-react'

const navLinks = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/schedule', label: 'Schedule' },
  { to: '/events', label: 'Events' },
  { to: '/trivia', label: 'Trivia' },
  { to: '/awards', label: 'Awards' },
  { to: '/gallery', label: 'Gallery' },
  { to: '/highlights', label: 'Highlights' },
  { to: '/links', label: 'Links' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 24)
    window.addEventListener('scroll', handler)
    return () => window.removeEventListener('scroll', handler)
  }, [])

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
      scrolled
        ? 'bg-cream-50/95 backdrop-blur-md shadow-warm border-b border-cream-200'
        : 'bg-transparent'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="flex items-center gap-2.5 group">
            <div className="w-8 h-8 bg-ink-900 rounded-lg flex items-center justify-center group-hover:bg-amber-gold transition-colors duration-300">
              <BookOpen size={16} className="text-cream-100" />
            </div>
            <span className="font-display font-bold text-ink-900 text-lg leading-none">
              Warangal Bookies<br />
              <span className="text-xs font-sans font-normal text-ink-600 tracking-widest uppercase">Bookiversary 🎉</span>
            </span>
          </Link>

          <nav className="hidden lg:flex items-center gap-1">
            {navLinks.map(({ to, label }) => (
              <NavLink
                key={to}
                to={to}
                end={to === '/'}
                className={({ isActive }) =>
                  `px-3 py-2 text-sm font-sans font-medium rounded-lg transition-all duration-200 ${
                    isActive
                      ? 'bg-ink-900 text-cream-100'
                      : 'text-ink-700 hover:bg-cream-200 hover:text-ink-900'
                  }`
                }
              >
                {label}
              </NavLink>
            ))}
          </nav>

          <button
            onClick={() => setOpen(!open)}
            className="lg:hidden w-9 h-9 flex items-center justify-center rounded-lg text-ink-900 hover:bg-cream-200 transition-colors"
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      <div className={`lg:hidden overflow-hidden transition-all duration-300 ${open ? 'max-h-screen' : 'max-h-0'}`}>
        <div className="bg-cream-50 border-t border-cream-200 px-4 py-4 space-y-1">
          {navLinks.map(({ to, label }) => (
            <NavLink
              key={to}
              to={to}
              end={to === '/'}
              onClick={() => setOpen(false)}
              className={({ isActive }) =>
                `block px-4 py-2.5 text-sm font-sans font-medium rounded-xl transition-all duration-200 ${
                  isActive
                    ? 'bg-ink-900 text-cream-100'
                    : 'text-ink-700 hover:bg-cream-200'
                }`
              }
            >
              {label}
            </NavLink>
          ))}
        </div>
      </div>
    </header>
  )
}
