import { STATS } from '../../data/site'
import StatCounter from '../../components/ui/StatCounter'
import Reveal from '../../components/animation/Reveal'

export default function Stats() {
  return (
    <section className="relative py-24 md:py-32">
      <div className="container-x">
        <div className="grid grid-cols-2 gap-y-12 md:grid-cols-4">
          {STATS.map((s, i) => (
            <Reveal key={s.label} delay={i * 0.1} direction="up">
              <div className="border-l border-white/10 pl-6">
                <div className="font-display text-5xl font-semibold tracking-tightest text-fog-100 md:text-7xl">
                  <StatCounter
                    value={s.value}
                    prefix={s.prefix}
                    suffix={s.suffix}
                    decimals={s.decimals || 0}
                  />
                </div>
                <p className="mt-3 text-sm text-fog-400">{s.label}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
