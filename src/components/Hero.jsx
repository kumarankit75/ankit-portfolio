import { INFO, STATS } from '../data/portfolio'

export default function Hero() {
  return (
    <section id="hero" className="relative overflow-hidden" style={{ minHeight: '100vh', display: 'grid', gridTemplateColumns: '1fr 1fr', alignItems: 'center', padding: '8rem 6rem 4rem' }}>
      <div className="hero-noise" />
      <div className="hero-grid" />

      {/* Left column */}
      <div className="relative z-10">
        <div className="font-mono text-xs mb-6 flex items-center gap-4 uppercase" style={{ color: '#c8ff00', letterSpacing: '0.2em' }}>
          <span className="block w-10 h-px" style={{ background: '#c8ff00' }} />
          {INFO.eyebrow}
        </div>

        <h1 className="font-display font-bold leading-none mb-2" style={{ fontSize: 'clamp(3.5rem, 7vw, 6rem)', letterSpacing: '-0.03em' }}>
          Ankit
          <br />
          <em className="font-normal" style={{ color: '#8a8880' }}>Kumar</em>
        </h1>

        <p className="font-mono text-sm mb-8" style={{ color: '#8a8880', letterSpacing: '0.05em' }}>
          {INFO.title}
        </p>

        <p className="text-lg mb-12 max-w-md leading-8" style={{ color: 'rgba(240,237,230,0.7)' }}>
          {INFO.tagline}
        </p>

        {/* CTA Buttons */}
        <div className="flex gap-4 items-center flex-wrap">
          <a href="#work" className="font-bold text-sm uppercase tracking-widest px-8 py-4 no-underline transition-all hover:-translate-y-0.5" style={{ background: '#c8ff00', color: '#0a0a08', letterSpacing: '0.08em' }}>
            View Work
          </a>

          <a href="#contact" className="font-bold text-sm uppercase tracking-widest px-8 py-4 no-underline transition-all" style={{ border: '1px solid rgba(255,255,255,0.15)', color: '#f0ede6' }}
            onMouseEnter={e => { e.currentTarget.style.borderColor = '#c8ff00'; e.currentTarget.style.color = '#c8ff00' }}
            onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.15)'; e.currentTarget.style.color = '#f0ede6' }}>
            {"Let's Talk"}
          </a>

          <a href={INFO.resumeUrl} download="Ankit_Kumar_Resume.pdf" className="font-bold text-sm uppercase tracking-widest px-8 py-4 no-underline transition-all flex items-center gap-2" style={{ border: '1px solid rgba(200,255,0,0.3)', color: '#c8ff00', letterSpacing: '0.08em', background: 'transparent' }}
            onMouseEnter={e => { e.currentTarget.style.background = 'rgba(200,255,0,0.08)' }}
            onMouseLeave={e => { e.currentTarget.style.background = 'transparent' }}>
            {'↓ Resume'}
          </a>
        </div>
      </div>

      {/* Right column */}
      <div className="hero-right-col relative z-10 flex items-center justify-center">
        <div className="relative" style={{ width: 380, height: 380 }}>

          {/* Outer ring */}
          <div className="absolute inset-0 rounded-full" style={{ border: '1px solid rgba(255,255,255,0.08)', animation: 'slowSpin 20s linear infinite' }}>
            <div style={{ position: 'absolute', width: 12, height: 12, background: '#c8ff00', borderRadius: '50%', top: -6, left: '50%', transform: 'translateX(-50%)' }} />
          </div>

          {/* Inner ring */}
          <div className="absolute rounded-full" style={{ inset: 30, border: '1px solid rgba(167,139,250,0.2)', animation: 'slowSpin 14s linear infinite reverse' }}>
            <div style={{ position: 'absolute', width: 12, height: 12, background: '#a78bfa', borderRadius: '50%', top: -6, left: '50%', transform: 'translateX(-50%)' }} />
          </div>

          {/* Avatar */}
          <div className="absolute flex items-center justify-center rounded-full font-display italic text-6xl" style={{ inset: 60, background: '#1a1a17', border: '1px solid rgba(255,255,255,0.15)', color: '#8a8880' }}>
            {INFO.initials}
          </div>
        </div>

        {/* Floating stat pills */}
        <div className="absolute flex flex-col gap-4" style={{ right: -60, top: '50%', transform: 'translateY(-50%)' }}>
          {STATS.map((s, i) => (
            <div key={s.label} className="px-4 py-3" style={{ minWidth: 120, background: '#1e1e1a', border: '1px solid rgba(255,255,255,0.08)', animation: `floatPill 4s ease-in-out infinite ${i * -1.5}s` }}>
              <div className="font-bold leading-none mb-1" style={{ fontSize: '1.5rem', color: '#c8ff00' }}>
                {s.num}
              </div>
              <div className="font-mono text-xs uppercase tracking-widest" style={{ color: '#8a8880' }}>
                {s.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}