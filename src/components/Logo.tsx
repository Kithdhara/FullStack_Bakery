import { Link } from 'react-router-dom'

interface LogoProps {
  className?: string
  showTagline?: boolean
  inverted?: boolean
}

function Mark({ inverted = false, className = '' }: { inverted?: boolean; className?: string }) {
  const bg = inverted ? '#FBF7F2' : '#E85D04'
  const fg = inverted ? '#E85D04' : '#FBF7F2'

  return (
    <svg
      viewBox="0 0 48 48"
      className={className}
      aria-hidden
      xmlns="http://www.w3.org/2000/svg"
    >
      <circle cx="24" cy="24" r="24" fill={bg} />
      {/* King coconut — thambili */}
      <ellipse cx="24" cy="27.5" rx="9.5" ry="10.5" fill={fg} />
      <path
        d="M19.2 17.5c1.6-5 4.8-7.5 4.8-7.5s3.2 2.5 4.8 7.5c-1.5-1.2-3.1-1.7-4.8-1.7s-3.3.5-4.8 1.7z"
        fill={fg}
      />
      <path
        d="M21.5 26c1 2 1.8 2.8 2.5 2.8s1.5-.8 2.5-2.8"
        stroke={bg}
        strokeWidth="1.5"
        strokeLinecap="round"
        fill="none"
      />
      <circle cx="24" cy="22.5" r="1.15" fill={bg} />
    </svg>
  )
}

export function Logo({ className = '', showTagline = true, inverted = false }: LogoProps) {
  return (
    <Link
      to="/"
      className={`inline-flex items-center gap-3 group ${className}`}
      aria-label="Thambili home"
    >
      <Mark
        inverted={inverted}
        className="h-11 w-11 shrink-0 transition-transform duration-300 group-hover:scale-105 drop-shadow-sm"
      />
      <span className="flex flex-col leading-none">
        <span
          className={`font-display text-2xl font-extrabold tracking-tight ${
            inverted ? 'text-white' : 'text-ink'
          }`}
        >
          Thambili
        </span>
        {showTagline && (
          <span
            className={`mt-1 text-[9px] font-medium uppercase tracking-[0.28em] ${
              inverted ? 'text-white/70' : 'text-stone'
            }`}
          >
            Café &amp; Bakery
          </span>
        )}
      </span>
    </Link>
  )
}
