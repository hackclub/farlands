import type { CSSProperties } from 'react'

type Props = {
  label: string
  src?: string
  tilt?: number
  ratio?: string
  className?: string
}

// A tilted print. Shows a labelled placeholder until it is given a `src`.
export default function Polaroid({ label, src, tilt = 0, ratio = '3 / 2', className = '' }: Props) {
  const style: CSSProperties = { rotate: `${tilt}deg` }

  return (
    <figure
      style={style}
      className={`bg-white p-2 shadow-[0_6px_0_rgb(74_36_18_/_0.12)] transition-[rotate] duration-300 hover:rotate-0 ${className}`}
    >
      {src ? (
        <img src={src} alt={label} loading="lazy" className="w-full object-cover" style={{ aspectRatio: ratio }} />
      ) : (
        <div
          role="img"
          aria-label={`Placeholder: ${label}`}
          style={{ aspectRatio: ratio }}
          className="flex w-full items-center justify-center border-2 border-dashed border-ink/25 bg-paper-deep/60 p-4 text-center text-sm text-ink/55"
        >
          {label}
        </div>
      )}
    </figure>
  )
}
