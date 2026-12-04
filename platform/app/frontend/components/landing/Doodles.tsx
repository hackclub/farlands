// Small hand-drawn marks in the same crayon colours as the doodles on the paper.

type Stroke = { className?: string }

export function Scribble({ className = '' }: Stroke) {
  return (
    <svg aria-hidden="true" viewBox="0 0 200 14" preserveAspectRatio="none" className={`crayon ${className}`}>
      <path d="M3 8 C 40 2, 70 12, 110 6 S 170 4, 197 9" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
    </svg>
  )
}

export function Cross({ className = '' }: Stroke) {
  return (
    <svg aria-hidden="true" viewBox="0 0 100 100" className={`crayon ${className}`}>
      <path d="M14 18 L84 86 M20 24 L88 82" fill="none" stroke="currentColor" strokeWidth="9" strokeLinecap="round" />
      <path d="M86 14 L18 88 M80 20 L12 82" fill="none" stroke="currentColor" strokeWidth="9" strokeLinecap="round" />
    </svg>
  )
}

export function Ring({ className = '' }: Stroke) {
  return (
    <svg aria-hidden="true" viewBox="0 0 100 100" preserveAspectRatio="none" className={`crayon ${className}`}>
      <path
        vectorEffect="non-scaling-stroke"
        d="M52 9 C 78 8, 93 28, 91 52 C 89 78, 70 93, 47 91 C 22 89, 8 70, 10 46 C 12 24, 30 9, 58 12"
        fill="none"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
      />
    </svg>
  )
}

export function Arrow({ className = '' }: Stroke) {
  return (
    <svg aria-hidden="true" viewBox="0 0 120 120" className={`crayon ${className}`}>
      <path d="M100 10 C 96 60, 70 92, 22 100" fill="none" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
      <path d="M44 84 L20 100 L46 112" fill="none" stroke="currentColor" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

// A strip of masking tape.
export function Tape({ className = '' }: Stroke) {
  return (
    <span
      aria-hidden="true"
      className={`absolute h-7 w-24 bg-tape/80 shadow-[0_1px_2px_rgb(74_36_18_/_0.2)] [clip-path:polygon(0_12%,4%_0,9%_14%,14%_2%,100%_0,97%_30%,100%_55%,96%_80%,100%_100%,6%_100%,0_82%,4%_55%)] ${className}`}
    />
  )
}

const line = { fill: 'none', stroke: 'currentColor', strokeLinecap: 'round', strokeLinejoin: 'round' } as const

export function Star({ className = '' }: Stroke) {
  return (
    <svg aria-hidden="true" viewBox="0 0 120 120" className={`crayon ${className}`}>
      <path d="M61 12 L73 45 L108 49 L81 71 L91 106 L60 85 L31 108 L40 71 L12 50 L47 46 L62 13" {...line} strokeWidth="6" />
    </svg>
  )
}

// Three quick flicks, the way you mark something as shiny.
export function Sparkle({ className = '' }: Stroke) {
  return (
    <svg aria-hidden="true" viewBox="0 0 100 100" className={`crayon ${className}`}>
      <path d="M12 62 L40 68 M34 22 L50 48 M70 8 L68 38" {...line} strokeWidth="7" />
    </svg>
  )
}

// An arrow that takes the long way round.
export function LoopArrow({ className = '' }: Stroke) {
  return (
    <svg aria-hidden="true" viewBox="0 0 120 120" className={`crayon ${className}`}>
      <path d="M10 22 C 52 8, 86 28, 66 52 C 52 68, 32 52, 48 40 C 70 26, 100 58, 94 104" {...line} strokeWidth="5" />
      <path d="M76 88 L94 106 L108 84" {...line} strokeWidth="5" />
    </svg>
  )
}

export function Mountains({ className = '' }: Stroke) {
  return (
    <svg aria-hidden="true" viewBox="0 0 220 140" className={`crayon ${className}`}>
      <path d="M6 128 L62 46 L88 84 L118 30 L182 120 L212 130" {...line} strokeWidth="5" />
      <path d="M50 64 L62 72 L74 62 M104 54 L118 62 L132 50" {...line} strokeWidth="4" />
      <path d="M118 30 L117 6 L138 13 L118 20" {...line} strokeWidth="4" />
      <path d="M176 26 C 190 22, 200 34, 194 46 C 188 56, 172 54, 170 42 C 168 34, 172 28, 180 26" {...line} strokeWidth="4" />
      <path d="M186 8 L186 14 M206 20 L212 16 M210 40 L217 42" {...line} strokeWidth="4" />
    </svg>
  )
}

export function Tent({ className = '' }: Stroke) {
  return (
    <svg aria-hidden="true" viewBox="0 0 140 110" className={`crayon ${className}`}>
      <path d="M12 94 L68 14 L128 94 M68 14 L64 6 M68 14 L74 7" {...line} strokeWidth="5" />
      <path d="M68 30 L54 94 M68 30 L84 94" {...line} strokeWidth="4" />
      <path d="M2 96 C 40 92, 100 99, 138 95" {...line} strokeWidth="4" />
    </svg>
  )
}

export function Campfire({ className = '' }: Stroke) {
  return (
    <svg aria-hidden="true" viewBox="0 0 120 120" className={`crayon ${className}`}>
      <path d="M60 14 C 84 42, 90 66, 62 84 C 30 70, 42 46, 52 36 C 54 46, 58 50, 62 52 C 66 40, 64 26, 60 14" {...line} strokeWidth="5" />
      <path d="M26 104 L94 88 M28 88 L96 104" {...line} strokeWidth="6" />
    </svg>
  )
}

export function QuestionMark({ className = '' }: Stroke) {
  return (
    <svg aria-hidden="true" viewBox="0 0 100 130" className={`crayon ${className}`}>
      <path d="M26 40 C 24 10, 78 8, 78 40 C 78 62, 52 60, 52 88" {...line} strokeWidth="8" />
      <path d="M52 112 L53 114" {...line} strokeWidth="10" />
    </svg>
  )
}

// A dashed route across the map, from one section down to the next.
export function Trail({ className = '', flip = false }: Stroke & { flip?: boolean }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 400 200"
      preserveAspectRatio="none"
      className={`crayon ${flip ? '-scale-x-100' : ''} ${className}`}
    >
      <path
        d="M30 12 C 150 20, 90 96, 200 100 S 300 150, 372 188"
        {...line}
        strokeWidth="5"
        strokeDasharray="16 18"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  )
}
