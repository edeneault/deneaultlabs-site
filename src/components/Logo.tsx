export function Logo({ size = 40 }: { size?: number }) {
  return (
    <svg className="logo" viewBox="0 0 120 120" width={size} height={size} role="img" aria-label="Deneault Labs logo">
      <rect width="120" height="120" rx="26" fill="#11151c" />
      <g fill="none" strokeWidth="10" strokeLinecap="round">
        <circle cx="44" cy="70" r="15" stroke="#e4e8ef" />
        <path d="M59 30 V85" stroke="#e4e8ef" />
        <path d="M80 30 V74 Q80 85 91 85" stroke="#7fb0ff" />
      </g>
    </svg>
  )
}
