import { FAQS } from '../../data/site'
import Faq from '../../components/ui/Faq'
import Reveal from '../../components/animation/Reveal'
import RevealText from '../../components/animation/RevealText'
import ButtonLink from '../../components/ui/ButtonLink'

export default function FaqSection() {
  return (
    <section className="relative py-24 md:py-32">
      <div className="container-x">
        <div className="grid gap-12 md:grid-cols-[0.8fr_1.2fr] md:gap-20">
          <div className="md:sticky md:top-32 md:self-start">
            <Reveal>
              <p className="eyebrow mb-5">
                <span className="h-px w-8 bg-orbit-400" /> FAQ
              </p>
            </Reveal>
            <RevealText
              as="h2"
              text="Questions?"
              className="block font-display text-4xl font-semibold tracking-tightest text-fog-100 md:text-6xl"
            />
            <RevealText
              as="h2"
              text="Let’s clear them up."
              delay={0.1}
              className="block font-display text-4xl font-semibold tracking-tightest text-fog-400 md:text-6xl"
            />
            <Reveal delay={0.2}>
              <p className="mt-6 max-w-sm text-fog-400">
                Still unsure about something? Reach out and we’ll give you a
                straight answer.
              </p>
              <div className="mt-6">
                <ButtonLink to="/contact" variant="ghost">
                  Ask us anything
                </ButtonLink>
              </div>
            </Reveal>
          </div>

          <Reveal delay={0.15}>
            <Faq items={FAQS} />
          </Reveal>
        </div>
      </div>
    </section>
  )
}
