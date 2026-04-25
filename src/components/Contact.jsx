import { useState } from 'react'
import { CONTACT } from '../data/portfolio'

const FORMSPREE_URL = 'https://formspree.io/f/xqewjgpj'

const LINKS = [
  { icon: '📞', label: 'Phone',    value: CONTACT.phone,    href: `tel:${CONTACT.phone}`   },
  { icon: '✉',  label: 'Email',    value: CONTACT.email,    href: `mailto:${CONTACT.email}` },
  { icon: 'in', label: 'LinkedIn', value: CONTACT.linkedin, href: CONTACT.linkedinUrl       },
  { icon: 'GH', label: 'GitHub',   value: CONTACT.github,   href: CONTACT.githubUrl         },
]

export default function Contact() {
  const [status, setStatus] = useState('idle') // idle | sending | success | error
  const [formData, setFormData] = useState({
    firstName: '',
    lastName:  '',
    email:     '',
    company:   '',
    type:      '',
    message:   '',
  })

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setStatus('sending')

    try {
      const res = await fetch(FORMSPREE_URL, {
        method:  'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          name:    `${formData.firstName} ${formData.lastName}`,
          email:   formData.email,
          company: formData.company,
          type:    formData.type,
          message: formData.message,
        }),
      })

      if (res.ok) {
        setStatus('success')
        setFormData({ firstName: '', lastName: '', email: '', company: '', type: '', message: '' })
      } else {
        setStatus('error')
      }
    } catch {
      setStatus('error')
    }
  }

  return (
    <section id="contact" className="max-w-6xl mx-auto px-8 py-24" style={{ borderTop: '1px solid rgba(255,255,255,0.08)' }}>
      <div className="grid gap-16" style={{ gridTemplateColumns: '1fr 1fr' }}>

        {/* Left */}
        <div>
          <div className="flex items-center gap-4 mb-4">
            <span className="font-mono text-xs text-accent uppercase tracking-widest">05 — Contact</span>
            <div className="flex-1 h-px" style={{ background: 'rgba(255,255,255,0.08)' }} />
          </div>

          <h2 className="font-display font-bold mb-4" style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', letterSpacing: '-0.02em', lineHeight: 1.1 }}>
            {"Let's work"}<br />
            <em className="font-normal" style={{ color: '#8a8880' }}>together.</em>
          </h2>

          <p className="mb-10 leading-7 max-w-md" style={{ color: '#8a8880' }}>
            Have a project or a role in mind? I'd love to hear about it. Reach out and I'll get back to you within 24 hours.
          </p>

          <div className="flex flex-col gap-3">
            {LINKS.map(l => (
              <a key={l.label} href={l.href} target="_blank" rel="noreferrer" className="contact-link">
                <div className="w-9 h-9 rounded-full flex items-center justify-center font-mono text-xs font-bold" style={{ background: 'rgba(200,255,0,0.08)', border: '1px solid rgba(200,255,0,0.15)', color: '#c8ff00' }}>
                  {l.icon}
                </div>
                <div className="flex-1">
                  <p className="font-mono text-xs uppercase tracking-widest mb-0.5" style={{ color: '#8a8880' }}>{l.label}</p>
                  <p className="text-sm font-bold">{l.value}</p>
                </div>
                <span style={{ color: '#8a8880' }}>{'→'}</span>
              </a>
            ))}
          </div>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="flex flex-col gap-4 reveal">

          <div className="grid gap-4" style={{ gridTemplateColumns: '1fr 1fr' }}>
            <div>
              <label className="block font-mono text-xs uppercase tracking-widest mb-2" style={{ color: '#8a8880' }}>First Name</label>
              <input name="firstName" type="text" className="form-input" placeholder="Jane" value={formData.firstName} onChange={handleChange} required />
            </div>
            <div>
              <label className="block font-mono text-xs uppercase tracking-widest mb-2" style={{ color: '#8a8880' }}>Last Name</label>
              <input name="lastName" type="text" className="form-input" placeholder="Doe" value={formData.lastName} onChange={handleChange} required />
            </div>
          </div>

          <div>
            <label className="block font-mono text-xs uppercase tracking-widest mb-2" style={{ color: '#8a8880' }}>Email</label>
            <input name="email" type="email" className="form-input" placeholder="jane@company.com" value={formData.email} onChange={handleChange} required />
          </div>

          <div>
            <label className="block font-mono text-xs uppercase tracking-widest mb-2" style={{ color: '#8a8880' }}>Company</label>
            <input name="company" type="text" className="form-input" placeholder="Acme Inc. (optional)" value={formData.company} onChange={handleChange} />
          </div>

          <div>
            <label className="block font-mono text-xs uppercase tracking-widest mb-2" style={{ color: '#8a8880' }}>Looking for</label>
            <select name="type" className="form-select" value={formData.type} onChange={handleChange}>
              <option value="">Select an option...</option>
              <option value="fulltime">Hire for Full-Time Role</option>
              <option value="freelance">Freelance Project</option>
              <option value="collab">Collaboration</option>
              <option value="internship">Internship</option>
              <option value="hello">Just saying hello</option>
            </select>
          </div>

          <div>
            <label className="block font-mono text-xs uppercase tracking-widest mb-2" style={{ color: '#8a8880' }}>Message</label>
            <textarea name="message" className="form-input" rows={5} placeholder="Tell me about the project or role..." value={formData.message} onChange={handleChange} required />
          </div>

          {/* Submit button */}
          <button type="submit" disabled={status === 'sending'} className="font-bold text-sm uppercase tracking-widest px-6 py-4 text-left transition-all hover:-translate-y-0.5" style={{ background: '#c8ff00', color: '#0a0a08', letterSpacing: '0.08em', border: 'none', cursor: status === 'sending' ? 'wait' : 'none', opacity: status === 'sending' ? 0.7 : 1 }}>
            {status === 'sending' ? 'Sending...' : 'Send Message →'}
          </button>

          {/* Success message */}
          {status === 'success' && (
            <div className="font-mono text-xs p-4" style={{ background: 'rgba(200,255,0,0.08)', border: '1px solid rgba(200,255,0,0.3)', color: '#c8ff00' }}>
              {'✓ Message sent! I\'ll get back to you within 24 hours.'}
            </div>
          )}

          {/* Error message */}
          {status === 'error' && (
            <div className="font-mono text-xs p-4" style={{ background: 'rgba(255,107,53,0.08)', border: '1px solid rgba(255,107,53,0.3)', color: '#ff6b35' }}>
              {'✕ Something went wrong. Please email me directly at ankit.beu75@gmail.com'}
            </div>
          )}

        </form>
      </div>
    </section>
  )
}