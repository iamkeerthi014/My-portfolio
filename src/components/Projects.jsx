import { useScrollReveal } from '../hooks/useScrollReveal'
import { resume } from '../data/resume'

function ProjectCard({ project }) {
  const ref = useScrollReveal()
  return (
    <div className="proj-card reveal" ref={ref}>
      <div className="proj-num">{project.num}</div>
      <h3 className="proj-title">{project.title}</h3>
      <p className="proj-desc">{project.desc}</p>
      <div className="proj-stack">
        {project.stack.map(s => <span key={s}>{s}</span>)}
      </div>
    </div>
  )
}

export default function Projects() {
  const titleRef = useScrollReveal()
  return (
    <section className="section section-dark" id="projects">
      <div className="container">
        <span className="section-index">04</span>
        <h2 className="section-title reveal" ref={titleRef}>
          Selected<br /><em>Projects</em>
        </h2>
        <div className="projects-grid">
          {resume.projects.map(p => <ProjectCard key={p.num} project={p} />)}
        </div>
      </div>
    </section>
  )
}
