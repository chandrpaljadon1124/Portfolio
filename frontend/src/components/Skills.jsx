import useInView from '../hooks/useInView'

const skillGroups = [
  {
    label: 'Languages',
    icon: '⌨',
    color: 'var(--neon)',
    skills: [
      { name: 'C++', level: 85 },
      { name: 'JavaScript', level: 88 },
      { name: 'Python', level: 75 },
      { name: 'PHP', level: 65 },
      { name: 'Java', level: 60 },
    ],
  },
  {
    label: 'Frontend',
    icon: '◫',
    color: '#0a7aff',
    skills: [
      { name: 'React.js', level: 88 },
      { name: 'Tailwind CSS', level: 90 },
      { name: 'HTML/CSS', level: 92 },
      { name: 'Redux Toolkit', level: 78 },
    ],
  },
  {
    label: 'Backend & DB',
    icon: '◈',
    color: '#7c3aed',
    skills: [
      { name: 'Node.js', level: 82 },
      { name: 'Express.js', level: 82 },
      { name: 'MongoDB', level: 78 },
      { name: 'MySQL', level: 70 },
      { name: 'Socket.io', level: 72 },
    ],
  },
  {
    label: 'Tools & Soft Skills',
    icon: '⚙',
    color: '#ff6b35',
    skills: [
      { name: 'Git & GitHub', level: 85 },
      { name: 'Problem Solving', level: 88 },
      { name: 'Teamwork', level: 90 },
      { name: 'Quick Learning', level: 92 },
    ],
  },
]

function SkillBar({ name, level, color, visible }) {
  return (
    <div className="mb-4">
      <div className="flex justify-between items-center mb-1.5">
        <span className="text-sm font-medium" style={{ color: 'var(--text-primary)', fontFamily: 'Inter, sans-serif' }}>{name}</span>
        <span className="text-xs font-mono" style={{ color }}>{level}%</span>
      </div>
      <div className="h-1.5 rounded-full overflow-hidden" style={{ background: 'var(--bg-card2)' }}>
        <div
          className="h-full rounded-full transition-all duration-1000 ease-out"
          style={{
            width: visible ? `${level}%` : '0%',
            background: `linear-gradient(90deg, ${color}, ${color}88)`,
            transitionDelay: '200ms',
          }}
        />
      </div>
    </div>
  )
}

export default function Skills() {
  const [ref, inView] = useInView()

  return (
    <section id="skills" ref={ref} className={`relative py-32 section-reveal ${inView ? 'visible' : ''}`} style={{ zIndex: 1 }}>
      {/* Background accent */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute right-0 top-1/2 -translate-y-1/2 w-96 h-96 rounded-full opacity-5"
          style={{ background: 'radial-gradient(circle, #7c3aed, transparent)' }} />
      </div>

      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center gap-4 mb-16">
          <span className="text-xs font-mono px-3 py-1 rounded-full" style={{ color: 'var(--neon)', border: '1px solid rgba(0,245,255,0.3)', background: 'rgba(0,245,255,0.05)' }}>02</span>
          <span className="text-xs font-mono uppercase tracking-widest" style={{ color: 'var(--text-muted)' }}>Skills & Technologies</span>
          <div className="flex-1 h-px" style={{ background: 'var(--border)' }} />
        </div>

        <h2 className="text-4xl lg:text-5xl font-bold mb-16" style={{ fontFamily: 'Inter, sans-serif', color: 'var(--text-primary)' }}>
          My <span className="gradient-text">Tech Stack</span>
        </h2>

        <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-6">
          {skillGroups.map((group) => (
            <div key={group.label}
              className="glass rounded-2xl p-6 card-hover"
              style={{ borderColor: 'var(--border)' }}>
              <div className="flex items-center gap-3 mb-6">
                <span className="text-2xl">{group.icon}</span>
                <h3 className="text-sm font-semibold uppercase tracking-wider" style={{ color: group.color, fontFamily: 'Inter, sans-serif' }}>
                  {group.label}
                </h3>
              </div>
              {group.skills.map(skill => (
                <SkillBar key={skill.name} {...skill} color={group.color} visible={inView} />
              ))}
            </div>
          ))}
        </div>

        {/* Tech Pill Badges */}
        <div className="mt-16 text-center">
          <p className="text-xs font-mono uppercase tracking-widest mb-6" style={{ color: 'var(--text-muted)' }}>Also experienced with</p>
          <div className="flex flex-wrap justify-center gap-3">
            {['Cloudinary', 'Razorpay', 'JWT', 'Nodemailer', 'Flask', 'Redux', 'REST APIs', 'Socket.io', 'OOP', 'DSA'].map(tech => (
              <span key={tech} className="px-4 py-2 rounded-full text-xs font-mono transition-all hover:scale-105"
                style={{ background: 'var(--bg-card)', border: '1px solid var(--border)', color: 'var(--text-secondary)' }}>
                {tech}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
