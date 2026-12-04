import type { CSSProperties } from 'react'

import { strip } from '@/lib/landing'

// The art is drawn at 384x80 and only ever shown at a whole-number multiple of that.
const WIDTH = 384
const HEIGHT = 80
const FRAMES = 6
const FRAME_MS = 180
export const SCALE = 3
export const STRIP_WIDTH = WIDTH * SCALE

// Looked up rather than imported, so the page still builds while the art is on its way.
const art = import.meta.glob<string>('@/assets/pixel/landing/walk_strip*.png', { eager: true, query: '?url', import: 'default' })
const find = (name: string) => Object.entries(art).find(([path]) => path.endsWith(`/${name}`))?.[1]
const still = find('walk_strip.png')
const sheet = find('walk_strip_sheet.png')

export const hasWalkStrip = Boolean(still)

// The walk as one looping pixel-art strip. The sheet stacks its frames top to bottom and the
// loop steps down it one frame at a time. People who ask for less motion get the still.
export default function WalkStrip() {
  if (!still) return null

  const style = {
    width: WIDTH * SCALE,
    height: HEIGHT * SCALE,
    '--still': `url(${still})`,
    '--sheet': `url(${sheet ?? still})`,
    '--frames': sheet ? FRAMES : 1,
    '--travel': `${-HEIGHT * SCALE * FRAMES}px`,
    '--loop': `${FRAMES * FRAME_MS}ms`,
  } as CSSProperties

  return <div role="img" aria-label={strip.alt} style={style} className={`walk-strip pixelated ${sheet ? 'walk-strip-loop' : ''}`} />
}
