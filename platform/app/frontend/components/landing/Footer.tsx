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
        <g className="coat">
          <path d={PLANK} className={colour} />
          <path d={PLANK} className="fill-ink/15" />
        </g>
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

// The ground, left to right. Both versions have a flat shelf (LEDGE of the way up, kept low so the whole
// footer fits on one screen) for the signpost. The wide one also has a level bench on the left for trees to
// stand on, and rises to the mouth of the canyon (425 across, six tenths of the way down) where the river comes out.
// Between the bench and the shelf the towers stand in front of it, so there it is only filled, never drawn.
const BENCH = 'M0 252 C 14 248, 22 246, 30 246 L 108 243'
const SHELF = 'L 880 197 C 892 197, 897 203, 902 212 L 918 240 L 936 248 L 952 268 L 1000 278'
const WIDE = `${BENCH} L 425 182 L 660 199 ${SHELF}`
const NARROW = 'M0 262 L 20 256 L 26 229 L 58 226 L 66 198 C 70 191, 78 190, 86 190 L 340 188 C 350 188, 353 194, 356 204 L 366 240 L 380 248 L 400 268'

// On the ground stand two sandstone towers with the canyon between them, far taller than the box they
// are drawn in: a lopsided temple with a square block standing off its left side, and a peak with a long shoulder. Both are red below and pale above.
// They are rock, so nothing about them is quite straight: the edge steps in and out a little on the way up, the
// colour changes unevenly, and each face has a buttress or two with a cleft beside it. Only a little of each,
// so they stay simple shapes.
// A cliff does not meet the ground at a corner either. It stands on a skirt of softer rock and fallen stone,
// steep under the wall and flattening as it runs out, so each outline ends level with the ground.
type Crag = {
  cliff: string // the wall's edge, from its foot on the left, over the top, to its foot on the right
  under: string // closes the wall along the bottom, below where it has faded away
  skirt: [string, string] // the slope's edge on each side, from the ground to the wall and from the wall to the ground
  shade: string // the face turned away from the light
  clefts: string // recesses between buttresses, darker
  lit: string // faces that catch the light
  stains: string // red run down over the pale rock, and red standing up into it
}
const TEMPLE: Crag = {
  cliff:
    'M146 186 L 148 160 L 149 138 L 151 122 L 156 119 L 157 96 L 158 70 L 159 52 L 164 50 L 165 34 L 166 22 L 178 26 L 180 40 L 181 52 L 187 44 L 188 20 L 190 -4 L 192 -30 L 195 -52 L 198 -60 L 206 -63 L 212 -65 L 213 -80 L 215 -96 L 220 -106 L 234 -108 L 248 -104 L 262 -101 L 268 -94 L 270 -78 L 272 -64 L 290 -62 L 306 -64 L 318 -61 L 320 -48 L 321 -40 L 336 -38 L 350 -39 L 352 -20 L 354 0 L 355 10 L 362 13 L 368 14 L 369 36 L 370 60 L 371 80 L 377 83 L 382 84 L 383 106 L 384 130 L 386 150',
  under: 'L 386 162 L 146 198 Z',
  skirt: ['M108 243 C 128 238, 141 218, 146 186', 'M386 150 C 390 168, 404 180, 425 182'],
  shade:
    'M322 -110 L 400 -110 L 400 166 L 356 166 L 354 120 L 350 84 L 352 20 L 340 12 L 338 -36 L 324 -40 Z',
  clefts:
    'M187 44 L 196 40 L 198 100 L 192 170 L 184 170 L 188 100 Z M300 44 L 310 42 L 314 96 L 308 160 L 298 164 L 302 100 Z M286 -62 L 294 -60 L 296 -10 L 290 30 L 284 30 L 288 -12 Z',
  lit: 'M157 96 L 165 30 L 170 60 L 166 150 L 152 180 Z M200 46 L 216 44 L 214 120 L 204 168 L 196 120 Z',
  stains:
    'M222 -64 L 229 -64 L 227 -30 L 224 -12 Z M254 -64 L 264 -64 L 261 -40 L 258 -20 Z M330 -38 L 337 -38 L 335 -12 Z M208 40 L 212 8 L 220 2 L 226 14 L 230 40 Z M262 40 L 268 4 L 276 -4 L 284 10 L 288 40 Z M322 38 L 328 14 L 336 18 L 340 38 Z',
}
const PEAK: Crag = {
  cliff:
    'M454 140 L 456 118 L 458 96 L 460 72 L 462 52 L 470 49 L 477 49 L 479 30 L 481 6 L 483 -16 L 486 -36 L 491 -54 L 497 -66 L 506 -73 L 514 -77 L 522 -75 L 528 -66 L 531 -54 L 532 -43 L 540 -40 L 549 -38 L 551 -22 L 553 -4 L 555 12 L 556 23 L 566 25 L 575 27 L 577 46 L 579 70 L 581 95 L 590 97 L 597 100 L 598 124 L 599 150',
  under: 'L 599 162 L 454 154 Z',
  skirt: ['M425 182 C 444 180, 452 164, 454 140', 'M599 150 C 603 180, 624 196, 660 199'],
  shade:
    'M527 -90 L 610 -90 L 610 162 L 566 160 L 562 100 L 556 40 L 544 30 L 540 -10 L 534 -36 L 526 -44 Z',
  clefts: 'M494 -30 L 502 -28 L 506 40 L 500 120 L 492 148 L 496 60 Z',
  lit: 'M461 82 L 472 52 L 476 120 L 468 146 L 458 144 Z',
  stains: 'M500 -30 L 504 -52 L 510 -58 L 514 -44 L 516 -26 Z M486 -8 L 490 -30 L 496 -20 L 496 -4 Z M532 -30 L 538 -38 L 544 -20 L 544 -4 Z',
}
// Further off, paler: a wall on the left, a tower seen up the canyon, and a long mesa running away to the right.
const FAR =
  'M0 300 L 0 176 L 30 172 L 36 146 L 96 142 L 104 166 L 150 170 L 150 300 Z M350 300 L 350 20 L 392 14 L 398 -24 L 440 -28 L 446 10 L 500 16 L 500 300 Z M560 300 L 560 130 L 640 124 L 648 100 L 740 96 L 748 118 L 830 114 L 838 138 L 930 136 L 940 160 L 1000 166 L 1000 300 Z'
const FAR_RIM =
  'M0 176 L 30 172 L 36 146 L 96 142 L 104 166 L 146 170 M358 18 L 392 14 L 398 -24 L 440 -28 L 446 10 L 476 14 M600 127 L 640 124 L 648 100 L 740 96 L 748 118 L 830 114 L 838 138 L 930 136 L 940 160 L 1000 166'
const LEDGE = 'bottom-[36%] sm:bottom-[33%]'

// Stones are broken rock, not domes. Each is a few straight faces meeting at sharp corners, sitting a little unevenly where it meets the
// ground, and no two are the same size, squatness or lean. Some have a smaller stone or two fallen against them,
// and a big one may be cracked. They are rolled from a fixed seed, so the same stones lie in the same places on every visit.
type Spot = [x: number, y: number, width: number]

function seeded(seed: number) {
  let state = seed
  const random = () => {
    state = (state + 0x6d2b79f5) | 0
    let t = Math.imul(state ^ (state >>> 15), 1 | state)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
  return { random, between: (low: number, high: number) => low + random() * (high - low) }
}

function scatter(seed: number, spots: Spot[], keepOut?: (x: number, y: number) => boolean) {
  const { random, between } = seeded(seed)
  const round = (n: number) => Math.round(n * 10) / 10

  const outlines: string[] = []
  const cracks: string[] = []
  const lump = (x: number, y: number, width: number) => {
    const w = width * between(0.75, 1.45)
    const h = w * between(0.45, 0.85)
    const lean = between(-0.25, 0.25) * w
    const corners = 3 + Math.floor(random() * 3)
    const points = [[x, y + between(-0.5, 0.5)]]
    for (let i = 1; i < corners; i++) {
      // Corners are spread unevenly round the top, so the faces come out long and short.
      const angle = Math.PI * (1 - (i + between(-0.35, 0.35)) / corners)
      const reach = between(0.7, 1.2)
      const rise = Math.sin(angle) * h * reach
      points.push([x + w / 2 + (Math.cos(angle) * w * reach) / 2 + (lean * rise) / h, y - rise])
    }
    points.push([x + w, y + between(-0.5, 0.5)])
    // A stone that would land in the water is moved up or down the bank, by as little as it takes, until it is clear.
    // Its corners and the middle of each face are tried, so a bank can't slip between two corners.
    if (keepOut) {
      const edges = points.map(([px, py], i) => {
        const [nx, ny] = points[(i + 1) % points.length]
        return [(px + nx) / 2, (py + ny) / 2]
      })
      const wet = (dy: number) => [...points, ...edges].some(([px, py]) => keepOut(px, py + dy))
      const dy = [0, 3, -3, 6, -6, 9, -9, 12, -12, 15, -15, 18, -18, 22, -22, 26, -26, 30, -30].find((step) => !wet(step))
      if (dy === undefined) return w
      for (const point of points) point[1] += dy
      y += dy
    }
    // Straight faces from corner to corner: broken rock, sharp where it broke.
    outlines.push(`M${points.map(([px, py]) => `${round(px)} ${round(py)}`).join(' L ')} Z`)
    if (w > 13 && random() < 0.6) {
      const cx = x + w * between(0.35, 0.65)
      cracks.push(`M${round(cx)} ${round(y - h * 0.8)} L ${round(cx + between(-2, 2))} ${round(y - h * 0.45)} L ${round(cx + between(-3, 3))} ${round(y - h * 0.2)}`)
    }
    return w
  }

  for (const [x, y, width] of spots) {
    const w = lump(x, y, width)
    if (random() < 0.4) lump(x + w * between(0.7, 0.95), y + between(0, 1.5), width * between(0.35, 0.55))
    if (random() < 0.2) lump(x - width * between(0.3, 0.5), y + between(0.5, 2), width * between(0.3, 0.45))
  }
  return { outlines: outlines.join(' '), cracks: cracks.join(' ') }
}

const stroke = {
  fill: 'none',
  stroke: 'currentColor',
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  vectorEffect: 'non-scaling-stroke',
} as const

// The river comes out of the canyon between the two towers and winds down across the ground and off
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
// The water as a ring of points, walked along each curve of its outline, so a stone can be tested against it.
const SHORE = (() => {
  const numbers = WATER.match(/-?[\d.]+/g)!.map(Number)
  const commands = WATER.match(/[MCLZ]/g)!
  const ring: number[][] = []
  let at = 0
  for (const command of commands) {
    if (command === 'M' || command === 'L') {
      ring.push(numbers.slice(at, at + 2))
      at += 2
    } else if (command === 'C') {
      const [x0, y0] = ring[ring.length - 1]
      const [x1, y1, x2, y2, x3, y3] = numbers.slice(at, at + 6)
      at += 6
      for (let t = 0.125; t <= 1; t += 0.125) {
        const u = 1 - t
        ring.push([
          u * u * u * x0 + 3 * u * u * t * x1 + 3 * u * t * t * x2 + t * t * t * x3,
          u * u * u * y0 + 3 * u * u * t * y1 + 3 * u * t * t * y2 + t * t * t * y3,
        ])
      }
    }
  }
  return ring
})()

function inWater(x: number, y: number) {
  let inside = false
  for (let i = 0, j = SHORE.length - 1; i < SHORE.length; j = i++) {
    const [xi, yi] = SHORE[i]
    const [xj, yj] = SHORE[j]
    if (yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) inside = !inside
  }
  return inside
}

// Kept clear of the banks as well as the water: the bank line is drawn twice, the second copy a little down and right.
const nearWater = (x: number, y: number) =>
  [[0, 0], [-8, 0], [8, 0], [0, -7], [0, 7], [-6, -5], [6, 5], [-6, 5], [6, -5]].some(([dx, dy]) => inWater(x + dx, y + dy))

// Where the river's stones lie is rolled too, so the two banks don't match. Most lie near the water, on either
// side and at no set distance from it; a few have wandered further out. None lands on another stone, a tree or the camp.
// The box is stretched across the page, so one unit across is about one and a half down.
const PLANTED = [
  [715, 166, 46], [575, 142, 54], [690, 254, 44], // trees: foot, and half the width of the crown
  [868, 205, 95], // the camp: tents and fire
]
function strew(seed: number, count: number) {
  const { random, between } = seeded(seed)
  const spots: Spot[] = []
  for (let tries = 0; spots.length < count && tries < 2000; tries++) {
    const x = between(455, 985)
    const y = between(25, 332)
    const reach = random() < 0.75 ? between(8, 30) : between(30, 70)
    const byWater = [-reach, reach].some((dy) => inWater(x, y + dy))
    const clear =
      !inWater(x, y) &&
      PLANTED.every(([px, py, half]) => Math.abs(x + 8 - px) > half || y < py - 60 || y > py + 12) &&
      spots.every(([sx, sy]) => Math.hypot((x - sx) * 1.5, y - sy) > 46)
    if (byWater && clear) spots.push([x, y, between(8, 17)])
  }
  return spots
}

const STONES = scatter(7, strew(23, 12), nearWater)
const GRASS =
  'M560 117.1 L560.3 107.5 M565.4 115.6 L566.2 103.9 M636 204.4 L633.3 190.1 M639.8 206 L637.5 193.9 M720 248.1 L718.1 237.8 M724.6 247.5 L725.3 235 M730.1 247 L729.9 232 M846 280.5 L844.5 267.4 M851.3 281.8 L852.6 269.4 M872 288.4 L871.1 273.1 M877.4 289.5 L874.9 275.7 M882.3 288.6 L881.3 277.2 M950 316.5 L952.7 303.7 M953.6 317.5 L954.8 302.5 M700 166.2 L702.3 153.5 M704.2 164 L704.9 152.4 M708.1 166.1 L709.6 153.1 M806 195.6 L806.3 179.4 M811.2 194.2 L809.9 182.7 M826 196.4 L824.1 186.6 M830.5 195.7 L831 186.3 M930 233.2 L928.9 222.2 M935.4 232 L936.3 217.9 M940.5 232.3 L943.2 218.3'

// Three lines of current, each with its own length of dash and its own pace.
const CURRENT = [
  { dash: '26 38', run: 64, pace: '2.6s', width: 3 },
  { dash: '14 44', run: 58, pace: '3.3s', width: 2.5 },
  { dash: '18 50', run: 68, pace: '2.9s', width: 2.5 },
]

// Coloured-in drawings are two sheets, as the signpost's boards are: the colour laid down solid,
// and the crayon lines over it. Both are warped the same way, so the colour always reaches the lines, and
// neither wobbles: what stands on the ground stays put. Anything that moves does so on its own (a head in the wind, a flame).
// A tree's crown is a second pair of sheets laid over the first, so its leaves cover the trunk's lines where they meet.
function Drawn({
  viewBox,
  className,
  colour,
  children,
  crown,
}: {
  viewBox: string
  className: string
  colour: ReactNode
  children: ReactNode
  crown?: { colour: ReactNode; lines: ReactNode }
}) {
  const lines = (drawing: ReactNode) => (
    <svg viewBox={viewBox} className="chalk absolute inset-0 size-full overflow-visible">
      {drawing}
      {/* Gone over a second time, a little off the first, the way a quick sketch is. */}
      <g transform="translate(1.5 -1.5) rotate(1.6)" opacity="0.45">
        {drawing}
      </g>
    </svg>
  )
  return (
    <span aria-hidden="true" className={`block ${className}`}>
      <span className="relative block">
        <svg viewBox={viewBox} className="chalk-fill block w-full overflow-visible">
          {colour}
        </svg>
        {lines(children)}
        {crown && (
          <>
            <svg viewBox={viewBox} className="chalk-fill absolute inset-0 size-full overflow-visible">
              {crown.colour}
            </svg>
            {lines(crown.lines)}
          </>
        )}
      </span>
    </span>
  )
}

function River() {
  const box = { 'aria-hidden': true, viewBox: '0 0 1000 340', preserveAspectRatio: 'none' } as const
  const sheet = 'absolute inset-x-0 top-0 h-[340px] w-full overflow-visible'
  return (
    <>
      {/* Stones along both banks, on their own sheet so they can boil without hopping up and down. */}
      <svg {...box} className={`crayon-settled ${sheet}`}>
        <path d={STONES.outlines} {...stroke} fill={undefined} strokeLinejoin="miter" strokeWidth="3" className="fill-paper-deep text-ink/65" />
        <path d={STONES.cracks} {...stroke} strokeWidth="2" className="text-ink/45" />
      </svg>
      <svg {...box} className={`sketch text-river ${sheet}`}>
        <path d={WATER} className="fill-river/65" />
        <path d={BANKS} {...stroke} strokeWidth="4" />
        <path d={BANKS} {...stroke} strokeWidth="2.5" transform="translate(3 4)" opacity="0.5" />
        {/* Darker streaks in the water, under the moving current. */}
        <path d={STRANDS[1]} {...stroke} strokeWidth="3" strokeDasharray="70 110" transform="translate(0 5)" opacity="0.45" />
        <path d={STRANDS[2]} {...stroke} strokeWidth="3" strokeDasharray="50 130" strokeDashoffset="-60" transform="translate(0 -4)" opacity="0.45" />
        {/* Grass, scattered along both banks. */}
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

// Whatever grows is placed by its foot: `at` is the spot on the ground the trunk comes out of.
// Each tree's drawing ends exactly at the bottom of its trunk, so it stands there at any size.
function Planted({ at, className = '', children }: { at: CSSProperties; className?: string; children: ReactNode }) {
  return (
    <span className={`absolute ${className}`} style={at}>
      <span className="block -translate-x-1/2 -translate-y-full">{children}</span>
    </span>
  )
}

// Only the head of a tree moves in the wind. The trunk stays where it is rooted. No two trees keep time: each has
// its own gust, which is how far it leans, how long it takes over it, and how far into it it starts.
const WIND = 'wind [transform-box:fill-box]'
const GUSTS = [
  [2.4, 6.3, 0.8],
  [3.2, 4.9, 3.1],
  [1.8, 8.6, 5.7],
  [2.8, 7.4, 2.2],
  [2.1, 5.6, 4.4],
  [3.4, 9.3, 6.9],
].map(([lean, gust, start]) => ({ '--lean': `${lean}deg`, '--gust': `${gust}s`, animationDelay: `${-start}s` }) as CSSProperties)

// The trees of canyon country, coloured in so the paper's doodles stay behind them.
// A juniper: short, with a twisted trunk and a scrubby round head.
const JUNIPER = {
  trunk: 'M41 97 C 46 92, 47 86, 45 78 C 44 72, 46 67, 49 62 L57 62 C 53 70, 56 78, 56 84 C 56 90, 58 94, 62 97 Z',
  head: 'M50 70 C 30 75, 14 62, 23 49 C 12 39, 25 22, 40 27 C 46 12, 67 13, 71 27 C 87 25, 93 44, 81 52 C 90 65, 71 77, 50 70 Z',
}

function Juniper({ className, gust }: { className: string; gust: number }) {
  const wind = GUSTS[gust % GUSTS.length]
  return (
    <Drawn
      viewBox="0 0 100 97"
      className={className}
      colour={
        <>
          <ellipse cx="54" cy="97" rx="34" ry="5" className="fill-ink/15" />
          <path d={JUNIPER.trunk} className={BARK} />
        </>
      }
      crown={{
        colour: <path d={JUNIPER.head} className={`${LEAF} ${WIND}`} style={wind} />,
        lines: (
          <g className={`text-moss ${WIND}`} style={wind}>
            <path d={JUNIPER.head} {...ink} strokeWidth="5" />
            <path d="M30 52 L42 38 M40 60 L58 38 M56 62 L72 44" {...ink} strokeWidth="4" className="opacity-60" />
          </g>
        ),
      }}
    >
      <path d="M22 98 C 40 96, 62 99, 84 97" {...ink} strokeWidth="4" className="text-ink/45" />
      <path d="M28 97 L24 87 M34 97 L33 90 M72 97 L77 88 M78 97 L84 91" {...ink} strokeWidth="4" className="text-moss" />
      <path d={JUNIPER.trunk} {...ink} strokeWidth="5" className="text-ink/70" />
    </Drawn>
  )
}

// A cottonwood, the big shady tree that grows along the river.
const COTTONWOOD = {
  trunk: 'M47 127 C 54 120, 53 98, 56 84 L45 68 L52 65 L61 78 L72 62 L79 66 L67 86 C 65 100, 67 120, 76 127 Z',
  head: 'M60 80 C 40 88, 13 77, 18 56 C 4 44, 15 21, 36 26 C 40 8, 70 4, 79 20 C 99 14, 115 34, 104 50 C 116 67, 96 87, 78 77 C 72 83, 66 82, 60 80 Z',
}

function Cottonwood({ className, gust }: { className: string; gust: number }) {
  const wind = GUSTS[gust % GUSTS.length]
  return (
    <Drawn
      viewBox="0 0 120 127"
      className={className}
      colour={
        <>
          <ellipse cx="66" cy="127" rx="44" ry="6" className="fill-ink/15" />
          <path d={COTTONWOOD.trunk} className={BARK} />
        </>
      }
      crown={{
        colour: <path d={COTTONWOOD.head} className={`${LEAF} ${WIND}`} style={wind} />,
        lines: (
          <g className={`text-moss ${WIND}`} style={wind}>
            <path d={COTTONWOOD.head} {...ink} strokeWidth="5" />
            <path d="M28 58 L46 36 M40 68 L66 34 M60 70 L84 40 M82 66 L96 48" {...ink} strokeWidth="4" className="opacity-60" />
          </g>
        ),
      }}
    >
      <path d="M24 128 C 48 126, 78 129, 106 127" {...ink} strokeWidth="4" className="text-ink/45" />
      <path d="M30 127 L26 116 M37 127 L36 119 M88 127 L93 117 M96 127 L103 120" {...ink} strokeWidth="4" className="text-moss" />
      <path d="M47 127 C 54 120, 53 98, 56 84 M76 127 C 67 120, 65 100, 67 86 M58 100 L62 116" {...ink} strokeWidth="5" className="text-ink/70" />
    </Drawn>
  )
}

// A ponderosa pine: a tall bare trunk with its needles in clumps near the top.
const PONDEROSA = {
  trunk: 'M31 147 C 36 138, 36 90, 38 62 L44 62 C 44 90, 45 138, 51 147 Z',
  head: 'M40 7 C 30 13, 26 24, 32 30 C 18 34, 15 48, 28 52 C 13 58, 16 75, 32 74 C 40 81, 52 79, 54 72 C 69 70, 69 56, 56 52 C 67 44, 61 32, 50 30 C 56 20, 50 10, 40 7 Z',
}

function Ponderosa({ className, gust }: { className: string; gust: number }) {
  const wind = GUSTS[gust % GUSTS.length]
  return (
    <Drawn
      viewBox="0 0 80 147"
      className={className}
      colour={
        <>
          <ellipse cx="44" cy="147" rx="30" ry="5" className="fill-ink/15" />
          <path d={PONDEROSA.trunk} className={BARK} />
        </>
      }
      crown={{
        colour: <path d={PONDEROSA.head} className={`fill-[#8c9a4a] ${WIND}`} style={wind} />,
        lines: (
          <g className={`text-moss ${WIND}`} style={wind}>
            <path d={PONDEROSA.head} {...ink} strokeWidth="5" />
            <path d="M30 44 L42 30 M28 66 L46 46 M42 70 L56 56" {...ink} strokeWidth="4" className="opacity-60" />
          </g>
        ),
      }}
    >
      <path d="M12 148 C 30 146, 52 149, 72 147" {...ink} strokeWidth="4" className="text-ink/45" />
      <path d="M18 147 L14 136 M24 147 L23 140 M60 147 L64 137 M66 147 L72 141" {...ink} strokeWidth="4" className="text-moss" />
      <path d={`${PONDEROSA.trunk} M41 98 L56 88 M40 112 L27 104`} {...ink} strokeWidth="4.5" className="text-ink/70" />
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

// The far cliffs go behind the ground and the towers in front of it, with the ground's own lines over both.
function Skyline({
  d,
  width,
  className,
  back,
  front,
  line,
  children,
}: {
  d: string
  width: number
  className: string
  back?: ReactNode
  front?: ReactNode
  line?: ReactNode
  children?: ReactNode
}) {
  return (
    <svg aria-hidden="true" viewBox={`0 0 ${width} 300`} preserveAspectRatio="none" className={`absolute inset-0 size-full overflow-visible ${className}`}>
      {back}
      <path d={`${d} L ${width} 300 L 0 300 Z`} className="fill-slope" />
      {front}
      <g className="crayon text-ink/65">
        {line ?? <path d={d} {...stroke} strokeWidth="5" />}
        {children}
      </g>
    </svg>
  )
}

// One of the narrow page's towers, coloured in solid. `foot` closes its outline along the bottom.
function Tower({ rock, foot }: { rock: Rock; foot: string }) {
  return (
    <>
      <path d={`${rock.outline} ${foot}`} className="fill-scree" />
      <g className="coat">
        <path d={rock.wall} className="fill-redrock" />
        <path d={rock.blush} className="fill-blush" />
        <path d={rock.pale} className="fill-whiterock" />
        {rock.shade && <path d={rock.shade} className="fill-redrock-deep/30" />}
      </g>
    </>
  )
}

// A run of colour between two points, in the drawing's own measure.
function Run({ id, from, to, children }: { id: string; from: [number, number]; to: [number, number]; children: ReactNode }) {
  return (
    <linearGradient id={id} gradientUnits="userSpaceOnUse" x1={from[0]} y1={from[1]} x2={to[0]} y2={to[1]}>
      {children}
    </linearGradient>
  )
}

// One of the wide page's towers, coloured in. `id` names what it is coloured with:
// `-rock` is the wall's colour from its top down, `-skirt` goes from the wall's red to the ground's own colour, reaching
// it along the line the ground runs on under that tower, and `-foot` thins the wall out across the line its foot runs on.
// So the red runs down the wall, through the skirt and into the ground in one piece, with no edge anywhere.
function Crag({ id, crag, foot }: { id: string; crag: Crag; foot: string }) {
  const mask = `url(#${id}-foot)`
  const wall = `${crag.cliff} ${crag.under}`
  return (
    <>
      <mask id={`${id}-foot`} maskUnits="userSpaceOnUse" x="0" y="-150" width="1000" height="450">
        <rect x="0" y="-150" width="1000" height="450" fill={`url(#${id}-fade)`} />
      </mask>
      <clipPath id={`${id}-wall`}>
        <path d={wall} />
      </clipPath>
      <path d={`${crag.skirt[0]} ${crag.cliff.replace('M', 'L')} ${crag.skirt[1].replace('M', 'L')} ${foot}`} fill={`url(#${id}-skirt)`} />
      <g mask={mask} className="coat">
        <path d={wall} fill={`url(#${id}-rock)`} />
        <g clipPath={`url(#${id}-wall)`}>
          <path d={crag.stains} className="fill-redrock/45" />
          <path d={crag.lit} className="fill-whiterock/20" />
          <path d={crag.clefts} className="fill-redrock-deep/20" />
          <path d={crag.shade} className="fill-redrock-deep/30" />
        </g>
      </g>
    </>
  )
}

const SKIRT = (
  <>
    <stop offset="0.25" stopColor="var(--color-redrock)" />
    <stop offset="0.65" stopColor="var(--color-scree)" />
    <stop offset="1" stopColor="var(--color-slope)" />
  </>
)
const FADE = (
  <>
    <stop offset="0" stopColor="white" />
    <stop offset="1" stopColor="black" />
  </>
)

function FarCliffs() {
  return (
    <>
      <path d={FAR} className="coat fill-haze" />
      <g className="chalk text-ink/30">
        <path d={FAR_RIM} {...stroke} strokeWidth="3" />
        <path d="M44 158 L 92 155 M404 -10 L 436 -13 M656 112 L 736 108 M756 128 L 826 125 M846 148 L 926 146" {...stroke} strokeWidth="2.5" />
      </g>
    </>
  )
}

// The towers, coloured in and then drawn over.
function Towers() {
  return (
    <>
      {/* The temple is pale under a red cap, the peak pale to its top. Each turns red further down. */}
      <Run id="temple-rock" from={[0, -104]} to={[0, 60]}>
        <stop offset="0.2" stopColor="var(--color-redrock)" />
        <stop offset="0.27" stopColor="var(--color-whiterock)" />
        <stop offset="0.5" stopColor="var(--color-whiterock)" />
        <stop offset="0.72" stopColor="var(--color-blush)" />
        <stop offset="0.95" stopColor="var(--color-redrock)" />
      </Run>
      <Run id="peak-rock" from={[0, -80]} to={[0, 30]}>
        <stop offset="0.3" stopColor="var(--color-whiterock)" />
        <stop offset="0.6" stopColor="var(--color-blush)" />
        <stop offset="1" stopColor="var(--color-redrock)" />
      </Run>
      <Run id="temple-skirt" from={[254, 151]} to={[266, 212]}>
        {SKIRT}
      </Run>
      <Run id="peak-skirt" from={[546, 139]} to={[542, 190.5]}>
        {SKIRT}
      </Run>
      <Run id="temple-fade" from={[260, 128]} to={[267, 176]}>
        {FADE}
      </Run>
      <Run id="peak-fade" from={[529, 108]} to={[525, 157]}>
        {FADE}
      </Run>
      <Crag id="temple" crag={TEMPLE} foot="L 425 300 L 108 300 Z" />
      <Crag id="peak" crag={PEAK} foot="L 660 300 L 425 300 Z" />

      <g className="crayon-calm">
        <path d={`${TEMPLE.cliff} ${PEAK.cliff}`} {...stroke} strokeWidth="5" className="text-ink/70" />
        {/* A few cracks, running down the faces from the rims. */}
        <path
          d="M206 -60 L 205 -38 L 208 -16 L 206 6 M300 -62 L 298 -40 L 301 -18 L 299 4 M240 40 L 242 70 L 239 104 L 241 138 L 239 164 M334 30 L 336 64 L 333 100 L 335 150 M170 34 L 168 66 L 170 100 M188 48 L 186 84 L 189 124 L 187 160 M510 -70 L 508 -40 L 511 -8 L 509 30 L 512 70 L 510 118 M568 30 L 566 62 L 569 96 L 567 122 M474 54 L 472 86 L 474 122"
          {...stroke}
          strokeWidth="3"
          className="text-ink/35"
        />
        {/* Ledges, where one step of the rock ends and the next begins, in short broken lengths. */}
        <path d="M188 44 L 204 41 M222 39 L 252 36 M300 22 L 330 18 M340 16 L 356 12 M151 122 L 157 119 M371 80 L 362 82 M463 52 L 477 50 M556 24 L 544 26 M582 94 L 570 96 M530 -46 L 520 -44" {...stroke} strokeWidth="4" className="text-ink/60" />
        {/* The beds the rock is laid down in show here and there, not right across. */}
        <path d="M194 70 L 236 68 M256 74 L 290 72 M310 66 L 366 62 M160 132 L 176 131 M194 124 L 250 120 M272 126 L 330 122 M346 116 L 380 114 M200 152 L 244 149 M300 146 L 340 144 M162 76 L 176 75 M220 -84 L 250 -86 M256 -80 L 266 -81 M464 100 L 500 98 M516 104 L 560 102 M476 70 L 504 68 M546 66 L 574 68 M486 14 L 506 12 M518 16 L 550 14 M462 126 L 490 124 M548 124 L 594 126" {...stroke} strokeWidth="3" className="text-redrock-deep" />
        <path d="M200 -34 L 226 -36 M246 -30 L 290 -33 M326 -20 L 348 -19 M198 -8 L 240 -10 M280 -44 L 312 -46 M494 -48 L 506 -50 M516 -52 L 528 -50" {...stroke} strokeWidth="3" className="text-ink/20" />
        {/* A few strokes across the faces in shade, and a chip here and there. */}
        <path d="M352 -24 L 342 -10 M368 34 L 356 52 M382 104 L 366 126 M552 -6 L 542 8 M574 48 L 560 68 M592 104 L 578 124" {...stroke} strokeWidth="3" className="text-ink/30" />
        <path d="M222 92 l 4 3 M312 96 l 4 2 M318 -14 l 4 2 M526 90 l 4 2 M176 144 l 4 2 M276 -50 l 3 2 M490 40 l 3 3" {...stroke} strokeWidth="3.5" className="text-ink/40" />

        {/* The skirts: their edges, running out level with the ground. */}
        <path d={[...TEMPLE.skirt, ...PEAK.skirt].join(' ')} {...stroke} strokeWidth="4" className="text-ink/50" />
        {/* Gullies, steep under the wall and fanning out as they come down. */}
        <path
          d="M178 182 C 174 198, 164 214, 146 228 M216 176 C 214 194, 206 212, 192 228 M258 170 C 258 190, 254 208, 247 224 M300 166 C 302 184, 304 202, 308 216 M340 162 C 344 180, 352 194, 364 206 M372 158 C 378 170, 390 181, 406 187 M476 152 C 472 166, 462 178, 446 185 M508 158 C 508 174, 506 188, 501 200 M544 158 C 548 174, 555 187, 564 198 M580 156 C 588 172, 602 186, 626 196"
          {...stroke}
          strokeWidth="3"
          className="text-redrock-deep/55"
        />
        {/* Part of the way down, a harder band stands out as a broken ledge. */}
        <path d="M152 204 L 190 200 M206 200 L 240 196 M268 194 L 296 191 M318 190 L 352 185 M454 174 L 470 176 M488 178 L 500 178 M518 178 L 548 178 M572 180 L 600 181" {...stroke} strokeWidth="3.5" className="text-ink/40" />
        {/* Scrub on the skirts, and a few trees on top of the temple. */}
        <path d="M196 186 q 5 -10 10 0 M236 206 q 5 -10 10 0 M280 180 q 5 -10 10 0 M322 204 q 5 -10 10 0 M384 174 q 4 -8 8 0 M458 162 q 4 -8 8 0 M522 168 q 5 -10 10 0 M586 170 q 5 -10 10 0 M226 -107 q 4 -9 8 0 M242 -105 q 4 -9 8 0 M328 -38 q 4 -8 8 0" {...stroke} strokeWidth="4" className="text-moss" />
      </g>

      {/* Stones that have come down, thickest at the bottom of the slope and thinning out across the ground. */}
      <g className="crayon-settled">
        <path d={SCREE.outlines} {...stroke} fill={undefined} strokeLinejoin="miter" strokeWidth="3" className="fill-paper-deep text-ink/55" />
        <path d={SCREE.cracks} {...stroke} strokeWidth="2" className="text-ink/40" />
      </g>
    </>
  )
}

const SCREE = scatter(19, [
  [160, 236, 13], [176, 240, 8], [262, 228, 12], [338, 214, 10], [350, 220, 8], [478, 196, 10],
  [536, 206, 14], [604, 204, 10], [220, 252, 8], [306, 240, 7], [560, 222, 8], [196, 244, 6], [584, 214, 6],
])

// On a narrow page there is only room for the shelf, so a tower stands at each edge of it, half off the page.
type Rock = { outline: string; wall: string; blush: string; pale: string; shade?: string }
const LEFT: Rock = {
  outline: 'M0 -120 L 44 -124 L 48 -60 L 52 20 L 72 26 L 76 110 L 80 170 C 86 182, 92 190, 100 196',
  wall: 'M0 20 L 52 20 L 72 26 L 76 110 L 80 170 C 60 180, 40 168, 20 176 L 0 178 Z',
  blush: 'M0 -30 C 16 -26, 34 -34, 49 -30 L 52 20 L 0 20 Z',
  pale: 'M0 -120 L 44 -124 L 48 -60 L 49 -30 C 34 -34, 16 -26, 0 -30 Z',
  shade: 'M30 -123 L 44 -124 L 48 -60 L 52 20 L 72 26 L 76 110 L 80 170 L 58 174 L 54 100 L 46 26 L 38 20 L 34 -60 Z',
}
const RIGHT: Rock = {
  outline: 'M318 192 C 326 180, 332 170, 336 158 L 340 90 L 344 30 L 358 26 L 362 -40 L 368 -84 L 380 -100 L 392 -96 L 400 -80',
  wall: 'M336 158 L 340 90 L 344 30 L 358 26 L 361 -20 L 400 -22 L 400 166 C 384 172, 368 160, 352 166 Z',
  blush: 'M361 -20 L 363 -50 C 376 -46, 388 -54, 400 -50 L 400 -22 Z',
  pale: 'M363 -50 L 368 -84 L 380 -100 L 392 -96 L 400 -80 L 400 -50 C 388 -54, 376 -46, 363 -50 Z',
}

function SideTowers() {
  return (
    <>
      <Tower rock={LEFT} foot="L 100 300 L 0 300 Z" />
      <Tower rock={RIGHT} foot="L 400 300 L 318 300 Z" />
      <g className="crayon">
        <g className="text-ink/70">
          <path d={LEFT.outline} {...stroke} strokeWidth="5" />
          <path d={RIGHT.outline} {...stroke} strokeWidth="5" />
          <path d="M0 20 L 52 20 M358 26 L 400 24" {...stroke} strokeWidth="4" />
        </g>
        <path d="M6 54 L 46 52 M10 88 L 68 84 M4 122 L 60 118 M12 152 L 74 148 M348 62 L 394 60 M346 100 L 382 97 M344 134 L 396 130 M366 4 L 396 2" {...stroke} strokeWidth="3.5" className="text-redrock-deep" />
        <path d="M14 -116 L 13 -70 M30 -118 L 31 -80 M20 24 L 19 62 M62 32 L 63 72 M376 -92 L 375 -62 M384 -16 L 385 22 M368 32 L 369 72" {...stroke} strokeWidth="3" className="text-ink/40" />
        <path d="M24 196 q 5 -10 10 0 M56 190 q 5 -10 10 0 M350 180 q 5 -10 10 0 M380 184 q 5 -10 10 0" {...stroke} strokeWidth="4" className="text-moss" />
      </g>
    </>
  )
}

// The page ends in canyon country, drawn right across it. The signpost stands on a flat shelf of the ground,
// one board for each place you can go from here, and the last words are written on its side.
export default function Footer() {
  return (
    <footer className="relative mt-36 sm:mt-24">
      <div className="relative h-44 sm:h-[clamp(13rem,34svh,18rem)]">
        <Skyline d={NARROW} width={400} className="sm:hidden" back={<SideTowers />}>
          <path d="M361 214 L359 230 M36 240 L33 254" {...stroke} strokeWidth="4" />
        </Skyline>
        <Skyline d={WIDE} width={1000} className="hidden sm:block" back={<FarCliffs />} front={<Towers />} line={<path d={`${BENCH} M660 199 ${SHELF}`} {...stroke} strokeWidth="5" />}>
          {/* A few strokes where the ground steps down, and scrub out past the last of the stones. */}
          <path d="M912 238 L908 256 M40 258 L74 256" {...stroke} strokeWidth="4" />
          <path d="M196 244 q 5 -10 10 0 M288 232 q 5 -10 10 0 M396 208 q 4 -8 8 0 M516 214 q 5 -10 10 0 M352 244 q 4 -8 8 0" {...stroke} strokeWidth="4" className="text-moss" />
        </Skyline>

        {/* Trees on the level ground either side, and birds over the canyon. */}
        <Planted at={{ left: '4.5%', top: '82%' }} className="hidden sm:block">
          <Ponderosa gust={0} className="w-9" />
        </Planted>
        <Planted at={{ left: '8.6%', top: '81.5%' }} className="hidden sm:block">
          <Juniper gust={1} className="w-11" />
        </Planted>
        <Planted at={{ left: '86%', top: '65.7%' }} className="hidden md:block">
          <Juniper gust={2} className="w-12" />
        </Planted>
        <Birds className="absolute -top-[52%] left-[39%] hidden w-24 text-ink/55 sm:block" />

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
        {/* Cottonwoods on the banks, each a little back from the water, and a juniper further down. */}
        <Planted at={{ left: '71.5%', top: 166 }}>
          <Cottonwood gust={3} className="w-16" />
        </Planted>
        <Planted at={{ left: '57.5%', top: 142 }}>
          <Cottonwood gust={4} className="w-20" />
        </Planted>
        <Planted at={{ left: '69%', top: 254 }}>
          <Juniper gust={5} className="w-16" />
        </Planted>
        <Camp className="absolute top-[100px] right-[4%] w-56 xl:w-64" />
      </div>
    </footer>
  )
}
