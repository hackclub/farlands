import { Head } from '@inertiajs/react'

import hero from '@/assets/landing/hero.webp'
import logo from '@/assets/landing/logo.webp'
import paper from '@/assets/landing/paper.webp'
import paperEdge from '@/assets/landing/paper-edge.webp'
import Faq from '@/components/landing/Faq'
import Polaroid from '@/components/landing/Polaroid'
import SignupCard from '@/components/landing/SignupCard'
import Trail from '@/components/landing/Trail'
import { about, photos, prizes } from '@/lib/landing'

const heading = 'text-4xl font-extrabold tracking-tight sm:text-5xl'

export default function Index() {
  return (
    <>
      <Head title="Farlands" />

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

            <div className="-mt-2 w-full max-w-md md:mt-[1vw] md:ml-[2vw] md:w-[min(34rem,36vw)] md:max-w-none">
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
          <div className="mx-auto max-w-6xl space-y-40 px-6 pt-24 pb-40 sm:space-y-56 sm:pt-32">
            <section id="about">
              <div className="max-w-2xl">
                <h2 className={heading}>{about.heading}</h2>
                {about.body.map((paragraph) => (
                  <p key={paragraph} className="mt-5 text-xl leading-relaxed text-ink/85">
                    {paragraph}
                  </p>
                ))}
              </div>

              <div className="mt-20 grid grid-cols-2 items-center gap-x-6 gap-y-10 sm:gap-x-16 sm:gap-y-16 md:px-10">
                <Polaroid {...photos[0]} className="sm:mt-16" />
                <Polaroid {...photos[1]} className="sm:w-4/5 sm:justify-self-end" />
                <Polaroid {...photos[2]} className="w-4/5 justify-self-center sm:w-3/5" />
                <Polaroid {...photos[3]} className="sm:-mt-24" />
              </div>
            </section>

            <section id="trail">
              <h2 className={heading}>The walk</h2>
              <div className="mt-12">
                <Trail />
              </div>
            </section>

            <section className="text-center">
              <p className="text-[clamp(7rem,28vw,20rem)] leading-none font-extrabold tracking-tighter text-ember [text-shadow:0.04em_0.04em_0_var(--color-flag)]">
                100
              </p>
              <p className="mt-4 text-2xl font-bold">hours. That is the whole walk.</p>
            </section>

            <section id="prizes">
              <h2 className={heading}>Along the way</h2>
              <p className="mt-5 max-w-2xl text-xl text-ink/85">Prizes to come.</p>
              <div className="mt-14 grid gap-10 sm:grid-cols-3">
                {prizes.map((prize, index) => (
                  <Polaroid key={prize.label} {...prize} ratio="1 / 1" tilt={[-3, 2, -2][index % 3]} />
                ))}
              </div>
            </section>

            <section id="faq" className="mx-auto max-w-3xl">
              <h2 className={heading}>Questions</h2>
              <div className="mt-10">
                <Faq />
              </div>
            </section>
          </div>

          <footer className="px-6 pb-12 text-center text-ink/70">
            Farlands is a{' '}
            <a href="https://hackclub.com" className="font-bold underline decoration-2 underline-offset-4 hover:text-flag">
              Hack Club
            </a>{' '}
            program.
          </footer>
        </div>
      </main>
    </>
  )
}
