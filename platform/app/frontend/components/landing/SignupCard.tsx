import { useState } from 'react'
import type { FormEvent } from 'react'

import paper from '@/assets/landing/paper.webp'
import { hero } from '@/lib/landing'

// Sign-in is not built yet, so the form only acknowledges the click.
export default function SignupCard() {
  const [asked, setAsked] = useState(false)

  function submit(event: FormEvent) {
    event.preventDefault()
    setAsked(true)
  }

  return (
    <div
      style={{ backgroundImage: `url(${paper})` }}
      className="-rotate-1 border-4 border-ink bg-paper bg-[length:40rem] p-5 shadow-[6px_6px_0_rgb(74_36_18_/_0.35)] sm:p-6"
    >
      <p className="text-2xl leading-tight font-extrabold text-balance sm:text-3xl">{hero.tagline}</p>
      <p className="mt-2 hidden text-base text-ink/80 sm:block">{hero.blurb}</p>

      <form onSubmit={submit} className="mt-4 flex gap-2">
        <label htmlFor="signup-email" className="sr-only">
          Email
        </label>
        <input
          id="signup-email"
          type="email"
          required
          placeholder="you@farlands.com"
          className="min-w-0 flex-1 border-2 border-ink bg-white/70 px-3 py-2 placeholder:text-ink/40 focus:outline-2 focus:outline-offset-2 focus:outline-river"
        />
        <button
          type="submit"
          className="border-2 border-ink bg-ember px-4 py-2 font-extrabold tracking-wide text-white uppercase shadow-[3px_3px_0_var(--color-ink)] transition-transform active:translate-0.5 active:shadow-none"
        >
          Sign up
        </button>
      </form>

      <p aria-live="polite" className="text-sm text-ink/70 [&:not(:empty)]:mt-2">
        {asked && 'Sign-ups are not open yet. Check back soon.'}
      </p>
    </div>
  )
}
