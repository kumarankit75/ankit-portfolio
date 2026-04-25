import { ABOUT_PARAGRAPHS, SKILLS } from '../data/portfolio'

export default function About() {
  return (
    <section
      id="about"
      className="max-w-6xl mx-auto px-8 py-24"
      style={{ borderTop: '1px solid rgba(255,255,255,0.08)' }}
    >
      {/* Section label */}
      <div className="flex items-center gap-4 mb-10">
        <span className="font-mono text-xs text-accent uppercase tracking-widest">01 — About</span>
        <div className="flex-1 h-px" style={{ background: 'rgba(255,255,255,0.08)' }} />
      </div>

      <div className="grid gap-16 reveal two-col" style={{ gridTemplateColumns: '1fr 1fr' }}>
        {/* Text */}
        <div>
          {ABOUT_PARAGRAPHS.map((p, i) => (
            <p
              key={i}
              className={`mb-6 leading-8 ${i === 0 ? 'font-display text-xl' : ''}`}
              style={{ color: i === 0 ? '#f0ede6' : 'rgba(240,237,230,0.75)' }}
            >
              {p}
            </p>
          ))}

          {/* Availability badge */}
          <div
            className="inline-flex items-center gap-2 mt-2 px-4 py-2 font-mono text-xs"
            style={{
              background: 'rgba(200,255,0,0.08)',
              border: '1px solid rgba(200,255,0,0.2)',
              color: '#c8ff00',
              letterSpacing: '0.05em',
            }}
          >
            <span className="w-1.5 h-1.5 rounded-full bg-accent animate-blink" />
            Available now · Freelance &amp; Full-time
          </div>
        </div>

        {/* Skills */}
        <div className="flex flex-col gap-6">
          {SKILLS.map((group) => (
            <div key={group.label}>
              <p
                className="font-mono text-xs uppercase tracking-widest mb-3"
                style={{ color: '#8a8880', letterSpacing: '0.15em' }}
              >
                {group.label}
              </p>
              <div className="flex flex-wrap gap-2">
                {group.tags.map((tag) => (
                  <span key={tag} className="skill-tag">{tag}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}