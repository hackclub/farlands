import { Head } from '@inertiajs/react'

import hero from '@/assets/landing/hero.webp'
import logo from '@/assets/landing/logo.webp'
import paper from '@/assets/landing/paper.webp'
import paperEdge from '@/assets/landing/paper-edge.webp'

export default function Index() {
  return (
    <>
      <Head title="Farlands" />

      <main className="relative overflow-x-clip bg-[#f8d9b2]">
        {/* The painting is 16:9. Wide screens show all of it; tall screens crop to the river. */}
        <section className="relative h-[max(100svh,56.25vw)] overflow-hidden">
          <img
            src={hero}
            alt=""
            fetchPriority="high"
            className="absolute inset-0 size-full object-cover object-[57%_50%] md:object-center"
          />

          <h1 className="absolute top-[4%] left-1/2 w-[88%] max-w-md -translate-x-1/2 md:top-[1%] md:left-[1.5%] md:w-[40vw] md:max-w-none md:translate-x-0">
            <img src={logo} alt="Farlands, a Hack Club program" className="w-full" />
          </h1>

        </section>

        {/* Torn paper edge, sitting on the bottom of the hero. */}
        <img
          src={paperEdge}
          alt=""
          className="pointer-events-none absolute top-[max(100svh,56.25vw)] left-1/2 z-10 w-[max(100%,56rem)] max-w-none -translate-x-1/2 -translate-y-[calc(100%-1px)]"
        />

        <section
          id="about"
          className="min-h-[70svh] bg-[length:clamp(30rem,50vw,64rem)]"
          style={{ backgroundImage: `url(${paper})` }}
        />
      </main>
    </>
  )
}
