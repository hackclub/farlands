import { useState } from 'react'

import { video } from '@/lib/landing'

// The launch video. Nothing loads from YouTube until it is played.
export default function Video() {
  const [playing, setPlaying] = useState(false)
  const ready = Boolean(video.youtubeId)

  return (
    <div className="relative aspect-video overflow-hidden rounded-3xl bg-ink shadow-[0_10px_0_rgb(74_36_18_/_0.18)]">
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
          className="group absolute inset-0 flex size-full flex-col items-center justify-center gap-4 text-cream enabled:cursor-pointer"
        >
          {video.poster && <img src={video.poster} alt="" className="absolute inset-0 size-full object-cover" />}
          <span className="relative flex size-20 items-center justify-center rounded-2xl bg-ember shadow-[0_5px_0_var(--color-flag)] transition-transform group-enabled:group-hover:-translate-y-1 sm:size-24">
            <svg aria-hidden="true" viewBox="0 0 24 24" className="ml-1 size-10 fill-white sm:size-12">
              <path d="M6 3.5 20 12 6 20.5Z" />
            </svg>
          </span>
          <span className="relative text-lg">{ready ? 'Watch the launch video' : 'Launch video coming soon'}</span>
        </button>
      )}
    </div>
  )
}
