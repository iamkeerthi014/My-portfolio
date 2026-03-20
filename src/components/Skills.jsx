import { useScrollReveal } from '../hooks/useScrollReveal'
import { resume } from '../data/resume'

function SkillBlock({ block }) {
  const ref = useScrollReveal()
  return (
    <div className="skill-block reveal" ref={ref}>
      <div className="skill-block-title">{block.title}</div>
      <div className="pill-group">
        {block.items.map(item => (
          <span key={item} className={`pill${block.highlight.includes(item) ? ' hi' : ''}`}>
            {item}
          </span>
        ))}
      </div>
    </div>
  )
}

export default function Skills() {
  const titleRef = useScrollReveal()
  return (
    <section className="section" id="skills">
      <div className="container">
        <span className="section-index">03</span>
        <h2 className="section-title reveal" ref={titleRef}>
          Skills &amp;<br /><em>Technologies</em>
        </h2>
        <div className="skills-wrapper">
          {resume.skills.map(block => <SkillBlock key={block.title} block={block} />)}
        </div>
      </div>
    </section>
  )
}
