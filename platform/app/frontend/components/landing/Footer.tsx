import { Fragment } from 'react'

import { footer } from '@/lib/landing'
import type { FooterLink } from '@/lib/landing'

import { PineTree, Scribble } from './Doodles'

const inline = 'font-bold text-flag underline decoration-wavy decoration-1 underline-offset-4 hover:text-ember'

// "a, b, and c" with each item a link.
function Listed({ links }: { links: FooterLink[] }) {
  return (
    <>
      {links.map((link, index) => (
        <Fragment key={link.href}>
          {index > 0 && (index === links.length - 1 ? ', and ' : ', ')}
          <a href={link.href} className={inline}>
            {link.label}
          </a>
        </Fragment>
      ))}
    </>
  )
}

export default function Footer() {
  return (
    <footer className="relative mx-auto max-w-6xl px-6 pb-14 text-ink/80">
      <Scribble className="h-3 w-full text-ink/40" />

      <div className="mt-14 grid gap-x-12 gap-y-14 lg:grid-cols-[5fr_7fr]">
        <div className="max-w-xl text-lg leading-relaxed">
          <p className="font-block text-4xl text-ember">
            Farlands is a{' '}
            <a href="https://hackclub.com" className="text-flag hover:text-ember">
              Hack Club
            </a>{' '}
            program.
          </p>
          <p className="mt-5">
            Hack Club is a 501(c)(3) nonprofit and network of 100k+ technical high schoolers. We believe you learn best by building, so
            we're creating community and providing grants so you can make awesome projects. In the past few years, we've{' '}
            <Listed links={footer.proof} />.
          </p>
          <p className="mt-4">
            Read about Hack Club in <Listed links={footer.press} />, or watch us{' '}
            <a href={footer.watch.href} className={inline}>
              {footer.watch.label}
            </a>
            .
          </p>
        </div>

        <nav aria-label="Footer" className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-4 lg:grid-cols-2 xl:grid-cols-4">
          {footer.columns.map((column) => (
            <div key={column.title}>
              <h2 className="font-block text-2xl tracking-wide text-ink uppercase">{column.title}</h2>
              <ul className="mt-3 space-y-2 text-lg leading-snug">
                {column.links.map((link) => (
                  <li key={link.href}>
                    <a href={link.href} className="decoration-wavy decoration-1 underline-offset-4 hover:text-flag hover:underline">
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>
      </div>

      <div className="mt-16 flex flex-wrap items-end justify-between gap-x-8 gap-y-4 text-lg">
        <p className="flex items-end gap-2">
          <PineTree className="w-8 shrink-0 text-moss" />
          Made with ♥︎ by teenagers, for teenagers at Hack Club
        </p>
        <a href="#top" className="text-river decoration-wavy decoration-1 underline-offset-4 hover:underline">
          back to top ↑
        </a>
      </div>
    </footer>
  )
}
