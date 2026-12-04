import type { ReactNode } from 'react'

import { footer } from '@/lib/landing'

import BlockTitle from './BlockTitle'

// Each board is cut to a point and nailed to the post at its own angle.
const BOARDS = [
  { point: '[clip-path:polygon(0_0,86%_0,100%_50%,86%_100%,0_100%)] pr-12 pl-6', hang: 'translate-x-8 -rotate-3' },
  { point: '[clip-path:polygon(14%_0,100%_0,100%_100%,14%_100%,0_50%)] pr-6 pl-12', hang: '-translate-x-10 rotate-2' },
  { point: '[clip-path:polygon(0_0,86%_0,100%_50%,86%_100%,0_100%)] pr-12 pl-6', hang: 'translate-x-4 rotate-1' },
]

// The skyline of the mountain, left to right. Both versions rise to a flat shelf
// (LEDGE of the way up, kept low so the whole footer fits on one screen) for the signpost: the wide one has a peak beside it, the narrow one is all shelf.
const WIDE =
  'M0 250 C 40 235, 70 245, 110 225 L 200 110 L 232 150 L 290 40 L 370 170 L 410 150 L 470 235 C 500 245, 520 240, 540 232 L 572 212 C 580 204, 590 200, 600 200 L 880 197 C 892 197, 897 203, 902 212 L 918 240 L 936 248 L 952 268 L 1000 278'
const NARROW = 'M0 262 L 30 232 L 45 240 L 70 200 C 73 192, 78 190, 86 190 L 340 188 C 350 188, 353 194, 356 204 L 366 240 L 380 248 L 400 268'
const LEDGE = 'bottom-[36%] sm:bottom-[33%]'

const stroke = { fill: 'none', stroke: 'currentColor', strokeLinecap: 'round', strokeLinejoin: 'round', vectorEffect: 'non-scaling-stroke' } as const

function Skyline({ d, width, className, children }: { d: string; width: number; className: string; children?: ReactNode }) {
  return (
    <svg aria-hidden="true" viewBox={`0 0 ${width} 300`} preserveAspectRatio="none" className={`absolute inset-0 size-full ${className}`}>
      <path d={`${d} L ${width} 300 L 0 300 Z`} className="fill-paper-deep/60" />
      <g className="crayon text-ink/65">
        <path d={d} {...stroke} strokeWidth="5" />
        {children}
      </g>
    </svg>
  )
}

// The page ends at a mountain, drawn right across it. The signpost stands on its flat shelf,
// one board for each place you can go from here, and the last words are written on its side.
export default function Footer() {
  return (
    <footer className="mt-36 sm:mt-24">
      <div className="relative h-44 sm:h-[clamp(13rem,34svh,18rem)]">
        <Skyline d={NARROW} width={400} className="sm:hidden">
          <path d="M361 214 L359 230 M36 240 L33 254" {...stroke} strokeWidth="4" />
        </Skyline>
        <Skyline d={WIDE} width={1000} className="hidden sm:block">
          {/* Snow on the peak, and a few strokes down the cliff faces. */}
          <path d="M262 92 L278 106 L292 90 L308 108 L322 92" {...stroke} strokeWidth="4" />
          <path d="M560 232 L553 250 M912 238 L908 256 M130 232 L150 206 M430 190 L446 214" {...stroke} strokeWidth="4" />
        </Skyline>

        <nav aria-label="Footer" className={`absolute left-[53%] w-72 -translate-x-1/2 pt-5 pb-7 sm:pt-6 sm:pb-9 sm:left-[74%] ${LEDGE}`}>
          <span aria-hidden="true" className="absolute top-0 bottom-0 left-1/2 w-3.5 -translate-x-1/2 rotate-1 rounded-t-sm bg-ink/75" />
          <ul className="relative space-y-3 sm:space-y-4">
            {footer.signs.map((sign, index) => {
              const board = BOARDS[index % BOARDS.length]
              return (
                <li key={sign.href} className={`flex justify-center ${board.hang}`}>
                  <a
                    href={sign.href}
                    className="block drop-shadow-[4px_4px_0_var(--color-ink)] transition-transform hover:scale-105 hover:-rotate-2"
                  >
                    <span
                      className={`marker block pt-2 pb-1.5 font-block text-2xl font-black sm:pt-2.5 sm:pb-2 sm:text-3xl tracking-wide whitespace-nowrap text-white uppercase ${sign.colour} ${board.point}`}
                    >
                      {sign.label}
                    </span>
                  </a>
                </li>
              )
            })}
          </ul>
        </nav>
      </div>

      <div className="bg-paper-deep/60 px-6 pt-[clamp(1rem,4svh,2.5rem)] pb-[clamp(2rem,6svh,4rem)]">
        <div className="mx-auto max-w-5xl">
          <BlockTitle as="p" className="text-5xl sm:text-6xl">
            Farlands
          </BlockTitle>
          <p className="mt-5 max-w-3xl text-xl leading-relaxed text-ink/85 sm:text-2xl">{footer.about}</p>

          <div className="mt-[clamp(2rem,6svh,3.5rem)] flex flex-wrap items-center justify-between gap-x-8 gap-y-3 font-block text-xl tracking-wide text-ink/75">
            <p>Made with ♥︎ by teenagers, for teenagers at Hack Club</p>
            <a href="#top" className="text-river decoration-wavy decoration-1 underline-offset-4 hover:underline">
              back to top ↑
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
