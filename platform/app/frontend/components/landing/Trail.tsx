import { steps } from '@/lib/landing'

// The program as a dotted trail across the map, ending at an X.
export default function Trail() {
  return (
    <div className="relative">
      <svg
        aria-hidden="true"
        viewBox="0 0 1200 120"
        preserveAspectRatio="none"
        className="absolute top-0 left-0 hidden h-28 w-full text-ink/45 md:block"
      >
        <path
          d="M50 70 C 150 10, 230 120, 320 70 S 520 10, 620 65 S 820 120, 905 70"
          fill="none"
          stroke="currentColor"
          strokeWidth="5"
          strokeLinecap="round"
          strokeDasharray="2 18"
          vectorEffect="non-scaling-stroke"
        />
      </svg>

      <ol className="grid gap-10 md:grid-cols-4 md:gap-8 md:pt-32">
        {steps.map((step, index) => (
          <li key={step.title} className="relative border-l-4 border-dotted border-ink/35 pl-5 md:border-0 md:pl-0">
            <span
              className={`flex size-11 items-center justify-center border-4 border-ink text-xl font-extrabold md:absolute md:-top-24 ${
                index === steps.length - 1 ? 'rotate-6 bg-flag text-white' : '-rotate-3 bg-white/70'
              }`}
            >
              {index === steps.length - 1 ? '✕' : index + 1}
            </span>
            <h3 className="mt-3 text-xl font-extrabold md:mt-0">{step.title}</h3>
            <p className="mt-1 text-ink/75">{step.body}</p>
          </li>
        ))}
      </ol>
    </div>
  )
}
