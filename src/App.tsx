import { CardGrid } from './components/CardGrid'
import { Credentials } from './components/Credentials'
import { Logo } from './components/Logo'
import { certifications, contactLine, footerLinks, lede, person, projects, services } from './content'

export default function App() {
  const mailto = `mailto:${person.email}`
  return (
    <main>
      <div className="brand">
        <Logo /> Deneault Labs
      </div>

      <h1>{person.name}</h1>
      <p className="role">{person.roles.join(' · ')}</p>
      <Credentials items={certifications} />
      <p className="lede">{lede}</p>
      <div className="cta">
        <a className="primary" href={mailto}>
          Get in touch
        </a>
        <a href={person.linkedin}>LinkedIn</a>
        <a href={person.github}>GitHub</a>
      </div>

      <h2>What I do</h2>
      <CardGrid cards={services} />

      <h2>Work from the lab</h2>
      <CardGrid cards={projects} />

      <h2>Contact</h2>
      <p>
        {contactLine} Email <a href={mailto}>{person.email}</a> or message me on{' '}
        <a href={person.linkedin}>LinkedIn</a>.
      </p>

      <footer>
        © {new Date().getFullYear()} Deneault Labs
        {footerLinks.map((l) => (
          <span key={l.href}>
            {' · '}
            <a href={l.href}>{l.label}</a>
          </span>
        ))}
      </footer>
    </main>
  )
}
