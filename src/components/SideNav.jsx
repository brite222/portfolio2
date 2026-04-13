export default function SideNav({ active, onNav }) {
  const links = [
    {
      id: 'about', label: 'About',
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
          <circle cx="12" cy="8" r="4"/><path d="M4 20c0-4 3.6-7 8-7s8 3 8 7"/>
        </svg>
      ),
    },
    {
      id: 'projects', label: 'Projects',
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
          <rect x="2" y="7" width="20" height="14" rx="2"/>
          <path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2"/>
        </svg>
      ),
    },
    {
      id: 'skills', label: 'Skills',
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
          <polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/>
        </svg>
      ),
    },
    {
      id: 'experience', label: 'Experience',
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
          <rect x="3" y="4" width="18" height="18" rx="2"/>
          <line x1="16" y1="2" x2="16" y2="6"/>
          <line x1="8" y1="2" x2="8" y2="6"/>
          <line x1="3" y1="10" x2="21" y2="10"/>
        </svg>
      ),
    },
    {
      id: 'contact', label: 'Contact',
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
          <line x1="22" y1="2" x2="11" y2="13"/>
          <polygon points="22 2 15 22 11 13 2 9 22 2"/>
        </svg>
      ),
    },
  ]

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
    onNav?.(id)
  }

 return (
  <aside className="side-nav">
    <div className="side-initials" style={{ padding: 0, overflow: 'hidden' }}>
      <img src="/profile.jpeg" alt="YN" style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: '50%' }} />
    </div>

    <div className="side-links">
      {links.map(({ id, label, icon }) => (
        <button
          key={id}
          className={`side-link${active === id ? ' active' : ''}`}
          onClick={() => scrollTo(id)}
          title={label}
        >
          {icon}
        </button>
      ))}
    </div>

    <div className="side-avatar">
      <img src="/profile.jpeg" alt="YN" style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: '50%' }} />
    </div>
  </aside>
)
}
