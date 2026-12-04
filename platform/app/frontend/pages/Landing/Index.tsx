import { Head } from '@inertiajs/react'

import hero from '@/assets/landing/hero.webp'
import logo from '@/assets/landing/logo.webp'
import paper from '@/assets/landing/paper.webp'
import paperEdge from '@/assets/landing/paper-edge.webp'
import BlockTitle from '@/components/landing/BlockTitle'
import CrayonDefs from '@/components/landing/CrayonDefs'
import { Arrow } from '@/components/landing/Doodles'
import Faq from '@/components/landing/Faq'
import Polaroid from '@/components/landing/Polaroid'
import SignupCard from '@/components/landing/SignupCard'
import Trail from '@/components/landing/Trail'
import { about, photos, prizes } from '@/lib/landing'

const title = 'text-6xl sm:text-7xl'

export default function Index() {
  return (
    <>
      <Head title="Farlands" />
      <CrayonDefs />

      <main className="relative overflow-x-clip">
        {/* The painting is 16:9. Wide screens show all of it; tall screens crop to the river. */}
        <section className="relative h-[max(100svh,56.25vw)] min-h-[46rem] overflow-hidden md:min-h-0">
          <img
            src={hero}
            alt=""
            fetchPriority="high"
            className="absolute inset-0 size-full object-cover object-[57%_50%] md:object-center"
          />

          <div className="relative flex flex-col items-center px-5 pt-[4svh] md:items-start md:px-[1.5vw] md:pt-[1vw]">
            <h1 className="w-full max-w-md md:w-[40vw] md:max-w-none">
              <img src={logo} alt="Farlands, a Hack Club program" className="w-full" />
            </h1>

            <div className="mt-1 w-full max-w-md md:mt-[1.5vw] md:ml-[2.5vw] md:w-[min(33rem,35vw)] md:max-w-none">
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
            <section id="about" className="relative">
              <div className="max-w-2xl -rotate-1">
                <BlockTitle className={title}>{about.heading}</BlockTitle>
                {about.body.map((paragraph) => (
                  <p key={paragraph} className="mt-6 text-2xl leading-relaxed text-ink/90">
                    {paragraph}
                  </p>
                ))}
              </div>

              <p className="absolute top-6 right-4 hidden w-44 rotate-6 text-xl leading-snug text-river lg:block">
                it is a long way down. keep going!
                <Arrow className="mt-1 size-20" />
              </p>

              <div className="mt-24 grid grid-cols-2 items-center gap-x-6 gap-y-12 sm:gap-x-16 sm:gap-y-16 md:px-10">
                <Polaroid {...photos[0]} className="sm:mt-16" />
                <Polaroid {...photos[1]} className="sm:w-4/5 sm:justify-self-end" />
                <Polaroid {...photos[2]} className="w-4/5 justify-self-center sm:w-3/5" />
                <Polaroid {...photos[3]} className="sm:-mt-24" />
              </div>
            </section>

            <section id="trail" className="mt-44 sm:mt-60">
              <BlockTitle className={`${title} rotate-1 md:text-center`}>The walk</BlockTitle>
              <div className="mt-14">
                <Trail />
              </div>
            </section>

            <section id="prizes" className="mt-44 sm:mt-60">
              <BlockTitle className={`${title} -rotate-1`}>Along the way</BlockTitle>
              <p className="mt-6 max-w-2xl text-2xl text-ink/85">Things you can pick up before you get there.</p>
              <div className="mt-16 grid gap-12 sm:grid-cols-3 sm:gap-10">
                {prizes.map((prize, index) => (
                  <Polaroid
                    key={prize.label}
                    {...prize}
                    ratio="1 / 1"
                    tilt={[-4, 2, -2][index % 3]}
                    className={['sm:mt-10', '', 'sm:mt-16'][index % 3]}
                  />
                ))}
              </div>
            </section>

            <section id="faq" className="mx-auto mt-44 max-w-3xl sm:mt-60">
              <BlockTitle className={`${title} rotate-1`}>Questions</BlockTitle>
              <div className="mt-8">
                <Faq />
              </div>
            </section>
          </div>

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
