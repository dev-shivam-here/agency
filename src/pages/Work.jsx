import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { PROJECTS } from '../data/site'
import PageHeader from '../components/ui/PageHeader'
import TiltCard from '../components/ui/TiltCard'
import Reveal from '../components/animation/Reveal'

const FILTERS = ['All', 'Web', 'Android', 'Growth', 'Web3']

function ProjectCard({ project }) {
  return (
    <TiltCard className="h-full">
      <div className="group relative h-full overflow-hidden rounded-3xl border border-white/10 bg-ink-800">
        {/* visual */}
        <div className="relative aspect-[4/3] overflow-hidden">
          <div
            className="absolute inset-0 transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
            style={{
              background: `radial-gradient(circle at 30% 20%, ${project.accent}55, transparent 60%), linear-gradient(140deg, #16161f, #0a0a0f)`,
            }}
          />
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="font-display text-6xl font-bold text-white/10 transition-transform duration-700 group-hover:scale-110">
              {project.title.charAt(0)}
            </span>
          </div>
          <span className="absolute right-4 top-4 rounded-full bg-ink-950/60 px-3 py-1 text-xs text-fog-300 backdrop-blur">
            {project.year}
          </span>
          {/* view overlay */}
          <div className="absolute inset-0 flex items-center justify-center bg-ink-950/40 opacity-0 backdrop-blur-sm transition-opacity duration-500 group-hover:opacity-100">
            <span className="flex items-center gap-2 rounded-full bg-fog-100 px-6 py-3 text-sm font-medium text-ink-950">
              View case study →
            </span>
          </div>
        </div>
        {/* meta */}
        <div className="flex items-start justify-between gap-4 p-6">
          <div>
            <h3 className="font-display text-2xl font-medium text-fog-100">
              {project.title}
            </h3>
            <p className="mt-2 max-w-xs text-sm text-fog-500">
              {project.blurb}
            </p>
          </div>
          <span
            className="mt-1 shrink-0 rounded-full px-3 py-1 text-xs"
            style={{
              color: project.accent,
              background: `${project.accent}1a`,
            }}
          >
            {project.category}
          </span>
        </div>
      </div>
    </TiltCard>
  )
}

export default function Work() {
  const [filter, setFilter] = useState('All')

  const filtered = PROJECTS.filter(
    (p) => filter === 'All' || p.category.includes(filter),
  )

  return (
    <>
      <PageHeader
        eyebrow="Selected work"
        title="Products we’ve"
        titleAccent="put into orbit."
        intro="A snapshot of recent builds across web, mobile, growth, and Web3. Every one shipped, measured, and improved."
      />

      <section className="pb-28">
        <div className="container-x">
          {/* filters */}
          <Reveal>
            <div className="mb-12 flex flex-wrap gap-2">
              {FILTERS.map((f) => (
                <button
                  key={f}
                  onClick={() => setFilter(f)}
                  className={`relative overflow-hidden rounded-full border px-5 py-2.5 text-sm transition-colors duration-300 ${
                    filter === f
                      ? 'border-transparent bg-fog-100 text-ink-950'
                      : 'border-white/15 text-fog-300 hover:text-fog-100'
                  }`}
                >
                  {f}
                </button>
              ))}
            </div>
          </Reveal>

          {/* grid */}
          <motion.div layout className="grid gap-6 md:grid-cols-2">
            <AnimatePresence mode="popLayout">
              {filtered.map((p) => (
                <motion.div
                  key={p.id}
                  layout
                  initial={{ opacity: 0, scale: 0.94 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.94 }}
                  transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                >
                  <ProjectCard project={p} />
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>
    </>
  )
}
