import { faq } from '@/lib/landing'

import { Scribble } from './Doodles'

export default function Faq() {
  return (
    <div>
      {faq.map((item) => (
        <div key={item.q} className="relative">
          <details className="group">
          <summary className="flex cursor-pointer list-none items-baseline justify-between gap-4 marker pt-5 pb-4 font-block text-3xl tracking-wide [&::-webkit-details-marker]:hidden">
            {item.q}
            <span aria-hidden="true" className="font-block text-4xl leading-none font-black text-ember transition-transform group-open:rotate-45">
              +
            </span>
          </summary>
          <p className={`pb-6 text-2xl leading-relaxed ${item.a ? 'text-ink/80' : 'text-ink/45'}`}>{item.a ?? '(we are still writing this one)'}</p>
          </details>
          <Scribble className="pointer-events-none absolute bottom-0 left-0 h-2.5 w-full text-ink/50" />
        </div>
      ))}
    </div>
  )
}
