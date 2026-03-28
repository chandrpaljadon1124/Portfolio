import useInView from '../hooks/useInView'

export default function Training() {
  const [ref, inView] = useInView()

  return (
    <section id="training" ref={ref} className={`relative py-32 section-reveal ${inView ? 'visible' : ''}`} style={{ zIndex: 1 }}>
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center gap-4 mb-16">
          <span className="text-xs font-mono px-3 py-1 rounded-full" style={{ color: 'var(--neon)', border: '1px solid rgba(0,245,255,0.3)', background: 'rgba(0,245,255,0.05)' }}>04</span>
          <span className="text-xs font-mono uppercase tracking-widest" style={{ color: 'var(--text-muted)' }}>Training</span>
          <div className="flex-1 h-px" style={{ background: 'var(--border)' }} />
        </div>

        <h2 className="text-4xl lg:text-5xl font-bold mb-16" style={{ fontFamily: 'Inter, sans-serif', color: 'var(--text-primary)' }}>
          What I've <span className="gradient-text">Learned</span>
        </h2>

        <div className="glass rounded-2xl overflow-hidden" style={{ borderColor: 'var(--border)' }}>
          {/* Header */}
          <div className="p-8 pb-0">
            <div className="flex items-start gap-6">
              <div className="w-14 h-14 rounded-2xl flex items-center justify-center text-2xl flex-shrink-0"
                style={{ background: 'rgba(0, 245, 255, 0.1)', border: '1px solid rgba(0,245,255,0.2)' }}>
                🧠
              </div>
              <div>
                <h3 className="text-xl font-bold mb-1" style={{ fontFamily: 'Inter, sans-serif', color: 'var(--text-primary)' }}>
                  C++ Programming: Mastering Data Structures & Algorithms
                </h3>
                <p className="text-sm font-mono" style={{ color: 'var(--neon)' }}>Jun 2025 – Jul 2025</p>
              </div>
            </div>
          </div>

          <div className="p-8 grid md:grid-cols-2 gap-8">
            {/* Left */}
            <div>
              <p className="text-sm leading-relaxed mb-6" style={{ color: 'var(--text-secondary)', fontFamily: 'Inter, sans-serif' }}>
                Completed an intensive training program strengthening fundamental concepts of Data Structures and
                Algorithms using C++. Gained hands-on experience through structured problem-solving exercises.
              </p>
              <div className="space-y-3">
                {[
                  'Arrays & Linked Lists',
                  'Stacks & Queues',
                  'Recursion & Backtracking',
                  'Sorting & Searching Algorithms',
                  'Object-Oriented Programming',
                  'File Handling in C++',
                ].map(topic => (
                  <div key={topic} className="flex items-center gap-3 text-sm" style={{ fontFamily: 'Inter, sans-serif' }}>
                    <div className="w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ background: 'var(--neon)' }} />
                    <span style={{ color: 'var(--text-secondary)' }}>{topic}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Right — Capstone project */}
            <div className="rounded-xl p-6" style={{ background: 'var(--bg-card2)', border: '1px solid var(--border)' }}>
              <div className="flex items-center gap-2 mb-4">
                <span className="text-xs font-mono uppercase tracking-widest" style={{ color: 'var(--text-muted)' }}>Capstone Project</span>
              </div>
              <h4 className="text-lg font-bold mb-3" style={{ fontFamily: 'Inter, sans-serif', color: 'var(--text-primary)' }}>
                🏋️ Gym Management System
              </h4>
              <p className="text-sm leading-relaxed" style={{ color: 'var(--text-secondary)', fontFamily: 'Inter, sans-serif' }}>
                Designed and developed a comprehensive Gym Management System enabling record creation,
                member searching, and organized data presentation. Built using file handling and
                object-oriented programming concepts in C++.
              </p>
              <div className="flex flex-wrap gap-2 mt-4">
                {['C++', 'OOP', 'File Handling', 'Data Structures'].map(t => (
                  <span key={t} className="px-3 py-1 rounded-lg text-xs font-mono"
                    style={{ background: 'rgba(0,245,255,0.08)', color: 'var(--neon)', border: '1px solid rgba(0,245,255,0.15)' }}>
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
