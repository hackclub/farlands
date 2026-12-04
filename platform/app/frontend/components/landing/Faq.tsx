import { faq } from '@/lib/landing'

export default function Faq() {
  return (
    <div className="divide-y-2 divide-ink/15 border-y-2 border-ink/15">
      {faq.map((item) => (
        <details key={item.q} className="group">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 text-xl font-semibold [&::-webkit-details-marker]:hidden">
            {item.q}
            <span aria-hidden="true" className="font-block text-3xl leading-none text-ember transition-transform group-open:rotate-45">
              +
            </span>
          </summary>
          <p className="max-w-[60ch] pb-6 text-lg text-ink/80">{item.a}</p>
        </details>
      ))}
    </div>
  )
}
