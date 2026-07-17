import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'

function FaqItem({ item, isOpen, onToggle, index }) {
  return (
    <div className="border-b border-white/10">
      <button
        onClick={onToggle}
        className="flex w-full items-center justify-between gap-6 py-7 text-left"
        aria-expanded={isOpen}
      >
        <span className="flex items-baseline gap-4">
          <span className="font-display text-xs text-orbit-400">
            0{index + 1}
          </span>
          <span className="font-display text-lg font-medium text-fog-100 transition-colors group-hover:text-white md:text-2xl">
            {item.q}
          </span>
        </span>
        <span className="relative grid h-9 w-9 shrink-0 place-items-center rounded-full border border-white/15">
          <span className="absolute h-3 w-px bg-fog-100 transition-transform duration-300"
            style={{ transform: isOpen ? 'rotate(90deg) scaleY(0)' : 'rotate(0deg)' }}
          />
          <span className="h-px w-3 bg-fog-100" />
        </span>
      </button>
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden"
          >
            <p className="max-w-2xl pb-7 pl-8 text-fog-400 md:text-lg">
              {item.a}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default function Faq({ items }) {
  const [open, setOpen] = useState(0)
  return (
    <div className="divide-white/10">
      {items.map((item, i) => (
        <FaqItem
          key={i}
          item={item}
          index={i}
          isOpen={open === i}
          onToggle={() => setOpen(open === i ? -1 : i)}
        />
      ))}
    </div>
  )
}
