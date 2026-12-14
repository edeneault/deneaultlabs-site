import type { IconName } from '../content'

const paths: Record<IconName, React.ReactNode> = {
  cloud: <path d="M7 18a5 5 0 1 1 1-9.9A6 6 0 0 1 19.5 10 4 4 0 0 1 18 18z" />,
  pipeline: (
    <>
      <path d="M4 7h16M4 12h16M4 17h10" />
      <path d="M17 15l3 2-3 2" />
    </>
  ),
  code: (
    <>
      <rect x="3" y="4" width="18" height="14" rx="2" />
      <path d="M8 21h8M9 9l-2 2 2 2M15 9l2 2-2 2" />
    </>
  ),
  shield: (
    <>
      <path d="M12 3l8 4v5c0 4.5-3.4 8.3-8 9-4.6-.7-8-4.5-8-9V7z" />
      <path d="M9 12l2 2 4-4" />
    </>
  ),
}

export function Icon({ name }: { name: IconName }) {
  return (
    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"
      strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="icon">
      {paths[name]}
    </svg>
  )
}
