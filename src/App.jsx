import { useEffect } from 'react'
import Cursor       from './components/Cursor'
import Nav          from './components/Nav'
import Hero         from './components/Hero'
import Ticker       from './components/Ticker'
import About        from './components/About'
import Work         from './components/Work'
import Experience   from './components/Experience'
import Testimonials from './components/Testimonials'
import Contact      from './components/Contact'
import Footer       from './components/Footer'

export default function App() {
  useEffect(() => {
    // Scroll progress bar
    const bar = document.getElementById('scroll-progress')
    const btn = document.getElementById('back-top')
    const onScroll = () => {
      const pct = (window.scrollY / (document.body.scrollHeight - window.innerHeight)) * 100
      if (bar) bar.style.width = pct + '%'
      if (btn) btn.classList.toggle('visible', window.scrollY > 400)
    }
    window.addEventListener('scroll', onScroll)

    // Scroll-reveal
    const observer = new IntersectionObserver(
      (entries) => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible') }),
      { threshold: 0.1 }
    )
    document.querySelectorAll('.reveal').forEach(el => observer.observe(el))

    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <div className="bg-bg min-h-screen">
      {/* Fixed UI chrome */}
      <div id="scroll-progress" />
      <button id="back-top" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>↑</button>

      <Cursor />
      <Nav />
      <Hero />
      <Ticker />
      <About />
      <Work />
      <Experience />
      <Testimonials />
      <Contact />
      <Footer />
    </div>
  )
}