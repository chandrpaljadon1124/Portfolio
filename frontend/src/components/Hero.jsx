import { useEffect, useRef, useState } from 'react'

const roles = ['Full Stack Developer', 'React Specialist', 'Node.js Engineer', 'MongoDB Expert', 'Problem Solver']

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0)
  const [displayed, setDisplayed] = useState('')
  const [typing, setTyping] = useState(true)
  const [charIndex, setCharIndex] = useState(0)

  useEffect(() => {
    const current = roles[roleIndex]
    let timeout
    if (typing) {
      if (charIndex < current.length) {
        timeout = setTimeout(() => {
          setDisplayed(current.slice(0, charIndex + 1))
          setCharIndex(c => c + 1)
        }, 70)
      } else {
        timeout = setTimeout(() => setTyping(false), 2000)
      }
    } else {
      if (charIndex > 0) {
        timeout = setTimeout(() => {
          setDisplayed(current.slice(0, charIndex - 1))
          setCharIndex(c => c - 1)
        }, 35)
      } else {
        setRoleIndex(i => (i + 1) % roles.length)
        setTyping(true)
      }
    }
    return () => clearTimeout(timeout)
  }, [charIndex, typing, roleIndex])

  const scrollToContact = () => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })
  const scrollToProjects = () => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center grid-bg overflow-hidden" style={{ zIndex: 1 }}>
      {/* Radial glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full opacity-10"
          style={{ background: 'radial-gradient(circle, var(--neon), transparent 70%)' }} />
      </div>

      {/* Floating orbs */}
      <div className="absolute top-20 right-20 w-64 h-64 rounded-full opacity-5 animate-spin-slow"
        style={{ border: '1px solid var(--neon)' }} />
      <div className="absolute bottom-32 left-16 w-40 h-40 rounded-full opacity-5"
        style={{ border: '1px solid #0a7aff', animation: 'spin 12s linear infinite reverse' }} />

      <div className="relative z-10 max-w-7xl mx-auto px-6 py-32 grid lg:grid-cols-2 gap-16 items-center">
        {/* Left Content */}
        <div className="animate-fade-in">
          {/* Status badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-mono mb-8"
            style={{ background: 'rgba(0, 245, 255, 0.07)', border: '1px solid rgba(0, 245, 255, 0.2)', color: 'var(--neon)' }}>
            <span className="w-2 h-2 rounded-full animate-pulse" style={{ background: 'var(--neon)' }} />
            Available for opportunities
          </div>

          {/* Name */}
          <h1 className="text-5xl lg:text-7xl font-bold mb-4 leading-tight" style={{ fontFamily: 'Inter, sans-serif' }}>
            <span style={{ color: 'var(--text-primary)' }}>Chandrapal</span>
            <br />
            <span className="gradient-text">Singh</span>
          </h1>

          {/* Typewriter */}
          <div className="flex items-center gap-2 text-xl lg:text-2xl mb-6 h-10" style={{ fontFamily: 'JetBrains Mono, monospace' }}>
            <span style={{ color: 'var(--text-secondary)' }}>{'> '}</span>
            <span style={{ color: 'var(--neon)' }}>{displayed}</span>
            <span className="blink" style={{ color: 'var(--neon)' }}>_</span>
          </div>

          {/* Bio */}
          <p className="text-lg leading-relaxed mb-10 max-w-xl" style={{ color: 'var(--text-secondary)', fontFamily: 'Inter, sans-serif' }}>
            B.Tech CSE student at <span style={{ color: 'var(--text-primary)' }}>Lovely Professional University</span> building
            real-time, full-stack applications. Passionate about clean code, great UX, and solving complex problems.
          </p>

          {/* CTAs */}
          <div className="flex flex-wrap gap-4">
            <button onClick={scrollToProjects}
              className="px-8 py-3.5 rounded-xl text-sm font-semibold transition-all duration-300 neon-glow hover:scale-105 cursor-pointer"
              style={{ background: 'var(--neon)', color: '#000', fontFamily: 'Inter, sans-serif' }}>
              View Projects →
            </button>
            <a 
              href="https://drive.google.com/file/d/1M8P_DVkaKtKooEYV5_6H_8hvFkt4WNHd/view?usp=drivesdk" 
              target="_blank" 
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 px-8 py-3.5 rounded-xl text-sm font-semibold transition-all duration-300 hover:scale-105 cursor-pointer"
              style={{ border: '1px solid rgba(124,58,237,0.5)', color: '#c4b5fd', background: 'rgba(124,58,237,0.1)', fontFamily: 'Inter, sans-serif', textDecoration: 'none' }}>
              <span className="text-lg">📄</span> Resume
            </a>
            <button onClick={scrollToContact}
              className="px-8 py-3.5 rounded-xl text-sm font-semibold transition-all duration-300 hover:scale-105 cursor-pointer"
              style={{ border: '1px solid rgba(0,245,255,0.3)', color: 'var(--neon)', background: 'rgba(0,245,255,0.05)', fontFamily: 'Inter, sans-serif' }}>
              Get In Touch
            </button>
          </div>

          {/* Stats */}
          <div className="flex gap-8 mt-12 pt-8" style={{ borderTop: '1px solid var(--border)' }}>
            {[['3+', 'Projects Built'], ['5+', 'Technologies'], ['Top 1%', 'NPTEL Rank']].map(([val, label]) => (
              <div key={label}>
                <div className="text-2xl font-bold font-mono" style={{ color: 'var(--neon)' }}>{val}</div>
                <div className="text-xs mt-1" style={{ color: 'var(--text-muted)', fontFamily: 'Inter, sans-serif' }}>{label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Right — Profile Image */}
        <div className="hidden lg:flex flex-col items-center justify-center animate-slide-up relative z-10 w-full">
          {/* Profile Picture */}
          <div className="relative w-80 h-80 lg:w-[400px] lg:h-[400px] rounded-[2rem] p-1.5 neon-glow mb-8 card-hover" style={{ background: 'linear-gradient(135deg, var(--neon) 0%, #0a7aff 50%, #7c3aed 100%)' }}>
            {/* Ambient blur behind image */}
            <div className="absolute inset-0 rounded-[2rem] opacity-40 animate-pulse" style={{ background: 'inherit', filter: 'blur(20px)' }} />
            
            {/* Image Container */}
            <div className="relative z-10 w-full h-full rounded-[1.8rem] overflow-hidden" style={{ background: 'var(--bg-dark)' }}>
              <img 
                src="/hero.jpeg" 
                alt="Chandrapal Singh" 
                className="w-full h-full object-cover transition-transform duration-700 hover:scale-110" 
                style={{ opacity: 0.9 }}
              />
              
              {/* Overlay gradient for aesthetics */}
              <div className="absolute inset-0 pointer-events-none" style={{ background: 'linear-gradient(to top, rgba(3,7,18,0.8) 0%, transparent 40%)' }} />
            </div>
            
            {/* Floating elements */}
            <div className="absolute -top-4 -right-4 w-12 h-12 rounded-xl flex items-center justify-center text-xl z-20 shadow-xl" style={{ background: 'var(--bg-card)', border: '1px solid rgba(0,245,255,0.3)' }}>
              💻
            </div>
            <div className="absolute -bottom-6 -left-6 w-16 h-16 rounded-full flex items-center justify-center text-2xl z-20 shadow-xl" style={{ background: 'var(--bg-card)', border: '1px solid rgba(124,58,237,0.3)' }}>
              🚀
            </div>
          </div>

          {/* Social links */}
          <div className="flex gap-4 justify-center w-full">
            {[
              { label: 'GitHub', href: 'https://github.com/chandrpaljadon1124', icon: '⌥' },
              { label: 'LinkedIn', href: 'https://www.linkedin.com/in/chandrapal-thakur12', icon: '◈' },
              { label: 'Email', href: 'mailto:chandrapalthakur287@gmail.com', icon: '◉' },
            ].map(({ label, href, icon }) => (
              <a key={label} href={href} target="_blank" rel="noreferrer"
                className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm transition-all hover:scale-105"
                style={{ border: '1px solid var(--border)', color: 'var(--text-secondary)', background: 'var(--bg-card)', fontFamily: 'Inter, sans-serif' }}>
                <span style={{ color: 'var(--neon)' }}>{icon}</span> {label}
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-bounce">
        <span className="text-xs font-mono" style={{ color: 'var(--text-muted)' }}>scroll</span>
        <div className="w-px h-8" style={{ background: 'linear-gradient(to bottom, var(--neon), transparent)' }} />
      </div>
    </section>
  )
}
