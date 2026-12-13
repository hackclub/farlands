import { Head } from '@inertiajs/react'

import hero from '@/assets/landing/hero.webp'
import logo from '@/assets/landing/logo.webp'
import paper from '@/assets/landing/paper.webp'
import paperEdge from '@/assets/landing/paper-edge.webp'
import BlockTitle from '@/components/landing/BlockTitle'
import CrayonDefs from '@/components/landing/CrayonDefs'
import {
  Arrow,
  Backpack,
  Boot,
  Campfire,
  Compass,
  Cross,
  Lantern,
  Log,
  Marshmallow,
  Mountains,
  Pickaxe,
  PineTree,
  QuestionMark,
  Ring,
  Signpost,
  Sparkle,
  Star,
  Tent,
  TrailMap,
} from '@/components/landing/Doodles'
import Faq from '@/components/landing/Faq'
import Footer from '@/components/landing/Footer'
import Journey from '@/components/landing/Journey'
import Photo from '@/components/landing/Photo'
import Route, { Trace, Waypoint } from '@/components/landing/Route'
import SignupCard from '@/components/landing/SignupCard'
import Video from '@/components/landing/Video'
import { about, photos } from '@/lib/landing'

const title = 'text-6xl sm:text-7xl'

// Wide screens have room for one trail all the way down the page; these mark its way.
const wide = 'hidden xl:block'

// Narrower screens keep the trail to the gaps between sections: one bending stretch across each.
const BEND = [
  [7.5, 6],
  [30, 29],
  [50, 50],
  [75, 66],
  [93, 94],
]

// One loop on the way to the walk, wandering right round the pine tree: in underneath, up the far
// side, back over the top and out across its own path. Offsets are from the middle of the tree.
const LOOP = [
  [-152, 58],
  [-40, 90],
  [60, 94],
  [112, 56],
  [154, -10],
  [166, -74],
  [140, -106],
  [60, -122],
  [-20, -82],
  [-62, -10],
  [-104, 42],
  [-196, 112],
]

// Beside the questions the trail writes one of its own: it comes round from the left, then goes
// over the top and down the stem, pressing harder, through the dot, and carries on.
const ASK = [
  [-180, -50],
  [-236, 20],
  [-226, 110],
  [-200, 132],
  [-180, 80, 1],
  [-160, 26, 1],
  [-112, 0, 1],
  [-62, 20, 1],
  [-42, 68, 1],
  [-60, 116, 1],
  [-96, 148, 1],
  [-104, 188, 1],
  [-104, 236, 1],
  [-104, 276, 2],
  [-86, 334],
]

// `end` places the last point by class instead, for a stretch that has somewhere exact to finish.
function Stretch({ flip = false, end }: { flip?: boolean; end?: string }) {
  return BEND.map(([x, y], index) => {
    const last = end && index === BEND.length - 1
    return <Waypoint key={index} start={index === 0} className={`xl:hidden ${last ? end : ''}`} style={last ? undefined : { left: `${flip ? 100 - x : x}%`, top: `${y}%` }} />
  })
}

// Rings one phrase in crayon, the way you would circle the important bit of a note.
function Circled({ text, phrase }: { text: string; phrase: string }) {
  const at = text.indexOf(phrase)
  if (at < 0) return <>{text}</>

  return (
    <>
      {text.slice(0, at)}
      <span className="relative inline-block whitespace-nowrap">
        {phrase}
        <Ring className="pointer-events-none absolute -inset-x-6 -inset-y-2 h-[calc(100%+1rem)] w-[calc(100%+3rem)] text-ember" />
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

          {/* The logo is the centrepiece and the card sits under it. On wide screens the two share the
              height above the torn edge (about 3vw of it at the bottom), with even space around them. */}
          <div className="relative flex flex-col items-center px-5 pt-[4svh] md:h-[calc(100%-3vw)] md:items-start md:justify-evenly md:px-[1.5vw] md:pt-0">
            <h1 className="w-full max-w-md md:w-[34vw] md:max-w-none">
              <img src={logo} alt="Farlands, a Hack Club program" className="w-full" />
            </h1>

            {/* On wide screens the card scales with the page (it's sized in em, from this font size),
                as wide as the logo and starting under the L of LANDS (a tenth of the way in). The padding
                on top is room for its tape; the margin below lifts it a little off the torn edge. */}
            <div className="mt-10 w-full max-w-sm md:mt-0 md:mb-[1.5vw] md:ml-[3.5vw] md:w-[34em] md:max-w-none md:pt-[0.8em] md:text-[1vw]">
              <SignupCard />
            </div>
          </div>
        </section>

        {/* Torn paper edge, sitting on the bottom of the hero: two lengths of it end to end, the
            second mirrored so the tear runs on through the join without a step. */}
        <div
          aria-hidden
          className="pointer-events-none absolute top-[max(100svh,56.25vw,46rem)] left-1/2 z-10 flex w-[max(100%,56rem)] -translate-x-1/2 -translate-y-[calc(100%-1px)] md:top-[max(100svh,56.25vw)]"
          style={{ filter: 'url(#hard-edge)' }}
        >
          <img src={paperEdge} alt="" className="w-1/2 max-w-none" />
          <img src={paperEdge} alt="" className="w-1/2 max-w-none -scale-x-100" />
        </div>

        <div className="relative isolate bg-[length:clamp(30rem,50vw,64rem)]" style={{ backgroundImage: `url(${paper})` }}>
          <Route className="text-ink/55" />

          <div className="mx-auto max-w-6xl px-6 pt-20 pb-32 sm:pt-28">
            <section id="video" className="relative mx-auto max-w-4xl scroll-mt-10">
              <Sparkle className="absolute -top-10 -left-8 hidden size-14 -rotate-12 text-ember sm:block" />
              <Compass className="absolute top-[42%] -left-44 hidden size-24 -rotate-12 text-river xl:block" />
              <Video />
              <Waypoint start className={`top-[100.5%] left-[44%] ${wide}`} />
              <Star className="absolute top-[14%] -right-36 hidden size-16 rotate-12 text-moss xl:block" />
              <PineTree className="absolute right-[6%] -bottom-36 hidden size-24 rotate-6 text-moss sm:block" />
            </section>

            <section id="about" className="relative mt-40 sm:mt-52">
              <div className="max-w-2xl -rotate-1">
                <BlockTitle className={title}>{about.heading}</BlockTitle>
                {about.body.map((paragraph) => (
                  <p key={paragraph} className="mt-6 text-[1.75rem] leading-relaxed text-ink/90">
                    <Circled text={paragraph} phrase="building things" />
                  </p>
                ))}
                <p className="mt-8 text-[1.75rem] text-ink/90">
                  {about.signoff}
                  <span className="mt-2 block rotate-[-2deg] font-block text-3xl leading-snug tracking-wide text-balance text-flag sm:text-4xl">
                    {about.signature}
                    <Star className="ml-2 inline-block size-9 -translate-y-1 rotate-12 text-ember" />
                  </span>
                </p>
              </div>

              <Waypoint className={`top-6 left-[66%] ${wide}`} />
              <Waypoint className={`top-[11rem] left-[69%] ${wide}`} />
              <Waypoint className={`top-[20rem] left-[80%] ${wide}`} />
              <Waypoint className={`top-[30rem] left-[86%] ${wide}`} />

              <Mountains className="absolute top-24 right-4 hidden w-64 rotate-3 text-ink/60 lg:block" />
              <Tent className="absolute top-[17.5rem] right-4 hidden w-24 -rotate-3 text-flag lg:block" />
              <Backpack className="absolute top-[24rem] right-72 hidden w-24 -rotate-12 text-ember lg:block" />
              <Boot className="absolute top-[31rem] left-[38%] hidden size-20 rotate-6 text-ink/60 lg:block" />

              <p className="mt-28 flex -rotate-2 items-start justify-center gap-3 font-block text-3xl tracking-wide text-river sm:mt-36 sm:justify-end sm:gap-5 sm:pr-[18%] sm:text-4xl">
                <Arrow className="mt-2 h-24 shrink-0 sm:h-32" />
                {about.photosNote}
              </p>

              <div className="relative mt-3 grid grid-cols-2 items-center gap-x-6 gap-y-12 sm:mt-0 sm:gap-x-16 sm:gap-y-16 md:px-10">
                <Sparkle className="absolute -top-10 left-0 hidden size-12 -scale-x-100 text-ember md:block" />
                <Waypoint className={`-top-20 left-[92%] ${wide}`} />
                <Waypoint className={`top-[48%] left-1/2 ${wide}`} />
                <Waypoint className={`top-[104%] left-[28%] ${wide}`} />
                <Photo {...photos[0]} className="sm:mt-16" />
                <Photo {...photos[1]} className="sm:w-4/5 sm:justify-self-end" />
                <Photo {...photos[2]} className="w-4/5 justify-self-center sm:w-3/5" />
                <Photo {...photos[3]} className="sm:-mt-24" />
                <Star className="absolute -bottom-10 left-[44%] hidden size-14 -rotate-12 text-river sm:block" />
                <Lantern className="absolute top-[40%] -right-28 hidden size-20 rotate-12 text-flag xl:block" />
                <Signpost className="absolute -bottom-32 left-[4%] hidden size-24 -rotate-6 text-moss lg:block" />
              </div>
            </section>

            <div className="relative mx-auto mt-20 h-40 max-w-xl sm:mt-28 sm:h-56">
              {/* Narrower screens get a small turn of the same loop round the tree. */}
              <Waypoint start className="top-[6%] left-[7.5%] xl:hidden" />
              <Waypoint className="top-[30%] left-[28%] xl:hidden" />
              <Trace className="top-8 right-14 sm:top-10 sm:right-16 xl:hidden" points={LOOP.map(([x, y]) => [x * 0.42, y * 0.42])} />
              <Waypoint className="top-[94%] left-[12%] xl:hidden" />
              <Trace className={`top-10 right-16 ${wide}`} points={LOOP} />
              <Waypoint className={`top-[95%] left-[5%] ${wide}`} />
              <PineTree className="absolute top-0 right-6 size-16 rotate-6 text-moss sm:size-20" />
              <TrailMap className="absolute bottom-2 -left-64 hidden w-28 rotate-6 text-river lg:block" />
            </div>

            <section id="walk" className="relative mt-16 sm:mt-20">
              <BlockTitle className={`${title} rotate-1 sm:text-center`}>The walk</BlockTitle>
              <p className="mt-5 font-block text-2xl tracking-wide text-river min-[1200px]:hidden">
                swipe along it <span className="nudge-right inline-block">→</span>
              </p>
              <Sparkle className="absolute -top-2 right-[22%] hidden size-12 rotate-45 text-ember lg:block" />
              <div className="mt-10 sm:mt-14">
                <Journey />
              </div>
              <Waypoint className={`top-full -right-8 ${wide}`} />
            </section>

            <div className="relative mx-auto mt-16 h-40 max-w-xl sm:mt-24 sm:h-56">
              <Stretch flip />
              <Waypoint className={`top-[20%] left-[140%] ${wide}`} />
              <Waypoint className={`top-[60%] left-[108%] ${wide}`} />
              <Waypoint className={`top-[80%] left-[50%] ${wide}`} />
              <Waypoint className={`top-full left-[-30%] ${wide}`} />
              <div className="absolute top-0 right-0 flex rotate-3 items-end lg:-right-28">
                <Log className="mr-1 hidden w-20 -rotate-6 text-ink/60 sm:block" />
                <Campfire className="size-16 text-ember sm:size-20" />
                <Marshmallow className="-ml-2 size-12 -scale-x-100 text-ink/60 sm:size-14" />
              </div>
              <Pickaxe className="absolute top-2 -left-56 hidden size-16 -rotate-12 text-ink/60 lg:block" />
              <PineTree className="absolute -right-72 -bottom-10 hidden size-20 -rotate-6 text-moss xl:block" />
            </div>

            <section id="faq" className="relative mx-auto mt-16 max-w-3xl sm:mt-20">
              <Trace className={`top-0 left-0 ${wide}`} points={ASK} />
              <Waypoint className={`top-[70%] -left-14 ${wide}`} />
              <Waypoint className={`top-full -left-8 ${wide}`} />
              <BlockTitle className={`${title} rotate-1`}>Questions</BlockTitle>
              <QuestionMark className="absolute -top-8 right-2 h-28 rotate-12 text-river sm:right-10 sm:h-36" />
              <Compass className="absolute top-[55%] -left-44 hidden size-20 rotate-12 text-river xl:block" />
              <div className="mt-8">
                <Faq />
              </div>
              <Boot className="absolute -right-40 -bottom-16 hidden size-20 -rotate-12 text-ink/60 xl:block" />
            </section>
          </div>

          <section className="relative px-6 pt-10 pb-20 text-center">
            <div className="relative mx-auto mb-10 h-36 max-w-md sm:h-44">
              <Stretch end="right-4 bottom-0" />
              <Waypoint className={`top-[10%] left-[10%] ${wide}`} />
              <Waypoint className={`top-1/2 left-1/2 ${wide}`} />
              <Waypoint className={`right-4 bottom-0 ${wide}`} />
              <Cross className="absolute -right-2 -bottom-6 size-12 rotate-[24deg] text-flag" />
            </div>
            <Backpack className="absolute top-24 left-[12%] hidden w-20 rotate-12 text-ember lg:block" />
            <BlockTitle className="text-7xl sm:text-9xl">Start walking</BlockTitle>
            <div className="relative mx-auto mt-10 w-fit">
              <a
                href="#top"
                className="marker inline-block -rotate-2 bg-ember px-6 pt-2 pb-1.5 font-block text-3xl font-black tracking-wide text-white uppercase shadow-[1px_1px_0_var(--color-flag),2px_2px_0_var(--color-flag),3px_3px_0_var(--color-flag),4px_4px_0_var(--color-flag),5px_5px_0_var(--color-flag),6px_6px_0_var(--color-flag)] transition-transform hover:rotate-1 active:translate-1 active:shadow-none"
              >
                Sign up
              </a>
              <Sparkle className="absolute -top-8 -right-12 size-12 rotate-45 text-river" />
            </div>
          </section>

          <Footer />
        </div>
      </main>
    </>
  )
}
