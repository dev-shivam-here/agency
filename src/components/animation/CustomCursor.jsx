import { useEffect, useRef, useState } from 'react'

/**
 * A trailing custom cursor: a small dot that tracks the pointer precisely
 * and a larger ring that lags behind and grows over interactive elements.
 */
export default function CustomCursor() {
  const dotRef = useRef(null)
  const ringRef = useRef(null)
  const [enabled, setEnabled] = useState(false)

  useEffect(() => {
    const canHover = window.matchMedia('(hover: hover) and (pointer: fine)')
      .matches
    if (!canHover) return
    setEnabled(true)
    document.body.classList.add('cursor-none-desktop')

    const dot = dotRef.current
    const ring = ringRef.current

    let mouseX = window.innerWidth / 2
    let mouseY = window.innerHeight / 2
    let ringX = mouseX
    let ringY = mouseY
    let raf

    const onMove = (e) => {
      mouseX = e.clientX
      mouseY = e.clientY
      dot.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0) translate(-50%, -50%)`
    }

    const render = () => {
      ringX += (mouseX - ringX) * 0.18
      ringY += (mouseY - ringY) * 0.18
      ring.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%)`
      raf = requestAnimationFrame(render)
    }
    render()

    const setHover = (state, label) => {
      ring.dataset.hover = state ? 'true' : 'false'
      ring.dataset.label = label || ''
    }

    const onOver = (e) => {
      const t = e.target.closest(
        'a, button, [data-cursor], input, textarea, [role="button"]',
      )
      if (t) setHover(true, t.getAttribute('data-cursor-label') || '')
    }
    const onOut = (e) => {
      const t = e.target.closest(
        'a, button, [data-cursor], input, textarea, [role="button"]',
      )
      if (t) setHover(false, '')
    }
    const onDown = () => (ring.dataset.down = 'true')
    const onUp = () => (ring.dataset.down = 'false')

    window.addEventListener('mousemove', onMove)
    document.addEventListener('mouseover', onOver)
    document.addEventListener('mouseout', onOut)
    window.addEventListener('mousedown', onDown)
    window.addEventListener('mouseup', onUp)

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('mousemove', onMove)
      document.removeEventListener('mouseover', onOver)
      document.removeEventListener('mouseout', onOut)
      window.removeEventListener('mousedown', onDown)
      window.removeEventListener('mouseup', onUp)
      document.body.classList.remove('cursor-none-desktop')
    }
  }, [])

  if (!enabled) return null

  return (
    <>
      <div
        ref={dotRef}
        className="pointer-events-none fixed left-0 top-0 z-[100] h-1.5 w-1.5 rounded-full bg-white mix-blend-difference"
      />
      <div
        ref={ringRef}
        data-hover="false"
        data-down="false"
        className="cursor-ring pointer-events-none fixed left-0 top-0 z-[100] flex h-9 w-9 items-center justify-center rounded-full border border-white/60 mix-blend-difference transition-[width,height,background-color,border-color] duration-300 ease-out data-[down=true]:scale-90 data-[hover=true]:h-14 data-[hover=true]:w-14 data-[hover=true]:border-white/0 data-[hover=true]:bg-white/90"
      />
    </>
  )
}
