import { useState } from 'react'

import { video } from '@/lib/landing'

// A video file dropped into assets/landing/video/ plays in place of the YouTube embed.
// Looked up rather than imported, so the page builds whether or not a file is there.
const files = import.meta.glob<string>('@/assets/landing/video/*.{mp4,webm,mov,m4v}', { eager: true, query: '?url', import: 'default' })
const file = Object.values(files)[0]

const line = { fill: 'none', stroke: 'currentColor', strokeLinecap: 'round', strokeLinejoin: 'round' } as const

// Where the tube sits in the drawing below; the video is laid over exactly this patch.
const TUBE =
  'M92 146 C 300 140, 600 143, 770 145 C 796 146, 812 160, 813 186 C 816 300, 815 440, 812 538 C 811 562, 797 577, 770 578 C 600 582, 300 580, 92 577 C 66 576, 50 562, 49 538 C 46 420, 46 300, 48 186 C 49 160, 64 147, 92 146 Z'

// The launch video plays on an old television set, drawn and coloured in crayon like everything
// else on the page: a box with rabbit-ear aerials, a rounded tube and two dials down the side.
// Nothing loads from YouTube until it is played.
export default function Video() {
  const [playing, setPlaying] = useState(false)
  const ready = Boolean(file || video.youtubeId)

  return (
    <figure className="relative aspect-[1000/670] -rotate-1">
      <svg aria-hidden="true" viewBox="0 0 1000 670" className="crayon absolute inset-0 size-full overflow-visible text-ink/75">
        {/* Aerials */}
        <path d="M500 96 L402 14 M500 96 L612 24" {...line} strokeWidth="7" />
        <path d="M452 116 C 458 82, 542 82, 548 116 Z" fill="currentColor" stroke="currentColor" strokeWidth="6" strokeLinejoin="round" />
        <circle cx="402" cy="14" r="10" fill="currentColor" />
        <circle cx="612" cy="24" r="10" fill="currentColor" />

        {/* Feet */}
        <path d="M152 610 L134 654 L258 656 L242 610 Z M758 610 L742 656 L866 654 L850 610 Z" className="fill-flag/75" stroke="currentColor" strokeWidth="6" strokeLinejoin="round" />

        {/* The box: coloured in, then outlined, with a second go at the top edge. */}
        <path
          d="M70 116 C 300 108, 700 112, 925 114 C 965 115, 984 135, 985 172 C 989 300, 986 450, 983 552 C 981 592, 962 610, 925 611 C 700 616, 300 613, 72 610 C 35 609, 17 590, 16 552 C 12 420, 13 300, 17 172 C 18 135, 36 117, 70 116 Z"
          className="fill-ember/85"
          stroke="currentColor"
          strokeWidth="8"
          strokeLinejoin="round"
        />
        <path d="M58 124 C 300 115, 640 120, 905 121 M990 190 C 993 300, 991 420, 988 520" {...line} strokeWidth="4" />
        <path d="M34 520 L62 592 M48 500 L88 598 M930 420 L962 470 M912 430 L958 500" {...line} strokeWidth="5" className="text-flag/60" />

        {/* Dials */}
        <path d="M900 170 C 928 170, 946 190, 945 216 C 944 242, 924 260, 898 259 C 872 258, 854 238, 855 213 C 856 189, 874 171, 904 172" className="fill-paper" stroke="currentColor" strokeWidth="6" strokeLinecap="round" />
        <path d="M900 214 L918 186" {...line} strokeWidth="7" />
        <path d="M900 296 C 920 296, 934 311, 933 330 C 932 349, 917 362, 898 361 C 879 360, 866 345, 867 327 C 868 309, 882 296, 903 298" className="fill-paper" stroke="currentColor" strokeWidth="6" strokeLinecap="round" />
        <path d="M900 329 L880 314" {...line} strokeWidth="7" />

        {/* Speaker */}
        <path d="M862 500 L940 498 M860 520 L941 519 M862 540 L939 541 M861 561 L940 560" {...line} strokeWidth="5" />
      </svg>

      <div className="absolute top-[22.1%] left-[5%] aspect-video w-[76%] overflow-hidden rounded-[5.5%/9.8%] bg-ink shadow-[inset_0_0_2.5rem_rgb(0_0_0_/_0.55)] sm:shadow-[inset_0_0_4rem_rgb(0_0_0_/_0.55)]">
        {playing && file ? (
          <video src={file} controls autoPlay playsInline className="absolute inset-0 size-full bg-black object-contain" />
        ) : playing && ready ? (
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
            {video.poster ? (
              <img src={video.poster} alt="" className="absolute inset-0 size-full object-cover" />
            ) : (
              file && <video src={`${file}#t=0.1`} preload="metadata" muted playsInline tabIndex={-1} className="absolute inset-0 size-full object-cover" />
            )}
            <span className="relative flex size-14 rotate-3 items-center justify-center bg-ember shadow-[1px_1px_0_var(--color-flag),2px_2px_0_var(--color-flag),3px_3px_0_var(--color-flag),4px_4px_0_var(--color-flag)] sm:shadow-[1px_1px_0_var(--color-flag),3px_3px_0_var(--color-flag),5px_5px_0_var(--color-flag),7px_7px_0_var(--color-flag)] transition-transform group-enabled:group-hover:scale-110 group-enabled:group-hover:-rotate-3 sm:size-28">
              <svg aria-hidden="true" viewBox="0 0 24 24" className="ml-0.5 size-7 fill-white sm:ml-1 sm:size-14">
                <path d="M6 3.5 20 12 6 20.5Z" />
              </svg>
            </span>
            {!ready && <span className="absolute bottom-2 font-block text-sm tracking-wide text-paper/70 sm:bottom-5 sm:text-xl">video coming soon</span>}
          </button>
        )}
      </div>

      {/* The tube's outline goes on last, over the edge of the picture. */}
      <svg aria-hidden="true" viewBox="0 0 1000 670" className="crayon pointer-events-none absolute inset-0 size-full text-ink/85">
        <path d={TUBE} {...line} strokeWidth="9" />
        <path d="M70 152 C 250 145, 420 147, 560 148" {...line} strokeWidth="4" />
      </svg>
    </figure>
  )
}
