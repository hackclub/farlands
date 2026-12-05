import type { CSSProperties, ReactNode } from 'react'

import { footer } from '@/lib/landing'

import BlockTitle from './BlockTitle'
import { Birds } from './Doodles'

// Each board is cut to a point and nailed to the post at its own angle.
const BOARDS = [
  { left: false, pad: 'pr-12 pl-6', hang: 'translate-x-8 -rotate-3' },
  { left: true, pad: 'pr-6 pl-12', hang: '-translate-x-10 rotate-2' },
  { left: false, pad: 'pr-12 pl-6', hang: 'translate-x-4 rotate-1' },
]

const pen = {
  fill: 'none',
  stroke: 'currentColor',
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  vectorEffect: 'non-scaling-stroke',
} as const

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

// The skyline of the plateau, left to right. Both versions rise to a flat shelf
// (LEDGE of the way up, kept low so the whole footer fits on one screen) for the signpost: the wide one has
// a mesa and a butte beside it, flat-topped and sheer-sided with a canyon cut between them, the narrow one is all shelf.
const WIDE =
  'M0 250 C 40 235, 70 245, 110 225 L 148 196 L 158 128 L 176 122 L 184 62 L 248 57 L 262 63 L 342 56 L 350 114 L 370 118 L 378 158 L 425 180 L 450 162 L 457 100 L 546 95 L 553 142 L 571 146 L 588 194 C 592 199, 598 200, 608 200 L 880 197 C 892 197, 897 203, 902 212 L 918 240 L 936 248 L 952 268 L 1000 278'
const NARROW = 'M0 262 L 20 256 L 26 229 L 58 226 L 66 198 C 70 191, 78 190, 86 190 L 340 188 C 350 188, 353 194, 356 204 L 366 240 L 380 248 L 400 268'
const LEDGE = 'bottom-[36%] sm:bottom-[33%]'

const stroke = {
  fill: 'none',
  stroke: 'currentColor',
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  vectorEffect: 'non-scaling-stroke',
} as const

// The river comes out of the canyon between the mesa and the butte and winds down across the ground and off
// the page. It is drawn in one piece, in a box that starts at the valley: 1000 wide (so across is a
// share of the page) and 340 tall (so down is in pixels, and the bends keep their shape).
const WATER =
  'M425 0 C 433.8 6, 458.8 25, 478 36 C 497.2 47, 519.7 58.7, 540 66 C 560.3 73.3, 582.5 74.3, 600 80 C 617.5 85.7, 633.7 90, 645 100 C 656.3 110, 658.8 128, 668 140 C 677.2 152, 683 163.3, 700 172 C 717 180.7, 745 185.7, 770 192 C 795 198.3, 824.2 202.7, 850 210 C 875.8 217.3, 900 228.7, 925 236 C 950 243.3, 987.5 251, 1000 254 L 1000 312 C 985.8 309, 943.3 302, 915 294 C 886.7 286, 859.2 272.3, 830 264 C 800.8 255.7, 769.2 252.2, 740 244 C 710.8 235.8, 674.7 226.5, 655 215 C 635.3 203.5, 630.2 188.8, 622 175 C 613.8 161.2, 613.8 142.8, 606 132 C 598.2 121.2, 589 116.7, 575 110 C 561 103.3, 540.8 102, 522 92 C 503.2 82, 478.2 65.3, 462 50 C 445.8 34.7, 431.2 8.3, 425 0 Z'
const BANKS =
  'M425 0 C 433.8 6, 458.8 25, 478 36 C 497.2 47, 519.7 58.7, 540 66 C 560.3 73.3, 582.5 74.3, 600 80 C 617.5 85.7, 633.7 90, 645 100 C 656.3 110, 658.8 128, 668 140 C 677.2 152, 683 163.3, 700 172 C 717 180.7, 745 185.7, 770 192 C 795 198.3, 824.2 202.7, 850 210 C 875.8 217.3, 900 228.7, 925 236 C 950 243.3, 987.5 251, 1000 254 M425 0 C 431.2 8.3, 445.8 34.7, 462 50 C 478.2 65.3, 503.2 82, 522 92 C 540.8 102, 561 103.3, 575 110 C 589 116.7, 598.2 121.2, 606 132 C 613.8 142.8, 613.8 161.2, 622 175 C 630.2 188.8, 635.3 203.5, 655 215 C 674.7 226.5, 710.8 235.8, 740 244 C 769.2 252.2, 800.8 255.7, 830 264 C 859.2 272.3, 886.7 286, 915 294 C 943.3 302, 985.8 309, 1000 312'
const STRANDS = [
  'M470 43 C 480.2 49, 511.4 70.3, 531 79 C 550.6 87.7, 571.8 88.8, 587.5 95 C 603.2 101.2, 615.9 105.6, 625.5 116 C 635.1 126.4, 636.3 144.6, 645 157.5 C 653.7 170.4, 659.2 183.4, 677.5 193.5 C 695.8 203.6, 727.9 210.8, 755 218 C 782.1 225.2, 812.5 229.2, 840 237 C 867.5 244.8, 893.3 257.3, 920 265 C 946.7 272.7, 986.7 280, 1000 283',
  'M594 87.2 C 600.9 90.6, 625.1 97.5, 635.6 107.7 C 646.1 117.9, 648 136, 657 148.4 C 665.9 160.8, 671.6 173, 689.2 182.3 C 706.8 191.7, 736.8 197.7, 762.8 204.5 C 788.8 211.3, 818.6 215.4, 845.2 223 C 871.8 230.5, 896.8 242.4, 922.6 249.9 C 948.4 257.4, 987.1 264.9, 1000 267.9',
  'M614.6 125 C 617.5 132, 623.7 153.9, 632.1 167.3 C 640.5 180.7, 645.8 194.7, 664.9 205.5 C 684 216.4, 718.4 224.8, 746.6 232.6 C 774.9 240.3, 806 244, 834.4 252.1 C 862.8 260.2, 889.6 273.4, 917.2 281.2 C 944.8 289.1, 986.2 296.2, 1000 299.2',
]
const STONES =
  'M596 135.5 C 596.7 122.9, 607.2 122, 610 135.5 Z M668 228.6 C 668.5 220.2, 675.2 219.6, 677 228.6 Z M683 237.8 C 683.8 223.8, 695.8 222.8, 699 237.8 Z M790 263.7 C 790.6 252.5, 799.6 251.7, 802 263.7 Z M905 302.8 C 905.9 287.4, 918.6 286.3, 922 302.8 Z M922 306.4 C 922.4 299.4, 928.4 298.9, 930 306.4 Z M742 179.7 C 742.6 168.5, 752.4 167.7, 755 179.7 Z M880 213.9 C 880.5 205.5, 888 204.9, 890 213.9 Z M960 240.2 C 960.8 227.6, 972 226.7, 975 240.2 Z'
const GRASS =
  'M560 117.1 L560.3 107.5 M565.4 115.6 L566.2 103.9 M636 204.4 L633.3 190.1 M639.8 206 L637.5 193.9 M720 248.1 L718.1 237.8 M724.6 247.5 L725.3 235 M730.1 247 L729.9 232 M846 280.5 L844.5 267.4 M851.3 281.8 L852.6 269.4 M872 288.4 L871.1 273.1 M877.4 289.5 L874.9 275.7 M882.3 288.6 L881.3 277.2 M950 316.5 L952.7 303.7 M953.6 317.5 L954.8 302.5 M700 166.2 L702.3 153.5 M704.2 164 L704.9 152.4 M708.1 166.1 L709.6 153.1 M806 195.6 L806.3 179.4 M811.2 194.2 L809.9 182.7 M826 196.4 L824.1 186.6 M830.5 195.7 L831 186.3 M930 233.2 L928.9 222.2 M935.4 232 L936.3 217.9 M940.5 232.3 L943.2 218.3'

// Three lines of current, each with its own length of dash and its own pace.
const CURRENT = [
  { dash: '26 38', run: 64, pace: '2.6s', width: 3 },
  { dash: '14 44', run: 58, pace: '3.3s', width: 2.5 },
  { dash: '18 50', run: 68, pace: '2.9s', width: 2.5 },
]

// Coloured-in drawings are two sheets, as the signpost's boards are: the colour laid down solid,
// and the crayon lines over it. Both wobble together, slowly, so the colour always reaches the lines.
function Drawn({ viewBox, className, colour, children }: { viewBox: string; className: string; colour: ReactNode; children: ReactNode }) {
  return (
    <span aria-hidden="true" className={`block ${className}`}>
      <span className="relative block">
        <svg viewBox={viewBox} className="sketch-fill block w-full overflow-visible">
          {colour}
        </svg>
        <svg viewBox={viewBox} className="sketch absolute inset-0 size-full overflow-visible">
          {children}
          {/* Gone over a second time, a little off the first, the way a quick sketch is. */}
          <g transform="translate(1.5 -1.5) rotate(1.6)" opacity="0.45">
            {children}
          </g>
        </svg>
      </span>
    </span>
  )
}

function River() {
  const box = { 'aria-hidden': true, viewBox: '0 0 1000 340', preserveAspectRatio: 'none' } as const
  const sheet = 'absolute inset-x-0 top-0 h-[340px] w-full overflow-visible'
  return (
    <>
      <svg {...box} className={`sketch text-river ${sheet}`}>
        <path d={WATER} className="fill-river/65" />
        <path d={BANKS} {...stroke} strokeWidth="4" />
        <path d={BANKS} {...stroke} strokeWidth="2.5" transform="translate(3 4)" opacity="0.5" />
        {/* Darker streaks in the water, under the moving current. */}
        <path d={STRANDS[1]} {...stroke} strokeWidth="3" strokeDasharray="70 110" transform="translate(0 5)" opacity="0.45" />
        <path d={STRANDS[2]} {...stroke} strokeWidth="3" strokeDasharray="50 130" strokeDashoffset="-60" transform="translate(0 -4)" opacity="0.45" />
        {/* Stones and grass, scattered along both banks. */}
        <path d={STONES} {...stroke} fill={undefined} strokeWidth="3" className="fill-paper-deep text-ink/65" />
        <path d={GRASS} {...stroke} strokeWidth="3" className="text-moss" />
      </svg>
      {/* The current is the one thing here that moves smoothly, so it is kept out of the wobble. */}
      <svg {...box} className={`chalk ${sheet}`}>
        {STRANDS.map((strand, index) => {
          const { dash, run, pace, width } = CURRENT[index]
          return (
            <path key={strand} d={strand} {...stroke} strokeWidth={width} strokeDasharray={dash} style={{ '--run': `${-run}px`, '--pace': pace } as CSSProperties} className="flow text-paper/85" />
          )
        })}
      </svg>
    </>
  )
}

const ink = { fill: 'none', stroke: 'currentColor', strokeLinecap: 'round', strokeLinejoin: 'round' } as const
const BARK = 'fill-[#8a5a36]'
const LEAF = 'fill-[#a3ad5c]'

// The trees of canyon country, coloured in so the paper's doodles stay behind them.
// A juniper: short, with a twisted trunk and a scrubby round head.
const JUNIPER = {
  trunk: 'M45 97 C 48 86, 41 78, 49 62 L57 62 C 52 78, 59 86, 56 97 Z',
  head: 'M50 70 C 30 75, 14 62, 23 49 C 12 39, 25 22, 40 27 C 46 12, 67 13, 71 27 C 87 25, 93 44, 81 52 C 90 65, 71 77, 50 70 Z',
}

function Juniper({ className, ground }: { className: string; ground?: boolean }) {
  return (
    <Drawn
      viewBox="0 0 100 100"
      className={className}
      colour={
        <>
          <path d={JUNIPER.trunk} className={BARK} />
          <path d={JUNIPER.head} className={LEAF} />
        </>
      }
    >
      {ground && <path d="M28 98 C 42 96, 60 99, 76 97 M30 98 L27 90 M70 98 L74 91" {...ink} strokeWidth="4" className="text-ink/45" />}
      <path d={JUNIPER.trunk} {...ink} strokeWidth="5" className="text-ink/70" />
      <g className="text-moss">
        <path d={JUNIPER.head} {...ink} strokeWidth="5" />
        <path d="M30 52 L42 38 M40 60 L58 38 M56 62 L72 44" {...ink} strokeWidth="4" className="opacity-60" />
      </g>
    </Drawn>
  )
}

// A cottonwood, the big shady tree that grows along the river.
const COTTONWOOD = {
  trunk: 'M53 127 C 56 110, 52 98, 56 84 L45 68 L52 65 L61 78 L72 62 L79 66 L67 86 C 65 100, 66 112, 69 127 Z',
  head: 'M60 80 C 40 88, 13 77, 18 56 C 4 44, 15 21, 36 26 C 40 8, 70 4, 79 20 C 99 14, 115 34, 104 50 C 116 67, 96 87, 78 77 C 72 83, 66 82, 60 80 Z',
}

function Cottonwood({ className }: { className: string }) {
  return (
    <Drawn
      viewBox="0 0 120 130"
      className={className}
      colour={
        <>
          <path d={COTTONWOOD.trunk} className={BARK} />
          <path d={COTTONWOOD.head} className={LEAF} />
        </>
      }
    >
      <path d="M34 128 C 52 126, 74 129, 92 127 M38 128 L35 119 M84 128 L88 120 M44 128 L44 122" {...ink} strokeWidth="4" className="text-ink/45" />
      <path d="M53 127 C 56 110, 52 98, 56 84 M69 127 C 66 112, 65 100, 67 86 M58 100 L62 116" {...ink} strokeWidth="5" className="text-ink/70" />
      <g className="text-moss">
        <path d={COTTONWOOD.head} {...ink} strokeWidth="5" />
        <path d="M28 58 L46 36 M40 68 L66 34 M60 70 L84 40 M82 66 L96 48" {...ink} strokeWidth="4" className="opacity-60" />
      </g>
    </Drawn>
  )
}

// A ponderosa pine: a tall bare trunk with its needles in clumps near the top.
const PONDEROSA = {
  trunk: 'M35 147 C 37 120, 36 90, 38 62 L44 62 C 44 90, 45 120, 47 147 Z',
  head: 'M40 7 C 30 13, 26 24, 32 30 C 18 34, 15 48, 28 52 C 13 58, 16 75, 32 74 C 40 81, 52 79, 54 72 C 69 70, 69 56, 56 52 C 67 44, 61 32, 50 30 C 56 20, 50 10, 40 7 Z',
}

function Ponderosa({ className }: { className: string }) {
  return (
    <Drawn
      viewBox="0 0 80 150"
      className={className}
      colour={
        <>
          <path d={PONDEROSA.trunk} className={BARK} />
          <path d={PONDEROSA.head} className="fill-[#8c9a4a]" />
        </>
      }
    >
      <path d={`${PONDEROSA.trunk} M41 98 L56 88 M40 112 L27 104`} {...ink} strokeWidth="4.5" className="text-ink/70" />
      <g className="text-moss">
        <path d={PONDEROSA.head} {...ink} strokeWidth="5" />
        <path d="M30 44 L42 30 M28 66 L46 46 M42 70 L56 56" {...ink} strokeWidth="4" className="opacity-60" />
      </g>
    </Drawn>
  )
}

// A camp on the bank: a tent either side of a fire.
const CAMP = {
  red: 'M46 14 L9 72 L84 72 Z',
  green: 'M192 28 L159 76 L227 76 Z',
  doors: 'M46 34 L35 72 L57 72 Z M192 46 L183 76 L202 76 Z',
  // The fire is the page's own campfire doodle, shrunk to sit between the tents and coloured in.
  fire: 'translate(88 28) scale(0.58)',
  flame: 'M60 14 C 84 42, 90 66, 62 84 C 30 70, 42 46, 52 36 C 54 46, 58 50, 62 52 C 66 40, 64 26, 60 14 Z',
  heart: 'M62 58 C 72 66, 70 76, 62 82 C 52 76, 52 68, 56 62 C 58 64, 60 62, 62 58 Z',
  logs: 'M26 104 L94 88 M28 88 L96 104',
}

function Camp({ className }: { className: string }) {
  return (
    <Drawn
      viewBox="0 0 240 96"
      className={className}
      colour={
        <>
          <path d={CAMP.red} className="fill-flag" />
          <path d={CAMP.green} className="fill-moss" />
          <path d={CAMP.doors} className="fill-ink/55" />
          <g transform={CAMP.fire}>
            <g className="smoulder">
              <path d={CAMP.flame} className="fill-ember" />
              <path d={CAMP.heart} className="fill-[#f7b955]" />
            </g>
          </g>
        </>
      }
    >
      <g className="text-ink/85">
        <path d={`${CAMP.red} M46 14 L42 5 M46 14 L51 5`} {...ink} strokeWidth="3.5" />
        <path d={`${CAMP.green} M192 28 L188 19 M192 28 L197 20`} {...ink} strokeWidth="3.5" />
        <path d={CAMP.logs} transform={CAMP.fire} {...ink} strokeWidth="8" />
      </g>
      {/* A few quick strokes across each tent, light on one side and dark on the other. */}
      <path d="M20 62 L34 40 M27 68 L41 44 M36 68 L42 58 M170 68 L182 50 M177 72 L186 58" {...ink} strokeWidth="3.5" className="text-paper/45" />
      <path d="M58 44 L70 64 M64 44 L76 66 M202 52 L214 70 M208 54 L218 70" {...ink} strokeWidth="3.5" className="text-ink/35" />
      {/* The ground they are pitched on. */}
      <path d="M2 74 C 30 72, 60 75, 92 73 M150 78 C 176 76, 206 79, 234 77 M98 90 C 112 88, 132 91, 148 89" {...ink} strokeWidth="3" className="text-ink/40" />
      <g transform={CAMP.fire}>
        <g className="smoulder">
          <path d={CAMP.flame} {...ink} strokeWidth="6" className="text-flag" />
          <path d="M52 56 L58 70 M72 50 L68 64" {...ink} strokeWidth="5" className="text-flag/60" />
        </g>
      </g>
      {/* Sparks, and a thread of smoke. */}
      <path d="M108 40 L106 35 M138 44 L141 39 M131 30 L132 25" {...ink} strokeWidth="2.5" className="twinkle origin-center text-ember [transform-box:fill-box]" />
      <path d="M122 28 C 116 22, 128 18, 122 11 C 118 6, 126 3, 124 -3" {...ink} strokeWidth="2.5" className="waft text-ink/40" />
    </Drawn>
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

// The page ends at a plateau, drawn right across it. The signpost stands on its flat shelf,
// one board for each place you can go from here, and the last words are written on its side.
export default function Footer() {
  return (
    <footer className="relative mt-36 sm:mt-24">
      <div className="relative h-44 sm:h-[clamp(13rem,34svh,18rem)]">
        <Skyline d={NARROW} width={400} className="sm:hidden">
          <path d="M361 214 L359 230 M36 240 L33 254" {...stroke} strokeWidth="4" />
        </Skyline>
        <Skyline d={WIDE} width={1000} className="hidden sm:block">
          {/* A band of rock under each rim, and a few strokes down the cliff faces. */}
          <path d="M194 80 L246 76 M268 82 L336 75 M466 116 L540 112 M166 142 L200 140 M330 132 L362 134" {...stroke} strokeWidth="4" />
          <path d="M912 238 L908 256 M130 232 L140 214 M216 82 L213 106 M302 80 L305 102 M502 116 L500 136 M388 176 L396 200" {...stroke} strokeWidth="4" />
        </Skyline>

        {/* Trees along the ridge, and birds over the canyon. */}
        <Ponderosa className="sway-slow absolute bottom-[calc(19.5%-3px)] left-[3.5%] -ml-[18px] hidden w-9 sm:block" />
        <Juniper className="sway-slow absolute bottom-[calc(21.5%-3px)] left-[8%] -ml-[22px] hidden w-11 sm:block" />
        <Juniper className="sway-slow absolute bottom-[calc(18.7%-3px)] left-[92.7%] -ml-6 hidden w-12 sm:block" />
        <Birds className="absolute top-[6%] left-[42%] hidden w-24 text-ink/55 sm:block" />

        <nav aria-label="Footer" className={`absolute left-[53%] w-72 -translate-x-1/2 pt-5 pb-7 sm:pt-6 sm:pb-9 sm:left-[74%] ${LEDGE}`}>
          {/* The post: two wobbly sides, coloured in, with some grain and grass at its foot. */}
          <svg
            aria-hidden="true"
            viewBox="0 0 40 300"
            preserveAspectRatio="none"
            className="crayon absolute top-0 bottom-0 left-1/2 h-full w-10 -translate-x-1/2 rotate-1 overflow-visible text-ink/75"
          >
            <path d="M13 6 C 16 2, 25 2, 27 6 C 29 100, 26 200, 28 298 L12 298 C 14 200, 11 100, 13 6 Z" className="fill-[#7a4a2c]" {...pen} fill={undefined} strokeWidth="3.5" />
            <path d="M18 30 C 19 60, 17 90, 18 120 M22 150 C 23 190, 21 230, 22 270" {...pen} strokeWidth="2.5" className="text-ink/40" />
            <path d="M2 298 L7 284 M8 298 L10 288 M31 298 L33 286 M36 298 L40 288" {...pen} strokeWidth="3" className="text-moss" />
          </svg>
          <ul className="relative space-y-3 sm:space-y-4">
            {footer.signs.map((sign, index) => {
              const board = BOARDS[index % BOARDS.length]
              return (
                <li key={sign.href} className={`flex justify-center ${board.hang}`}>
                  <a href={sign.href} className="relative block transition-transform hover:scale-105 hover:-rotate-2">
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

      {/* The river and what stands along it, hung from the canyon it comes out of (six tenths of the way down the skyline). */}
      <div className="pointer-events-none absolute inset-x-0 top-[calc(clamp(13rem,34svh,18rem)*0.6)] hidden h-0 lg:block">
        <River />
        <Cottonwood className="sway-slow absolute top-[44px] left-[66.5%] w-16" />
        <Juniper ground className="sway-slow absolute top-[236px] left-[66.5%] w-10" />
        <Camp className="absolute top-[100px] right-[4%] w-56 xl:w-64" />
      </div>
    </footer>
  )
}
