import { FOUNDER } from '../../data/site'
import Reveal from '../../components/animation/Reveal'
import RevealText from '../../components/animation/RevealText'

export default function Founder() {
  return (
    <section className="relative py-24 md:py-32">
      <div className="container-x">
        <div className="grid gap-12 md:grid-cols-[0.8fr_1.2fr] md:gap-20">
          {/* portrait placeholder */}
          <Reveal direction="right">
            <div className="relative">
              <div className="relative aspect-[4/5] overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-ink-700 to-ink-900">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(139,123,255,0.25),transparent_55%)]" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="font-display text-[8rem] font-bold text-white/10">
                    EC
                  </span>
                </div>
                {/* floating badge */}
                <div className="absolute bottom-5 left-5 right-5 glass flex items-center justify-between rounded-2xl px-5 py-4">
                  <div>
                    <p className="font-display text-lg font-medium text-fog-100">
                      {FOUNDER.name}
                    </p>
                    <p className="text-xs text-fog-400">{FOUNDER.role}</p>
                  </div>
                  <span className="animate-floaty text-2xl">🚀</span>
                </div>
              </div>
            </div>
          </Reveal>

          <div className="flex flex-col justify-center">
            <Reveal>
              <p className="eyebrow mb-6">
                <span className="h-px w-8 bg-orbit-400" /> From the founder
              </p>
            </Reveal>
            <RevealText
              as="blockquote"
              text="Design, engineering, and growth belong under one roof."
              className="block font-display text-3xl font-medium leading-[1.15] tracking-tight text-fog-100 md:text-5xl"
              stagger={0.04}
            />
            <Reveal delay={0.2}>
              <p className="mt-8 max-w-xl text-fog-400 md:text-lg">
                {FOUNDER.bio}
              </p>
            </Reveal>
            <Reveal delay={0.3}>
              <div className="mt-8 flex items-center gap-4">
                <span className="h-px w-12 bg-orbit-400" />
                <span className="font-display text-fog-100">
                  {FOUNDER.name}
                </span>
                <span className="text-sm text-fog-500">— {FOUNDER.role}</span>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}
