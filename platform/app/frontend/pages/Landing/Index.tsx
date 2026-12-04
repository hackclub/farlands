import { Head } from '@inertiajs/react'

import hero from '@/assets/landing/hero.webp'
import logo from '@/assets/landing/logo.webp'
import paper from '@/assets/landing/paper.webp'
import paperEdge from '@/assets/landing/paper-edge.webp'
import BlockTitle from '@/components/landing/BlockTitle'
import CrayonDefs from '@/components/landing/CrayonDefs'
import { Arrow, Campfire, Cross, LoopArrow, Mountains, QuestionMark, Ring, Sparkle, Star, Tent, Trail } from '@/components/landing/Doodles'
import Faq from '@/components/landing/Faq'
import Journey from '@/components/landing/Journey'
import Land from '@/components/landing/Land'
import Polaroid from '@/components/landing/Polaroid'
import SignupCard from '@/components/landing/SignupCard'
import Video from '@/components/landing/Video'
import { about, photos } from '@/lib/landing'

const title = 'text-6xl sm:text-7xl'

// Rings one phrase in crayon, the way you would circle the important bit of a note.
function Circled({ text, phrase }: { text: string; phrase: string }) {
  const at = text.indexOf(phrase)
  if (at < 0) return <>{text}</>

  return (
    <>
      {text.slice(0, at)}
      <span className="relative inline-block whitespace-nowrap">
        {phrase}
        <Ring className="pointer-events-none absolute -inset-x-3 -inset-y-1 h-[calc(100%+0.5rem)] w-[calc(100%+1.5rem)] text-ember" />
      </span>
      {text.slice(at + phrase.length)}
    </>
  )
}

export default function Index() {
  return (
    <>
      <Head title="Farlands" />
      <CrayonDefs />

      <main id="top" className="relative overflow-x-clip">
        {/* The painting is 16:9. Wide screens show all of it; tall screens crop to the river. */}
        <section className="relative h-[max(100svh,56.25vw)] min-h-[46rem] overflow-hidden md:min-h-0">
          <img
            src={hero}
            alt=""
            fetchPriority="high"
            className="absolute inset-0 size-full object-cover object-[57%_50%] md:object-center"
          />

          <div className="relative flex flex-col items-center px-5 pt-[4svh] md:items-start md:px-[1.5vw] md:pt-[1vw]">
            <h1 className="bob w-full max-w-md md:w-[37vw] md:max-w-none">
              <img src={logo} alt="Farlands, a Hack Club program" className="w-full" />
            </h1>

            <div className="mt-1 w-full max-w-md md:mt-[0.4vw] md:ml-[2vw] md:w-[min(33rem,35vw)] md:max-w-none">
              <SignupCard />
            </div>
          </div>
        </section>

        {/* Torn paper edge, sitting on the bottom of the hero. */}
        <img
          src={paperEdge}
          alt=""
          className="pointer-events-none absolute top-[max(100svh,56.25vw,46rem)] left-1/2 z-10 w-[max(100%,56rem)] max-w-none -translate-x-1/2 -translate-y-[calc(100%-1px)] md:top-[max(100svh,56.25vw)]"
        />

        <div className="bg-[length:clamp(30rem,50vw,64rem)]" style={{ backgroundImage: `url(${paper})` }}>
          <div className="mx-auto max-w-6xl px-6 pt-20 pb-32 sm:pt-28">
            <section id="video" className="relative mx-auto max-w-4xl scroll-mt-10">
              <p className="absolute -top-16 right-0 z-10 flex rotate-3 items-start gap-1 text-xl text-river sm:-top-20 sm:right-6 sm:text-2xl lg:-right-20">
                <LoopArrow className="mt-3 size-16 -scale-x-100 sm:size-24" />
                watch this first!
              </p>
              <Sparkle className="absolute -top-10 -left-8 hidden size-14 -rotate-12 text-ember sm:block" />
              <Land>
                <Video />
              </Land>
              <Star className="absolute -right-14 -bottom-10 hidden size-16 rotate-12 text-moss lg:block" />
            </section>

            <section id="about" className="relative mt-40 sm:mt-52">
              <div className="max-w-2xl -rotate-1">
                <BlockTitle className={title}>{about.heading}</BlockTitle>
                {about.body.map((paragraph) => (
                  <p key={paragraph} className="mt-6 text-2xl leading-relaxed text-ink/90">
                    <Circled text={paragraph} phrase="100 hours" />
                  </p>
                ))}
                <p className="mt-8 text-2xl text-ink/90">
                  {about.signoff}
                  <span className="mt-2 block rotate-[-2deg] text-2xl leading-snug font-bold text-balance text-flag sm:text-3xl">
                    {about.signature}
                    <Star className="ml-2 inline-block size-9 -translate-y-1 rotate-12 text-ember" />
                  </span>
                </p>
              </div>

              <div className="absolute top-10 right-0 hidden w-72 rotate-3 text-ink/60 lg:block">
                <Mountains className="w-full" />
                <p className="-mt-1 -rotate-6 text-center text-xl text-river">basecamp is up here somewhere</p>
              </div>

              <p className="mt-20 flex -rotate-2 items-start justify-center gap-2 text-2xl text-river sm:mt-24 sm:justify-end sm:pr-[18%] sm:text-3xl">
                <Arrow className="mt-4 size-16 shrink-0 sm:size-24" />
                {about.photosNote}
              </p>

              <div className="relative mt-6 grid grid-cols-2 items-center gap-x-6 gap-y-12 sm:gap-x-16 sm:gap-y-16 md:px-10">
                <Sparkle className="absolute -top-6 left-0 hidden size-12 -scale-x-100 text-ember md:block" />
                <Land className="sm:mt-16">
                  <Polaroid {...photos[0]} caption={false} />
                </Land>
                <Land delay={120} className="sm:w-4/5 sm:justify-self-end">
                  <Polaroid {...photos[1]} caption={false} />
                </Land>
                <Land className="w-4/5 justify-self-center sm:w-3/5">
                  <Polaroid {...photos[2]} caption={false} />
                </Land>
                <Land delay={120} className="sm:-mt-24">
                  <Polaroid {...photos[3]} caption={false} />
                </Land>
                <Star className="absolute -bottom-10 left-[44%] hidden size-14 -rotate-12 text-river sm:block" />
              </div>
            </section>

            <div className="relative mx-auto mt-20 h-40 max-w-xl sm:mt-28 sm:h-56">
              <Trail className="size-full text-ink/55" />
              <p className="absolute bottom-0 left-2 w-40 -rotate-3 text-xl leading-snug text-river sm:top-1/2 sm:-right-16 sm:bottom-auto sm:left-auto sm:w-44 sm:rotate-6">
                it is a long way. keep going!
              </p>
            </div>

            <section id="walk" className="relative mt-16 sm:mt-20">
              <BlockTitle className={`${title} rotate-1 sm:text-center`}>The walk</BlockTitle>
              <p className="mt-5 text-xl text-river sm:hidden">swipe along it →</p>
              <p className="absolute top-2 left-0 hidden -rotate-6 text-2xl text-river lg:block">
                you are here
                <Arrow className="ml-10 size-20 -scale-x-100" />
              </p>
              <div className="mt-10 sm:mt-14">
                <Journey />
              </div>
            </section>

            <div className="relative mx-auto mt-16 h-40 max-w-xl sm:mt-24 sm:h-56">
              <Trail flip className="size-full text-ink/55" />
              <Campfire className="absolute top-2 right-4 size-16 rotate-6 text-ember sm:size-20" />
            </div>

            <section id="faq" className="relative mx-auto mt-16 max-w-3xl sm:mt-20">
              <BlockTitle className={`${title} rotate-1`}>Questions</BlockTitle>
              <QuestionMark className="absolute -top-8 right-2 h-28 rotate-12 text-river sm:right-10 sm:h-36" />
              <div className="mt-8">
                <Faq />
              </div>
            </section>
          </div>

          <section className="relative px-6 pt-10 pb-40 text-center">
            <div className="relative mx-auto mb-10 h-36 max-w-md sm:h-44">
              <Trail className="size-full text-ink/55" />
              <Cross className="absolute -right-2 -bottom-6 size-12 text-flag" />
            </div>
            <BlockTitle className="text-7xl sm:text-9xl">Start walking</BlockTitle>
            <div className="relative mx-auto mt-10 w-fit">
              <a
                href="#top"
                className="inline-block -rotate-2 bg-ember px-6 pt-2 pb-1.5 font-block text-3xl font-black tracking-wide text-white uppercase shadow-[1px_1px_0_var(--color-flag),2px_2px_0_var(--color-flag),3px_3px_0_var(--color-flag),4px_4px_0_var(--color-flag),5px_5px_0_var(--color-flag),6px_6px_0_var(--color-flag)] transition-transform hover:rotate-1 active:translate-1 active:shadow-none"
              >
                Sign up
              </a>
              <Sparkle className="absolute -top-8 -right-12 size-12 rotate-45 text-river" />
            </div>
            <Tent className="mx-auto mt-24 w-28 -rotate-3 text-ink/60" />
          </section>

          <footer className="px-6 pb-14 text-center text-xl text-ink/70">
            Farlands is a{' '}
            <a href="https://hackclub.com" className="font-bold text-flag underline decoration-wavy decoration-2 underline-offset-4">
              Hack Club
            </a>{' '}
            program.
          </footer>
        </div>
      </main>
    </>
  )
}
