type Props = { label: string; src?: string; tilt?: number; ratio?: string; className?: string }

// A photo print lying on the page. Without a `src` it is a blank print with its label.
export default function Print({ label, src, tilt = 0, ratio = '3 / 2', className = '' }: Props) {
  return (
    <figure
      style={{ rotate: `${tilt}deg` }}
      className={`bg-cream p-2 shadow-[0_10px_20px_-10px_rgb(74_36_18_/_0.55)] sm:p-3 ${className}`}
    >
      {src ? (
        <img src={src} alt={label} loading="lazy" className="w-full object-cover" style={{ aspectRatio: ratio }} />
      ) : (
        <div style={{ aspectRatio: ratio }} className="flex w-full items-end bg-paper-deep p-3 text-sm text-ink/50">
          {label}
        </div>
      )}
    </figure>
  )
}
