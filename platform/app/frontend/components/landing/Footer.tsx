import type { ReactNode } from 'react'

import { footer } from '@/lib/landing'

import BlockTitle from './BlockTitle'
import { PineTree } from './Doodles'

// Each board is cut to a point and nailed to the post at its own angle.
const BOARDS = [
  { point: '[clip-path:polygon(0_0,86%_0,100%_50%,86%_100%,0_100%)] pr-12 pl-6', hang: 'translate-x-8 -rotate-3' },
  { point: '[clip-path:polygon(14%_0,100%_0,100%_100%,14%_100%,0_50%)] pr-6 pl-12', hang: '-translate-x-10 rotate-2' },
  { point: '[clip-path:polygon(0_0,86%_0,100%_50%,86%_100%,0_100%)] pr-12 pl-6', hang: 'translate-x-4 rotate-1' },
]

// The skyline of the mountain, left to right. Both versions rise to a flat shelf
// (LEDGE of the way up) for the signpost: the wide one has a peak beside it, the narrow one is all shelf.
const WIDE =
  'M0 250 C 40 235, 70 245, 110 225 L 200 110 L 232 150 L 290 40 L 370 170 L 410 150 L 470 235 C 500 245, 520 240, 540 228 L 575 130 C 580 118, 590 112, 600 112 L 880 108 C 892 108, 896 118, 900 135 L 915 200 L 935 215 L 950 262 L 1000 275'
const NARROW = 'M0 240 L 30 190 L 45 205 L 70 122 C 73 112, 78 110, 86 110 L 340 108 C 350 108, 353 114, 356 126 L 366 190 L 380 205 L 400 250'
const LEDGE = 'bottom-[63%]'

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
    <footer className="mt-52 sm:mt-36">
      <div className="relative h-56 sm:h-96">
        <Skyline d={NARROW} width={400} className="sm:hidden">
          <path d="M362 150 L359 172 M376 210 L374 232 M38 215 L34 236" {...stroke} strokeWidth="4" />
        </Skyline>
        <Skyline d={WIDE} width={1000} className="hidden sm:block">
          {/* Snow on the peak, and a few strokes down the cliff faces. */}
          <path d="M262 92 L278 106 L292 90 L308 108 L322 92" {...stroke} strokeWidth="4" />
          <path d="M556 190 L550 214 M572 158 L567 178 M908 152 L904 176 M927 222 L924 244 M130 232 L150 206 M430 190 L446 214" {...stroke} strokeWidth="4" />
        </Skyline>
        <PineTree className="absolute bottom-[16%] left-[3%] hidden w-14 -rotate-3 text-moss lg:block" />

        <nav aria-label="Footer" className={`absolute left-[53%] w-72 -translate-x-1/2 pt-6 pb-12 sm:left-[74%] ${LEDGE}`}>
          <span aria-hidden="true" className="absolute top-0 bottom-0 left-1/2 w-3.5 -translate-x-1/2 rotate-1 rounded-t-sm bg-ink/75" />
          <ul className="relative space-y-4">
            {footer.signs.map((sign, index) => {
              const board = BOARDS[index % BOARDS.length]
              return (
                <li key={sign.href} className={`flex justify-center ${board.hang}`}>
                  <a
                    href={sign.href}
                    className="block drop-shadow-[4px_4px_0_var(--color-ink)] transition-transform hover:scale-105 hover:-rotate-2"
                  >
                    <span
                      className={`block pt-2.5 pb-2 font-block text-3xl font-black tracking-wide whitespace-nowrap text-white uppercase ${sign.colour} ${board.point}`}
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

      <div className="bg-paper-deep/60 px-6 pt-4 pb-10">
        <div className="mx-auto max-w-5xl">
          <BlockTitle as="p" className="text-6xl sm:text-7xl">
            Farlands
          </BlockTitle>
          <p className="mt-6 max-w-lg text-xl leading-relaxed text-ink/85">{footer.about}</p>

          <div className="mt-14 flex flex-wrap items-center justify-between gap-x-8 gap-y-3 text-lg text-ink/75">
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
