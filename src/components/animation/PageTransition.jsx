import { motion } from 'framer-motion'

/**
 * Wraps each page. Fades + lifts the page content on enter/exit.
 * A sweeping overlay panel is handled separately in App via AnimatePresence.
 */
export default function PageTransition({ children }) {
  return (
    <motion.main
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -16 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.main>
  )
}
