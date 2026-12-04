import { Head } from '@inertiajs/react'

import heroArt from '@/assets/landing/hero.webp'
import logo from '@/assets/landing/logo.webp'
import paper from '@/assets/landing/paper.webp'
import paperEdge from '@/assets/landing/paper-edge.webp'
import Faq from '@/components/landing/Faq'
import Journey from '@/components/landing/Journey'
import Print from '@/components/landing/Print'
import SpeechBubble from '@/components/landing/SpeechBubble'
import Video from '@/components/landing/Video'
import WalkCounter from '@/components/landing/WalkCounter'
import { FAR_LANDS, letter, photos, prizes } from '@/lib/landing'

const heading = 'font-block text-6xl leading-[0.9] uppercase sm:text-7xl'

export default function Index() {
  return (
    <>
      <Head title="Farlands" />
      <WalkCounter />

      <main id="top" className="relative overflow-x-clip">
        <section className="hero relative overflow-hidden">
          <img
            src={heroArt}
            alt=""
            fetchPriority="high"
            className="hero-art absolute inset-0 size-full object-cover"
          />

          <div className="hero-inner relative">
            <h1 className="hero-logo">
              <img src={logo} alt="Farlands, a Hack Club program" className="w-full" />
            </h1>
            <SpeechBubble />
          </div>
        </section>

        {/* Torn paper edge, sitting on the bottom of the hero. */}
        <img
          src={paperEdge}
          alt=""
          className="pointer-events-none absolute left-1/2 z-10 w-[max(100%,56rem)] max-w-none -translate-x-1/2 -translate-y-[calc(100%-1px)] [top:max(100svh,56.25vw,44rem)] [@media(min-width:1024px)_and_(min-aspect-ratio:4/3)]:[top:max(100svh,56.25vw)]"
        />

        <div className="bg-[length:clamp(30rem,50vw,64rem)]" style={{ backgroundImage: `url(${paper})` }}>
          <div className="mx-auto flex max-w-5xl flex-col gap-36 px-6 pt-20 pb-40 sm:gap-48 sm:pt-28">
            <section id="video">
              <Video />
            </section>

            <section className="grid gap-16 lg:grid-cols-[5fr_6fr] lg:items-center lg:gap-10">
              <div className="handwritten max-w-[30rem] text-2xl leading-relaxed">
                <p>{letter.greeting}</p>
                {letter.body.map((paragraph) => (
                  <p key={paragraph} className="mt-5">
                    {paragraph}
                  </p>
                ))}
                <p className="mt-8">{letter.signoff}</p>
                <p className="-rotate-2 text-3xl font-bold text-flag">{letter.signature}</p>
              </div>

              <div className="grid grid-cols-2 items-center gap-4 sm:gap-6">
                <Print {...photos[0]} className="translate-y-6" />
                <Print {...photos[1]} />
                <Print {...photos[2]} className="ml-auto w-4/5" />
                <Print {...photos[3]} className="-translate-y-4" />
              </div>
            </section>

            <section id="walk">
              <h2 className={heading}>The walk</h2>
              <p className="mt-3 text-lg text-ink/60 sm:hidden">Swipe to walk along it.</p>
              <div className="mt-8">
                <Journey />
              </div>
            </section>

            {prizes.length > 0 && (
              <section id="prizes">
                <h2 className={heading}>Along the way</h2>
                <div className="mt-10 grid grid-cols-2 gap-6 sm:grid-cols-3">
                  {prizes.map((prize, index) => (
                    <Print key={prize.label} {...prize} ratio="1 / 1" tilt={[-3, 2, -1][index % 3]} />
                  ))}
                </div>
              </section>
            )}

            <section id="faq" className="grid gap-8 lg:grid-cols-[1fr_2fr] lg:gap-10">
              <h2 className={heading}>Questions</h2>
              <Faq />
            </section>

            <section className="text-center">
              <p className="font-block text-[clamp(3.5rem,13vw,10rem)] leading-none text-ember tabular-nums">
                {FAR_LANDS.toLocaleString('en-US')}
              </p>
              <p className="mx-auto mt-4 max-w-md text-xl">
                blocks. That is how far the Far Lands are from spawn. For you, it is 100 hours.
              </p>
              <a
                href="#top"
                className="mt-8 inline-block rounded-2xl bg-ember px-8 py-4 font-block text-4xl leading-none text-white uppercase shadow-[0_6px_0_var(--color-flag)] transition-transform hover:-translate-y-0.5 active:translate-y-1.5 active:shadow-none"
              >
                Start walking
              </a>
            </section>
          </div>

          <footer className="px-6 pb-24 text-center text-lg text-ink/65">
            Farlands is a{' '}
            <a href="https://hackclub.com" className="font-semibold text-ink underline decoration-2 underline-offset-4">
              Hack Club
            </a>{' '}
            program.
          </footer>
        </div>
      </main>
    </>
  )
}
