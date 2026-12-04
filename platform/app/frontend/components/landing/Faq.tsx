import { faq } from '@/lib/landing'

export default function Faq() {
  return (
    <div className="divide-y-2 divide-ink/20 border-y-2 border-ink/20">
      {faq.map((item) => (
        <details key={item.q} className="group">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4 text-lg font-bold [&::-webkit-details-marker]:hidden">
            {item.q}
            <span aria-hidden="true" className="text-2xl text-ember transition-transform group-open:rotate-45">
              +
            </span>
          </summary>
          <p className={`pb-5 ${item.a ? 'text-ink/80' : 'text-ink/45 italic'}`}>{item.a ?? 'Answer to come.'}</p>
        </details>
      ))}
    </div>
  )
}
