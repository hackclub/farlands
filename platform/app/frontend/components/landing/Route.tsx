import { useEffect, useRef, useState } from 'react'
import type { CSSProperties } from 'react'

type Point = { x: number; y: number }
type Leg = { d: string; left: number; top: number; width: number; height: number; from: number; to: number }

const PAD = 16
const DASH = 16
const GAP = 18

// A spot the trail passes through. Put these wherever the page has room for it; the trail is
// drawn through whichever of them are showing, so different screen sizes can take different ways.
// `start` picks the pencil up and begins a new stretch from here.
export function Waypoint({ className = '', start = false, style }: { className?: string; start?: boolean; style?: CSSProperties }) {
  return <i aria-hidden="true" data-route={start ? 'start' : 'on'} style={style} className={`pointer-events-none absolute size-0 ${className}`} />
}

// A run of waypoints placed together: `points` are pixel offsets from wherever `className` puts it.
export function Trace({ className = '', points }: { className?: string; points: number[][] }) {
  return (
    <span aria-hidden="true" className={`pointer-events-none absolute size-0 ${className}`}>
      {points.map(([x, y], index) => (
        <Waypoint key={index} style={{ left: x, top: y }} />
      ))}
    </span>
  )
}

// Points for one full turn of the trail, the way a pen loops when it wanders: it arrives travelling
// towards `heading` (degrees clockwise from due right), goes once round and carries on the same way.
export function loop(heading: number, radius: number, clockwise = true) {
  const turn = (clockwise ? 1 : -1) * (Math.PI / 3)
  const h = (heading * Math.PI) / 180
  const side = clockwise ? 1 : -1
  const centre = { x: -Math.sin(h) * radius * side, y: Math.cos(h) * radius * side }
  const points: number[][] = []

  // Six points round the circle, set between where it arrives and where it leaves.
  for (let k = 0; k < 6; k++) {
    const cos = Math.cos(turn * (k + 0.5))
    const sin = Math.sin(turn * (k + 0.5))
    points.push([centre.x + (-centre.x * cos + centre.y * sin), centre.y + (-centre.x * sin - centre.y * cos)])
  }

  return points.map(([x, y]) => [Math.round(x), Math.round(y)])
}

// Smooth curve through the points: each one leans towards its neighbours.
function legsThrough(points: Point[]): Leg[] {
  const legs: Leg[] = []

  for (let i = 0; i < points.length - 1; i++) {
    const before = points[Math.max(i - 1, 0)]
    const a = points[i]
    const b = points[i + 1]
    const after = points[Math.min(i + 2, points.length - 1)]
    const c1 = { x: a.x + (b.x - before.x) / 5, y: a.y + (b.y - before.y) / 5 }
    const c2 = { x: b.x - (after.x - a.x) / 5, y: b.y - (after.y - a.y) / 5 }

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
        stretches[stretches.length - 1].push({ x: box.left - origin.left, y: box.top - origin.top })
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

  // Uncover each leg as far as the reader has scrolled.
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
      covers[i].style.strokeDasharray = `${length + 1} ${length + 1}`
      run += length
    })

    let frame = 0
    const draw = () => {
      const head = window.innerHeight * 0.72 - page.getBoundingClientRect().top
      walked.current = still ? Infinity : Math.max(walked.current, head)

      legs.forEach((leg, i) => {
        const done = Math.min(1, Math.max(0, (walked.current - leg.from) / (leg.to - leg.from)))
        const offset = String(((lengths[i] + 1) * (1 - done)).toFixed(1))
        if (covers[i].style.strokeDashoffset !== offset) covers[i].style.strokeDashoffset = offset
      })
    }
    const onScroll = () => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(draw)
    }

    draw()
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
            <path data-cover d={leg.d} fill="none" stroke="white" strokeWidth="14" strokeLinecap="round" style={{ strokeDashoffset: 99999, strokeDasharray: '99999 99999' }} />
          </mask>
          <path
            data-line
            d={leg.d}
            mask={`url(#route-${i})`}
            fill="none"
            stroke="currentColor"
            strokeWidth="5"
            strokeLinecap="round"
            strokeDasharray={`${DASH} ${GAP}`}
          />
        </svg>
      ))}
    </div>
  )
}
