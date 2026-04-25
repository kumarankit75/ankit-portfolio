import { useState, useEffect } from 'react'
import { INFO } from '../data/portfolio'

const LINKS = [
  { href: '#about',        label: 'About'        },
  { href: '#work',         label: 'Work'          },
  { href: '#experience',   label: 'Experience'    },
  { href: '#testimonials', label: 'Testimonials'  },
]

export default function Nav() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', handler)
    return () => window.removeEventListener('scroll', handler)
  }, [])

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-12 py-5 transition-all duration-300 ${scrolled ? 'backdrop-blur-xl' : ''}`} style={{ background: 'rgba(10,10,8,0.75)', borderBottom: '1px solid rgba(255,255,255,0.08)' }}>
      <a href="#" className="font-display text-xl italic no-underline" style={{ color: '#f0ede6', letterSpacing: '-0.02em' }}>
        {INFO.name}
      </a>

      <ul className="hidden md:flex list-none m-0 p-0" style={{ gap: '2.5rem' }}>
        {LINKS.map(({ href, label }) => (
          <li key={href}>
            <a href={href} className="no-underline text-xs font-bold uppercase transition-colors hover:text-accent" style={{ color: '#8a8880', letterSpacing: '0.12em' }}>
              {label}
            </a>
          </li>
        ))}

        {/* Resume download link */}
        <li>
          <a href={INFO.resumeUrl} download="Ankit_Kumar_Resume.pdf" className="no-underline text-xs font-bold uppercase transition-colors hover:text-accent" style={{ color: '#8a8880', letterSpacing: '0.12em' }}>
            Resume
          </a>
        </li>

        {/* Hire Me CTA */}
        <li>
          <a href="#contact" className="no-underline text-xs font-bold uppercase transition-opacity hover:opacity-80" style={{ background: '#c8ff00', color: '#0a0a08', padding: '0.5rem 1.2rem', borderRadius: '2px', letterSpacing: '0.08em' }}>
            Hire Me
          </a>
        </li>
      </ul>
    </nav>
  )
}