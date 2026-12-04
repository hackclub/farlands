import { useState } from 'react'

import { video } from '@/lib/landing'


const SIDE = Array.from({ length: 8 }, (_, i) => `${i + 1}px ${i + 1}px 0 var(--color-flag)`).join(', ')

// The launch video plays on an old television set: a chunky box with rabbit-ear aerials,
// a rounded tube for a screen and two dials down the side. Nothing loads from YouTube until it is played.
export default function Video() {
  const [playing, setPlaying] = useState(false)
  const ready = Boolean(video.youtubeId)

  return (
    <figure className="relative -rotate-1">
      {/* Aerials */}
      <svg aria-hidden="true" viewBox="0 0 160 90" className="crayon absolute bottom-full left-1/2 -mb-1 w-28 -translate-x-1/2 text-ink/75 sm:w-44">
        <path d="M80 88 L28 12 M80 88 L136 18" fill="none" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
        <path d="M58 90 C 60 72, 100 72, 102 90" fill="currentColor" stroke="currentColor" strokeWidth="4" strokeLinejoin="round" />
        <circle cx="28" cy="12" r="6" fill="currentColor" />
        <circle cx="136" cy="18" r="6" fill="currentColor" />
      </svg>

      <div
        style={{ boxShadow: SIDE }}
        className="relative flex items-stretch gap-[2.5%] rounded-[1.25rem] bg-ember p-[3.5%] sm:rounded-[2.5rem]"
      >
        <div className="relative aspect-video min-w-0 flex-1 overflow-hidden rounded-[5%/8%] bg-ink shadow-[0_0_0_3px_var(--color-ink),inset_0_0_2.5rem_rgb(0_0_0_/_0.55)] sm:shadow-[0_0_0_5px_var(--color-ink),inset_0_0_4rem_rgb(0_0_0_/_0.55)]">
          {playing && ready ? (
            <iframe
              src={`https://www.youtube-nocookie.com/embed/${video.youtubeId}?autoplay=1&rel=0`}
              title="Farlands launch video"
              allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
              allowFullScreen
              className="absolute inset-0 size-full"
            />
          ) : (
            <button
              type="button"
              disabled={!ready}
              onClick={() => setPlaying(true)}
              aria-label={ready ? 'Play the launch video' : 'Launch video coming soon'}
              className="group absolute inset-0 flex size-full items-center justify-center enabled:cursor-pointer"
            >
              {video.poster && <img src={video.poster} alt="" className="absolute inset-0 size-full object-cover" />}
              <span className="relative flex size-14 rotate-3 items-center justify-center bg-ember shadow-[1px_1px_0_var(--color-flag),2px_2px_0_var(--color-flag),3px_3px_0_var(--color-flag),4px_4px_0_var(--color-flag)] sm:shadow-[1px_1px_0_var(--color-flag),3px_3px_0_var(--color-flag),5px_5px_0_var(--color-flag),7px_7px_0_var(--color-flag)] transition-transform group-enabled:group-hover:scale-110 group-enabled:group-hover:-rotate-3 sm:size-28">
                <svg aria-hidden="true" viewBox="0 0 24 24" className="ml-0.5 size-7 fill-white sm:ml-1 sm:size-14">
                  <path d="M6 3.5 20 12 6 20.5Z" />
                </svg>
              </span>
              {!ready && <span className="absolute bottom-2 font-block text-sm tracking-wide text-paper/70 sm:bottom-5 sm:text-xl">video coming soon</span>}
            </button>
          )}
        </div>

        {/* Dials and speaker */}
        <div aria-hidden="true" className="flex w-[11%] flex-col items-center gap-[7%] pt-[1.5%]">
          <span className="relative aspect-square w-[78%] rounded-full bg-paper shadow-[0_0_0_3px_var(--color-ink)]">
            <span className="absolute top-[12%] left-1/2 h-[38%] w-[9%] -translate-x-1/2 rotate-[30deg] rounded-full bg-ink [transform-origin:50%_100%]" />
          </span>
          <span className="relative aspect-square w-[58%] rounded-full bg-paper shadow-[0_0_0_3px_var(--color-ink)]">
            <span className="absolute top-[12%] left-1/2 h-[38%] w-[11%] -translate-x-1/2 -rotate-[50deg] rounded-full bg-ink [transform-origin:50%_100%]" />
          </span>
          <span className="mt-auto mb-[6%] flex w-[80%] flex-col gap-[0.35em] text-[0.5rem] sm:text-xs">
            {[0, 1, 2, 3, 4].map((line) => (
              <span key={line} className="h-[0.3em] rounded-full bg-flag" />
            ))}
          </span>
        </div>
      </div>

      {/* Feet */}
      <span aria-hidden="true" className="absolute top-full left-[12%] mt-1 h-3 w-10 bg-flag [clip-path:polygon(12%_0,88%_0,100%_100%,0_100%)] sm:mt-1.5 sm:h-5 sm:w-16" />
      <span aria-hidden="true" className="absolute top-full right-[12%] mt-1 h-3 w-10 bg-flag [clip-path:polygon(12%_0,88%_0,100%_100%,0_100%)] sm:mt-1.5 sm:h-5 sm:w-16" />
    </figure>
  )
}
