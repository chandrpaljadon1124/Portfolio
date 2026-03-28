import { useState } from 'react'
import useInView from '../hooks/useInView'

export default function Contact() {
  const [ref, inView] = useInView()
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })
  const [status, setStatus] = useState(null) // null | 'loading' | 'success' | 'error'

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = async (e) => {
    e.preventDefault()
    setStatus('loading')
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })
      const data = await res.json()
      if (data.success) {
        setStatus('success')
        setForm({ name: '', email: '', subject: '', message: '' })
      } else {
        setStatus('error')
      }
    } catch {
      setStatus('error')
    }
    setTimeout(() => setStatus(null), 5000)
  }

  const inputStyle = {
    width: '100%',
    padding: '12px 16px',
    borderRadius: '12px',
    background: 'var(--bg-card2)',
    border: '1px solid var(--border)',
    color: 'var(--text-primary)',
    fontFamily: 'Inter, sans-serif',
    fontSize: '14px',
    outline: 'none',
    transition: 'border-color 0.2s',
  }

  return (
    <section id="contact" ref={ref} className={`relative py-32 section-reveal ${inView ? 'visible' : ''}`} style={{ zIndex: 1 }}>
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute bottom-0 right-1/4 w-96 h-96 rounded-full opacity-5"
          style={{ background: 'radial-gradient(circle, var(--neon), transparent)' }} />
      </div>

      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center gap-4 mb-16">
          <span className="text-xs font-mono px-3 py-1 rounded-full" style={{ color: 'var(--neon)', border: '1px solid rgba(0,245,255,0.3)', background: 'rgba(0,245,255,0.05)' }}>06</span>
          <span className="text-xs font-mono uppercase tracking-widest" style={{ color: 'var(--text-muted)' }}>Contact</span>
          <div className="flex-1 h-px" style={{ background: 'var(--border)' }} />
        </div>

        <div className="grid lg:grid-cols-2 gap-16">
          {/* Left */}
          <div>
            <h2 className="text-4xl lg:text-5xl font-bold mb-6" style={{ fontFamily: 'Inter, sans-serif', color: 'var(--text-primary)' }}>
              Let's <span className="gradient-text">Connect</span>
            </h2>
            <p className="text-base leading-relaxed mb-10" style={{ color: 'var(--text-secondary)', fontFamily: 'Inter, sans-serif' }}>
              I'm currently open to new opportunities, collaborations, and interesting projects.
              Whether you have a question or just want to say hello — my inbox is always open!
            </p>

            <div className="space-y-4">
              {[
                { icon: '📧', label: 'Email', value: 'chandrapalthakur287@gmail.com', href: 'mailto:chandrapalthakur287@gmail.com' },
                { icon: '📱', label: 'Phone', value: '+91 8445006606', href: 'tel:+918445006606' },
                { icon: '💼', label: 'LinkedIn', value: 'chandrapal-thakur12', href: 'https://www.linkedin.com/in/chandrapal-thakur12' },
                { icon: '⌥', label: 'GitHub', value: 'chandrpaljadon1124', href: 'https://github.com/chandrpaljadon1124' },
              ].map(({ icon, label, value, href }) => (
                <a key={label} href={href} target="_blank" rel="noreferrer"
                  className="flex items-center gap-4 p-4 rounded-xl transition-all group card-hover"
                  style={{ background: 'var(--bg-card)', border: '1px solid var(--border)' }}>
                  <span className="text-xl w-10 h-10 flex items-center justify-center rounded-lg"
                    style={{ background: 'rgba(0,245,255,0.08)' }}>{icon}</span>
                  <div>
                    <p className="text-xs font-mono mb-0.5" style={{ color: 'var(--text-muted)' }}>{label}</p>
                    <p className="text-sm font-medium" style={{ color: 'var(--text-primary)', fontFamily: 'Inter, sans-serif' }}>{value}</p>
                  </div>
                  <span className="ml-auto opacity-0 group-hover:opacity-100 transition-opacity" style={{ color: 'var(--neon)' }}>↗</span>
                </a>
              ))}
            </div>
          </div>

          {/* Right — Form */}
          <div className="glass rounded-2xl p-8" style={{ borderColor: 'var(--border)' }}>
            <h3 className="text-lg font-semibold mb-6" style={{ fontFamily: 'Inter, sans-serif', color: 'var(--text-primary)' }}>
              Send a Message
            </h3>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-mono mb-2 block" style={{ color: 'var(--text-muted)' }}>Name</label>
                  <input
                    name="name" value={form.name} onChange={handleChange} required
                    placeholder="Your name"
                    style={inputStyle}
                    onFocus={e => e.target.style.borderColor = 'rgba(0,245,255,0.5)'}
                    onBlur={e => e.target.style.borderColor = 'var(--border)'}
                  />
                </div>
                <div>
                  <label className="text-xs font-mono mb-2 block" style={{ color: 'var(--text-muted)' }}>Email</label>
                  <input
                    name="email" value={form.email} onChange={handleChange} required type="email"
                    placeholder="your@email.com"
                    style={inputStyle}
                    onFocus={e => e.target.style.borderColor = 'rgba(0,245,255,0.5)'}
                    onBlur={e => e.target.style.borderColor = 'var(--border)'}
                  />
                </div>
              </div>
              <div>
                <label className="text-xs font-mono mb-2 block" style={{ color: 'var(--text-muted)' }}>Subject</label>
                <input
                  name="subject" value={form.subject} onChange={handleChange} required
                  placeholder="What's this about?"
                  style={inputStyle}
                  onFocus={e => e.target.style.borderColor = 'rgba(0,245,255,0.5)'}
                  onBlur={e => e.target.style.borderColor = 'var(--border)'}
                />
              </div>
              <div>
                <label className="text-xs font-mono mb-2 block" style={{ color: 'var(--text-muted)' }}>Message</label>
                <textarea
                  name="message" value={form.message} onChange={handleChange} required rows={5}
                  placeholder="Tell me more..."
                  style={{ ...inputStyle, resize: 'none' }}
                  onFocus={e => e.target.style.borderColor = 'rgba(0,245,255,0.5)'}
                  onBlur={e => e.target.style.borderColor = 'var(--border)'}
                />
              </div>

              {status === 'success' && (
                <div className="p-3 rounded-xl text-sm text-center font-mono"
                  style={{ background: 'rgba(0,245,255,0.08)', color: 'var(--neon)', border: '1px solid rgba(0,245,255,0.2)' }}>
                  ✓ Message sent successfully!
                </div>
              )}
              {status === 'error' && (
                <div className="p-3 rounded-xl text-sm text-center font-mono"
                  style={{ background: 'rgba(255,107,53,0.1)', color: '#ff6b35', border: '1px solid rgba(255,107,53,0.2)' }}>
                  ✗ Something went wrong. Try again.
                </div>
              )}

              <button
                type="submit"
                disabled={status === 'loading'}
                className="w-full py-3.5 rounded-xl font-semibold text-sm transition-all hover:scale-105 disabled:opacity-50"
                style={{ background: 'var(--neon)', color: '#000', fontFamily: 'Inter, sans-serif' }}
              >
                {status === 'loading' ? 'Sending...' : 'Send Message →'}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}
