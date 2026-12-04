import { Head } from '@inertiajs/react'

import hero from '@/assets/landing/hero.webp'
import logo from '@/assets/landing/logo.webp'
import paper from '@/assets/landing/paper.webp'
import paperEdge from '@/assets/landing/paper-edge.webp'
import BlockTitle from '@/components/landing/BlockTitle'
import CrayonDefs from '@/components/landing/CrayonDefs'
import { Arrow } from '@/components/landing/Doodles'
import Faq from '@/components/landing/Faq'
import Journey from '@/components/landing/Journey'
import Land from '@/components/landing/Land'
import Polaroid from '@/components/landing/Polaroid'
import SignupCard from '@/components/landing/SignupCard'
import Video from '@/components/landing/Video'
import { about, photos, prizes } from '@/lib/landing'

const title = 'text-6xl sm:text-7xl'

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
            <section id="video" className="mx-auto max-w-4xl scroll-mt-10">
              <Land>
                <Video />
              </Land>
            </section>

            <section id="about" className="relative mt-40 sm:mt-52">
              <div className="max-w-2xl -rotate-1">
                <BlockTitle className={title}>{about.heading}</BlockTitle>
                {about.body.map((paragraph) => (
                  <p key={paragraph} className="mt-6 text-2xl leading-relaxed text-ink/90">
                    {paragraph}
                  </p>
                ))}
                <p className="mt-8 text-2xl text-ink/90">
                  {about.signoff}
                  <span className="mt-1 block rotate-[-3deg] text-3xl font-bold text-flag">{about.signature}</span>
                </p>
              </div>

              <p className="absolute top-6 right-4 hidden w-44 rotate-6 text-xl leading-snug text-river lg:block">
                it is a long way down. keep going!
                <Arrow className="mt-1 size-20" />
              </p>

              <div className="mt-24 grid grid-cols-2 items-center gap-x-6 gap-y-12 sm:gap-x-16 sm:gap-y-16 md:px-10">
                <Land className="sm:mt-16">
                  <Polaroid {...photos[0]} />
                </Land>
                <Land delay={120} className="sm:w-4/5 sm:justify-self-end">
                  <Polaroid {...photos[1]} />
                </Land>
                <Land className="w-4/5 justify-self-center sm:w-3/5">
                  <Polaroid {...photos[2]} />
                </Land>
                <Land delay={120} className="sm:-mt-24">
                  <Polaroid {...photos[3]} />
                </Land>
              </div>
            </section>

            <section id="walk" className="mt-44 sm:mt-60">
              <BlockTitle className={`${title} rotate-1 sm:text-center`}>The walk</BlockTitle>
              <p className="mt-5 text-xl text-river sm:hidden">swipe along it →</p>
              <div className="mt-10 sm:mt-14">
                <Journey />
              </div>
            </section>

            <section id="prizes" className="mt-44 sm:mt-60">
              <BlockTitle className={`${title} -rotate-1`}>Along the way</BlockTitle>
              <p className="mt-6 max-w-2xl text-2xl text-ink/85">Things you can pick up before you get there.</p>
              <div className="mt-16 grid gap-12 sm:grid-cols-3 sm:gap-10">
                {prizes.map((prize, index) => (
                  <Land key={prize.label} delay={index * 120} className={['sm:mt-10', '', 'sm:mt-16'][index % 3]}>
                    <Polaroid {...prize} ratio="1 / 1" tilt={[-4, 2, -2][index % 3]} />
                  </Land>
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

          <section className="px-6 pb-40 text-center">
            <BlockTitle className="text-7xl sm:text-9xl">Start walking</BlockTitle>
            <a
              href="#top"
              className="mt-10 inline-block -rotate-2 bg-ember px-6 pt-2 pb-1.5 font-block text-3xl font-black tracking-wide text-white uppercase shadow-[1px_1px_0_var(--color-flag),2px_2px_0_var(--color-flag),3px_3px_0_var(--color-flag),4px_4px_0_var(--color-flag),5px_5px_0_var(--color-flag),6px_6px_0_var(--color-flag)] transition-transform hover:rotate-1 active:translate-1 active:shadow-none"
            >
              Sign up
            </a>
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
