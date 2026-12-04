import { useEffect, useRef, useState } from 'react'
import type { ReactNode } from 'react'

type State = 'still' | 'held' | 'down'

// Things on the page are put down, not faded in: each one drops the last few
// centimetres and settles the first time it scrolls into view.
// Content is visible by default; it is only lifted off the page if it starts below the fold.
export default function Land({ children, className = '', delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null)
  const [state, setState] = useState<State>('still')

  useEffect(() => {
    const node = ref.current
    if (!node || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    if (node.getBoundingClientRect().top < window.innerHeight) return

    setState('held')

    function check() {
      if (node!.getBoundingClientRect().top < window.innerHeight * 0.85) {
        setState('down')
        stop()
      }
    }
    function stop() {
      window.removeEventListener('scroll', check)
      window.removeEventListener('resize', check)
    }

    window.addEventListener('scroll', check, { passive: true })
    window.addEventListener('resize', check)
    return stop
  }, [])

  return (
    <div
      ref={ref}
      style={{ transitionDelay: state === 'down' ? `${delay}ms` : undefined }}
      className={`${state === 'held' ? 'land-held' : ''} ${state === 'down' ? 'land-down' : ''} ${className}`}
    >
      {children}
    </div>
  )
}
