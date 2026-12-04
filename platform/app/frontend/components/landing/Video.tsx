import { useEffect, useRef, useState } from "react";

import { soundNote, video } from "@/lib/landing";

import Player from "./Player";

// A video file dropped into assets/landing/video/ plays in place of the YouTube embed.
// Looked up rather than imported, so the page builds whether or not a file is there.
const files = import.meta.glob<string>(
  "@/assets/landing/video/*.{mp4,webm,mov,m4v}",
  { eager: true, query: "?url", import: "default" },
);
const file = Object.values(files)[0];

const line = {
  fill: "none",
  stroke: "currentColor",
  strokeLinecap: "round",
  strokeLinejoin: "round",
} as const;

// Where the tube sits in the drawing below; the video is laid over exactly this patch.
const TUBE =
  "M92 146 C 300 140, 600 143, 770 145 C 796 146, 812 160, 813 186 C 816 300, 815 440, 812 538 C 811 562, 797 577, 770 578 C 600 582, 300 580, 92 577 C 66 576, 50 562, 49 538 C 46 420, 46 300, 48 186 C 49 160, 64 147, 92 146 Z";

// The launch video plays on an old television set, drawn and coloured in crayon like everything
// else on the page: a cabinet on splayed legs with rabbit-ear aerials, a rounded tube and dials down the side.
// Nothing loads from YouTube until it is played.
export default function Video() {
  const [playing, setPlaying] = useState(false);
  const [nudge, setNudge] = useState(false);
  const nudgeTimer = useRef<number>(undefined);
  const ready = Boolean(video.youtubeId);

  useEffect(() => () => window.clearTimeout(nudgeTimer.current), []);

  // The first time the video plays, a note pops up beside the aerials for a few seconds.
  function remind() {
    setNudge(true);
    nudgeTimer.current = window.setTimeout(() => setNudge(false), 6000);
  }

  return (
    <figure className="relative aspect-[1000/745] -rotate-1">
      <svg
        aria-hidden="true"
        viewBox="0 0 1000 745"
        className="crayon absolute inset-0 size-full overflow-visible text-ink/75"
      >
        {/* The floor it stands on */}
        <path
          d="M70 732 C 300 722, 700 738, 930 728"
          {...line}
          strokeWidth="5"
          className="text-ink/40"
        />

        {/* Aerials */}
        <path d="M498 98 L390 12 M502 98 L624 24" {...line} strokeWidth="7" />
        <path
          d="M446 118 C 452 80, 548 80, 554 118 Z"
          fill="currentColor"
          stroke="currentColor"
          strokeWidth="6"
          strokeLinejoin="round"
        />
        <circle cx="390" cy="12" r="11" fill="currentColor" />
        <circle cx="624" cy="24" r="11" fill="currentColor" />

        {/* Splayed legs */}
        <path
          d="M168 606 L122 722 L152 725 L240 608 Z M760 608 L848 725 L878 722 L832 606 Z"
          className="fill-flag/80"
          stroke="currentColor"
          strokeWidth="6"
          strokeLinejoin="round"
        />

        {/* The cabinet: coloured in, outlined, then gone over again along the top and one side. */}
        <path
          d="M78 118 C 300 106, 700 110, 918 114 C 962 115, 986 136, 987 176 C 992 300, 992 450, 989 548 C 988 592, 966 612, 922 613 C 700 619, 300 617, 80 612 C 36 611, 14 590, 13 548 C 8 420, 9 300, 14 176 C 15 138, 36 120, 78 118 Z"
          className="fill-ember/90"
          stroke="currentColor"
          strokeWidth="8"
          strokeLinejoin="round"
        />
        <path
          d="M62 127 C 300 116, 640 119, 900 122 M994 196 C 998 300, 997 420, 993 524"
          {...line}
          strokeWidth="4"
        />

        {/* Crayon shading: dark in the low corners, light where the lamp hits. */}
        <path
          d="M30 500 L58 596 M44 470 L86 602 M60 480 L112 604 M946 498 L974 560 M928 508 L966 596 M906 530 L940 604"
          {...line}
          strokeWidth="6"
          className="text-flag/50"
        />
        <path
          d="M34 190 L74 134 M34 232 L112 130 M40 268 L60 240"
          {...line}
          strokeWidth="6"
          className="text-paper/55"
        />

        {/* A pale surround for the tube */}
        <path
          d="M84 132 C 300 125, 620 128, 780 130 C 812 131, 828 148, 829 180 C 833 300, 832 440, 828 546 C 827 576, 811 592, 780 593 C 620 598, 300 596, 84 592 C 52 591, 36 576, 35 546 C 31 420, 31 300, 34 180 C 35 148, 52 133, 84 132 Z"
          className="fill-paper"
          stroke="currentColor"
          strokeWidth="6"
          strokeLinejoin="round"
        />

        {/* Tuning dial, with its marks */}
        <path
          d="M904 160 C 934 160, 953 182, 952 210 C 951 238, 930 257, 902 256 C 874 255, 855 234, 856 207 C 857 181, 876 161, 908 162"
          className="fill-paper"
          stroke="currentColor"
          strokeWidth="6"
          strokeLinecap="round"
        />
        <path d="M903 208 L924 178" {...line} strokeWidth="8" />
        <path
          d="M903 140 L903 150 M962 172 L954 178 M972 210 L962 210 M846 174 L853 179 M836 210 L846 210"
          {...line}
          strokeWidth="4"
        />

        {/* Volume */}
        <path
          d="M903 292 C 924 292, 938 307, 937 327 C 936 347, 921 360, 901 359 C 881 358, 868 343, 869 324 C 870 306, 884 292, 906 294"
          className="fill-paper"
          stroke="currentColor"
          strokeWidth="6"
          strokeLinecap="round"
        />
        <path d="M903 326 L882 310" {...line} strokeWidth="8" />

        {/* Three little buttons */}
        <path
          d="M862 392 L882 391 L883 411 L863 412 Z M893 392 L913 391 L914 411 L894 412 Z M924 392 L944 391 L945 411 L925 412 Z"
          className="fill-paper"
          stroke="currentColor"
          strokeWidth="5"
          strokeLinejoin="round"
        />

        {/* Speaker */}
        <path
          d="M862 458 L944 456 M860 480 L945 479 M862 502 L943 503 M861 524 L944 523 M862 546 L943 547 M861 568 L944 567"
          {...line}
          strokeWidth="5"
        />
      </svg>

      <div className="absolute top-[19.87%] left-[5%] aspect-video w-[76%] overflow-hidden rounded-[5.5%/9.8%] bg-ink shadow-[inset_0_0_2.5rem_rgb(0_0_0_/_0.55)] sm:shadow-[inset_0_0_4rem_rgb(0_0_0_/_0.55)]">
        {file ? (
          <Player src={file} onStart={remind} />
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
            onClick={() => {
              setPlaying(true);
              remind();
            }}
            aria-label={
              ready ? "Play the launch video" : "Launch video coming soon"
            }
            className="group absolute inset-0 flex size-full items-center justify-center enabled:cursor-pointer"
          >
            {video.poster && (
              <img
                src={video.poster}
                alt=""
                className="absolute inset-0 size-full object-cover"
              />
            )}
            <span className="relative flex size-14 rotate-3 items-center justify-center bg-ember shadow-[1px_1px_0_var(--color-flag),2px_2px_0_var(--color-flag),3px_3px_0_var(--color-flag),4px_4px_0_var(--color-flag)] sm:shadow-[1px_1px_0_var(--color-flag),3px_3px_0_var(--color-flag),5px_5px_0_var(--color-flag),7px_7px_0_var(--color-flag)] transition-transform group-enabled:group-hover:scale-110 group-enabled:group-hover:-rotate-3 sm:size-28">
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                className="ml-0.5 size-7 fill-white sm:ml-1 sm:size-14"
              >
                <path d="M6 3.5 20 12 6 20.5Z" />
              </svg>
            </span>
            {!ready && (
              <span className="absolute bottom-2 font-block text-sm tracking-wide text-paper/70 sm:bottom-5 sm:text-xl">
                video coming soon
              </span>
            )}
          </button>
        )}
      </div>

      {/* The tube's outline goes on last, over the edge of the picture. */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1000 745"
        className="crayon pointer-events-none absolute inset-0 size-full text-ink/85"
      >
        <path d={TUBE} {...line} strokeWidth="9" />
      </svg>

      <p
        aria-hidden="true"
        className={`pointer-events-none absolute top-0 right-0 flex origin-bottom-left items-center gap-1.5 font-block text-base tracking-wide whitespace-nowrap text-river transition duration-500 ease-out motion-reduce:transition-none sm:top-[1%] sm:right-[3%] sm:gap-3 sm:text-4xl ${nudge ? "rotate-3 opacity-100" : "translate-y-3 scale-75 -rotate-6 opacity-0"}`}
      >
        <svg
          aria-hidden="true"
          viewBox="0 0 100 80"
          className="crayon h-5 shrink-0 sm:h-12"
        >
          <path
            d="M10 30 L30 29 L52 10 L54 70 L30 52 L11 52 Z"
            {...line}
            strokeWidth="6"
          />
          <path
            d="M66 28 C 74 36, 74 46, 67 54 M78 16 C 94 32, 93 52, 79 66"
            {...line}
            strokeWidth="6"
          />
        </svg>
        {soundNote}
      </p>
    </figure>
  );
}
