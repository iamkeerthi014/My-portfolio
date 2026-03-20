import { useScrollReveal } from '../hooks/useScrollReveal'
import { resume } from '../data/resume'

function ExpItem({ job }) {
  const ref = useScrollReveal()
  return (
    <div className="exp-item reveal" ref={ref}>
      <div className="exp-left">
        <div className="exp-period">{job.period}</div>
        {job.current && <div className="exp-badge">Current</div>}
      </div>
      <div className="exp-right">
        <div>
          <h3 className="exp-company">{job.company}</h3>
          <div className="exp-role">{job.role}</div>
        </div>
        <ul className="exp-bullets">
          {job.bullets.map((b, i) => (
            <li key={i} dangerouslySetInnerHTML={{ __html: b.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>') }} />
          ))}
        </ul>
        <div className="exp-tags">
          {job.tags.map(t => <span key={t}>{t}</span>)}
        </div>
      </div>
    </div>
  )
}

export default function Experience() {
  const titleRef = useScrollReveal()
  return (
    <section className="section section-dark" id="experience">
      <div className="container">
        <span className="section-index">02</span>
        <h2 className="section-title reveal" ref={titleRef}>
          Work<br /><em>Experience</em>
        </h2>
        <div className="exp-list">
          {resume.experience.map(job => <ExpItem key={job.company} job={job} />)}
        </div>
      </div>
    </section>
  )
}
