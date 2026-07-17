import { FOUNDER, STATS } from '../data/site'
import PageHeader from '../components/ui/PageHeader'
import Reveal from '../components/animation/Reveal'
import RevealText from '../components/animation/RevealText'
import StatCounter from '../components/ui/StatCounter'
import TiltCard from '../components/ui/TiltCard'
import Marquee from '../components/ui/Marquee'

const VALUES = [
  {
    title: 'Craft over noise',
    body: 'We sweat the details others skip — the easing curve, the empty state, the 40ms of latency. It compounds.',
  },
  {
    title: 'Outcomes, not output',
    body: 'Pretty is table stakes. We measure success in revenue, retention, and the metrics you actually report on.',
  },
  {
    title: 'One team, no silos',
    body: 'Strategy, design, engineering, and growth sit together. No handoffs to get lost in.',
  },
  {
    title: 'Ship, then sharpen',
    body: 'We move fast and iterate in the open — weekly demos, honest updates, zero surprises.',
  },
]

const TEAM = [
  { name: 'Ethan Cole', role: 'Founder & CEO', initials: 'EC', accent: '#8b7bff' },
  { name: 'Maya Reyes', role: 'Head of Design', initials: 'MR', accent: '#4de3ff' },
  { name: 'Leo Park', role: 'Lead Engineer', initials: 'LP', accent: '#c6ff5e' },
  { name: 'Sana Iqbal', role: 'Growth Director', initials: 'SI', accent: '#ff7bd0' },
]

const SKILLS = [
  'Web Development',
  'Android Apps',
  'Paid Ads',
  'Web3 & Smart Contracts',
  'UI/UX Design',
  'Brand Systems',
  'Conversion Optimization',
]

export default function About() {
  return (
    <>
      <PageHeader
        eyebrow="About us"
        title="A studio built"
        titleAccent="around momentum."
        intro="Growth Orbit is a small, senior team obsessed with turning ambitious ideas into products people use — and businesses that grow."
      />

      {/* skills marquee */}
      <section className="border-y border-white/10 py-8">
        <Marquee
          items={SKILLS}
          duration={26}
          renderItem={(s, i) => (
            <span
              key={i}
              className="flex items-center gap-4 whitespace-nowrap font-display text-2xl text-fog-400 md:text-4xl"
            >
              {s}
              <span className="text-orbit-400">✦</span>
            </span>
          )}
        />
      </section>

      {/* Story */}
      <section className="py-24 md:py-32">
        <div className="container-x grid gap-12 md:grid-cols-[1fr_1fr] md:gap-20">
          <div>
            <Reveal>
              <p className="eyebrow mb-6">
                <span className="h-px w-8 bg-orbit-400" /> Our story
              </p>
            </Reveal>
            <RevealText
              as="h2"
              text="We started Growth Orbit to close the gap."
              className="block font-display text-3xl font-semibold leading-tight tracking-tight text-fog-100 md:text-5xl"
              stagger={0.04}
            />
          </div>
          <div className="flex flex-col justify-center gap-6 text-fog-400 md:text-lg">
            <Reveal delay={0.1}>
              <p>{FOUNDER.bio}</p>
            </Reveal>
            <Reveal delay={0.2}>
              <p>
                Today we work with founders and teams around the world, shipping
                products across web, mobile, and Web3 — and running the growth
                engines that keep them climbing.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Stats band */}
      <section className="border-y border-white/10 bg-ink-900/40 py-16">
        <div className="container-x grid grid-cols-2 gap-y-10 md:grid-cols-4">
          {STATS.map((s, i) => (
            <Reveal key={s.label} delay={i * 0.08}>
              <div className="text-center">
                <div className="font-display text-4xl font-semibold tracking-tightest text-fog-100 md:text-6xl">
                  <StatCounter
                    value={s.value}
                    prefix={s.prefix}
                    suffix={s.suffix}
                    decimals={s.decimals || 0}
                  />
                </div>
                <p className="mt-2 text-sm text-fog-400">{s.label}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Values */}
      <section className="py-24 md:py-32">
        <div className="container-x">
          <div className="mb-14">
            <Reveal>
              <p className="eyebrow mb-5">
                <span className="h-px w-8 bg-orbit-400" /> What we value
              </p>
            </Reveal>
            <RevealText
              as="h2"
              text="Principles we don’t compromise on."
              className="block max-w-3xl font-display text-4xl font-semibold tracking-tightest text-fog-100 md:text-6xl"
            />
          </div>
          <div className="grid gap-6 md:grid-cols-2">
            {VALUES.map((v, i) => (
              <Reveal key={v.title} delay={(i % 2) * 0.1}>
                <div className="group glass relative overflow-hidden rounded-3xl p-8 transition-colors duration-500 hover:border-orbit-400/40">
                  <span className="font-display text-sm text-orbit-400">
                    0{i + 1}
                  </span>
                  <h3 className="mt-4 font-display text-2xl font-medium text-fog-100 md:text-3xl">
                    {v.title}
                  </h3>
                  <p className="mt-3 max-w-md text-fog-400">{v.body}</p>
                  <span className="pointer-events-none absolute -bottom-10 -right-10 h-32 w-32 rounded-full bg-orbit-500/10 blur-2xl transition-opacity duration-500 group-hover:opacity-100 md:opacity-0" />
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="border-t border-white/10 py-24 md:py-32">
        <div className="container-x">
          <div className="mb-14">
            <Reveal>
              <p className="eyebrow mb-5">
                <span className="h-px w-8 bg-orbit-400" /> The team
              </p>
            </Reveal>
            <RevealText
              as="h2"
              text="Senior people, no juniors hidden in the process."
              className="block max-w-3xl font-display text-4xl font-semibold tracking-tightest text-fog-100 md:text-6xl"
            />
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {TEAM.map((m, i) => (
              <Reveal key={m.name} delay={i * 0.08}>
                <TiltCard>
                  <div className="group overflow-hidden rounded-3xl border border-white/10 bg-ink-800">
                    <div className="relative aspect-square overflow-hidden">
                      <div
                        className="absolute inset-0"
                        style={{
                          background: `radial-gradient(circle at 50% 30%, ${m.accent}44, transparent 60%), linear-gradient(160deg,#16161f,#0a0a0f)`,
                        }}
                      />
                      <div className="absolute inset-0 flex items-center justify-center">
                        <span className="font-display text-6xl font-bold text-white/15 transition-transform duration-500 group-hover:scale-110">
                          {m.initials}
                        </span>
                      </div>
                    </div>
                    <div className="p-5">
                      <p className="font-display text-lg font-medium text-fog-100">
                        {m.name}
                      </p>
                      <p className="text-sm text-fog-500">{m.role}</p>
                    </div>
                  </div>
                </TiltCard>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
