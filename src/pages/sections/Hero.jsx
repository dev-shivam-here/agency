import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import RevealText from '../../components/animation/RevealText'
import ButtonLink from '../../components/ui/ButtonLink'
import Starfield from '../../components/ui/Starfield'

const TAGS = ['Web', 'Android', 'Ads', 'Web3']

export default function Hero() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  })
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '35%'])
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0])
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.08])

  return (
    <section
      ref={ref}
      className="relative flex min-h-[100svh] items-center overflow-hidden pt-32"
    >
      {/* animated background */}
      <div className="absolute inset-0 -z-10">
        <Starfield />
      </div>
      {/* glow blobs */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-1/2 top-1/3 h-[520px] w-[520px] -translate-x-1/2 rounded-full bg-orbit-500/20 blur-[130px]" />
        <div className="absolute bottom-0 right-10 h-[360px] w-[360px] rounded-full bg-glow-cyan/10 blur-[120px]" />
      </div>

      {/* rotating orbit rings */}
      <motion.div
        style={{ scale }}
        className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-[820px] w-[820px] -translate-x-1/2 -translate-y-1/2"
      >
        <div className="absolute inset-0 animate-spinSlow rounded-full border border-white/[0.06]" />
        <div className="absolute inset-16 rounded-full border border-white/[0.05]" />
        <div className="absolute inset-32 rounded-full border border-white/[0.04]" />
      </motion.div>

      <motion.div style={{ y, opacity }} className="container-x">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="mb-8 flex flex-wrap items-center gap-3"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-4 py-1.5 text-xs text-fog-300 backdrop-blur">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-glow-lime opacity-70" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-glow-lime" />
            </span>
            Available for new projects
          </span>
        </motion.div>

        <h1 className="font-display text-[13vw] font-semibold leading-[0.92] tracking-tightest text-fog-100 sm:text-[11vw] lg:text-[8.5vw]">
          <RevealText text="We design," delay={0.35} className="block" />
          <span className="block">
            <RevealText
              text="build & scale"
              delay={0.45}
              className="text-gradient"
            />
          </span>
          <RevealText text="digital growth." delay={0.55} className="block" />
        </h1>

        <div className="mt-10 flex flex-col items-start justify-between gap-8 md:flex-row md:items-end">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9, duration: 0.8 }}
            className="max-w-md text-lg text-fog-400"
          >
            Growth Orbit is a one-roof digital studio — web, Android, paid ads,
            and Web3. One partner from first pixel to real revenue.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1, duration: 0.8 }}
            className="flex flex-wrap items-center gap-3"
          >
            <ButtonLink to="/contact" className="!px-7 !py-4 text-base">
              Start a project
            </ButtonLink>
            <ButtonLink
              to="/work"
              variant="ghost"
              arrow={false}
              className="!px-7 !py-4 text-base"
            >
              View our work
            </ButtonLink>
          </motion.div>
        </div>

        {/* service tags */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 1 }}
          className="mt-14 flex flex-wrap gap-x-8 gap-y-3 border-t border-white/10 pt-6"
        >
          {TAGS.map((t, i) => (
            <motion.span
              key={t}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.2 + i * 0.08 }}
              className="font-display text-sm uppercase tracking-[0.2em] text-fog-500"
            >
              {t}
            </motion.span>
          ))}
        </motion.div>
      </motion.div>

      {/* scroll cue */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6 }}
        className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 md:flex"
      >
        <span className="text-[10px] uppercase tracking-[0.3em] text-fog-500">
          Scroll
        </span>
        <span className="relative h-10 w-px overflow-hidden bg-white/10">
          <motion.span
            animate={{ y: ['-100%', '100%'] }}
            transition={{ repeat: Infinity, duration: 1.8, ease: 'easeInOut' }}
            className="absolute inset-x-0 top-0 h-1/2 bg-orbit-400"
          />
        </span>
      </motion.div>
    </section>
  )
}
