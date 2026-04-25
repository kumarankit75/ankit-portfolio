import { TESTIMONIALS } from '../data/portfolio'

export default function Testimonials() {
  return (
    <section
      id="testimonials"
      className="max-w-6xl mx-auto px-8 py-24"
      style={{ borderTop: '1px solid rgba(255,255,255,0.08)' }}
    >
      {/* Label */}
      <div className="flex items-center gap-4 mb-4">
        <span className="font-mono text-xs text-accent uppercase tracking-widest">04 — Testimonials</span>
        <div className="flex-1 h-px" style={{ background: 'rgba(255,255,255,0.08)' }} />
      </div>

      <h2
        className="font-display font-bold mb-4"
        style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', letterSpacing: '-0.02em', lineHeight: 1.1 }}
      >
        What people<br />
        <em className="font-normal text-muted">say about me.</em>
      </h2>

      <p className="mb-16 max-w-lg leading-7 text-muted">
        Kind words from colleagues and mentors who've worked with me closely.
      </p>

      <div className="grid gap-4 reveal three-col" style={{ gridTemplateColumns: 'repeat(3, 1fr)' }}>
        {TESTIMONIALS.map((t, i) => (
          <div
            key={i}
            className="p-6 flex flex-col justify-between"
            style={{ background: '#1e1e1a', border: '1px solid rgba(255,255,255,0.08)' }}
          >
            <div>
              <div
                className="font-display text-4xl mb-3"
                style={{ color: '#c8ff00', lineHeight: 1 }}
              >
                "
              </div>
              <p className="text-sm leading-7 mb-6" style={{ color: 'rgba(240,237,230,0.75)' }}>
                {t.quote}
              </p>
            </div>

            <div
              className="flex items-center gap-3 pt-4"
              style={{ borderTop: '1px solid rgba(255,255,255,0.08)' }}
            >
              <div
                className="w-9 h-9 rounded-full flex items-center justify-center font-bold text-xs"
                style={{
                  background: 'rgba(200,255,0,0.12)',
                  color: '#c8ff00',
                  border: '1px solid rgba(200,255,0,0.2)',
                }}
              >
                {t.initials}
              </div>
              <div>
                <p className="text-sm font-bold">{t.name}</p>
                <p className="font-mono text-xs text-muted">{t.company}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}