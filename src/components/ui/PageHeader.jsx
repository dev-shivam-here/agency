import RevealText from '../animation/RevealText'
import Reveal from '../animation/Reveal'

/**
 * Shared inner-page hero: eyebrow, big masked headline, and intro copy.
 */
export default function PageHeader({ eyebrow, title, titleAccent, intro }) {
  return (
    <header className="relative overflow-hidden pb-16 pt-40 md:pb-24 md:pt-52">
      <div className="pointer-events-none absolute -top-32 left-1/2 h-[420px] w-[720px] -translate-x-1/2 rounded-full bg-orbit-500/10 blur-[130px]" />
      <div className="container-x relative">
        <Reveal>
          <p className="eyebrow mb-6">
            <span className="h-px w-8 bg-orbit-400" /> {eyebrow}
          </p>
        </Reveal>
        <h1 className="font-display text-6xl font-semibold leading-[0.95] tracking-tightest text-fog-100 md:text-8xl">
          <RevealText text={title} className="block" />
          {titleAccent && (
            <RevealText
              text={titleAccent}
              delay={0.1}
              className="block text-gradient"
            />
          )}
        </h1>
        {intro && (
          <Reveal delay={0.2}>
            <p className="mt-8 max-w-xl text-lg text-fog-400">{intro}</p>
          </Reveal>
        )}
      </div>
    </header>
  )
}
