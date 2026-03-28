import useInView from '../hooks/useInView'

const certs = [
  {
    title: 'Cloud Computing',
    issuer: 'NPTEL',
    date: 'Mar 2025',
    icon: '☁️',
    color: 'var(--neon)',
    badge: 'Top 1% 🏆',
    url: 'https://drive.google.com/file/d/1GDg72iSKDJyR7SJR9osq2oE9vCmtvOgl/view'
  },
  {
    title: 'Hardware and Operating System',
    issuer: 'Coursera',
    date: 'Sep 2024',
    icon: '💻',
    color: '#0a7aff',
    badge: null,
    url: 'https://drive.google.com/file/d/1kG2qvh-RB9sWtcbeCcGETMDk36wMEzjg/view'
  },
  {
    title: 'The Bits and Bytes of Computer Networking',
    issuer: 'Coursera',
    date: 'Sep 2024',
    icon: '🌐',
    color: '#7c3aed',
    badge: null,
    url: 'https://drive.google.com/file/d/1MqUpzwAqtBGfMFszr9r6Qpf-DJxjISzH/view'
  },
]

export default function Certificates() {
  const [ref, inView] = useInView()

  return (
    <section id="certificates" ref={ref} className={`relative py-32 section-reveal ${inView ? 'visible' : ''}`} style={{ zIndex: 1 }}>
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center gap-4 mb-16">
          <span className="text-xs font-mono px-3 py-1 rounded-full" style={{ color: 'var(--neon)', border: '1px solid rgba(0,245,255,0.3)', background: 'rgba(0,245,255,0.05)' }}>05</span>
          <span className="text-xs font-mono uppercase tracking-widest" style={{ color: 'var(--text-muted)' }}>Certificates & Achievements</span>
          <div className="flex-1 h-px" style={{ background: 'var(--border)' }} />
        </div>

        <h2 className="text-4xl lg:text-5xl font-bold mb-16" style={{ fontFamily: 'Inter, sans-serif', color: 'var(--text-primary)' }}>
          Recognition & <span className="gradient-text">Credentials</span>
        </h2>

        {/* Achievement Banner */}
        <div className="mb-10 rounded-2xl p-6 flex items-center gap-6 neon-glow"
          style={{ background: 'linear-gradient(135deg, rgba(0,245,255,0.08), rgba(10,122,255,0.05))', border: '1px solid rgba(0,245,255,0.25)' }}>
          <div className="text-5xl">🏆</div>
          <div>
            <h3 className="text-xl font-bold mb-1" style={{ fontFamily: 'Inter, sans-serif', color: 'var(--text-primary)' }}>
              NPTEL Top 1% Rank
            </h3>
            <p className="text-sm" style={{ color: 'var(--text-secondary)', fontFamily: 'Inter, sans-serif' }}>
              Secured Top 1% rank in the NPTEL Cloud Computing exam — a national-level competitive examination — Mar 2025.
            </p>
          </div>
          <div className="ml-auto flex-shrink-0 hidden md:flex flex-col items-end">
            <span className="text-3xl font-bold font-mono" style={{ color: 'var(--neon)' }}>Top 1%</span>
            <span className="text-xs font-mono" style={{ color: 'var(--text-muted)' }}>National Level</span>
          </div>
        </div>

        {/* Certificates Grid */}
        <div className="grid md:grid-cols-3 gap-6">
          {certs.map((cert, i) => (
            <a
              key={cert.title}
              href={cert.url}
              target="_blank"
              rel="noopener noreferrer"
              className="glass rounded-2xl p-6 card-hover relative overflow-hidden block"
              style={{ borderColor: 'var(--border)', transitionDelay: `${i * 0.1}s`, textDecoration: 'none' }}
            >
              {/* Background glow */}
              <div className="absolute top-0 right-0 w-32 h-32 rounded-full opacity-5"
                style={{ background: cert.color, filter: 'blur(30px)' }} />

              <div className="text-3xl mb-4">{cert.icon}</div>
              <div className="flex items-start justify-between gap-2 mb-2">
                <h3 className="text-sm font-semibold leading-snug" style={{ color: 'var(--text-primary)', fontFamily: 'Inter, sans-serif' }}>
                  {cert.title}
                </h3>
                {cert.badge && (
                  <span className="flex-shrink-0 text-xs font-mono px-2 py-0.5 rounded-full"
                    style={{ background: 'rgba(0,245,255,0.1)', color: 'var(--neon)', border: '1px solid rgba(0,245,255,0.2)' }}>
                    {cert.badge}
                  </span>
                )}
              </div>
              <div className="flex items-center justify-between mt-4">
                <span className="text-xs font-mono px-3 py-1 rounded-lg"
                  style={{ background: `${cert.color}15`, color: cert.color, border: `1px solid ${cert.color}25` }}>
                  {cert.issuer}
                </span>
                <span className="text-xs font-mono" style={{ color: 'var(--text-muted)' }}>{cert.date}</span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
