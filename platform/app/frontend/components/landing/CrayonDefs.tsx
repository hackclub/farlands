import { useEffect, useState } from 'react'

// SVG filters shared by everything hand-drawn on the page. Render once.
// The crayon filter "boils": its warp changes a few times a second, the way a line
// wobbles in hand-drawn animation. It holds still for people who ask for less motion.
export default function CrayonDefs() {
  const [boil, setBoil] = useState(false)

  useEffect(() => {
    setBoil(!window.matchMedia('(prefers-reduced-motion: reduce)').matches)
  }, [])

  return (
    <svg aria-hidden="true" className="pointer-events-none absolute size-0">
      <defs>
        <filter id="crayon" x="-10%" y="-10%" width="120%" height="120%">
          <feTurbulence type="fractalNoise" baseFrequency="0.03" numOctaves="2" seed="3" result="warp">
            {boil && <animate attributeName="seed" values="3;9;14" dur="0.75s" calcMode="discrete" repeatCount="indefinite" />}
          </feTurbulence>
          <feDisplacementMap in="SourceGraphic" in2="warp" scale="5" result="warped" />
          <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="1" seed="8" result="grain" />
          <feColorMatrix in="grain" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -1.7 1.45" result="tooth" />
          <feComposite in="warped" in2="tooth" operator="in" />
        </filter>

        {/* Crayon that boils a little less: a smaller wobble, changing a little less often. For big drawings. */}
        <filter id="crayon-calm" x="-10%" y="-10%" width="120%" height="120%">
          <feTurbulence type="fractalNoise" baseFrequency="0.03" numOctaves="2" seed="3" result="warp">
            {boil && <animate attributeName="seed" values="3;9;14" dur="1.05s" calcMode="discrete" repeatCount="indefinite" />}
          </feTurbulence>
          <feDisplacementMap in="SourceGraphic" in2="warp" scale="3.5" result="warped" />
          <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="1" seed="8" result="grain" />
          <feColorMatrix in="grain" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -1.7 1.45" result="tooth" />
          <feComposite in="warped" in2="tooth" operator="in" />
        </filter>

        {/* Crayon for things resting on the ground: it boils side to side as much as any, but hardly up and down,
            so what sits on the ground stays sitting on it. The warp's sideways channel is used whole; the
            up-and-down one is pressed towards the middle, where it moves nothing. */}
        <filter id="crayon-settled" x="-10%" y="-10%" width="120%" height="120%">
          <feTurbulence type="fractalNoise" baseFrequency="0.03" numOctaves="2" seed="3" result="noise">
            {boil && <animate attributeName="seed" values="3;9;14" dur="1.05s" calcMode="discrete" repeatCount="indefinite" />}
          </feTurbulence>
          <feColorMatrix in="noise" type="matrix" values="1 0 0 0 0  0 0.25 0 0 0.375  0 0 1 0 0  0 0 0 1 0" result="warp" />
          <feDisplacementMap in="SourceGraphic" in2="warp" scale="6" xChannelSelector="R" yChannelSelector="G" result="warped" />
          <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="1" seed="8" result="grain" />
          <feColorMatrix in="grain" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -1.7 1.45" result="tooth" />
          <feComposite in="warped" in2="tooth" operator="in" />
        </filter>

        {/* Crayon that holds still, for big shapes that would be tiring to watch boil. */}
        <filter id="chalk" x="-10%" y="-10%" width="120%" height="120%">
          <feTurbulence type="fractalNoise" baseFrequency="0.03" numOctaves="2" seed="5" result="warp" />
          <feDisplacementMap in="SourceGraphic" in2="warp" scale="5" result="warped" />
          <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="1" seed="8" result="grain" />
          <feColorMatrix in="grain" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -1.7 1.45" result="tooth" />
          <feComposite in="warped" in2="tooth" operator="in" />
        </filter>

        {/* The still crayon's warp, for the colour under lines that hold still, with a coat of crayon over it. */}
        <filter id="chalk-fill" x="-10%" y="-10%" width="120%" height="120%">
          <feTurbulence type="fractalNoise" baseFrequency="0.03" numOctaves="2" seed="5" result="warp" />
          <feDisplacementMap in="SourceGraphic" in2="warp" scale="5" result="warped" />
          <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="1" seed="8" result="grain" />
          <feColorMatrix in="grain" type="matrix" values="0 0 0 0 0.29  0 0 0 0 0.14  0 0 0 0 0.07  0 0 0 -2.2 1.3" result="speck" />
          <feComposite in="speck" in2="warped" operator="in" result="on" />
          <feComponentTransfer in="on" result="coat">
            <feFuncA type="linear" slope="0.4" />
          </feComponentTransfer>
          <feMerge>
            <feMergeNode in="warped" />
            <feMergeNode in="coat" />
          </feMerge>
        </filter>

        {/* A coat of crayon over anything coloured in: the paper's tooth shows through as darker specks, and the
            shape underneath stays solid. Everything coloured in the footer has it, so it all looks done by one hand. */}
        <filter id="coat" x="0" y="0" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="1" seed="8" result="grain" />
          <feColorMatrix in="grain" type="matrix" values="0 0 0 0 0.29  0 0 0 0 0.14  0 0 0 0 0.07  0 0 0 -2.2 1.3" result="speck" />
          <feComposite in="speck" in2="SourceAlpha" operator="in" result="on" />
          <feComponentTransfer in="on" result="coat">
            <feFuncA type="linear" slope="0.4" />
          </feComponentTransfer>
          <feMerge>
            <feMergeNode in="SourceGraphic" />
            <feMergeNode in="coat" />
          </feMerge>
        </filter>

        {/* A hard edge where the art was feathered: the half-see-through fringe snaps to solid or
            gone, keeping about a pixel of softening so the edge isn't jagged. */}
        <filter id="hard-edge" colorInterpolationFilters="sRGB">
          <feComponentTransfer>
            <feFuncA type="linear" slope="8" intercept="-3.5" />
          </feComponentTransfer>
        </filter>

        {/* Crayon that boils slowly, and the same slow wobble without the grain for the colour under it. */}
        <filter id="sketch" x="-10%" y="-10%" width="120%" height="120%">
          <feTurbulence type="fractalNoise" baseFrequency="0.03" numOctaves="2" seed="3" result="warp">
            {boil && <animate attributeName="seed" values="3;9;14" dur="1.5s" calcMode="discrete" repeatCount="indefinite" />}
          </feTurbulence>
          <feDisplacementMap in="SourceGraphic" in2="warp" scale="7" result="warped" />
          <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="1" seed="8" result="grain" />
          <feColorMatrix in="grain" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -1.7 1.45" result="tooth" />
          <feComposite in="warped" in2="tooth" operator="in" />
        </filter>
        <filter id="sketch-fill" x="-10%" y="-10%" width="120%" height="120%">
          <feTurbulence type="fractalNoise" baseFrequency="0.03" numOctaves="2" seed="3" result="warp">
            {boil && <animate attributeName="seed" values="3;9;14" dur="1.5s" calcMode="discrete" repeatCount="indefinite" />}
          </feTurbulence>
          <feDisplacementMap in="SourceGraphic" in2="warp" scale="7" />
        </filter>

        {/* The same wobble as the crayon with none of its grain, for lettering that has to stay solid. */}
        <filter id="jiggle" x="-10%" y="-10%" width="120%" height="120%">
          <feTurbulence type="fractalNoise" baseFrequency="0.03" numOctaves="2" seed="3" result="warp">
            {boil && <animate attributeName="seed" values="3;9;14" dur="0.75s" calcMode="discrete" repeatCount="indefinite" />}
          </feTurbulence>
          <feDisplacementMap in="SourceGraphic" in2="warp" scale="2" />
        </filter>

        <filter id="pencil" x="-10%" y="-10%" width="120%" height="120%">
          <feTurbulence type="fractalNoise" baseFrequency="0.02" numOctaves="2" seed="11" result="warp" />
          <feDisplacementMap in="SourceGraphic" in2="warp" scale="3" />
        </filter>
      </defs>
    </svg>
  )
}
