import type { ReactNode } from 'react'

import { footer } from '@/lib/landing'

import BlockTitle from './BlockTitle'
import { Birds, PineTree } from './Doodles'

// Each board is cut to a point and nailed to the post at its own angle.
const BOARDS = [
  { left: false, pad: 'pr-12 pl-6', hang: 'translate-x-8 -rotate-3' },
  { left: true, pad: 'pr-6 pl-12', hang: '-translate-x-10 rotate-2' },
  { left: false, pad: 'pr-12 pl-6', hang: 'translate-x-4 rotate-1' },
]

const pen = { fill: 'none', stroke: 'currentColor', strokeLinecap: 'round', strokeLinejoin: 'round', vectorEffect: 'non-scaling-stroke' } as const

// One board, pointing right (flipped for the ones that point left): a dark copy set down and
// across for its thickness, the board coloured in solid, outlined, and gone over with a few quick strokes.
const PLANK = 'M5 8 C 60 4, 120 7, 170 5 L196 31 L171 56 C 120 53, 60 57, 6 54 C 3 40, 3 22, 5 8 Z'

function Board({ colour, left }: { colour: string; left: boolean }) {
  return (
    <span aria-hidden="true" className={`absolute inset-0 ${left ? '-scale-x-100' : ''}`}>
      {/* Laid down solid first, so nothing behind shows through the crayon's grain. */}
      <svg viewBox="0 0 200 60" preserveAspectRatio="none" className="pencil absolute inset-0 size-full overflow-visible">
        <path d={PLANK} transform="translate(4 7)" className="fill-ink" />
        <path d={PLANK} className={colour} />
        <path d={PLANK} className="fill-ink/15" />
      </svg>
      <svg viewBox="0 0 200 60" preserveAspectRatio="none" className="crayon absolute inset-0 size-full overflow-visible text-ink/85">
        <path d={PLANK} className={colour} {...pen} fill={undefined} strokeWidth="4" />
        <path d="M12 12 C 60 9, 110 11, 160 10" {...pen} strokeWidth="2.5" />
        <path d="M14 22 L30 12 M14 34 L44 13" {...pen} strokeWidth="4" className="text-paper/40" />
        <path d="M150 50 L172 42 M128 51 L162 38" {...pen} strokeWidth="4" className="text-ink/30" />
      </svg>
    </span>
  )
}

// The skyline of the mountain, left to right. Both versions rise to a flat shelf
// (LEDGE of the way up, kept low so the whole footer fits on one screen) for the signpost: the wide one has a peak beside it, the narrow one is all shelf.
const WIDE =
  'M0 250 C 40 235, 70 245, 110 225 L 200 110 L 232 150 L 290 40 L 352 128 L 372 118 L 425 180 L 462 122 L 500 88 L 528 130 L 545 122 L 588 194 C 592 199, 598 200, 608 200 L 880 197 C 892 197, 897 203, 902 212 L 918 240 L 936 248 L 952 268 L 1000 278'
const NARROW = 'M0 262 L 30 232 L 45 240 L 70 200 C 73 192, 78 190, 86 190 L 340 188 C 350 188, 353 194, 356 204 L 366 240 L 380 248 L 400 268'
const LEDGE = 'bottom-[36%] sm:bottom-[33%]'

const stroke = { fill: 'none', stroke: 'currentColor', strokeLinecap: 'round', strokeLinejoin: 'round', vectorEffect: 'non-scaling-stroke' } as const

// The river rises in the valley between the two peaks and runs down between them to the foot of
// the skyline (the first pair of banks, drawn in the skyline's own space), then carries on across
// the ground below and off the page (the second pair, in a box 1000 wide and 100 tall stretched
// over the whole of the ground).
const SPRING = {
  water: 'M425 180 C 445 215, 500 262, 573 300 L 550 300 C 470 268, 425 225, 425 180 Z',
  banks: 'M425 180 C 445 215, 500 262, 573 300 M550 300 C 470 268, 425 225, 425 180',
  current: 'M429 198 C 440 232, 492 272, 560 298',
}
const REACH = {
  water:
    'M573 0 C 610 4, 650 9, 700 18 C 770 30, 830 30, 890 38 C 940 44, 970 46, 1000 50 L 1000 70 C 960 66, 920 62, 860 54 C 800 44, 740 41, 672 28 C 630 19, 590 5, 550 0 Z',
  banks: 'M573 0 C 610 4, 650 9, 700 18 C 770 30, 830 30, 890 38 C 940 44, 970 46, 1000 50 M550 0 C 590 5, 630 19, 672 28 C 740 41, 800 44, 860 54 C 920 62, 960 66, 1000 70',
  current: 'M562 2 C 600 9, 650 15, 690 23 C 760 36, 820 38, 880 47 C 930 53, 970 57, 1000 60 M760 40 C 830 44, 900 56, 990 65',
}

function River({ water, banks, current, narrow }: typeof SPRING & { narrow?: boolean }) {
  return (
    <g className="crayon text-river">
      <path d={water} className={narrow ? 'fill-river/80' : 'fill-river/60'} />
      <path d={banks} {...stroke} strokeWidth="3.5" />
      <path d={current} {...stroke} strokeWidth={narrow ? 2 : 3} strokeDasharray="16 20" className="flow text-paper/80" />
    </g>
  )
}

const fire = { fill: 'none', stroke: 'currentColor', strokeLinecap: 'round', strokeLinejoin: 'round' } as const

// A camp on the bank: two tents, and two people sat either side of a fire, one of them toasting something.
function Camp({ className }: { className: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 280 110" className={`overflow-visible ${className}`}>
      {/* Coloured in solid first, as the signpost's boards are. */}
      <g className="pencil">
        <path d="M40 10 L8 54 L72 54 Z" className="fill-flag" />
        <path d="M92 28 L64 66 L120 66 Z" className="fill-moss" />
        <path d="M40 26 L31 54 L49 54 Z M92 42 L85 66 L99 66 Z" className="fill-ink/45" />
      </g>
      <g className="crayon text-ink/90">
        <path d="M40 10 L8 54 L72 54 Z M40 10 L37 4 M40 10 L44 4" {...fire} strokeWidth="2.5" />
        <path d="M92 28 L64 66 L120 66 Z M92 28 L89 22 M92 28 L96 22" {...fire} strokeWidth="2.5" />
        {/* The one on the left warms their hands; the one on the right holds a stick over the flames. */}
        <circle cx="146" cy="56" r="6.5" {...fire} strokeWidth="3" />
        <path d="M146 63 L148 82 L163 83 L165 96 M147 70 L162 74 M136 88 L156 87" {...fire} strokeWidth="3" />
        <circle cx="222" cy="58" r="6.5" {...fire} strokeWidth="3" />
        <path d="M222 65 L220 84 L205 85 L203 97 M221 72 L207 75 L190 68 M212 90 L232 89" {...fire} strokeWidth="3" />
        <path d="M172 98 L198 92 M172 92 L198 98" {...fire} strokeWidth="3.5" />
      </g>
      <g className="crayon text-ember">
        <path d="M185 94 C 175 86, 181 76, 185 68 C 188 76, 196 84, 187 94 Z" className="flicker fill-ember/70" {...fire} fill={undefined} strokeWidth="2.5" />
        <circle cx="188" cy="66" r="2.5" className="fill-paper" {...fire} fill={undefined} strokeWidth="1.5" />
      </g>
      <path d="M186 56 C 180 48, 192 44, 186 36 C 182 30, 190 26, 188 20" {...fire} strokeWidth="2" className="crayon drift text-ink/35" />
    </svg>
  )
}

function Skyline({ d, width, className, children }: { d: string; width: number; className: string; children?: ReactNode }) {
  return (
    <svg aria-hidden="true" viewBox={`0 0 ${width} 300`} preserveAspectRatio="none" className={`absolute inset-0 size-full ${className}`}>
      <path d={`${d} L ${width} 300 L 0 300 Z`} className="fill-slope" />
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
          <path d="M262 92 L278 106 L292 90 L308 108 L322 92 M480 106 L490 116 L498 104 L506 116 L514 108" {...stroke} strokeWidth="4" />
          <path d="M912 238 L908 256 M130 232 L150 206 M392 196 L404 220 M476 168 L488 190" {...stroke} strokeWidth="4" />
        </Skyline>
        <svg aria-hidden="true" viewBox="0 0 1000 300" preserveAspectRatio="none" className="absolute inset-0 hidden size-full lg:block">
          <River {...SPRING} narrow />
        </svg>

        {/* A few trees along the ridge, and birds over the peak. */}
        <PineTree className="absolute bottom-[19%] left-[2%] hidden w-16 text-moss sm:block" />
        <PineTree className="absolute bottom-[23%] left-[7.5%] hidden w-12 text-moss sm:block" />
        <PineTree className="absolute bottom-[15%] left-[91.5%] hidden w-14 text-moss sm:block" />
        <Birds className="absolute top-[6%] left-[42%] hidden w-24 text-ink/55 sm:block" />

        <nav aria-label="Footer" className={`absolute left-[53%] w-72 -translate-x-1/2 pt-5 pb-7 sm:pt-6 sm:pb-9 sm:left-[74%] ${LEDGE}`}>
          {/* The post: two wobbly sides, coloured in, with some grain and grass at its foot. */}
          <svg aria-hidden="true" viewBox="0 0 40 300" preserveAspectRatio="none" className="crayon absolute top-0 bottom-0 left-1/2 h-full w-10 -translate-x-1/2 rotate-1 overflow-visible text-ink/75">
            <path d="M13 6 C 16 2, 25 2, 27 6 C 29 100, 26 200, 28 298 L12 298 C 14 200, 11 100, 13 6 Z" className="fill-[#7a4a2c]" {...pen} fill={undefined} strokeWidth="3.5" />
            <path d="M18 30 C 19 60, 17 90, 18 120 M22 150 C 23 190, 21 230, 22 270" {...pen} strokeWidth="2.5" className="text-ink/40" />
            <path d="M2 298 L7 284 M8 298 L10 288 M31 298 L33 286 M36 298 L40 288" {...pen} strokeWidth="3" className="text-moss" />
          </svg>
          <ul className="relative space-y-3 sm:space-y-4">
            {footer.signs.map((sign, index) => {
              const board = BOARDS[index % BOARDS.length]
              return (
                <li key={sign.href} className={`flex justify-center ${board.hang}`}>
                  <a
                    href={sign.href}
                    className="relative block transition-transform hover:scale-105 hover:-rotate-2"
                  >
                    <Board colour={sign.colour} left={board.left} />
                    <span
                      className={`marker jiggle relative block pt-2.5 pb-2 font-block text-xl tracking-wider whitespace-nowrap text-paper uppercase [text-shadow:1px_2px_0_rgb(74_36_18_/_0.7)] sm:pt-3 sm:pb-2.5 sm:text-2xl ${board.pad}`}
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

      <div className="relative bg-slope px-6 pt-[clamp(1rem,4svh,2.5rem)] pb-[clamp(1.25rem,5svh,4rem)]">
        <svg aria-hidden="true" viewBox="0 0 1000 100" preserveAspectRatio="none" className="pointer-events-none absolute inset-0 hidden size-full lg:block">
          <River {...REACH} />
          {/* Stones and reeds on the near bank. */}
          <g className="crayon">
            <path d="M704 39 C 706 35, 718 35, 720 39 Z M905 66 C 907 62, 919 62, 921 66 Z" {...stroke} strokeWidth="3" className="text-ink/55" />
            <path d="M800 52 L799 46 M805 53 L806 48 M810 54 L813 50 M962 72 L961 66 M967 73 L969 68" {...stroke} strokeWidth="3" className="text-moss" />
          </g>
        </svg>
        <Camp className="pointer-events-none absolute top-0 right-[3%] hidden w-64 -translate-y-[38%] lg:block xl:w-80" />
        <div className="relative mx-auto max-w-5xl">
          <BlockTitle as="p" className="text-5xl sm:text-6xl">
            Farlands
          </BlockTitle>
          <div className="mt-3 max-w-3xl text-xl leading-relaxed text-ink/85 sm:text-2xl lg:max-w-xl">
            {footer.about.map((line) => (
              <p key={line}>{line}</p>
            ))}
          </div>

          <div className="mt-[clamp(1.25rem,5svh,3.5rem)] flex flex-wrap items-center justify-between gap-x-8 gap-y-3 font-block text-xl tracking-wide text-ink/75">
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
