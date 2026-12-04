import { steps, strip } from '@/lib/landing'

// The whole program as one side-on strip, read left to right: start, build, prize, travel.
// The art is a single wide pixel-art image; the four captions sit under its four quarters.
// On a phone the strip is wider than the screen and you walk along it by swiping.
export default function Journey() {
  return (
    <div className="-mx-6 overflow-x-auto px-6 pb-2 [scrollbar-width:none] sm:mx-0 sm:overflow-visible sm:px-0 [&::-webkit-scrollbar]:hidden">
      <div className="w-[52rem] sm:w-auto">
        {strip.src ? (
          <img src={strip.src} alt={strip.alt} loading="lazy" className="pixelated w-full" />
        ) : (
          <div className="flex aspect-[5/1] items-end rounded-2xl bg-paper-deep p-4 text-sm text-ink/50">Pixel art strip</div>
        )}

        <ol className="mt-5 grid grid-cols-4 gap-4">
          {steps.map((step) => (
            <li key={step.title}>
              <h3 className="font-block text-4xl leading-none uppercase">{step.title}</h3>
              <p className="mt-2 max-w-[15rem] text-lg text-ink/80">{step.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </div>
  )
}
