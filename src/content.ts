// All of the page's words live here, so edits don't touch the components.

export const person = {
  name: 'Etienne Deneault',
  roles: ['Principal Engineer', 'Cloud Architect', 'Full-Stack Engineer'],
  email: 'edeneault@gmail.com',
  linkedin: 'https://www.linkedin.com/in/etiennedeneault/',
  github: 'https://github.com/edeneault',
}

export const lede =
  'Deneault Labs is my engineering practice. I design and build cloud platforms that are secure by default, ' +
  'defined entirely as code and simple to operate, the applications that run on them, from database to UI, ' +
  'and AI agents in production with the guardrails that real systems need.'

export type Certification = {
  issuer: string
  name: string
  status: 'earned' | 'in-progress'
  verifyUrl?: string
  badgeUrl?: string
}

export const certifications: Certification[] = [
  {
    issuer: 'Google Cloud Certified',
    name: 'Professional Cloud Architect',
    status: 'earned',
    verifyUrl: 'https://www.credly.com/badges/91494172-1a2d-4bc5-b159-0d1ccdb69e5b/public_url',
    badgeUrl:
      'https://images.credly.com/size/340x340/images/71c579e0-51fd-4247-b493-d2fa8167157a/image.png',
  },
  { issuer: 'Anthropic', name: 'Claude AI Architect certification', status: 'in-progress' },
]

export type Card = { title: string; body: string; href?: string; links?: { label: string; href: string }[] }

export const services: Card[] = [
  {
    title: 'Cloud architecture',
    body: 'Landing zones, organization and network design, identity and access, and cost-aware platforms on Google Cloud.',
  },
  {
    title: 'Platform engineering',
    body: 'Infrastructure as code, CI/CD, GitOps deploys with automatic rollback, observability and runbooks a team can actually follow.',
  },
  {
    title: 'Full-stack applications',
    body: 'Web apps end to end: APIs and data models, back-end services, and front ends in React and Vue, built to be tested, deployed and maintained.',
  },
  {
    title: 'AI agents in production',
    body: 'Self-hosted agent systems with least-privilege access, human approval gates, audit logs and safe, repeatable releases.',
  },
]

const openclaw = 'https://openclaw.deneaultlabs.com/'

export const projects: Card[] = [
  {
    title: 'OpenClaw',
    href: openclaw,
    body:
      'A self-hosted AI assistant running on Google Cloud. It works across Google Calendar, Gmail and Drive ' +
      "through Telegram and acts only after its owner approves. It's built with architecture decision records, " +
      'gated plans, pull-based deploys and automatic rollback.',
    links: [
      { label: 'About', href: openclaw },
      { label: 'Privacy', href: `${openclaw}privacy.html` },
      { label: 'Terms', href: `${openclaw}terms.html` },
    ],
  },
  {
    title: 'Deneault Labs cloud foundation',
    body: 'The Google Cloud organization behind this lab, with its folders, projects, policies, identity and networking all defined as code.',
  },
]

export const contactLine =
  'Open to principal engineering, cloud architecture and full-stack roles, and to advisory work.'

export const footerLinks = [
  { label: 'OpenClaw privacy', href: `${openclaw}privacy.html` },
  { label: 'OpenClaw terms', href: `${openclaw}terms.html` },
]
