import { Link } from 'react-router-dom'
import { SERVICES } from '../../data/site'
import Reveal from '../../components/animation/Reveal'
import RevealText from '../../components/animation/RevealText'

function ServiceRow({ service }) {
  return (
    <Link
      to="/services"
      className="group relative block border-t border-white/10 py-8 last:border-b md:py-10"
    >
      {/* hover fill */}
      <span className="absolute inset-0 origin-bottom scale-y-0 bg-white/[0.03] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-y-100" />

      <div className="relative flex items-center justify-between gap-6">
        <div className="flex items-baseline gap-5 md:gap-10">
          <span
            className="font-display text-sm font-medium"
            style={{ color: service.accent }}
          >
            {service.index}
          </span>
          <div>
            <h3 className="font-display text-3xl font-medium tracking-tight text-fog-100 transition-transform duration-500 group-hover:translate-x-2 md:text-5xl">
              {service.title}
            </h3>
            <p className="mt-2 max-w-md text-sm text-fog-500 transition-transform duration-500 group-hover:translate-x-2 md:text-base">
              {service.short}
            </p>
          </div>
        </div>

        <span
          className="grid h-12 w-12 shrink-0 place-items-center rounded-full border border-white/15 text-fog-100 transition-all duration-500 group-hover:rotate-45 md:h-16 md:w-16"
          style={{ borderColor: service.accent }}
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
            <path
              d="M7 17L17 7M17 7H8M17 7V16"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </span>
      </div>

      {/* tag chips reveal on hover */}
      <div className="relative mt-5 flex max-h-0 flex-wrap gap-2 overflow-hidden opacity-0 transition-all duration-500 group-hover:max-h-24 group-hover:opacity-100 md:ml-[3.75rem]">
        {service.stack.map((s) => (
          <span
            key={s}
            className="rounded-full border border-white/10 px-3 py-1 text-xs text-fog-300"
          >
            {s}
          </span>
        ))}
      </div>
    </Link>
  )
}

export default function ServicesPreview() {
  return (
    <section id="services" className="relative py-24 md:py-36">
      <div className="container-x">
        <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <Reveal>
              <p className="eyebrow mb-5">
                <span className="h-px w-8 bg-orbit-400" /> What we do
              </p>
            </Reveal>
            <RevealText
              as="h2"
              text="Four capabilities,"
              className="block font-display text-4xl font-semibold leading-[1.05] tracking-tightest text-fog-100 md:text-6xl"
            />
            <RevealText
              as="h2"
              text="one relentless team."
              delay={0.1}
              className="block font-display text-4xl font-semibold leading-[1.05] tracking-tightest text-fog-400 md:text-6xl"
            />
          </div>
          <Reveal delay={0.2}>
            <p className="max-w-sm text-fog-400">
              We keep design, engineering, and growth under one roof — so nothing
              gets lost in the handoff.
            </p>
          </Reveal>
        </div>

        <div>
          {SERVICES.map((s) => (
            <ServiceRow key={s.id} service={s} />
          ))}
        </div>
      </div>
    </section>
  )
}
