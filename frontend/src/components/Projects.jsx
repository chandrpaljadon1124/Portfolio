import { useState } from 'react'
import useInView from '../hooks/useInView'

const projects = [
  {
    id: 1,
    title: 'Dabba Drop',
    subtitle: 'Food Delivery Platform',
    date: 'Dec 2025',
    description: 'Full-stack real-time food delivery platform with role-based modules for customers, restaurants, and delivery partners. Features complete order lifecycle management, live GPS tracking, and secure payments.',
    highlights: [
      'Live order tracking with Socket.io & interactive maps',
      'JWT auth + OTP verification + Razorpay payment integration',
      'Role-based access: Customer / Restaurant / Delivery partner',
      'Cloudinary image management + Nodemailer notifications',
    ],
    tech: ['React', 'Redux Toolkit', 'Tailwind CSS', 'Node.js', 'Express.js', 'MongoDB', 'Socket.io', 'Razorpay', 'Cloudinary'],
    github: 'https://github.com/chandrpaljadon1124',
    color: 'var(--neon)',
    icon: '🍱',
    featured: true,
  },
  {
    id: 2,
    title: 'Music Recommender',
    subtitle: 'AI-Powered Music Platform',
    date: 'Apr 2025',
    description: 'Intelligent music recommendation platform delivering personalized song suggestions through real-time data insights and data-driven algorithms for better listening experiences.',
    highlights: [
      'Personalized recommendations via ML algorithms',
      'Smooth, interactive UI for effortless music discovery',
      'Real-time data insights for recommendation accuracy',
      'Python Flask backend with dynamic frontend',
    ],
    tech: ['Python', 'Flask', 'HTML', 'Tailwind CSS', 'JavaScript'],
    github: 'https://github.com/chandrpaljadon1124',
    color: '#0a7aff',
    icon: '🎵',
    featured: true,
  },
  {
    id: 3,
    title: 'Stream Changeover Portal',
    subtitle: 'Automatic Flow Metering System',
    date: 'Nov 2024',
    description: 'Web-based portal for accessing learning resources, internal pages, and YouTube content with full authentication, routing, and external content integration.',
    highlights: [
      'Integrated YouTube content & external website links',
      'PHP backend with auth and custom routing',
      'Quick-access study material organization',
      'Responsive UI with Tailwind CSS',
    ],
    tech: ['HTML', 'CSS', 'JavaScript', 'Tailwind CSS', 'PHP'],
    github: 'https://github.com/chandrpaljadon1124',
    color: '#7c3aed',
    icon: '⚙️',
    featured: false,
  },
]

export default function Projects() {
  const [ref, inView] = useInView()
  const [hovered, setHovered] = useState(null)

  return (
    <section id="projects" ref={ref} className={`relative py-32 section-reveal ${inView ? 'visible' : ''}`} style={{ zIndex: 1 }}>
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute left-0 top-1/3 w-80 h-80 rounded-full opacity-5"
          style={{ background: 'radial-gradient(circle, var(--neon), transparent)' }} />
      </div>

      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center gap-4 mb-16">
          <span className="text-xs font-mono px-3 py-1 rounded-full" style={{ color: 'var(--neon)', border: '1px solid rgba(0,245,255,0.3)', background: 'rgba(0,245,255,0.05)' }}>03</span>
          <span className="text-xs font-mono uppercase tracking-widest" style={{ color: 'var(--text-muted)' }}>Projects</span>
          <div className="flex-1 h-px" style={{ background: 'var(--border)' }} />
        </div>

        <h2 className="text-4xl lg:text-5xl font-bold mb-16" style={{ fontFamily: 'Inter, sans-serif', color: 'var(--text-primary)' }}>
          Things I've <span className="gradient-text">Built</span>
        </h2>

        <div className="space-y-8">
          {projects.map((project, i) => (
            <div
              key={project.id}
              onMouseEnter={() => setHovered(project.id)}
              onMouseLeave={() => setHovered(null)}
              className="glass rounded-2xl overflow-hidden card-hover cursor-pointer"
              style={{
                borderColor: hovered === project.id ? project.color + '55' : 'var(--border)',
                transitionDelay: `${i * 0.1}s`,
              }}
            >
              <div className="p-8 grid lg:grid-cols-3 gap-8">
                {/* Left info */}
                <div className="lg:col-span-2">
                  <div className="flex items-center gap-4 mb-4">
                    <span className="text-3xl">{project.icon}</span>
                    <div>
                      <div className="flex items-center gap-3">
                        <h3 className="text-xl font-bold" style={{ fontFamily: 'Inter, sans-serif', color: 'var(--text-primary)' }}>
                          {project.title}
                        </h3>
                        {project.featured && (
                          <span className="text-xs font-mono px-2 py-0.5 rounded-full" style={{ background: `${project.color}15`, color: project.color, border: `1px solid ${project.color}33` }}>
                            Featured
                          </span>
                        )}
                      </div>
                      <p className="text-sm" style={{ color: 'var(--text-muted)', fontFamily: 'Inter, sans-serif' }}>{project.subtitle} · {project.date}</p>
                    </div>
                  </div>

                  <p className="text-sm leading-relaxed mb-5" style={{ color: 'var(--text-secondary)', fontFamily: 'Inter, sans-serif' }}>
                    {project.description}
                  </p>

                  <ul className="space-y-2 mb-6">
                    {project.highlights.map(h => (
                      <li key={h} className="flex items-start gap-2 text-sm" style={{ color: 'var(--text-secondary)', fontFamily: 'Inter, sans-serif' }}>
                        <span className="mt-0.5 flex-shrink-0" style={{ color: project.color }}>▸</span>
                        {h}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Right — Tech & Link */}
                <div className="flex flex-col justify-between">
                  <div>
                    <p className="text-xs font-mono uppercase tracking-widest mb-3" style={{ color: 'var(--text-muted)' }}>Tech Stack</p>
                    <div className="flex flex-wrap gap-2">
                      {project.tech.map(t => (
                        <span key={t} className="px-3 py-1 rounded-lg text-xs font-mono"
                          style={{ background: `${project.color}10`, color: project.color, border: `1px solid ${project.color}25` }}>
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>

                  <a href={project.github} target="_blank" rel="noreferrer"
                    className="mt-6 inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold transition-all hover:scale-105 w-fit"
                    style={{ background: `${project.color}15`, color: project.color, border: `1px solid ${project.color}30`, fontFamily: 'Inter, sans-serif' }}>
                    View on GitHub ↗
                  </a>
                </div>
              </div>

              {/* Bottom accent bar */}
              <div className="h-0.5 transition-all duration-500"
                style={{ background: hovered === project.id ? `linear-gradient(90deg, ${project.color}, transparent)` : 'transparent' }} />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
