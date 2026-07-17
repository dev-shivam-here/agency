import { TESTIMONIALS } from '../../data/site'
import Reveal from '../../components/animation/Reveal'
import RevealText from '../../components/animation/RevealText'
import TiltCard from '../../components/ui/TiltCard'

export default function Testimonials() {
  return (
    <section className="relative border-y border-white/10 bg-ink-900/40 py-24 md:py-32">
      <div className="container-x">
        <div className="mb-14">
          <Reveal>
            <p className="eyebrow mb-5">
              <span className="h-px w-8 bg-orbit-400" /> Kind words
            </p>
          </Reveal>
          <RevealText
            as="h2"
            text="Partners who came back for more."
            className="block max-w-3xl font-display text-4xl font-semibold leading-[1.05] tracking-tightest text-fog-100 md:text-6xl"
          />
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {TESTIMONIALS.map((t, i) => (
            <Reveal key={t.name} delay={i * 0.12}>
              <TiltCard className="h-full">
                <div className="glass flex h-full flex-col justify-between rounded-3xl p-8">
                  <div>
                    <div className="mb-5 flex gap-1 text-glow-lime">
                      {'★★★★★'.split('').map((s, j) => (
                        <span key={j}>{s}</span>
                      ))}
                    </div>
                    <p className="text-lg leading-relaxed text-fog-100">
                      “{t.quote}”
                    </p>
                  </div>
                  <div className="mt-8 flex items-center gap-3">
                    <span className="grid h-11 w-11 place-items-center rounded-full bg-gradient-to-br from-orbit-500 to-glow-cyan font-display text-sm font-semibold text-ink-950">
                      {t.name.charAt(0)}
                    </span>
                    <div>
                      <p className="font-display text-sm font-medium text-fog-100">
                        {t.name}
                      </p>
                      <p className="text-xs text-fog-500">{t.role}</p>
                    </div>
                  </div>
                </div>
              </TiltCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
