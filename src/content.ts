// All of the page's words, links and data live here, so copy edits don't touch the components.

export const person = {
  name: 'Etienne Deneault',
  email: 'edeneault@gmail.com',
  linkedin: 'https://www.linkedin.com/in/etiennedeneault/',
  github: 'https://github.com/edeneault',
}

export const nav = [
  { label: 'Services', href: '#services' },
  { label: 'Work', href: '#work' },
  { label: 'Experience', href: '#experience' },
]

export const hero = {
  eyebrow: '// principal engineer · cloud architect · full-stack engineer',
  headline: 'I design cloud platforms, and build what runs on them.',
  lede:
    "I'm Etienne Deneault. Deneault Labs is my engineering practice: secure-by-default Google Cloud platforms " +
    'defined entirely as code, full-stack applications from database to UI, and AI agents in production with ' +
    'the guardrails real systems need.',
}

export const certification = {
  label: 'Certified',
  name: 'Google Cloud Professional Cloud Architect',
  issued: 'Issued June 2026',
  verifyUrl: 'https://www.credly.com/badges/91494172-1a2d-4bc5-b159-0d1ccdb69e5b/public_url',
  badgeUrl: 'https://images.credly.com/size/340x340/images/71c579e0-51fd-4247-b493-d2fa8167157a/image.png',
}

export const inProgress = { label: 'In progress', name: 'Claude AI Architect certification' }

export type IconName = 'cloud' | 'pipeline' | 'code' | 'shield'

export const services: { icon: IconName; title: string; body: string }[] = [
  {
    icon: 'cloud',
    title: 'Cloud architecture',
    body: 'Landing zones, organization and network design, identity and access, and cost-aware platforms on Google Cloud.',
  },
  {
    icon: 'pipeline',
    title: 'Platform engineering',
    body: 'Infrastructure as code, CI/CD, GitOps deploys with automatic rollback, observability and runbooks a team can follow.',
  },
  {
    icon: 'code',
    title: 'Full-stack applications',
    body: 'APIs and data models, back-end services, and React and Vue front ends, built to be tested, deployed and maintained.',
  },
  {
    icon: 'shield',
    title: 'AI agents in production',
    body: 'Self-hosted agent systems with least-privilege access, human approval gates, audit logs and safe, repeatable releases.',
  },
]

const openclaw = 'https://openclaw.deneaultlabs.com/'

export type Project = {
  title: string
  tags: string[]
  body: string
  links?: { label: string; href: string }[]
  wide?: boolean
}

export const projects: Project[] = [
  {
    title: 'OpenClaw',
    wide: true,
    tags: ['Google Cloud', 'TypeScript', 'AI agents', 'GitOps'],
    body:
      'A self-hosted AI assistant on Google Cloud. It works across Calendar, Gmail and Drive through Telegram and ' +
      'acts only after its owner approves. Built with architecture decision records, gated plans, pull-based ' +
      'deploys and automatic rollback.',
    links: [
      { label: 'About OpenClaw →', href: openclaw },
      { label: 'Privacy', href: `${openclaw}privacy.html` },
      { label: 'Terms', href: `${openclaw}terms.html` },
    ],
  },
  {
    title: 'Cloud foundation',
    tags: ['Infrastructure as code', 'IAM'],
    body: 'The Google Cloud organization behind this lab: folders, projects, policies, identity and networking, all defined as code.',
  },
]

export const experienceIntro = {
  title: 'Discipline learned under the big top.',
  body:
    'Before software, I spent 15 years performing with Cirque du Soleil and more than 10 as Head Coach of ' +
    'Acrobatics. Precision, rehearsal and safety-first systems still shape how I build.',
}

export const experience = [
  { when: '2026 – now', role: 'Principal Software Engineer', org: 'Kastl' },
  { when: '2021 – 2026', role: 'Software Engineer → Principal Engineer', org: 'PURE Property Management' },
  { when: '15+ years', role: 'Performer, then Head Coach of Acrobatics', org: 'Cirque du Soleil' },
]

export const contact = {
  title: "Let's build something solid.",
  body: 'Open to principal engineering, cloud architecture and full-stack roles, and to advisory work.',
}

export const footerLinks = [
  { label: 'OpenClaw privacy', href: `${openclaw}privacy.html` },
  { label: 'OpenClaw terms', href: `${openclaw}terms.html` },
  { label: 'GitHub', href: person.github },
]
