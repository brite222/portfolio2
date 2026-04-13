const LOCAL_PROJECTS = [
  {
    _id: '1',
    title: 'Portfolio',
    description: 'A responsive personal portfolio showcasing my skills and projects, built with clean code and modern design.',
    tags: ['HTML', 'CSS'],
    image: '/project1.jpg',
    liveUrl: 'https://portfolio-beta-topaz-90.vercel.app',
    githubUrl: null,
  },
  {
    _id: '2',
    title: 'PCOMS',
    description: 'Enterprise project and client operations management system with task tracking, budgeting, reporting, and document management.',
    tags: ['C#', 'ASP.NET Core', 'SQL Server', 'Bootstrap', 'Chart.js'],
    image: '/project2.jpg',
    liveUrl: 'https://pcoms-2.onrender.com',
    githubUrl: 'https://github.com/brite222/PCOMS',
  },
  {
    _id: '3',
    title: 'Furuko',
    description: 'A full-stack crypto app with real-time data, built with React frontend and Node.js/Express backend powered by MongoDB.',
    tags: ['React', 'Node.js', 'Express', 'MongoDB'],
    image: '/project3.jpg',
    liveUrl: 'https://fukuuroo.com/',
    githubUrl: 'https://github.com/brite222/furuko-app',
  },
  {
    _id: '4',
    title: 'Zuriflux',
    description: 'ZuriFluxAPI is a role-based backend system designed to manage and track waste collection operations efficiently. It enables administrators and field collectors to monitor bin activity, log pickups, and maintain a complete history of waste collection events across the system',
    tags: ['C#', 'ASP.NET Core MVC', 'SQL Server', 'Bootstrap', 'JavaScript', 'ASP.NET Identity', 'Chart.js', 'QuestPDF'],
    image: '/project4.jpg',
    liveUrl: 'https://zurifluxapi.onrender.com/swagger',
    githubUrl: 'https://github.com/brite222/ZuriFluxAPI',
  },
]

export default function Projects() {
  return (
    <div id="projects" className="card-frame">
      <div className="section-inner">
        <h2 className="display-xl" style={{ marginBottom: '2rem' }}>
          SELECTED <span className="orange">WORK</span>
        </h2>
        <div className="projects-grid">
          {LOCAL_PROJECTS.map((project, i) => (
            <ProjectCard key={project._id} project={project} num={i + 1} />
          ))}
        </div>
      </div>
    </div>
  )
}

function ProjectCard({ project, num }) {
  const { title, description, tags = [], image, liveUrl, githubUrl } = project

  const handleClick = () => {
    if (liveUrl) window.open(liveUrl, '_blank', 'noreferrer')
  }

  return (
    <div
      className="project-card"
      onClick={handleClick}
      role="link"
      tabIndex={0}
      onKeyDown={e => e.key === 'Enter' && handleClick()}
      style={{ cursor: liveUrl ? 'pointer' : 'default' }}
    >
      <div className="project-thumb" style={{ position: 'relative', overflow: 'hidden', height: '200px' }}>
        <div className="project-num">{String(num).padStart(2, '0')}</div>
        {image ? (
          <img
            src={image}
            alt={title}
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              display: 'block',
            }}
          />
        ) : (
          <div className="project-thumb-placeholder">🚀</div>
        )}
        {(liveUrl || githubUrl) && (
          <div className="project-ext-link">↗</div>
        )}
      </div>
      <div className="project-info">
        <div className="project-title">{title}</div>
        <div className="project-desc">{description}</div>
        <div className="project-tags">
          {tags.map(tag => (
            <span className="project-tag" key={tag}>{tag}</span>
          ))}
        </div>
        <div style={{ display: 'flex', gap: '1rem', marginTop: '0.7rem' }}>
          {liveUrl && (
            <a
              href={liveUrl}
              target="_blank"
              rel="noreferrer"
              style={{ fontSize: '0.75rem', color: 'var(--orange)', textDecoration: 'none' }}
              onClick={e => e.stopPropagation()}
            >
              Live site →
            </a>
          )}
          {githubUrl && (
            <a
              href={githubUrl}
              target="_blank"
              rel="noreferrer"
              style={{ fontSize: '0.75rem', color: 'var(--muted)', textDecoration: 'none' }}
              onClick={e => e.stopPropagation()}
            >
              View source →
            </a>
          )}
        </div>
      </div>
    </div>
  )
}