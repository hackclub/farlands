import type { CSSProperties } from 'react'

// Lettering in the manner of the logo: fat hand-cut blocks, none of them quite straight,
// each with a darker side face.
const TILT = [-3, 2, -1.5, 3, -2.5, 1, -1, 2.5]
const DROP = [0, 0.05, -0.03, 0.04, -0.05, 0.02, 0.06, -0.02]

const SIDE = Array.from({ length: 7 }, (_, i) => `${(i + 1) * 0.012}em ${(i + 1) * 0.012}em 0 var(--color-flag)`).join(', ')

type Props = { children: string; as?: 'h2' | 'h3' | 'p'; className?: string }

export default function BlockTitle({ children, as: Tag = 'h2', className = '' }: Props) {
  let n = 0

  return (
    <Tag aria-label={children} className={`marker font-block leading-[0.95] font-black text-ember uppercase ${className}`}>
      {children.split(' ').map((word, w) => (
        <span key={w} aria-hidden="true" className="mr-[0.28em] inline-block whitespace-nowrap last:mr-0">
          {[...word].map((letter) => {
            const i = n++
            const style: CSSProperties = {
              rotate: `${TILT[i % TILT.length]}deg`,
              translate: `0 ${DROP[i % DROP.length]}em`,
              textShadow: SIDE,
            }
            return (
              <span key={i} style={style} className="-mr-[0.01em] inline-block">
                {letter}
              </span>
            )
          })}
        </span>
      ))}
    </Tag>
  )
}
