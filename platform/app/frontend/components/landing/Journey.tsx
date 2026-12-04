import { steps } from '@/lib/landing'

import BlockTitle from './BlockTitle'
import { Cross } from './Doodles'
import { Waypoint } from './Route'
import WalkStrip, { hasWalkStrip, STRIP_WIDTH } from './WalkStrip'

// The whole program as one side-on strip, read left to right: start, build, prize, travel.
// The strip has a fixed pixel width and the four captions sit under its four scenes.
// Where the screen is narrower than the strip, you walk along it by swiping.
export default function Journey() {
  return (
    <div className="-mx-6 overflow-x-auto px-6 pb-4 [scrollbar-width:none] min-[1200px]:overflow-visible min-[1200px]:px-0 [&::-webkit-scrollbar]:hidden">
      <div style={{ width: STRIP_WIDTH }}>
        {hasWalkStrip ? (
          <div className="relative">
            {/* On wide screens the trail swings out wide and comes in at one end of the strip's own path, runs under its ground and leaves at the other. */}
            <Waypoint className="-top-[45%] left-0 hidden xl:block" />
            <Waypoint className="top-[10%] -left-9 hidden xl:block" />
            <Waypoint className="top-[36%] -left-12 hidden min-[1440px]:-left-24 xl:block" />
            <Waypoint className="top-[62%] -left-14 hidden min-[1440px]:-left-32 xl:block" />
            <Waypoint className="top-[82%] -left-9 hidden min-[1440px]:-left-20 xl:block" />
            <Waypoint className="top-[81%] left-3 hidden xl:block" />
            <Waypoint className="top-[81%] right-1 hidden xl:block" />
            <WalkStrip />
          </div>
        ) : (
          <div role="img" aria-label="Pixel art strip to come" className="relative grid aspect-[384/80] grid-cols-4 bg-paper-deep/50">
            {steps.map((step, index) => (
              <div key={step.title} className={`relative ${index > 0 ? 'border-l-2 border-dashed border-ink/20' : ''}`}>
                <Cross className="absolute inset-0 m-auto size-1/3 text-ink/15" />
              </div>
            ))}
            <span className="absolute inset-x-0 bottom-2 text-center text-base text-ink/50">pixel art strip goes here</span>
          </div>
        )}

        <ol className="mt-6 grid grid-cols-4">
          {steps.map((step, index) => (
            <li key={step.title} className="px-3 text-center">
              <BlockTitle as="h3" className={`text-4xl sm:text-5xl ${index % 2 ? 'rotate-2' : '-rotate-2'}`}>
                {step.title}
              </BlockTitle>
              <p className="mx-auto mt-3 max-w-[15rem] text-xl leading-snug text-ink/85">{step.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </div>
  )
}
