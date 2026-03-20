import { resume } from '../data/resume'

export default function Hero() {
  const { name, title, email, location, linkedin, linkedinLabel } = resume

  const handleNav = (e, id) => {
    e.preventDefault()
    const el = document.getElementById(id)
    if (el) window.scrollTo({ top: el.offsetTop - 72, behavior: 'smooth' })
  }

  return (
    <section className="hero" id="hero">
      <div className="hero-grain" />
      <div className="hero-lines">
        <div className="hline" /><div className="hline" />
        <div className="hline" /><div className="hline" />
      </div>

      <div className="hero-content">
        <p className="hero-eyebrow fade-up" style={{ '--d': '0.1s' }}>
          {title} &nbsp;&middot;&nbsp; 7+ Years
        </p>
        <h1 className="hero-name fade-up" style={{ '--d': '0.25s' }}>
          <span>{name.first}</span><br />
          <em>{name.last}</em>
        </h1>
        <p className="hero-tagline fade-up" style={{ '--d': '0.4s' }}>
          Crafting high-performance web experiences<br />
          with React, TypeScript, Next.js &amp; Node.js
        </p>
        <div className="hero-actions fade-up" style={{ '--d': '0.55s' }}>
          <a href="#contact" className="btn-primary" onClick={e => handleNav(e, 'contact')}>
            Get in touch
          </a>
          <a href="#experience" className="btn-outline" onClick={e => handleNav(e, 'experience')}>
            View work ↓
          </a>
        </div>
      </div>

      <div className="hero-meta fade-up" style={{ '--d': '0.7s' }}>
        <span>📍 {location}</span>
        <span className="meta-sep">|</span>
        <span>✉ {email}</span>
        <span className="meta-sep">|</span>
        <a href={linkedin} target="_blank" rel="noopener noreferrer">{linkedinLabel} ↗</a>
      </div>

      <div className="scroll-hint">
        <span>scroll</span>
        <div className="scroll-bar" />
      </div>
    </section>
  )
}
