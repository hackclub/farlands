import { steps } from '@/lib/landing'

import BlockTitle from './BlockTitle'
import { Cross, Ring } from './Doodles'

const CRAYONS = ['text-river', 'text-moss', 'text-ember', 'text-flag']

// The program drawn as a route on the map: a dotted line wandering from stop to stop
// and ending at the X.
export default function Trail() {
  return (
    <div className="relative">
      {/* Wide screens: the line swings left and right between stops. */}
      <svg
        aria-hidden="true"
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        className="pencil absolute inset-0 hidden size-full text-ink/55 md:block"
      >
        <path
          d="M17.5 8 C 17.5 21, 82.5 7, 82.5 20.5 M82.5 27.5 C 82.5 40, 17.5 27, 17.5 40 M17.5 47 C 17.5 60, 82.5 46, 82.5 59.5 M82.5 66.5 C 82.5 78, 50 70, 50 83"
          fill="none"
          stroke="currentColor"
          strokeWidth="5"
          strokeLinecap="round"
          strokeDasharray="1 16"
          vectorEffect="non-scaling-stroke"
        />
      </svg>

      <ol className="relative">
        {steps.map((step, index) => {
          const right = index % 2 === 1
          return (
            <li
              key={step.title}
              className="relative border-l-4 border-dotted border-ink/40 pb-12 pl-6 md:h-56 md:border-0 md:p-0"
            >
              <div
                className={`md:absolute md:top-[4%] md:flex md:w-[44%] md:items-start md:gap-5 ${
                  right ? 'md:right-[13%] md:flex-row-reverse md:text-right' : 'md:left-[13%]'
                }`}
              >
                <span className="relative flex size-16 shrink-0 items-center justify-center">
                  <Ring className={`absolute inset-0 size-full ${CRAYONS[index % CRAYONS.length]}`} />
                  <span className="font-block text-3xl font-black">{index + 1}</span>
                </span>
                <div className="mt-2 md:mt-1">
                  <h3 className="text-2xl font-bold">{step.title}</h3>
                  <p className="mt-1 text-lg text-ink/75">{step.body}</p>
                </div>
              </div>
            </li>
          )
        })}

        <li className="relative flex flex-col items-center pt-4 text-center md:h-64 md:justify-end md:pt-0">
          <Cross className="size-24 text-flag" />
          <BlockTitle as="p" className="mt-2 text-7xl sm:text-8xl">
            100 hours
          </BlockTitle>
          <p className="mt-3 text-xl text-ink/75">and you are there.</p>
        </li>
      </ol>
    </div>
  )
}
