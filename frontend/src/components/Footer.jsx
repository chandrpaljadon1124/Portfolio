export default function Footer() {
  return (
    <footer className="relative py-12 border-t" style={{ borderColor: 'var(--border)', zIndex: 1 }}>
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg flex items-center justify-center text-xs font-bold font-mono"
            style={{ background: 'linear-gradient(135deg, var(--neon), #0a7aff)', color: '#000' }}>
            CS
          </div>
          <span className="text-sm font-mono" style={{ color: 'var(--text-muted)' }}>
            Chandrapal Singh — Full Stack Developer
          </span>
        </div>

        <div className="flex items-center gap-6">
          {[
            { label: 'GitHub', href: 'https://github.com/chandrpaljadon1124' },
            { label: 'LinkedIn', href: 'https://www.linkedin.com/in/chandrapal-thakur12' },
            { label: 'Email', href: 'mailto:chandrapalthakur287@gmail.com' },
          ].map(({ label, href }) => (
            <a key={label} href={href} target="_blank" rel="noreferrer"
              className="text-xs font-mono transition-colors hover:text-white"
              style={{ color: 'var(--text-muted)', fontFamily: 'JetBrains Mono, monospace' }}>
              {label}
            </a>
          ))}
        </div>

        <p className="text-xs font-mono" style={{ color: 'var(--text-muted)' }}>
          © 2025 · Built with React + Node.js + MongoDB
        </p>
      </div>
    </footer>
  )
}
