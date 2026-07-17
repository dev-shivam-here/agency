import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { PROCESS } from '../../data/site'
import RevealText from '../../components/animation/RevealText'
import Reveal from '../../components/animation/Reveal'

gsap.registerPlugin(ScrollTrigger)

export default function Process() {
  const sectionRef = useRef(null)
  const [active, setActive] = useState(0)

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches
    if (prefersReduced) return

    const ctx = gsap.context(() => {
      const steps = PROCESS.length
      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: 'top top',
        end: () => `+=${steps * 60}%`,
        pin: '.process-pin',
        scrub: true,
        onUpdate: (self) => {
          const idx = Math.min(
            steps - 1,
            Math.floor(self.progress * steps),
          )
          setActive(idx)
        },
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      ref={sectionRef}
      className="relative bg-ink-900/40 py-24 md:py-0"
    >
      <div className="process-pin flex min-h-screen flex-col justify-center py-20 md:py-24">
        <div className="container-x">
          <div className="mb-12">
            <Reveal>
              <p className="eyebrow mb-5">
                <span className="h-px w-8 bg-orbit-400" /> How we work
              </p>
            </Reveal>
            <RevealText
              as="h2"
              text="A process built for momentum."
              className="block max-w-3xl font-display text-4xl font-semibold leading-[1.05] tracking-tightest text-fog-100 md:text-6xl"
            />
          </div>

          <div className="grid gap-10 md:grid-cols-[0.9fr_1.1fr] md:gap-16">
            {/* progress rail */}
            <div className="hidden md:block">
              <div className="relative pl-8">
                <span className="absolute left-0 top-2 h-[calc(100%-1rem)] w-px bg-white/10" />
                <MotionRail active={active} />
                <ul className="space-y-8">
                  {PROCESS.map((p, i) => (
                    <li
                      key={p.step}
                      className={`flex items-center gap-4 transition-all duration-500 ${
                        active === i ? 'opacity-100' : 'opacity-35'
                      }`}
                    >
                      <span
                        className={`font-display text-sm ${
                          active === i ? 'text-orbit-400' : 'text-fog-500'
                        }`}
                      >
                        {p.step}
                      </span>
                      <span className="font-display text-2xl font-medium text-fog-100">
                        {p.title}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* active card */}
            <div className="relative min-h-[320px]">
              {PROCESS.map((p, i) => (
                <div
                  key={p.step}
                  className={`transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] md:absolute md:inset-0 ${
                    active === i
                      ? 'pointer-events-auto translate-y-0 opacity-100'
                      : 'pointer-events-none translate-y-6 opacity-0'
                  } ${active === i ? '' : 'hidden md:block'}`}
                >
                  <div className="glass relative overflow-hidden rounded-3xl p-8 md:p-12">
                    <div className="pointer-events-none absolute -right-16 -top-16 h-52 w-52 rounded-full bg-orbit-500/20 blur-3xl" />
                    <span className="font-display text-[7rem] font-bold leading-none text-white/5 md:text-[10rem]">
                      {p.step}
                    </span>
                    <h3 className="mt-2 font-display text-3xl font-semibold text-fog-100 md:text-4xl">
                      {p.title}
                    </h3>
                    <p className="mt-4 max-w-lg text-fog-400 md:text-lg">
                      {p.body}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

// small helper for the animated rail fill
function MotionRail({ active }) {
  const pct = ((active + 1) / PROCESS.length) * 100
  return (
    <span
      className="absolute left-0 top-2 w-px bg-gradient-to-b from-orbit-400 to-glow-cyan transition-all duration-500"
      style={{ height: `calc(${pct}% - 1rem)` }}
    />
  )
}
