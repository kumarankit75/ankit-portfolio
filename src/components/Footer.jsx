import { INFO } from '../data/portfolio'

const NAV = [
  { href: '#hero', label: 'Top ↑' },
  { href: '#work', label: 'Work' },
  { href: '#contact', label: 'Contact' },
]

export default function Footer() {
  return (
    <footer className="flex items-center justify-between px-8 py-6" style={{ background: '#111110', borderTop: '1px solid rgba(255,255,255,0.08)' }}>
      <div className="flex items-center gap-6">
        <span className="font-display text-2xl italic" style={{ color: '#c8ff00' }}>
          {INFO.initials}
        </span>
        <span className="font-mono text-xs" style={{ color: 'rgba(138,136,128,0.5)', letterSpacing: '0.08em' }}>
          {'© 2026 '}{INFO.name}{'. Built with React & Tailwind.'}
        </span>
      </div>

      <ul className="flex gap-6 list-none m-0 p-0">
        {NAV.map(({ href, label }) => (
          <li key={href}>
            <a href={href} className="font-mono text-xs no-underline transition-colors hover:text-accent" style={{ color: 'rgba(138,136,128,0.5)', letterSpacing: '0.08em' }}>
              {label}
            </a>
          </li>
        ))}
      </ul>
    </footer>
  )
}