import { useState } from 'react'

import { video } from '@/lib/landing'

import { Tape } from './Doodles'

// The launch video as a big print taped to the page. Nothing loads from YouTube until it is played.
export default function Video() {
  const [playing, setPlaying] = useState(false)
  const ready = Boolean(video.youtubeId)

  return (
    <figure className="relative -rotate-1 bg-[#fffaf0] p-3 pb-1 shadow-[0_18px_30px_-12px_rgb(74_36_18_/_0.5)] sm:p-4 sm:pb-2">
      <Tape className="-top-3.5 left-10 -rotate-6" />
      <Tape className="-top-3 right-12 rotate-6" />

      <div className="relative aspect-video overflow-hidden bg-ink">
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
            <span className="relative flex size-24 rotate-3 items-center justify-center bg-ember shadow-[1px_1px_0_var(--color-flag),3px_3px_0_var(--color-flag),5px_5px_0_var(--color-flag),7px_7px_0_var(--color-flag)] transition-transform group-enabled:group-hover:scale-110 group-enabled:group-hover:-rotate-3 sm:size-28">
              <svg aria-hidden="true" viewBox="0 0 24 24" className="ml-1 size-12 fill-white sm:size-14">
                <path d="M6 3.5 20 12 6 20.5Z" />
              </svg>
            </span>
            {!ready && <span className="absolute bottom-5 font-block text-xl tracking-wide text-paper/70">video coming soon</span>}
          </button>
        )}
      </div>

      <figcaption className="py-2 text-center font-block text-xl tracking-wide text-ink/70">{video.caption}</figcaption>
    </figure>
  )
}
