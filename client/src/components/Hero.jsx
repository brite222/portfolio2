import { motion } from 'framer-motion'

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.7, ease: 'easeOut', delay },
})

export default function Hero() {
  const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })

  return (
    <div id="about" className="card-frame">
      <div className="hero-section">

        <motion.div className="hero-counter" {...fadeUp(0.1)}>
          <span className="label-sm">1/86</span>
          <div className="hero-counter-line" />
        </motion.div>

        <motion.a href="#projects" className="hero-explore" {...fadeUp(0.2)}
          onClick={e => { e.preventDefault(); scrollTo('projects') }}>
          EXPLORE
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <line x1="5" y1="12" x2="19" y2="12"/>
            <polyline points="12 5 19 12 12 19"/>
          </svg>
        </motion.a>

        <motion.div className="hero-face"
          initial={{ opacity: 0, scale: 1.05 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: 'easeOut' }}>
          <img src="/profile.jpeg" alt="Your Name" className="hero-face-img" />
        </motion.div>

        <div className="hero-left">
          <div>
            <motion.h1 className="hero-title" {...fadeUp(0.3)}>
              Bright Ajayi//<br />FullStack Dev
            </motion.h1>

            <motion.p className="hero-bio" {...fadeUp(0.45)}>
              Full-Stack Developer with over 2 years of experience specializing in
              responsive, pixel-accurate interfaces and seamless REST API integrations.
              Building scalable platforms with React, Node.js, and MongoDB optimized
              for strong performance.
            </motion.p>

            <motion.div className="hero-social-icons" {...fadeUp(0.55)}>
              <a href="https://linkedin.com/in/bright-tosin-954a47358" className="social-icon-btn"
                target="_blank" rel="noreferrer" title="LinkedIn">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                  <rect x="2" y="2" width="20" height="20" rx="3"/>
                  <path d="M7 10v7M7 7v.01M12 10v7M12 13a3 3 0 0 1 6 0v4"/>
                </svg>
              </a>
              <a href="https://github.com/brite222" className="social-icon-btn"
                target="_blank" rel="noreferrer" title="GitHub">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                  <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/>
                </svg>
              </a>
              <a href="mailto:brighttosin222@gmail.com" className="social-icon-btn" title="Email">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
                  <polyline points="22,6 12,13 2,6"/>
                </svg>
              </a>
            </motion.div>

            <motion.div className="hero-work-card" {...fadeUp(0.65)}
              onClick={() => scrollTo('projects')} style={{ cursor: 'pointer' }}>
              <div className="hero-work-thumb">
                <img src="/profile.jpeg" alt="Your Name"
                  style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: '8px' }} />
              </div>
              <div>
                <div className="hero-work-label">VIEW MY WORK</div>
                <div className="hero-work-sub">Explore projects built with modern tech and clean code</div>
                <span className="hero-work-link">PROJECTS →</span>
              </div>
            </motion.div>
          </div>
        </div>

        <motion.div className="hero-right"
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut', delay: 0.4 }}>
          <div className="tech-specs-label">TECHNICAL SPECS</div>
          {[
            { key: 'CORE STACK',  val: 'React / Node.js / TS' },
            { key: 'DATABASE',    val: 'MongoDB / Postgres' },
            { key: 'INTEGRATION', val: 'REST APIs / Data' },
            { key: 'PERFORMANCE', val: 'Core Web Vitals' },
          ].map(({ key, val }, i) => (
            <motion.div className="tech-spec-row" key={key}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.5 + i * 0.1 }}>
              <span className="tech-spec-key">{key}</span>
              <span className="tech-spec-val">{val}</span>
            </motion.div>
          ))}
        </motion.div>

        <motion.div className="tech-strip"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}>
          {[
            { name: 'REACT',   num: '19' },
            { name: 'NODE.JS', num: '20' },
            { name: 'MONGODB', num: '8'  },
            { name: 'EXPRESS', num: '5'  },
          ].map(({ name, num }, i) => (
            <motion.div className="tech-badge" key={name}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.9 + i * 0.1 }}>
              {name} <span className="tech-badge-num">{num}</span>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </div>
  )
}