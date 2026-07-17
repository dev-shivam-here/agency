import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { NAV_LINKS } from '../../data/site'
import ButtonLink from '../ui/ButtonLink'
import Magnetic from '../animation/Magnetic'

function Logo() {
  return (
    <Link to="/" className="group flex items-center gap-2.5" aria-label="Growth Orbit home">
      <span className="relative grid h-8 w-8 place-items-center">
        <span className="absolute inset-0 rounded-full border border-orbit-400/60 transition-transform duration-700 group-hover:rotate-180" />
        <span className="h-2.5 w-2.5 rounded-full bg-gradient-to-br from-orbit-400 to-glow-cyan" />
        <span className="absolute right-0 top-1 h-1 w-1 rounded-full bg-glow-lime" />
      </span>
      <span className="font-display text-lg font-semibold tracking-tight text-fog-100">
        Growth<span className="text-orbit-400">Orbit</span>
      </span>
    </Link>
  )
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setOpen(false)
  }, [pathname])

  return (
    <>
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
        className="fixed inset-x-0 top-0 z-50"
      >
        <div className="container-x">
          <div
            className={`mt-4 flex items-center justify-between rounded-full px-4 py-3 transition-all duration-500 md:px-6 ${
              scrolled
                ? 'glass shadow-[0_10px_40px_-15px_rgba(0,0,0,0.7)]'
                : 'bg-transparent'
            }`}
          >
            <Logo />

            <nav className="hidden items-center gap-1 lg:flex">
              {NAV_LINKS.map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  className="group relative px-4 py-2 text-sm text-fog-300 transition-colors hover:text-fog-100"
                >
                  {({ isActive }) => (
                    <>
                      <span>{link.label}</span>
                      <span
                        className={`absolute bottom-1 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-orbit-400 transition-all duration-300 ${
                          isActive
                            ? 'opacity-100'
                            : 'opacity-0 group-hover:opacity-60'
                        }`}
                      />
                    </>
                  )}
                </NavLink>
              ))}
            </nav>

            <div className="flex items-center gap-3">
              <div className="hidden md:block">
                <ButtonLink to="/contact" className="!px-6 !py-3">
                  Start a project
                </ButtonLink>
              </div>
              <Magnetic strength={0.25} className="lg:hidden">
                <button
                  onClick={() => setOpen((o) => !o)}
                  aria-label="Toggle menu"
                  className="grid h-11 w-11 place-items-center rounded-full border border-white/15"
                >
                  <span className="relative block h-3 w-5">
                    <span
                      className={`absolute left-0 h-px w-5 bg-fog-100 transition-all duration-300 ${
                        open ? 'top-1.5 rotate-45' : 'top-0'
                      }`}
                    />
                    <span
                      className={`absolute left-0 top-1.5 h-px w-5 bg-fog-100 transition-all duration-300 ${
                        open ? 'opacity-0' : 'opacity-100'
                      }`}
                    />
                    <span
                      className={`absolute left-0 h-px w-5 bg-fog-100 transition-all duration-300 ${
                        open ? 'top-1.5 -rotate-45' : 'top-3'
                      }`}
                    />
                  </span>
                </button>
              </Magnetic>
            </div>
          </div>
        </div>
      </motion.header>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 bg-ink-950/95 backdrop-blur-xl lg:hidden"
          >
            <div className="flex h-full flex-col justify-center px-8">
              {NAV_LINKS.map((link, i) => (
                <motion.div
                  key={link.to}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 + i * 0.07 }}
                >
                  <NavLink
                    to={link.to}
                    className="block border-b border-white/10 py-5 font-display text-4xl font-medium text-fog-100"
                  >
                    {link.label}
                  </NavLink>
                </motion.div>
              ))}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="mt-10"
              >
                <ButtonLink to="/contact">Start a project</ButtonLink>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
