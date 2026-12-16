import { Icon } from './components/Icon'
import { Logo } from './components/Logo'
import {
  certification, contact, experience, experienceIntro, footerLinks, hero, inProgress, nav, person, projects, services,
} from './content'

function SectionHead({ index, label, title }: { index: string; label: string; title: string }) {
  return (
    <>
      <p className="eyebrow">{index} / {label}</p>
      <h2 className="section-title">{title}</h2>
    </>
  )
}

export default function App() {
  const mailto = `mailto:${person.email}`
  return (
    <>
      <header className="nav">
        <nav className="wrap nav-inner" aria-label="Main">
          <a href="#top" className="brand"><Logo /> Deneault Labs</a>
          <div className="nav-links">
            {nav.map((n) => <a key={n.href} href={n.href}>{n.label}</a>)}
            <a href="#contact" className="btn btn-primary btn-sm">Get in touch</a>
          </div>
        </nav>
      </header>

      <main>
        <section id="top" className="hero">
          <div className="wrap hero-inner">
            <div className="hero-copy">
              <p className="eyebrow mono">{hero.eyebrow}</p>
              <h1>{hero.headline}</h1>
              <p className="lede">{hero.lede}</p>
              <div className="actions">
                <a href="#contact" className="btn btn-primary">Work with me</a>
                <a href={person.linkedin} className="btn btn-ghost">LinkedIn</a>
                <a href={person.github} className="btn btn-ghost">GitHub</a>
              </div>
            </div>
            <div className="hero-side">
              <a href={certification.verifyUrl} className="cert">
                <img src={certification.badgeUrl} alt={`${certification.name} badge`} width={96} height={96} />
                <div>
                  <p className="tag">{certification.label}</p>
                  <p className="cert-name">{certification.name}</p>
                  <p className="cert-meta">{certification.issued} · <span>verify on Credly</span></p>
                </div>
              </a>
              <div className="progress">
                <span className="dot" aria-hidden="true" />
                <div>
                  <p className="tag tag-amber">{inProgress.label}</p>
                  <p className="progress-name">{inProgress.name}</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="services" className="band band-alt">
          <div className="wrap">
            <SectionHead index="01" label="what I do" title="From the org node to the button a user clicks." />
            <div className="services">
              {services.map((s) => (
                <article key={s.title} className="card">
                  <Icon name={s.icon} />
                  <h3>{s.title}</h3>
                  <p>{s.body}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="work" className="band">
          <div className="wrap">
            <SectionHead index="02" label="work from the lab" title="Built and run in production, by me." />
            <div className="projects">
              {projects.map((p) => (
                <article key={p.title} className={`card project${p.wide ? ' project-wide' : ''}`}>
                  <div className="chips">{p.tags.map((t) => <span key={t} className="chip">{t}</span>)}</div>
                  <h3>{p.title}</h3>
                  <p>{p.body}</p>
                  {p.links && (
                    <div className="project-links">
                      {p.links.map((l) => <a key={l.href} href={l.href}>{l.label}</a>)}
                    </div>
                  )}
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="experience" className="band band-alt">
          <div className="wrap experience">
            <div className="experience-intro">
              <SectionHead index="03" label="experience" title={experienceIntro.title} />
              <p className="muted-lg">{experienceIntro.body}</p>
            </div>
            <ol className="timeline">
              {experience.map((e) => (
                <li key={e.role}>
                  <p className="when">{e.when}</p>
                  <div>
                    <p className="role">{e.role}</p>
                    <p className="org">{e.org}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section id="contact" className="contact">
          <div className="wrap contact-inner">
            <div>
              <h2>{contact.title}</h2>
              <p>{contact.body}</p>
            </div>
            <div className="actions">
              <a href={mailto} className="btn btn-dark">{person.email}</a>
              <a href={person.linkedin} className="btn btn-outline-dark">LinkedIn</a>
            </div>
          </div>
        </section>
      </main>

      <footer className="wrap footer">
        <span>© {new Date().getFullYear()} Deneault Labs</span>
        <span className="footer-links">
          {footerLinks.map((l) => <a key={l.href} href={l.href}>{l.label}</a>)}
        </span>
      </footer>
    </>
  )
}
