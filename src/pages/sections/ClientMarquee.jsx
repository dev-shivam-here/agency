import { CLIENTS } from '../../data/site'
import Marquee from '../../components/ui/Marquee'
import Reveal from '../../components/animation/Reveal'

export default function ClientMarquee() {
  return (
    <section className="relative border-y border-white/10 bg-ink-900/40 py-14">
      <Reveal>
        <p className="container-x mb-10 text-center text-xs uppercase tracking-[0.3em] text-fog-500">
          Trusted by teams shipping fast
        </p>
      </Reveal>
      <Marquee
        items={CLIENTS}
        duration={30}
        renderItem={(name, i) => (
          <span
            key={i}
            className="group flex items-center gap-3 whitespace-nowrap text-2xl font-medium text-fog-500 transition-colors duration-300 hover:text-fog-100 md:text-3xl"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-orbit-400/50 transition-colors group-hover:bg-orbit-400" />
            {name}
          </span>
        )}
      />
    </section>
  )
}
