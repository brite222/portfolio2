const TOOLKIT = [
  {
    category: 'LANGUAGES',
    items: ['HTML5', 'CSS3', 'JavaScript (ES6+)', 'TypeScript'],
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/>
      </svg>
    ),
  },
  {
    category: 'FRAMEWORKS',
    items: ['React.js', 'Next.js', 'Express.js', 'Node.js'],
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <polygon points="12 2 2 7 12 12 22 7 12 2"/>
        <polyline points="2 17 12 22 22 17"/>
        <polyline points="2 12 12 17 22 12"/>
      </svg>
    ),
  },
  {
    category: 'STYLING & UI',
    items: ['Tailwind CSS', 'CSS Grid', 'Flexbox', 'Responsive Design'],
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <circle cx="12" cy="12" r="10"/>
        <path d="M12 8a4 4 0 1 0 0 8"/>
        <line x1="12" y1="2" x2="12" y2="22"/>
      </svg>
    ),
  },
  {
    category: 'TOOLS',
    items: ['Git & GitHub', 'MongoDB', 'PostgreSQL', 'Docker', 'REST APIs'],
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <ellipse cx="12" cy="5" rx="9" ry="3"/>
        <path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"/>
        <path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"/>
      </svg>
    ),
  },
]

export default function Skills() {
  return (
    <div id="skills" className="card-frame">
      <div className="section-inner">
        <p className="label-sm" style={{ marginBottom: '1.5rem' }}>SKILLS & TOOLS</p>

        <h2 className="display-xl">
          MY <span className="orange">TOOLKIT</span>
        </h2>

        <div className="toolkit-grid">
          {TOOLKIT.map(({ category, items, icon }) => (
            <div className="toolkit-card" key={category}>
              <div className="toolkit-icon">{icon}</div>
              <div className="toolkit-category">{category}</div>
              <ul className="toolkit-items">
                {items.map(item => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
