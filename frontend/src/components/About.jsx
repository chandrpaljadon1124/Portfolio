import useInView from '../hooks/useInView'

export default function About() {
  const [ref, inView] = useInView()

  return (
    <section id="about" ref={ref} className={`relative py-32 section-reveal ${inView ? 'visible' : ''}`} style={{ zIndex: 1 }}>
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Label */}
        <div className="flex items-center gap-4 mb-16">
          <span className="text-xs font-mono px-3 py-1 rounded-full" style={{ color: 'var(--neon)', border: '1px solid rgba(0,245,255,0.3)', background: 'rgba(0,245,255,0.05)' }}>01</span>
          <span className="text-xs font-mono uppercase tracking-widest" style={{ color: 'var(--text-muted)' }}>About Me</span>
          <div className="flex-1 h-px" style={{ background: 'var(--border)' }} />
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left */}
          <div>
            <h2 className="text-4xl lg:text-5xl font-bold mb-6" style={{ fontFamily: 'Inter, sans-serif', color: 'var(--text-primary)' }}>
              Crafting digital<br /><span className="gradient-text">experiences</span>
            </h2>
            <p className="text-base leading-relaxed mb-6" style={{ color: 'var(--text-secondary)', fontFamily: 'Inter, sans-serif' }}>
              I'm a Computer Science Engineering student at <strong style={{ color: 'var(--text-primary)' }}>Lovely Professional University</strong> with a strong
              foundation in full-stack development. I build end-to-end applications that are fast, scalable, and beautifully designed.
            </p>
            <p className="text-base leading-relaxed mb-8" style={{ color: 'var(--text-secondary)', fontFamily: 'Inter, sans-serif' }}>
              From real-time food delivery platforms with Socket.io to AI-powered music recommendation engines —
              I love turning complex ideas into elegant, working software. Quick learner, team player, and always
              pushing the boundaries of what's possible.
            </p>

            {/* Contact chips */}
            <div className="flex flex-wrap gap-3">
              {[
                { icon: '📧', text: 'chandrapalthakur287@gmail.com', href: 'mailto:chandrapalthakur287@gmail.com' },
                { icon: '📱', text: '+91 8445006606', href: 'tel:+918445006606' },
                { icon: '📍', text: 'Punjab, India', href: null },
              ].map(({ icon, text, href }) => (
                href
                  ? <a key={text} href={href} className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm transition-all hover:scale-105"
                      style={{ background: 'var(--bg-card)', border: '1px solid var(--border)', color: 'var(--text-secondary)', fontFamily: 'Inter, sans-serif' }}>
                      <span>{icon}</span> {text}
                    </a>
                  : <span key={text} className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm"
                      style={{ background: 'var(--bg-card)', border: '1px solid var(--border)', color: 'var(--text-secondary)', fontFamily: 'Inter, sans-serif' }}>
                      <span>{icon}</span> {text}
                    </span>
              ))}
            </div>
          </div>

          {/* Right — Timeline */}
          <div className="space-y-4">
            <h3 className="text-sm font-mono uppercase tracking-widest mb-8" style={{ color: 'var(--text-muted)' }}>Education Timeline</h3>
            {[
              {
                year: '2023 – Present',
                title: 'B.Tech — Computer Science & Engineering',
                place: 'Lovely Professional University, Phagwara, Punjab',
                note: 'CGPA: 7.18',
                dot: 'var(--neon)',
              },
              {
                year: 'Mar – May 2023',
                title: 'Intermediate (PCM)',
                place: "St. Mary's Convent School, Agra, UP",
                note: '62%',
                dot: '#0a7aff',
              },
              {
                year: 'Mar – May 2021',
                title: 'Matriculation',
                place: "St. Mary's Convent School, Agra, UP",
                note: '82%',
                dot: '#7c3aed',
              },
            ].map((item, i) => (
              <div key={i} className="relative flex gap-5 pl-6">
                {/* line */}
                {i < 2 && <div className="absolute left-2.5 top-8 w-px h-full" style={{ background: 'var(--border)' }} />}
                {/* dot */}
                <div className="absolute left-0 top-2 w-5 h-5 rounded-full border-2 flex-shrink-0" style={{ borderColor: item.dot, background: 'var(--bg-dark)' }} />

                <div className="glass rounded-xl p-5 flex-1 card-hover" style={{ borderColor: 'var(--border)' }}>
                  <span className="text-xs font-mono mb-1 block" style={{ color: item.dot }}>{item.year}</span>
                  <h4 className="text-sm font-semibold mb-1" style={{ color: 'var(--text-primary)', fontFamily: 'Inter, sans-serif' }}>{item.title}</h4>
                  <p className="text-xs" style={{ color: 'var(--text-secondary)' }}>{item.place}</p>
                  <span className="inline-block mt-2 text-xs font-mono px-2 py-0.5 rounded" style={{ background: 'rgba(0,245,255,0.08)', color: 'var(--neon)' }}>{item.note}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
