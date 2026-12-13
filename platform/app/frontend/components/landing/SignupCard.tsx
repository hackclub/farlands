import paper from '@/assets/landing/paper.webp'
import { hero } from '@/lib/landing'

import { Tape } from './Doodles'
import SignupForm from './SignupForm'

// A note taped onto the painting.
// Everything in it is sized in em, so the page can scale the whole note by setting its font size.
export default function SignupCard() {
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

        <SignupForm id="signup-email" className="mt-[1.25em]" />

        <a href="#video" className="mt-[0.6em] inline-block font-block text-[1.25em] tracking-wide text-river underline decoration-wavy decoration-2 underline-offset-4">
          or watch the video first <span className="nudge-down inline-block">↓</span>
        </a>
      </div>
    </div>
  )
}
