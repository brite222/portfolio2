import { useState, useEffect } from 'react'
import SideNav    from './components/SideNav'
import Hero       from './components/Hero'
import About      from './components/About'
import Projects   from './components/Projects'
import Skills     from './components/Skills'
import Experience from './components/Experience'
import Contact    from './components/Contact'

const SECTIONS = ['about', 'projects', 'skills', 'experience', 'contact']

export default function App() {
  const [active, setActive] = useState('about')

  // Track which section is in view
  useEffect(() => {
    const observers = SECTIONS.map(id => {
      const el = document.getElementById(id)
      if (!el) return null
      const obs = new IntersectionObserver(
        ([entry]) => { if (entry.isIntersecting) setActive(id) },
        { threshold: 0.35 }
      )
      obs.observe(el)
      return obs
    }).filter(Boolean)

    return () => observers.forEach(o => o.disconnect())
  }, [])

  const scrollTop = () => window.scrollTo({ top: 0, behavior: 'smooth' })

  return (
    <>
      <SideNav active={active} onNav={setActive} />

      <div className="main-content">
        <Hero />
        <About />
        <Projects />
        <Skills />
        <Experience />
        <Contact />

        {/* Footer */}
        <div style={{
          maxWidth: 1100, margin: '0 auto 2rem',
          padding: '1.5rem 3.5rem',
          display: 'flex', justifyContent: 'space-between', alignItems: 'center',
          fontSize: '0.78rem', color: 'var(--muted)',
          borderTop: '1px solid var(--border)',
        }}>
          <span>© {new Date().getFullYear()} · Bright Tosin</span>
          <span>Built with React & Node.js</span>
        </div>
      </div>

      {/* Scroll to top */}
      <button className="scroll-top" onClick={scrollTop} aria-label="Scroll to top">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <polyline points="18 15 12 9 6 15"/>
        </svg>
      </button>
    </>
  )
}
