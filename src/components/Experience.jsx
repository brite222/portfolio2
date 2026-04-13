const EXPERIENCE = [
  {
    role: 'Full-Stack Developer',
    company: 'Zuriflux',
    period: '2025 — Present',
    location: 'Remote',
    bullets: [
      'Collaborating with a development team to build Zuriflux, a full-stack waste management platform that streamlines waste pickup requests and scheduling.',
      'Developing backend services using C# and REST APIs to handle real-time user requests and service coordination.',
      'Designing scalable API architecture for managing user data, location tracking, and request status updates.',
      'Contributing to a responsive, mobile-first interface to ensure seamless user experience across devices.',
    ],
  },
  {
    role: 'Full-Stack Developer',
    company: 'RMSYs Solution',
    period: '2023 — 2024',
    location: 'Remote',
    bullets: [
      'Maintained and optimized database systems for a tech-driven company, ensuring data reliability and performance.',
      'Developed backend functionality using C#, supporting business operations and application features.',
      'Worked with REST APIs to manage data flow between systems and improve application efficiency.',
      'Collaborated with team members to troubleshoot issues and enhance system stability.',
    ],
  },
]
export default function Experience() {
  return (
    <div id="experience" className="card-frame">
      <div className="section-inner" style={{ paddingLeft: '5rem' }}>
        <p className="label-sm" style={{ marginBottom: '1.5rem', marginLeft: '-2.5rem' }}>EXPERIENCE</p>

        <h2 className="display-xl" style={{ marginLeft: '-2.5rem', marginBottom: '0' }}>
          WORK <span className="orange">HISTORY</span>
        </h2>

        <div className="experience-list">
          {EXPERIENCE.map((exp, i) => (
            <div className="exp-card" key={i}>
              <div className="exp-header">
                <div className="exp-role">{exp.role}</div>
                <div className="exp-meta">
                  <span>
                    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/>
                      <line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/>
                    </svg>
                    {exp.period}
                  </span>
                  <span>
                    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
                      <circle cx="12" cy="10" r="3"/>
                    </svg>
                    {exp.location}
                  </span>
                </div>
              </div>
              <div className="exp-company">{exp.company}</div>
              <ul className="exp-bullets">
                {exp.bullets.map((b, j) => <li key={j}>{b}</li>)}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}