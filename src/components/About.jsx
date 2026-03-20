import { useRevealGroup } from '../hooks/useScrollReveal'
import { resume } from '../data/resume'

export default function About() {
  const { stats, summary, location, workAuth, preference, education } = resume
  const setRef = useRevealGroup(10)

  const details = [
    { label: 'Location', value: location },
    { label: 'Work Auth', value: workAuth },
    { label: 'Preference', value: preference },
    { label: 'Education', value: education },
  ]

  return (
    <section className="section" id="about">
      <div className="container">
        <span className="section-index">01</span>
        <div className="about-grid">
          <div className="about-left">
            <h2 className="section-title reveal" ref={setRef(0)}>
              About<br /><em>Me</em>
            </h2>
            <div className="availability reveal" ref={setRef(1)}>
              <span className="avail-dot" />
              Available for new roles
            </div>
          </div>
          <div className="about-right">
            <p className="about-lead reveal" ref={setRef(2)}>
              Senior Frontend Engineer with <strong>7+ years of experience</strong> modernizing
              legacy applications and building intuitive, responsive, and efficient web applications.
            </p>
            <p className="about-body reveal" ref={setRef(3)}>
              I specialize in React, TypeScript, and Next.js with strong expertise in state management
              (Zustand, Redux, Context API), RESTful API integration, and scalable data flow architectures.
              I thrive working closely with UI/UX designers and backend engineers to deliver
              high-availability, user-centric systems.
            </p>
            <div className="about-cards reveal" ref={setRef(4)}>
              {stats.map(s => (
                <div className="acard" key={s.label}>
                  <div className="acard-num">{s.num}</div>
                  <div className="acard-label">{s.label}</div>
                </div>
              ))}
            </div>
            <div className="about-details reveal" ref={setRef(5)}>
              {details.map(d => (
                <div className="detail-row" key={d.label}>
                  <span className="detail-label">{d.label}</span>
                  <span>{d.value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
