import { useEffect, useRef, useState } from 'react'
import type { KeyboardEvent, PointerEvent, ReactNode } from 'react'

const line = { fill: 'none', stroke: 'currentColor', strokeLinecap: 'round', strokeLinejoin: 'round', strokeWidth: 10 } as const

// The controls are drawn like the rest of the page: a few pencil strokes each.
const ICONS = {
  play: 'M30 18 L80 50 L30 82 Z',
  pause: 'M34 20 L32 80 M68 20 L66 80',
  sound: 'M12 40 L30 40 L52 20 L52 80 L30 60 L12 60 Z M68 36 C 78 44, 78 56, 68 64 M80 22 C 98 40, 98 60, 80 78',
  muted: 'M12 40 L30 40 L52 20 L52 80 L30 60 L12 60 Z M68 38 L92 62 M92 38 L68 62',
  grow: 'M14 38 L14 14 L38 14 M62 14 L86 14 L86 38 M86 62 L86 86 L62 86 M38 86 L14 86 L14 62',
  shrink: 'M38 14 L38 38 L14 38 M62 14 L62 38 L86 38 M86 62 L62 62 L62 86 M38 86 L38 62 L14 62',
}

// The big play button: a block of crayon with a thick side, and the arrow drawn on it.
const SLAB = 'M16 14 C 40 9, 66 12, 86 15 C 90 38, 88 64, 87 86 C 62 90, 38 88, 14 87 C 11 62, 12 38, 16 14 Z'
const ARROW = 'M39 29 C 51 36, 62 43, 72 51 C 61 58, 50 66, 38 73 C 39 58, 38 44, 39 29 Z'

function Widget({ icon, label, onClick, children }: { icon: keyof typeof ICONS; label: string; onClick: () => void; children?: ReactNode }) {
  return (
    <button
      type="button"
      aria-label={label}
      onClick={onClick}
      className="size-8 shrink-0 cursor-pointer text-paper transition-transform hover:scale-115 hover:-rotate-6 hover:text-ember focus-visible:text-ember sm:size-10"
    >
      <svg aria-hidden="true" viewBox="0 0 100 100" className="pencil size-full overflow-visible">
        <path d={ICONS[icon]} {...line} />
      </svg>
      {children}
    </button>
  )
}

// The progress line is a wavy stroke, so the marker has to ride up and down with it.
// These are the stroke's two curves (in its 200x20 drawing space), sampled once into points.
const WAVE = 'M2 11 C 40 7, 70 14, 110 9 S 170 8, 198 11'
const CURVES = [
  [2, 11, 40, 7, 70, 14, 110, 9],
  [110, 9, 150, 4, 170, 8, 198, 11],
]
const POINTS = CURVES.flatMap(([x0, y0, x1, y1, x2, y2, x3, y3]) =>
  Array.from({ length: 41 }, (_, i) => {
    const t = i / 40
    const u = 1 - t
    return [
      u * u * u * x0 + 3 * u * u * t * x1 + 3 * u * t * t * x2 + t * t * t * x3,
      u * u * u * y0 + 3 * u * u * t * y1 + 3 * u * t * t * y2 + t * t * t * y3,
    ]
  }),
)

// Where on the line the marker sits for a given progress, as fractions of the track's box.
function onWave(progress: number) {
  const x = 2 + 196 * Math.min(1, Math.max(0, progress))
  const next = Math.max(1, POINTS.findIndex(([px]) => px >= x))
  const [ax, ay] = POINTS[next - 1]
  const [bx, by] = POINTS[next]
  const y = bx === ax ? ay : ay + ((x - ax) / (bx - ax)) * (by - ay)
  return { left: x / 200, top: y / 20 }
}

type FullscreenVideo = HTMLVideoElement & { webkitEnterFullscreen?: () => void }

// A video file with hand-drawn controls instead of the browser's own: play, a scribbled
// progress line, mute and fullscreen. Click the picture to pause. The controls stay up while
// paused and tuck away a moment after the pointer stops moving.
export default function Player({ src, onState }: { src: string; onState?: (state: { playing: boolean; muted: boolean }) => void }) {
  const box = useRef<HTMLDivElement>(null)
  const film = useRef<FullscreenVideo>(null)
  const idle = useRef<number>(undefined)

  const [started, setStarted] = useState(false)
  const [playing, setPlaying] = useState(false)
  const [muted, setMuted] = useState(false)
  const [full, setFull] = useState(false)
  const [awake, setAwake] = useState(false)
  const [progress, setProgress] = useState(0)

  // Tells the set it is playing on, so its dials can follow.
  useEffect(() => {
    onState?.({ playing, muted })
  }, [onState, playing, muted])

  useEffect(() => {
    const changed = () => setFull(document.fullscreenElement === box.current)
    document.addEventListener('fullscreenchange', changed)
    return () => {
      document.removeEventListener('fullscreenchange', changed)
      window.clearTimeout(idle.current)
    }
  }, [])

  function wake() {
    setAwake(true)
    window.clearTimeout(idle.current)
    idle.current = window.setTimeout(() => setAwake(false), 2500)
  }

  function toggle() {
    const video = film.current
    if (!video) return
    if (video.paused) void video.play()
    else video.pause()
  }

  function toggleMute() {
    const video = film.current
    if (!video) return
    video.muted = !video.muted
    setMuted(video.muted)
  }

  function toggleFull() {
    // iPhones only let the video itself go fullscreen, so that is the fallback.
    const fallback = () => film.current?.webkitEnterFullscreen?.()
    if (document.fullscreenElement) void document.exitFullscreen()
    else if (box.current?.requestFullscreen) box.current.requestFullscreen().catch(fallback)
    else fallback()
  }

  function seekTo(ratio: number) {
    const video = film.current
    if (!video || !Number.isFinite(video.duration)) return
    video.currentTime = Math.min(1, Math.max(0, ratio)) * video.duration
    setProgress(video.currentTime / video.duration)
  }

  function drag(event: PointerEvent<HTMLDivElement>) {
    if (event.type === 'pointermove' && event.buttons !== 1) return
    const track = event.currentTarget.getBoundingClientRect()
    seekTo(((event.clientX - track.left) / track.width - 0.01) / 0.98)
  }

  function nudge(event: KeyboardEvent<HTMLDivElement>) {
    const video = film.current
    if (!video || !Number.isFinite(video.duration)) return
    const step = { ArrowLeft: -5, ArrowRight: 5 }[event.key]
    if (!step) return
    event.preventDefault()
    seekTo((video.currentTime + step) / video.duration)
  }

  const showControls = started && (!playing || awake)
  const marker = onWave(progress)

  return (
    <div ref={box} onPointerMove={wake} onPointerDown={wake} className="group absolute inset-0 bg-black">
      <video
        ref={film}
        src={`${src}#t=0.1`}
        preload="metadata"
        playsInline
        onClick={toggle}
        onPlay={() => {
          setStarted(true)
          setPlaying(true)
        }}
        onPause={() => setPlaying(false)}
        onTimeUpdate={(event) => setProgress(event.currentTarget.currentTime / (event.currentTarget.duration || 1))}
        className={`size-full cursor-pointer ${full ? 'object-contain' : 'object-cover'}`}
      />

      {!playing && (
        <button type="button" aria-label="Play the video" onClick={toggle} className="group/play absolute inset-0 flex cursor-pointer items-center justify-center">
          <span className="relative block size-16 rotate-3 transition-transform group-hover/play:scale-110 group-hover/play:-rotate-3 sm:size-32">
            {/* Coloured in solid first, so the picture does not show through the crayon's grain. */}
            <svg aria-hidden="true" viewBox="0 0 100 100" className="pencil absolute inset-0 size-full overflow-visible">
              <path d={SLAB} transform="translate(6 7)" className="fill-flag" />
              <path d={SLAB} className="fill-ember" />
              <path d={ARROW} className="fill-paper" />
            </svg>
            <svg aria-hidden="true" viewBox="0 0 100 100" className="crayon absolute inset-0 size-full overflow-visible text-ink/85">
              <path d={SLAB} {...line} strokeWidth="4" />
              <path d={ARROW} {...line} strokeWidth="4" />
              <path d="M22 34 L34 20 M22 48 L46 20" {...line} strokeWidth="5" className="text-paper/45" />
              <path d="M64 80 L80 66 M50 81 L58 74" {...line} strokeWidth="5" className="text-ink/30" />
            </svg>
          </span>
        </button>
      )}

      <div
        className={`absolute inset-x-0 bottom-0 flex items-center gap-2 bg-gradient-to-t from-black/75 to-transparent px-3 pt-8 pb-2 transition-opacity duration-300 focus-within:opacity-100 sm:gap-4 sm:px-6 sm:pt-12 sm:pb-4 ${showControls ? 'opacity-100' : 'pointer-events-none opacity-0'}`}
      >
        <Widget icon={playing ? 'pause' : 'play'} label={playing ? 'Pause' : 'Play'} onClick={toggle} />

        <div
          role="slider"
          tabIndex={0}
          aria-label="Seek"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={Math.round(progress * 100)}
          onPointerDown={drag}
          onPointerMove={drag}
          onKeyDown={nudge}
          className="relative h-8 min-w-0 flex-1 cursor-pointer touch-none sm:h-10"
        >
          {/* Not run through the pencil filter: its wobble would pull the line out from under the marker. */}
          <svg aria-hidden="true" viewBox="0 0 200 20" preserveAspectRatio="none" className="absolute inset-0 size-full overflow-visible">
            <path d={WAVE} fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" vectorEffect="non-scaling-stroke" className="text-paper/40" />
          </svg>
          <div className="absolute inset-y-0 left-0 overflow-hidden" style={{ width: `${marker.left * 100}%` }}>
            <svg
              aria-hidden="true"
              viewBox="0 0 200 20"
              preserveAspectRatio="none"
              className="absolute inset-y-0 left-0 h-full overflow-visible"
              style={{ width: `${100 / marker.left}%` }}
            >
              <path d={WAVE} fill="none" stroke="currentColor" strokeWidth="5" strokeLinecap="round" vectorEffect="non-scaling-stroke" className="text-ember" />
            </svg>
          </div>
          <span
            aria-hidden="true"
            className="absolute size-3 -translate-1/2 rounded-full bg-ember sm:size-4"
            style={{ left: `${marker.left * 100}%`, top: `${marker.top * 100}%` }}
          />
        </div>

        <Widget icon={muted ? 'muted' : 'sound'} label={muted ? 'Unmute' : 'Mute'} onClick={toggleMute} />
        <Widget icon={full ? 'shrink' : 'grow'} label={full ? 'Leave fullscreen' : 'Fullscreen'} onClick={toggleFull} />
      </div>
    </div>
  )
}
