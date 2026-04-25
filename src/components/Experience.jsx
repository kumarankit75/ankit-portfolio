import { EXPERIENCE } from '../data/portfolio'

export default function Experience() {
  return (
    <section
      id="experience"
      className="max-w-6xl mx-auto px-8 py-24"
      style={{ borderTop: '1px solid rgba(255,255,255,0.08)' }}
    >
      {/* Label */}
      <div className="flex items-center gap-4 mb-4">
        <span className="font-mono text-xs text-accent uppercase tracking-widest">03 — Experience</span>
        <div className="flex-1 h-px" style={{ background: 'rgba(255,255,255,0.08)' }} />
      </div>

      <h2
        className="font-display font-bold mb-4"
        style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', letterSpacing: '-0.02em', lineHeight: 1.1 }}
      >
        Where I've<br />
        <em className="font-normal text-muted">worked.</em>
      </h2>

      <p className="mb-16 max-w-lg leading-7 text-muted">
        Hands-on experience building real-world software in a professional environment.
      </p>

      <div className="timeline reveal">
        {EXPERIENCE.map((e, i) => (
          <div key={i} className="tl-item">
            <p className="font-mono text-xs uppercase tracking-widest mb-2 text-muted">{e.date}</p>
            <h3 className="font-display text-2xl font-bold mb-1" style={{ letterSpacing: '-0.01em' }}>
              {e.role}
            </h3>
            <p className="font-mono text-sm mb-4 text-accent">{e.company}</p>
            <p className="text-sm leading-7 mb-5 max-w-xl text-muted">{e.desc}</p>
            <div className="flex flex-col gap-2">
              {e.achievements.map((a, j) => (
                <p key={j} className="tl-achievement text-sm" style={{ color: 'rgba(240,237,230,0.7)' }}>
                  {a}
                </p>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}