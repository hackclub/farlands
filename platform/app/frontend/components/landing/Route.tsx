import { useEffect, useRef, useState } from 'react'
import type { CSSProperties } from 'react'

type Point = { x: number; y: number; bold: boolean; dot: boolean }
type Leg = { d: string; left: number; top: number; width: number; height: number; from: number; to: number; bold: boolean; dot: [number, number] | null }

const PAD = 16
const DASH = 16
const GAP = 18

// How much page the drawing is averaged over. A multiple of 32.
const WINDOW = 800

// How far the drawing may trail behind the scroll line; the rest of the window lies ahead of it.
const BEHIND = 260

// A spot the trail passes through. Put these wherever the page has room for it; the trail is
// drawn through whichever of them are showing, so different screen sizes can take different ways.
// `start` picks the pencil up and begins a new stretch from here.
// `bold` goes over the trail again between two such points, for a stretch that is meant to be read.
// `dot` leaves a full stop where the trail arrives.
type Mark = { className?: string; start?: boolean; bold?: boolean; dot?: boolean; style?: CSSProperties }

export function Waypoint({ className = '', start = false, bold = false, dot = false, style }: Mark) {
  return <i aria-hidden="true" data-route={start ? 'start' : 'on'} data-bold={bold || undefined} data-dot={dot || undefined} style={style} className={`pointer-events-none absolute size-0 ${className}`} />
}

// A run of waypoints placed together: `points` are pixel offsets from wherever `className` puts it.
// A third number of 1 marks a point as bold, and 2 as a dot.
export function Trace({ className = '', points }: { className?: string; points: number[][] }) {
  return (
    <span aria-hidden="true" className={`pointer-events-none absolute size-0 ${className}`}>
      {points.map(([x, y, bold], index) => (
        <Waypoint key={index} bold={bold === 1} dot={bold === 2} style={{ left: x, top: y }} />
      ))}
    </span>
  )
}

// Smooth curve through the points: each one leans towards its neighbours.
function legsThrough(points: Point[]): Leg[] {
  const legs: Leg[] = []

  for (let i = 0; i < points.length - 1; i++) {
    const before = points[Math.max(i - 1, 0)]
    const a = points[i]
    const b = points[i + 1]
    const after = points[Math.min(i + 2, points.length - 1)]
    // A handle is never longer than a fraction of its own leg, or a short leg after a long one overshoots and kinks.
    const reach = Math.hypot(b.x - a.x, b.y - a.y) * 0.4
    const lean = (x: number, y: number) => {
      const scale = Math.min(1, reach / Math.max(Math.hypot(x, y), 1))
      return { x: x * scale, y: y * scale }
    }
    const out = lean((b.x - before.x) / 5, (b.y - before.y) / 5)
    const back = lean((after.x - a.x) / 5, (after.y - a.y) / 5)
    const c1 = { ...a, x: a.x + out.x, y: a.y + out.y }
    const c2 = { ...b, x: b.x - back.x, y: b.y - back.y }

    const xs = [a.x, b.x, c1.x, c2.x]
    const ys = [a.y, b.y, c1.y, c2.y]
    const left = Math.min(...xs) - PAD
    const top = Math.min(...ys) - PAD
    const at = (p: Point) => `${(p.x - left).toFixed(1)} ${(p.y - top).toFixed(1)}`

    legs.push({
      d: `M${at(a)} C ${at(c1)}, ${at(c2)}, ${at(b)}`,
      left,
      top,
      width: Math.max(...xs) - left + PAD,
      height: Math.max(...ys) - top + PAD,
      from: a.y,
      to: b.y,
      bold: a.bold && b.bold,
      dot: b.dot ? [b.x - left, b.y - top] : null,
    })
  }

  return legs
}

// The dashed trail that runs down the page, drawn in as you scroll and left behind you once
// walked. It lies under everything else, so it disappears behind photos and comes out the other side.
// Each leg is its own small drawing, which keeps the crayon filter cheap.
export default function Route({ className = '' }: { className?: string }) {
  const root = useRef<HTMLDivElement>(null)
  const walked = useRef(0)
  const drawn = useRef(0)
  const [legs, setLegs] = useState<Leg[]>([])

  // Find the waypoints and lay the legs between them, again whenever the page changes size.
  useEffect(() => {
    const page = root.current?.parentElement
    if (!page) return

    let frame = 0
    const measure = () => {
      const origin = page.getBoundingClientRect()
      const stretches: Point[][] = []

      page.querySelectorAll<HTMLElement>('[data-route]').forEach((mark) => {
        if (!mark.getClientRects().length) return
        const box = mark.getBoundingClientRect()
        if (mark.dataset.route === 'start' || !stretches.length) stretches.push([])
        stretches[stretches.length - 1].push({ x: box.left - origin.left, y: box.top - origin.top, bold: 'bold' in mark.dataset, dot: 'dot' in mark.dataset })
      })

      // Legs are walked in order, each one beginning no higher than the last one ended.
      // Loops and level ground are each given a little scrolling of their own; if that runs the
      // trail on past where it really ends, the whole walk is squeezed back to finish there.
      let reached = 0
      const paced = stretches.flatMap(legsThrough).map((leg) => {
        const from = Math.max(leg.from, reached)
        reached = Math.max(leg.to, from + 40)
        return { ...leg, from, to: reached }
      })
      const first = paced[0]?.from ?? 0
      const last = Math.max(...stretches.flat().map((point) => point.y), first + 1)
      const squeeze = Math.min(1, (last - first) / Math.max(reached - first, 1))
      const next = paced.map((leg) => ({ ...leg, from: first + (leg.from - first) * squeeze, to: first + (leg.to - first) * squeeze }))

      setLegs((current) => (JSON.stringify(current) === JSON.stringify(next) ? current : next))
    }

    const watcher = new ResizeObserver(() => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(measure)
    })
    watcher.observe(page)
    measure()

    return () => {
      watcher.disconnect()
      cancelAnimationFrame(frame)
    }
  }, [])

  // Uncover the trail as far as the reader has scrolled.
  useEffect(() => {
    const node = root.current
    const page = node?.parentElement
    if (!node || !page) return

    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const covers = [...node.querySelectorAll<SVGPathElement>('[data-cover]')]
    const lines = [...node.querySelectorAll<SVGPathElement>('[data-line]')]
    const lengths = covers.map((cover) => cover.getTotalLength())

    // Keep the dashes in step from one leg to the next.
    let run = 0
    lengths.forEach((length, i) => {
      lines[i].style.strokeDashoffset = String(run % (DASH + GAP))
      covers[i].style.strokeDasharray = `${length + 1} ${length + 3}`
      run += length
    })

    const starts = lengths.map((_, i) => lengths.slice(0, i).reduce((sum, length) => sum + length, 0))

    // How much trail lies above a line across the page, as a length along it.
    const above = (line: number) => legs.reduce((sum, leg, i) => sum + lengths[i] * Math.min(1, Math.max(0, (line - leg.from) / (leg.to - leg.from))), 0)

    // The trail packs far more of itself into some stretches of page than others (a loop, the run
    // under the strip), so drawing strictly to the scroll line would crawl and then race. Instead the
    // amount due is averaged over a long window of page, which evens the pace out, and only held to
    // within a little way of the line, which sits low in the window so the pencil keeps ahead of the reader. Reaching the foot of the page finishes it.
    const STEP = 16
    const first = legs[0]?.from ?? 0
    const base = first - WINDOW
    const count = Math.ceil(((legs[legs.length - 1]?.to ?? 0) + WINDOW - base) / STEP) + 1
    const sums = [0]
    for (let k = 0; k < count + WINDOW / STEP; k++) sums.push(sums[k] + above(base + k * STEP - BEHIND))
    const table = Array.from({ length: count }, (_, k) => {
      const line = base + k * STEP
      const mean = (sums[k + WINDOW / STEP] - sums[k]) / (WINDOW / STEP)
      return Math.max(above(line - BEHIND), Math.min(above(line + 230), mean))
    })

    const due = () => {
      const head = window.innerHeight * 0.66 - page.getBoundingClientRect().top
      const ended = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 4
      walked.current = still || ended ? Infinity : Math.max(walked.current, head)
      const at = Math.min(count - 1, Math.max(0, (walked.current - base) / STEP))
      const low = Math.floor(at)
      return table[low] + ((table[Math.min(low + 1, count - 1)] ?? table[low]) - table[low]) * (at - low)
    }

    const show = (length: number) => {
      legs.forEach((_, i) => {
        const done = Math.min(lengths[i], Math.max(0, length - starts[i]))
        const offset = (lengths[i] + 1 - done).toFixed(1)
        if (covers[i].style.strokeDashoffset !== offset) covers[i].style.strokeDashoffset = offset
        const dot = covers[i].ownerSVGElement?.querySelector<SVGCircleElement>('[data-dot]')
        if (dot) dot.style.opacity = done >= lengths[i] - 1 ? '1' : '0'
      })
    }

    // The pencil eases after the amount due, so it never jumps.
    let frame = 0
    let last = 0
    const step = (now: number) => {
      const target = due()
      const elapsed = last ? Math.min(now - last, 50) / 1000 : 0
      last = now

      if (still) drawn.current = target
      else if (target > drawn.current) drawn.current += (target - drawn.current) * (1 - Math.exp(-elapsed * 10))
      show(drawn.current)

      if (target - drawn.current > 0.5) frame = requestAnimationFrame(step)
      else {
        frame = 0
        last = 0
      }
    }
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(step)
    }

    drawn.current = Math.min(drawn.current, starts[starts.length - 1] + lengths[lengths.length - 1] || 0)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      cancelAnimationFrame(frame)
    }
  }, [legs])

  return (
    <div ref={root} aria-hidden="true" className={`pointer-events-none absolute inset-0 -z-10 ${className}`}>
      {legs.map((leg, i) => (
        <svg
          key={i}
          width={leg.width}
          height={leg.height}
          viewBox={`0 0 ${leg.width} ${leg.height}`}
          style={{ left: leg.left, top: leg.top }}
          className="crayon absolute overflow-visible"
        >
          <mask id={`route-${i}`} maskUnits="userSpaceOnUse" x="0" y="0" width={leg.width} height={leg.height}>
            <path data-cover d={leg.d} fill="none" stroke="white" strokeWidth="14" style={{ strokeDashoffset: 99999, strokeDasharray: '99999 99999' }} />
          </mask>
          <path
            data-line
            d={leg.d}
            mask={`url(#route-${i})`}
            fill="none"
            stroke="currentColor"
            strokeWidth={leg.bold ? 8 : 5}
            strokeLinecap="round"
            strokeDasharray={leg.bold ? `${DASH} 12` : `${DASH} ${GAP}`}
          />
          {leg.dot && <circle data-dot cx={leg.dot[0]} cy={leg.dot[1]} r="10" fill="currentColor" style={{ opacity: 0, transition: 'opacity 0.2s' }} />}
        </svg>
      ))}
    </div>
  )
}
