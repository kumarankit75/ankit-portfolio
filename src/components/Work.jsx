import { useState } from 'react'
import { PROJECTS } from '../data/portfolio'

const FILTERS = [
  { key: 'all',      label: 'All'      },
  { key: 'web',      label: 'Web'      },
  { key: 'frontend', label: 'Frontend' },
]

export default function Work() {
  const [active, setActive] = useState('all')
  const visible = active === 'all' ? PROJECTS : PROJECTS.filter(p => p.category === active)

  return (
    <section id="work" className="max-w-6xl mx-auto px-8 py-24" style={{ borderTop: '1px solid rgba(255,255,255,0.08)' }}>

      {/* Label */}
      <div className="flex items-center gap-4 mb-4">
        <span className="font-mono text-xs text-accent uppercase tracking-widest">02 — Selected Work</span>
        <div className="flex-1 h-px" style={{ background: 'rgba(255,255,255,0.08)' }} />
      </div>

      <h2 className="font-display font-bold mb-4" style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', letterSpacing: '-0.02em', lineHeight: 1.1 }}>
        Things I've<br />
        <em className="font-normal" style={{ color: '#8a8880' }}>built.</em>
      </h2>

      <p className="mb-10 leading-7 max-w-lg" style={{ color: '#8a8880' }}>
        A selection of projects I've worked on — spanning web platforms and frontend interfaces.
      </p>

      {/* Filter buttons */}
      <div className="flex gap-3 flex-wrap mb-10">
        {FILTERS.map(f => (
          <button key={f.key} className={`filter-btn ${active === f.key ? 'active' : ''}`} onClick={() => setActive(f.key)}>
            {f.label}
          </button>
        ))}
      </div>

      {/* Grid — 2 columns since only 2 projects */}
      <div className="grid gap-6 reveal" style={{ gridTemplateColumns: 'repeat(2, 1fr)' }}>
        {visible.map(p => (
          <div key={p.id} className="project-card flex flex-col" style={{ position: 'relative' }}>
            <div className="card-overlay" />

            {/* Project number */}
            <div className="font-mono text-xs" style={{ position: 'absolute', top: '1rem', right: '1rem', color: 'rgba(138,136,128,0.5)', letterSpacing: '0.1em', zIndex: 1 }}>
              {p.id}
            </div>

            {/* Thumbnail */}
            <div className="flex items-center justify-center" style={{ background: p.bg, height: 200 }}>
              <span style={{ fontSize: '3rem', opacity: 0.6 }}>{p.emoji}</span>
            </div>

            {/* Content */}
            <div className="p-6 flex flex-col flex-1">
              <p className="font-mono text-xs mb-2 uppercase" style={{ color: '#8a8880', letterSpacing: '0.1em' }}>
                {p.label}
              </p>
              <h3 className="font-display text-xl font-bold mb-3" style={{ letterSpacing: '-0.01em' }}>
                {p.title}
              </h3>
              <p className="text-sm leading-7 mb-5 flex-1" style={{ color: '#8a8880' }}>
                {p.desc}
              </p>

              {/* Tags */}
              <div className="flex flex-wrap gap-2 mb-5">
                {p.tags.map(t => (
                  <span key={t} className="font-mono text-xs px-2 py-1" style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', color: '#8a8880' }}>
                    {t}
                  </span>
                ))}
              </div>

              {/* GitHub + Live buttons */}
              <div className="flex gap-3 pt-4" style={{ borderTop: '1px solid rgba(255,255,255,0.08)' }}>
                {p.github && (
                  <a href={p.github} target="_blank" rel="noreferrer" className="font-mono text-xs font-bold uppercase no-underline flex items-center gap-2 px-4 py-2 transition-all" style={{ border: '1px solid rgba(255,255,255,0.08)', color: '#8a8880', letterSpacing: '0.08em' }}
                    onMouseEnter={e => { e.currentTarget.style.borderColor = '#c8ff00'; e.currentTarget.style.color = '#c8ff00' }}
                    onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.08)'; e.currentTarget.style.color = '#8a8880' }}>
                    {'⌥ GitHub'}
                  </a>
                )}
                {p.live && (
                  <a href={p.live} target="_blank" rel="noreferrer" className="font-mono text-xs font-bold uppercase no-underline flex items-center gap-2 px-4 py-2 transition-all" style={{ background: 'rgba(200,255,0,0.08)', border: '1px solid rgba(200,255,0,0.3)', color: '#c8ff00', letterSpacing: '0.08em' }}
                    onMouseEnter={e => { e.currentTarget.style.background = 'rgba(200,255,0,0.15)' }}
                    onMouseLeave={e => { e.currentTarget.style.background = 'rgba(200,255,0,0.08)' }}>
                    {'↗ Live Demo'}
                  </a>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}