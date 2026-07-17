import { useLocation, useRoutes } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'

import SmoothScroll from './components/animation/SmoothScroll'
import CustomCursor from './components/animation/CustomCursor'
import PageTransition from './components/animation/PageTransition'
import Navbar from './components/layout/Navbar'
import Footer from './components/layout/Footer'
import ScrollProgress from './components/layout/ScrollProgress'

import Home from './pages/Home'
import Services from './pages/Services'
import Work from './pages/Work'
import About from './pages/About'
import Contact from './pages/Contact'

const routes = [
  { path: '/', element: <Home /> },
  { path: '/services', element: <Services /> },
  { path: '/work', element: <Work /> },
  { path: '/about', element: <About /> },
  { path: '/contact', element: <Contact /> },
  { path: '*', element: <Home /> },
]

function AnimatedRoutes() {
  const location = useLocation()
  const element = useRoutes(routes, location)
  if (!element) return null

  return (
    <AnimatePresence mode="wait">
      <PageTransition key={location.pathname}>{element}</PageTransition>
    </AnimatePresence>
  )
}

export default function App() {
  const location = useLocation()

  return (
    <SmoothScroll>
      <div className="grain relative min-h-screen bg-ink-950">
        <CustomCursor />
        <ScrollProgress />
        <Navbar />

        <AnimatedRoutes />

        <Footer />

        {/* Route change sweep overlay */}
        <AnimatePresence mode="wait">
          <motion.div
            key={location.pathname + '-sweep'}
            className="pointer-events-none fixed inset-0 z-[80] origin-top bg-orbit-500"
            initial={{ scaleY: 1 }}
            animate={{ scaleY: 0 }}
            exit={{ scaleY: 0 }}
            transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
            style={{ transformOrigin: 'top' }}
          />
        </AnimatePresence>
      </div>
    </SmoothScroll>
  )
}
