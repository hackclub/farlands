import type { CSSProperties } from 'react'

import { Cross, Tape } from './Doodles'

type Props = {
  label: string
  src?: string
  tilt?: number
  ratio?: string
  className?: string
}

// A photo taped straight onto the page at a slight angle. `label` is its alt text.
// Until it has a `src` it shows a crayon cross, the way you would mark a gap in a sketch.
export default function Photo({ label, src, tilt = 0, ratio = '3 / 2', className = '' }: Props) {
  const style: CSSProperties = { rotate: `${tilt}deg` }

  return (
    <figure style={style} className={`relative shadow-[0_10px_18px_-8px_rgb(74_36_18_/_0.45)] ${className}`}>
      <Tape className={`-top-3.5 left-1/2 -translate-x-1/2 ${tilt > 0 ? '-rotate-6' : 'rotate-3'}`} />

      {src ? (
        <img src={src} alt={label} loading="lazy" className="w-full object-cover" style={{ aspectRatio: ratio }} />
      ) : (
        <div role="img" aria-label={`${label} (photo to come)`} style={{ aspectRatio: ratio }} className="relative w-full overflow-hidden bg-paper-deep/50">
          <Cross className="absolute inset-0 size-full text-ink/15" />
        </div>
      )}
    </figure>
  )
}
