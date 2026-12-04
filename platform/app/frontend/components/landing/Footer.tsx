import { footer } from '@/lib/landing'

import BlockTitle from './BlockTitle'
import { Scribble } from './Doodles'

// Each board is cut to a point and nailed to the post at its own angle.
const BOARDS = [
  { point: '[clip-path:polygon(0_0,86%_0,100%_50%,86%_100%,0_100%)] pr-12 pl-6', hang: 'translate-x-8 -rotate-3' },
  { point: '[clip-path:polygon(14%_0,100%_0,100%_100%,14%_100%,0_50%)] pr-6 pl-12', hang: '-translate-x-10 rotate-2' },
  { point: '[clip-path:polygon(0_0,86%_0,100%_50%,86%_100%,0_100%)] pr-12 pl-6', hang: 'translate-x-4 rotate-1' },
]

// The page ends at a trail signpost: one board for each place you can go from here.
export default function Footer() {
  return (
    <footer className="mx-auto max-w-5xl px-6 pb-12">
      <div className="grid items-end gap-x-16 gap-y-16 md:grid-cols-[1fr_auto]">
        <div className="max-w-lg">
          <BlockTitle as="p" className="text-6xl sm:text-7xl">
            Farlands
          </BlockTitle>
          <p className="mt-6 text-xl leading-relaxed text-ink/85">{footer.about}</p>
        </div>

        <nav aria-label="Footer" className="relative mx-auto w-72 pt-6 pb-10 md:mr-10">
          <span aria-hidden="true" className="absolute top-0 bottom-1 left-1/2 w-3.5 -translate-x-1/2 rotate-1 rounded-sm bg-ink/75" />
          <ul className="relative space-y-4">
            {footer.signs.map((sign, index) => {
              const board = BOARDS[index % BOARDS.length]
              return (
                <li key={sign.href} className={`flex justify-center ${board.hang}`}>
                  <a
                    href={sign.href}
                    className="block drop-shadow-[4px_4px_0_var(--color-ink)] transition-transform hover:scale-105 hover:-rotate-2"
                  >
                    <span
                      className={`block pt-2.5 pb-2 font-block text-3xl font-black tracking-wide whitespace-nowrap text-white uppercase ${sign.colour} ${board.point}`}
                    >
                      {sign.label}
                    </span>
                  </a>
                </li>
              )
            })}
          </ul>
          <Scribble className="absolute bottom-0 left-1/2 h-3 w-40 -translate-x-1/2 text-ink/60" />
        </nav>
      </div>

      <div className="mt-16 flex flex-wrap items-center justify-between gap-x-8 gap-y-3 text-lg text-ink/75">
        <p>Made with ♥︎ by teenagers, for teenagers at Hack Club</p>
        <a href="#top" className="text-river decoration-wavy decoration-1 underline-offset-4 hover:underline">
          back to top ↑
        </a>
      </div>
    </footer>
  )
}
