import { motion } from 'framer-motion'

/**
 * Splits text into words wrapped in a mask and slides each word up on view.
 * Great for headline entrances.
 */
export default function RevealText({
  text,
  as: Tag = 'span',
  className = '',
  delay = 0,
  stagger = 0.06,
  duration = 0.9,
  once = true,
}) {
  const words = String(text).split(' ')

  const container = {
    hidden: {},
    visible: {
      transition: { staggerChildren: stagger, delayChildren: delay },
    },
  }
  const child = {
    hidden: { y: '110%' },
    visible: {
      y: '0%',
      transition: { duration, ease: [0.16, 1, 0.3, 1] },
    },
  }

  const MotionTag = motion[Tag] || motion.span

  return (
    <MotionTag
      className={className}
      variants={container}
      initial="hidden"
      whileInView="visible"
      viewport={{ once, margin: '-10% 0px' }}
    >
      {words.map((word, i) => (
        <span key={i} className="mask-reveal mr-[0.25em]">
          <motion.span variants={child} className="will-reveal">
            {word}
          </motion.span>
        </span>
      ))}
    </MotionTag>
  )
}
