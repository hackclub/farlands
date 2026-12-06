import { useState } from 'react'
import type { FormEvent } from 'react'

import paper from '@/assets/landing/paper.webp'
import { hero } from '@/lib/landing'

import { Scribble, Tape } from './Doodles'

// A note taped onto the painting. Sign-in is not built yet, so the form only acknowledges the click.
export default function SignupCard() {
  const [asked, setAsked] = useState(false)

  function submit(event: FormEvent) {
    event.preventDefault()
    setAsked(true)
  }

  return (
    <div className="relative -rotate-2 drop-shadow-[0_10px_10px_rgb(74_36_18_/_0.4)]">
      <Tape className="-top-3 left-8 z-10 -rotate-6" />
      <Tape className="-top-2 right-6 z-10 rotate-12" />

      <div
        style={{ backgroundImage: `url(${paper})` }}
        className="bg-paper bg-[length:38rem] px-6 pt-7 pb-6 [clip-path:polygon(0_3%,5%_0,31%_2%,62%_0,96%_1.5%,100%_6%,99%_48%,100%_95%,95%_100%,61%_98%,29%_100%,3%_98.5%,0_93%,1%_50%)] sm:px-8 sm:pt-9 sm:pb-8"
      >
        <p className="marker font-block text-3xl leading-tight tracking-wide text-balance sm:text-[2.25rem] md:text-[min(2.25rem,calc((35vw-4rem)/12.6))]">{hero.tagline}</p>
        <div className="mt-3 hidden space-y-2 text-xl leading-snug text-ink/85 sm:block">
          {hero.blurb.map((line) => (
            <p key={line}>{line}</p>
          ))}
        </div>

        <form onSubmit={submit} className="mt-5 flex items-end gap-4">
          <div className="relative min-w-0 flex-1">
            <label htmlFor="signup-email" className="sr-only">
              Email
            </label>
            <input
              id="signup-email"
              type="email"
              required
              placeholder="your email"
              className="w-full bg-transparent px-1 pb-1.5 text-xl placeholder:text-ink/45 focus:outline-none"
            />
            <Scribble className="pointer-events-none absolute -bottom-1 left-0 h-2.5 w-full text-ink/60" />
          </div>

          <button
            type="submit"
            className="rotate-2 cursor-pointer bg-ember px-4 pt-1.5 pb-1 marker font-block text-2xl font-black tracking-wide text-white uppercase shadow-[1px_1px_0_var(--color-flag),2px_2px_0_var(--color-flag),3px_3px_0_var(--color-flag),4px_4px_0_var(--color-flag),5px_5px_0_var(--color-flag)] transition-transform hover:-rotate-1 active:translate-1 active:shadow-none"
          >
            Sign up
          </button>
        </form>

        <a href="#video" className="mt-3 inline-block font-block text-xl tracking-wide text-river underline decoration-wavy decoration-2 underline-offset-4">
          or watch the video first <span className="nudge-down inline-block">↓</span>
        </a>

        <p aria-live="polite" className="text-base text-flag [&:not(:empty)]:mt-3">
          {asked && 'Not open yet. Come back soon!'}
        </p>
      </div>
    </div>
  )
}
