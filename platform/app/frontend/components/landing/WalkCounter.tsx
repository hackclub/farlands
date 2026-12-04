import { useEffect, useState } from 'react'

import { FAR_LANDS } from '@/lib/landing'

// Scrolling the page is the walk. The counter starts at spawn and reaches the
// Far Lands exactly when you reach the bottom.
export default function WalkCounter() {
  const [blocks, setBlocks] = useState(0)

  useEffect(() => {
    let frame = 0

    function measure() {
      frame = 0
      const distance = document.documentElement.scrollHeight - window.innerHeight
      const progress = distance > 0 ? Math.min(1, Math.max(0, window.scrollY / distance)) : 0
      // Slow at first, then the ground really starts to move.
      setBlocks(progress > 0.995 ? FAR_LANDS : Math.round(FAR_LANDS * progress ** 2.5))
    }
    function queue() {
      if (!frame) frame = requestAnimationFrame(measure)
    }

    measure()
    window.addEventListener('scroll', queue, { passive: true })
    window.addEventListener('resize', queue)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', queue)
      window.removeEventListener('resize', queue)
    }
  }, [])

  const arrived = blocks === FAR_LANDS

  return (
    <p
      aria-hidden="true"
      className={`fixed bottom-3 left-3 z-30 rounded-xl px-3 py-1.5 sm:bottom-4 sm:left-4 sm:px-3.5 sm:py-2 leading-none shadow-[0_4px_0_rgb(74_36_18_/_0.2)] transition-colors ${
        arrived ? 'bg-ember text-white' : 'bg-cream text-ink'
      }`}
    >
      <span className="font-block text-xl tabular-nums sm:text-2xl">{blocks.toLocaleString('en-US')}</span>
      <span className="ml-2 text-sm">{arrived ? 'blocks. you made it.' : 'blocks walked'}</span>
    </p>
  )
}
