import { useRevealGroup } from '../hooks/useScrollReveal'
import { resume } from '../data/resume'

export default function Contact() {
  const setRef = useRevealGroup(5)
  const { email, phone, linkedin, linkedinLabel } = resume

  const links = [
    { icon: '✉', label: 'Email', value: email, href: `mailto:${email}` },
    { icon: '📞', label: 'Phone', value: phone, href: `tel:${phone.replace(/\D/g,'')}` },
    { icon: 'in', label: 'LinkedIn', value: linkedinLabel, href: linkedin, external: true },
  ]

  return (
    <section className="section" id="contact">
      <div className="container">
        <span className="section-index">05</span>
        <div className="contact-inner">
          <h2 className="contact-heading reveal" ref={setRef(0)}>
            Let's work<br /><em>together.</em>
          </h2>
          <p className="contact-sub reveal" ref={setRef(1)}>
            Open to Senior Frontend and Full-Stack roles in Phoenix, AZ
            and beyond. Available for hybrid or remote positions.
          </p>
          <div className="contact-links reveal" ref={setRef(2)}>
            {links.map(l => (
              <a
                key={l.label}
                href={l.href}
                className="contact-link"
                {...(l.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
              >
                <span className="clink-icon">{l.icon}</span>
                <div>
                  <div className="clink-label">{l.label}</div>
                  <div className="clink-val">{l.value}</div>
                </div>
              </a>
            ))}
          </div>
          <a href={`mailto:${email}`} className="btn-primary lg reveal" ref={setRef(3)}>
            Send a message →
          </a>
        </div>
      </div>
    </section>
  )
}
