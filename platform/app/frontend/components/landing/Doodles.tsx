// Small hand-drawn marks in the same crayon colours as the doodles on the paper.

import { useId } from 'react'

type Stroke = { className?: string }

// Starts each doodle's movement at a different point, so no two of them keep time.
function useOffbeat() {
  const beat = [...useId()].reduce((sum, letter) => sum * 31 + letter.charCodeAt(0), 7) % 40
  return { animationDelay: `${-beat / 8}s` }
}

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

// Sets off sideways from a note, then drops straight down onto what the note is about.
export function Arrow({ className = '' }: Stroke) {
  const offbeat = useOffbeat()
  return (
    <svg aria-hidden="true" viewBox="0 0 100 140" style={offbeat} className={`crayon nudge-down ${className}`}>
      <path d="M94 14 C 50 6, 30 52, 46 124" fill="none" stroke="currentColor" strokeWidth="6" strokeLinecap="round" />
      <path d="M22 100 L46 127 L72 102" fill="none" stroke="currentColor" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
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
  const offbeat = useOffbeat()
  return (
    <svg aria-hidden="true" viewBox="0 0 120 120" style={offbeat} className={`crayon twinkle ${className}`}>
      <path d="M61 12 L73 45 L108 49 L81 71 L91 106 L60 85 L31 108 L40 71 L12 50 L47 46 L62 13" {...line} strokeWidth="6" />
    </svg>
  )
}

// Three quick flicks, the way you mark something as shiny.
export function Sparkle({ className = '' }: Stroke) {
  const offbeat = useOffbeat()
  return (
    <svg aria-hidden="true" viewBox="0 0 100 100" style={offbeat} className={`crayon twinkle ${className}`}>
      <path d="M12 62 L40 68 M34 22 L50 48 M70 8 L68 38" {...line} strokeWidth="7" />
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
      <path d="M60 14 C 84 42, 90 66, 62 84 C 30 70, 42 46, 52 36 C 54 46, 58 50, 62 52 C 66 40, 64 26, 60 14" {...line} strokeWidth="5" className="flicker" />
      <path d="M26 104 L94 88 M28 88 L96 104" {...line} strokeWidth="6" />
    </svg>
  )
}

export function QuestionMark({ className = '' }: Stroke) {
  const offbeat = useOffbeat()
  return (
    <svg aria-hidden="true" viewBox="0 0 100 130" style={offbeat} className={`crayon drift ${className}`}>
      <path d="M26 40 C 24 10, 78 8, 78 40 C 78 62, 52 60, 52 88" {...line} strokeWidth="8" />
      <path d="M52 112 L53 114" {...line} strokeWidth="10" />
    </svg>
  )
}

// Things you would find in the pack, or pass on the way.

export function Backpack({ className = '' }: Stroke) {
  const offbeat = useOffbeat()
  return (
    <svg aria-hidden="true" viewBox="0 0 120 120" style={offbeat} className={`crayon drift ${className}`}>
      <path d="M34 50 C 34 34, 86 34, 86 50 L91 100 C 90 110, 30 110, 29 100 L34 50" {...line} strokeWidth="5" />
      <path d="M49 37 C 48 18, 72 18, 71 37" {...line} strokeWidth="5" />
      <path d="M33 60 C 50 68, 70 68, 87 60 M60 66 L60 76" {...line} strokeWidth="4" />
      <path d="M43 80 L77 80 L76 100 L44 100 L43 80" {...line} strokeWidth="4" />
      <path d="M31 62 C 18 68, 18 88, 29 94 M89 62 C 102 68, 102 88, 91 94" {...line} strokeWidth="4" />
    </svg>
  )
}

export function Boot({ className = '' }: Stroke) {
  const offbeat = useOffbeat()
  return (
    <svg aria-hidden="true" viewBox="0 0 130 120" style={offbeat} className={`crayon drift ${className}`}>
      <path d="M36 12 L38 60 C 38 70, 28 74, 27 92 L112 92 C 114 76, 102 68, 84 64 C 72 61, 68 52, 68 42 L67 12 L36 12" {...line} strokeWidth="5" />
      <path d="M22 103 L116 103 M38 103 L38 110 M58 103 L58 110 M78 103 L78 110 M98 103 L98 110" {...line} strokeWidth="5" />
      <path d="M68 26 L55 30 M68 40 L56 45 M74 58 L62 65" {...line} strokeWidth="4" />
    </svg>
  )
}

export function Compass({ className = '' }: Stroke) {
  return (
    <svg aria-hidden="true" viewBox="0 0 120 120" className={`crayon ${className}`}>
      <path d="M62 24 C 88 24, 102 46, 100 68 C 98 92, 80 108, 58 106 C 34 104, 18 86, 20 64 C 22 42, 38 25, 66 26" {...line} strokeWidth="5" />
      <path d="M54 22 C 50 8, 70 8, 66 22" {...line} strokeWidth="4" />
      <path d="M80 44 L67 72 L40 88 L53 60 L80 44 M53 60 L67 72" {...line} strokeWidth="4" className="needle" />
      <path d="M60 34 L60 39 M90 66 L85 66 M60 98 L60 93 M30 66 L35 66" {...line} strokeWidth="4" />
    </svg>
  )
}

export function Signpost({ className = '' }: Stroke) {
  const offbeat = useOffbeat()
  return (
    <svg aria-hidden="true" viewBox="0 0 120 130" style={offbeat} className={`crayon sway ${className}`}>
      <path d="M60 10 L60 24 M60 50 L59 60 M59 84 L58 118" {...line} strokeWidth="6" />
      <path d="M30 26 L84 24 L100 37 L85 50 L31 50 L30 26" {...line} strokeWidth="5" />
      <path d="M92 60 L38 60 L22 72 L37 84 L92 84 L92 60" {...line} strokeWidth="5" />
      <path d="M36 120 C 48 115, 68 123, 84 118" {...line} strokeWidth="4" />
    </svg>
  )
}

export function PineTree({ className = '' }: Stroke) {
  const offbeat = useOffbeat()
  return (
    <svg aria-hidden="true" viewBox="0 0 120 130" style={offbeat} className={`crayon sway ${className}`}>
      <path d="M60 10 L40 42 L51 41 L30 72 L44 71 L20 102 L100 102 L77 71 L90 72 L70 41 L80 42 L60 10" {...line} strokeWidth="5" />
      <path d="M54 103 L53 120 M66 103 L67 120" {...line} strokeWidth="5" />
    </svg>
  )
}

// Two birds a long way off.
export function Birds({ className = '' }: Stroke) {
  const offbeat = useOffbeat()
  return (
    <svg aria-hidden="true" viewBox="0 0 120 60" style={offbeat} className={`crayon drift ${className}`}>
      <path d="M12 34 C 20 22, 30 22, 36 32 C 42 20, 54 20, 60 30" {...line} strokeWidth="4" />
      <path d="M74 20 C 80 11, 87 11, 92 18 C 97 9, 105 9, 110 16" {...line} strokeWidth="3.5" />
    </svg>
  )
}

export function TrailMap({ className = '' }: Stroke) {
  const offbeat = useOffbeat()
  return (
    <svg aria-hidden="true" viewBox="0 0 130 120" style={offbeat} className={`crayon drift ${className}`}>
      <path d="M12 30 L46 18 L82 32 L118 20 L118 92 L82 104 L46 90 L12 102 L12 30 M46 18 L46 90 M82 32 L82 104" {...line} strokeWidth="5" />
      <path d="M22 84 C 34 62, 50 74, 62 58 S 84 62, 94 50" {...line} strokeWidth="4" strokeDasharray="7 9" />
      <path d="M94 36 L108 50 M108 36 L94 50" {...line} strokeWidth="5" />
    </svg>
  )
}

export function Lantern({ className = '' }: Stroke) {
  const offbeat = useOffbeat()
  return (
    <svg aria-hidden="true" viewBox="0 0 120 130" style={offbeat} className={`crayon sway-hung ${className}`}>
      <path d="M46 34 C 40 6, 80 6, 74 34" {...line} strokeWidth="4" />
      <path d="M46 34 L74 34 L82 48 L38 48 L46 34" {...line} strokeWidth="5" />
      <path d="M43 48 L41 102 M77 48 L79 102 M34 102 L86 102 L86 112 L34 112 L34 102" {...line} strokeWidth="5" />
      <path d="M60 60 C 72 74, 68 90, 60 90 C 51 90, 50 76, 60 60" {...line} strokeWidth="4" className="flicker" />
    </svg>
  )
}

// A log to sit on by the fire.
export function Log({ className = '' }: Stroke) {
  return (
    <svg aria-hidden="true" viewBox="0 0 140 80" className={`crayon ${className}`}>
      <path d="M30 26 C 60 22, 96 24, 118 28 C 132 32, 132 58, 118 62 C 96 66, 60 64, 30 60" {...line} strokeWidth="5" />
      <path d="M30 26 C 16 28, 14 58, 30 60 C 44 58, 44 28, 30 26 M30 37 C 25 39, 25 48, 30 50" {...line} strokeWidth="5" />
      <path d="M62 36 L92 37 M70 50 L108 50 M96 28 L104 18 L112 22" {...line} strokeWidth="4" />
    </svg>
  )
}

// One marshmallow on a stick, held out to the fire.
export function Marshmallow({ className = '' }: Stroke) {
  const offbeat = useOffbeat()
  return (
    <svg aria-hidden="true" viewBox="0 0 120 120" style={offbeat} className={`crayon drift ${className}`}>
      <path d="M10 108 L74 44" {...line} strokeWidth="5" />
      <rect x="70" y="16" width="32" height="24" rx="7" transform="rotate(-45 86 28)" {...line} strokeWidth="5" />
    </svg>
  )
}

export function Pickaxe({ className = '' }: Stroke) {
  const offbeat = useOffbeat()
  return (
    <svg aria-hidden="true" viewBox="0 0 120 120" style={offbeat} className={`crayon drift ${className}`}>
      <path d="M20 106 L78 44" {...line} strokeWidth="6" />
      <path d="M40 22 C 66 14, 98 36, 100 72 C 92 54, 74 38, 40 22" {...line} strokeWidth="5" />
    </svg>
  )
}
