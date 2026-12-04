import { useId, useState } from 'react'
import type { ReactNode } from 'react'

import { faq, faqHolding } from '@/lib/landing'

import { Scribble } from './Doodles'

// Slides open and shut by animating a one-row grid between no height and its content's height.
function Fold({ open, children }: { open: boolean; children: ReactNode }) {
  return (
    <div
      aria-hidden={!open}
      className={`grid transition-[grid-template-rows] duration-300 ease-out motion-reduce:transition-none ${open ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}
    >
      <div className="overflow-hidden">{children}</div>
    </div>
  )
}

const answer = 'pb-6 text-2xl leading-relaxed'

// One question open at a time. While none is open, a blank the size of an answer is held at the
// foot of the list, and it closes as an answer opens, so the list keeps its height and nothing
// around it on the page moves.
export default function Faq() {
  const id = useId()
  const [open, setOpen] = useState<number | null>(null)

  return (
    <div>
      {faq.map((item, index) => {
        const shown = open === index

        return (
          <div key={item.q} className="relative">
            <h3>
              <button
                type="button"
                aria-expanded={shown}
                aria-controls={`${id}-${index}`}
                onClick={() => setOpen(shown ? null : index)}
                className="marker flex w-full cursor-pointer items-baseline justify-between gap-4 pt-5 pb-4 text-left font-block text-2xl tracking-wide"
              >
                {item.q}
                <span
                  aria-hidden="true"
                  className={`font-block text-4xl leading-none font-black text-ember transition-transform duration-300 motion-reduce:transition-none ${shown ? 'rotate-45' : ''}`}
                >
                  +
                </span>
              </button>
            </h3>
            <div id={`${id}-${index}`} role="region">
              <Fold open={shown}>
                <p className={`${answer} ${item.a ? 'text-ink/80' : 'text-ink/50'}`}>{item.a ?? faqHolding}</p>
              </Fold>
            </div>
            <Scribble className="pointer-events-none absolute bottom-0 left-0 h-2.5 w-full text-ink/50" />
          </div>
        )
      })}

      <Fold open={open === null}>
        <p className={`${answer} invisible`}>{faqHolding}</p>
      </Fold>
    </div>
  )
}
