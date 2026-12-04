import type { CSSProperties } from 'react'

import { Cross, Tape } from './Doodles'

type Props = {
  label: string
  src?: string
  tilt?: number
  ratio?: string
  caption?: boolean
  className?: string
}

// A print taped to the page with its caption pencilled underneath.
// With `caption` off the label is kept only as alt text and the white foot of the print is left blank.
// Until it has a `src` it shows a crayon cross, the way you would mark a gap in a sketch.
export default function Polaroid({ label, src, tilt = 0, ratio = '3 / 2', caption = true, className = '' }: Props) {
  const style: CSSProperties = { rotate: `${tilt}deg` }

  return (
    <figure
      style={style}
      className={`relative bg-[#fffaf0] p-2.5 pb-1 shadow-[0_10px_18px_-8px_rgb(74_36_18_/_0.45)] transition-[rotate] duration-300 hover:rotate-0 ${className}`}
    >
      <Tape className={`-top-3.5 left-1/2 -translate-x-1/2 ${tilt > 0 ? '-rotate-6' : 'rotate-3'}`} />

      {src ? (
        <img src={src} alt={label} loading="lazy" className="w-full object-cover" style={{ aspectRatio: ratio }} />
      ) : (
        <div style={{ aspectRatio: ratio }} className="relative w-full overflow-hidden bg-paper-deep/50">
          <Cross className="absolute inset-0 size-full text-ink/15" />
        </div>
      )}

      {caption ? (
        <figcaption className="py-2 text-center text-base text-ink/70">
          {label}
          {!src && <span className="sr-only"> (photo to come)</span>}
        </figcaption>
      ) : (
        <div className="h-7 sm:h-10" />
      )}
    </figure>
  )
}
