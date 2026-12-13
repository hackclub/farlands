import { useState } from 'react'
import type { FormEvent } from 'react'

import { Scribble } from './Doodles'

// The email field and Sign up button, on the hero card and again at the foot of the page. Sign-in
// is not built yet, so it only acknowledges the click. Sized in em, so it takes its scale from the
// font size around it.
export default function SignupForm({ id, className = '' }: { id: string; className?: string }) {
  const [asked, setAsked] = useState(false)

  function submit(event: FormEvent) {
    event.preventDefault()
    setAsked(true)
  }

  return (
    <div className={className}>
      <form onSubmit={submit} className="flex items-end gap-[1em]">
        <div className="relative min-w-0 flex-1">
          <label htmlFor={id} className="sr-only">
            Email
          </label>
          <input
            id={id}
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

      <p aria-live="polite" className="text-[1em] text-flag [&:not(:empty)]:mt-[0.75em]">
        {asked && 'Not open yet. Come back soon!'}
      </p>
    </div>
  )
}
