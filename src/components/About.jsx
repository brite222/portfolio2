export default function About() {
  return (
    <div className="card-frame">
      <div className="section-inner">
        <p className="label-sm" style={{ marginBottom: '2.5rem' }}>ABOUT ME</p>

        <div className="about-grid">
          {/* Left */}
          <div>
            <div className="about-tagline">
              <div>Logic</div>
              <div className="italic">Emotion</div>
            </div>

            <div className="about-code-line">CODE YOUR REALITY</div>

            <p className="about-text">
              I'm a full-stack developer based in Nigeria, focused on building fast,
              scalable, and reliable web applications. I see the browser as more than
              a canvas — it's a high-performance engine waiting to be optimized.
              Over the past two years, I've worked across C#, JavaScript, and React,
              crafting systems that transform ideas into seamless digital experiences.
            </p>

            <p className="about-text">
              My work blends backend strength with frontend precision. From designing
              RESTful APIs and managing data across SQL, MongoDB, and PostgreSQL, to
              creating responsive, user-focused interfaces — I build systems that are
              both powerful and intuitive.
            </p>

            <p className="about-text">
              I don't just write code — I design how things feel.
              <strong>Technology should be fast, effortless, and invisible to the user.</strong>
            </p>

            <div className="about-tech">
              C# • JavaScript • React • REST APIs • SQL • MongoDB • PostgreSQL
            </div>
          </div>

          {/* Right — Photo */}
          <div className="about-photo">
            <img
          src="/profile.jpeg"
          alt="Bright Oluwatosin Ajayi"
          style={{
            filter: 'grayscale(100%) contrast(1.25)',
            transition: 'filter 0.7s ease',
          }}
          onMouseEnter={e => e.currentTarget.style.filter = 'grayscale(0%) contrast(1)'}
          onMouseLeave={e => e.currentTarget.style.filter = 'grayscale(100%) contrast(1.25)'}
        />
          </div>
        </div>
      </div>
    </div>
  )
}