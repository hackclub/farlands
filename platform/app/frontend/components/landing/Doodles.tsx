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
    <svg aria-hidden="true" viewBox="0 0 100 100" className={`crayon ${className}`}>
      <path
        d="M52 9 C 78 8, 93 28, 91 52 C 89 78, 70 93, 47 91 C 22 89, 8 70, 10 46 C 12 24, 30 9, 58 12"
        fill="none"
        stroke="currentColor"
        strokeWidth="6"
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
