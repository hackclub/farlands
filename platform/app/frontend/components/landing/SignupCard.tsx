import { useState } from 'react'
import type { FormEvent } from 'react'

import paper from '@/assets/landing/paper.webp'
import { hero } from '@/lib/landing'

import { Scribble, Tape } from './Doodles'

// A note taped onto the painting. Sign-in is not built yet, so the form only acknowledges the click.
// Everything in it is sized in em, so the page can scale the whole note by setting its font size.
export default function SignupCard() {
  const [asked, setAsked] = useState(false)

  function submit(event: FormEvent) {
    event.preventDefault()
    setAsked(true)
  }

  return (
    <div className="relative -rotate-2 drop-shadow-[0_0.6em_0.6em_rgb(74_36_18_/_0.4)]">
      <Tape className="-top-[0.75em] left-[2em] z-10 h-[1.75em]! w-[6em]! -rotate-6" />
      <Tape className="-top-[0.5em] right-[1.5em] z-10 h-[1.75em]! w-[6em]! rotate-12" />

      <div
        style={{ backgroundImage: `url(${paper})` }}
        className="bg-paper bg-[length:38em] px-[1.5em] pt-[1.75em] pb-[1.5em] [clip-path:polygon(0_3%,5%_0,31%_2%,62%_0,96%_1.5%,100%_6%,99%_48%,100%_95%,95%_100%,61%_98%,29%_100%,3%_98.5%,0_93%,1%_50%)] sm:px-[2em] sm:pt-[2.25em] sm:pb-[2em]"
      >
        <p className="marker font-block text-[1.875em] leading-tight tracking-wide text-balance sm:text-[2em] md:text-[1.75em] md:text-wrap">
          {hero.tagline.map((line, i) => (
            <span key={line} className="md:block md:whitespace-nowrap">
              {i > 0 && ' '}
              {line}
            </span>
          ))}
        </p>
        <p className="mt-[0.6em] hidden text-[1.25em] leading-snug text-ink/85 sm:block">{hero.blurb}</p>

        <form onSubmit={submit} className="mt-[1.25em] flex items-end gap-[1em]">
          <div className="relative min-w-0 flex-1">
            <label htmlFor="signup-email" className="sr-only">
              Email
            </label>
            <input
              id="signup-email"
              type="email"
              required
              placeholder="your email"
              className="w-full bg-transparent px-[0.2em] pb-[0.3em] text-[1.25em] placeholder:text-ink/45 focus:outline-none"
            />
            <Scribble className="pointer-events-none absolute -bottom-[0.25em] left-0 h-[0.625em] w-full text-ink/60" />
          </div>

          <button
            type="submit"
            className="rotate-2 cursor-pointer bg-ember px-[0.67em] pt-[0.25em] pb-[0.17em] marker font-block text-[1.5em] font-black tracking-wide text-white uppercase shadow-[1px_1px_0_var(--color-flag),2px_2px_0_var(--color-flag),3px_3px_0_var(--color-flag),4px_4px_0_var(--color-flag),5px_5px_0_var(--color-flag)] transition-transform hover:-rotate-1 active:translate-1 active:shadow-none"
          >
            Sign up
          </button>
        </form>

        <a href="#video" className="mt-[0.6em] inline-block font-block text-[1.25em] tracking-wide text-river underline decoration-wavy decoration-2 underline-offset-4">
          or watch the video first <span className="nudge-down inline-block">↓</span>
        </a>

        <p aria-live="polite" className="text-[1em] text-flag [&:not(:empty)]:mt-[0.75em]">
          {asked && 'Not open yet. Come back soon!'}
        </p>
      </div>
    </div>
  )
}
