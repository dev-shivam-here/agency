import { motion } from 'framer-motion'
import { SERVICES } from '../data/site'
import PageHeader from '../components/ui/PageHeader'
import Reveal from '../components/animation/Reveal'
import ButtonLink from '../components/ui/ButtonLink'

function ServiceBlock({ service, i }) {
  const reverse = i % 2 === 1
  return (
    <section className="border-t border-white/10 py-16 md:py-24">
      <div className="container-x">
        <div
          className={`grid items-center gap-10 md:grid-cols-2 md:gap-20 ${
            reverse ? 'md:[&>*:first-child]:order-2' : ''
          }`}
        >
          {/* copy */}
          <div>
            <div className="mb-6 flex items-center gap-4">
              <span
                className="font-display text-6xl font-bold"
                style={{ color: service.accent }}
              >
                {service.index}
              </span>
              <span className="rounded-full border border-white/15 px-3 py-1 text-xs uppercase tracking-[0.2em] text-fog-400">
                {service.tag}
              </span>
            </div>
            <Reveal>
              <h2 className="font-display text-4xl font-semibold tracking-tight text-fog-100 md:text-5xl">
                {service.title}
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="mt-5 max-w-lg text-fog-400 md:text-lg">
                {service.description}
              </p>
            </Reveal>
            <Reveal delay={0.2}>
              <div className="mt-8 flex flex-wrap gap-2">
                {service.stack.map((s) => (
                  <span
                    key={s}
                    className="rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-1.5 text-xs text-fog-300"
                  >
                    {s}
                  </span>
                ))}
              </div>
            </Reveal>
          </div>

          {/* deliverables card */}
          <Reveal direction={reverse ? 'right' : 'left'} delay={0.15}>
            <div className="glass relative overflow-hidden rounded-3xl p-8 md:p-10">
              <div
                className="pointer-events-none absolute -right-20 -top-20 h-56 w-56 rounded-full blur-3xl"
                style={{ background: `${service.accent}33` }}
              />
              <p className="mb-6 text-xs uppercase tracking-[0.28em] text-fog-500">
                What you get
              </p>
              <ul className="space-y-4">
                {service.deliverables.map((d, j) => (
                  <motion.li
                    key={d}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: j * 0.08, duration: 0.5 }}
                    className="flex items-center gap-4 border-b border-white/5 pb-4 text-fog-100 last:border-0"
                  >
                    <span
                      className="grid h-8 w-8 shrink-0 place-items-center rounded-full text-sm font-medium text-ink-950"
                      style={{ background: service.accent }}
                    >
                      {String(j + 1).padStart(2, '0')}
                    </span>
                    {d}
                  </motion.li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

export default function Services() {
  return (
    <>
      <PageHeader
        eyebrow="Services"
        title="Everything you need"
        titleAccent="to launch & grow."
        intro="Four core capabilities that cover the full journey — from first line of code to the campaigns that scale it. Mix and match, or hand us the whole thing."
      />

      {SERVICES.map((s, i) => (
        <ServiceBlock key={s.id} service={s} i={i} />
      ))}

      <section className="border-t border-white/10 py-24 text-center md:py-32">
        <div className="container-x">
          <Reveal>
            <h2 className="mx-auto max-w-3xl font-display text-4xl font-semibold tracking-tightest text-fog-100 md:text-6xl">
              Not sure which you need?
            </h2>
            <p className="mx-auto mt-5 max-w-md text-fog-400">
              Tell us the problem. We’ll tell you the shortest path to solving it.
            </p>
            <div className="mt-8 flex justify-center">
              <ButtonLink to="/contact" className="!px-8 !py-4 text-base">
                Book a discovery call
              </ButtonLink>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  )
}
