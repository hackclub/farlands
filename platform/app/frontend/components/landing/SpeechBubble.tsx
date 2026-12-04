import { useState } from 'react'
import type { FormEvent } from 'react'

import { hero } from '@/lib/landing'

// What the waving character is saying. Sign-in is not built yet, so the form only acknowledges the click.
export default function SpeechBubble() {
  const [asked, setAsked] = useState(false)

  function submit(event: FormEvent) {
    event.preventDefault()
    setAsked(true)
  }

  return (
    <div className="hero-bubble relative rounded-[1.75rem] bg-cream p-5 shadow-[0_8px_0_rgb(74_36_18_/_0.18)] sm:p-6">
      <p className="text-xl leading-snug font-semibold sm:text-2xl">{hero.hello}</p>

      <form onSubmit={submit} className="mt-4 flex gap-2">
        <label htmlFor="signup-email" className="sr-only">
          Email
        </label>
        <input
          id="signup-email"
          type="email"
          required
          placeholder="you@example.com"
          className="min-w-0 flex-1 rounded-xl bg-paper/70 px-4 py-2.5 text-lg placeholder:text-ink/40 focus:outline-3 focus:outline-ember"
        />
        <button
          type="submit"
          className="rounded-xl bg-ember px-5 py-2.5 font-block text-2xl leading-none text-white uppercase shadow-[0_4px_0_var(--color-flag)] transition-transform hover:-translate-y-0.5 active:translate-y-1 active:shadow-none"
        >
          Sign up
        </button>
      </form>

      <p className={`mt-3 text-base text-ink/65 ${asked ? '' : 'hidden sm:block'}`} aria-live="polite">
        {asked ? 'Sign-ups are not open yet. Soon!' : hero.who}
      </p>

      <svg aria-hidden="true" viewBox="0 0 60 44" className="hero-tail absolute h-11 w-15 fill-cream">
        <path d="M4 0 C 12 20, 30 36, 58 42 C 40 30, 34 14, 34 0 Z" />
      </svg>
    </div>
  )
}
