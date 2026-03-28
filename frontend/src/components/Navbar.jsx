import { useState, useEffect } from 'react'

const links = ['About', 'Skills', 'Projects', 'Training', 'Certificates', 'Contact']

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [active, setActive] = useState('')

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const scrollTo = (id) => {
    document.getElementById(id.toLowerCase())?.scrollIntoView({ behavior: 'smooth' })
    setMenuOpen(false)
    setActive(id)
  }

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled ? 'glass shadow-lg shadow-black/30' : ''}`}>
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-3 group cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
          <div className="w-9 h-9 rounded-lg flex items-center justify-center text-sm font-bold font-mono"
            style={{ background: 'linear-gradient(135deg, var(--neon), #0a7aff)', color: '#000' }}>
            CS
          </div>
          <span className="font-mono text-sm" style={{ color: 'var(--text-secondary)' }}>
            chandrapal<span style={{ color: 'var(--neon)' }}>.dev</span>
          </span>
        </div>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-1">
          {links.map(link => (
            <button
              key={link}
              onClick={() => scrollTo(link)}
              className="px-4 py-2 text-sm font-medium rounded-lg transition-all duration-200 relative group"
              style={{ color: active === link ? 'var(--neon)' : 'var(--text-secondary)', fontFamily: 'Inter, sans-serif' }}
            >
              <span className="relative z-10 group-hover:text-white transition-colors" style={{ color: active === link ? 'var(--neon)' : '' }}>
                {link}
              </span>
              <span className="absolute inset-0 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity"
                style={{ background: 'rgba(0, 245, 255, 0.05)' }} />
            </button>
          ))}
          <a
            href="https://github.com/chandrpaljadon1124"
            target="_blank"
            rel="noreferrer"
            className="ml-4 px-5 py-2 rounded-lg text-sm font-semibold transition-all duration-200"
            style={{ background: 'var(--neon)', color: '#000', fontFamily: 'Inter, sans-serif' }}
          >
            GitHub ↗
          </a>
        </div>

        {/* Mobile Menu Toggle */}
        <button className="md:hidden flex flex-col gap-1.5 p-2" onClick={() => setMenuOpen(!menuOpen)}>
          <span className={`block w-6 h-0.5 transition-all duration-300 ${menuOpen ? 'rotate-45 translate-y-2' : ''}`} style={{ background: 'var(--neon)' }} />
          <span className={`block w-6 h-0.5 transition-all duration-300 ${menuOpen ? 'opacity-0' : ''}`} style={{ background: 'var(--neon)' }} />
          <span className={`block w-6 h-0.5 transition-all duration-300 ${menuOpen ? '-rotate-45 -translate-y-2' : ''}`} style={{ background: 'var(--neon)' }} />
        </button>
      </div>

      {/* Mobile Menu */}
      <div className={`md:hidden glass border-t transition-all duration-300 overflow-hidden ${menuOpen ? 'max-h-96' : 'max-h-0'}`}
        style={{ borderColor: 'var(--border)' }}>
        <div className="flex flex-col px-6 py-4 gap-2">
          {links.map(link => (
            <button key={link} onClick={() => scrollTo(link)}
              className="text-left py-2 px-4 rounded-lg text-sm transition-all"
              style={{ color: 'var(--text-secondary)', fontFamily: 'Inter, sans-serif' }}>
              {link}
            </button>
          ))}
        </div>
      </div>
    </nav>
  )
}
