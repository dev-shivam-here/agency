import { Link } from 'react-router-dom'
import Magnetic from '../animation/Magnetic'

/**
 * Magnetic pill button with a sliding fill + arrow micro-interaction.
 * Renders a router Link when `to` is given, otherwise a plain anchor/button.
 */
export default function ButtonLink({
  to,
  href,
  onClick,
  type,
  children,
  variant = 'primary',
  className = '',
  arrow = true,
}) {
  const base =
    'group/btn relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-full px-7 py-3.5 text-sm font-medium transition-colors duration-300'

  const variants = {
    primary: 'bg-orbit-500 text-white',
    ghost: 'border border-white/15 text-fog-100 hover:text-ink-950',
    light: 'bg-fog-100 text-ink-950',
  }

  const inner = (
    <>
      {/* sliding fill */}
      <span
        className={`absolute inset-0 -z-0 translate-y-full rounded-full transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/btn:translate-y-0 ${
          variant === 'primary'
            ? 'bg-white'
            : variant === 'ghost'
              ? 'bg-fog-100'
              : 'bg-orbit-500'
        }`}
      />
      <span
        className={`relative z-10 transition-colors duration-300 ${
          variant === 'primary'
            ? 'group-hover/btn:text-ink-950'
            : variant === 'light'
              ? 'group-hover/btn:text-white'
              : ''
        }`}
      >
        {children}
      </span>
      {arrow && (
        <span className="relative z-10 overflow-hidden">
          <span
            className={`inline-block transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/btn:translate-x-6 ${
              variant === 'primary'
                ? 'group-hover/btn:text-ink-950'
                : variant === 'light'
                  ? 'group-hover/btn:text-white'
                  : ''
            }`}
          >
            →
          </span>
          <span
            className={`absolute left-0 top-0 inline-block -translate-x-6 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/btn:translate-x-0 ${
              variant === 'primary'
                ? 'group-hover/btn:text-ink-950'
                : variant === 'light'
                  ? 'group-hover/btn:text-white'
                  : ''
            }`}
          >
            →
          </span>
        </span>
      )}
    </>
  )

  const cls = `${base} ${variants[variant]} ${className}`

  let el
  if (to) {
    el = (
      <Link to={to} className={cls} onClick={onClick}>
        {inner}
      </Link>
    )
  } else if (href) {
    el = (
      <a href={href} className={cls} onClick={onClick}>
        {inner}
      </a>
    )
  } else {
    el = (
      <button type={type || 'button'} className={cls} onClick={onClick}>
        {inner}
      </button>
    )
  }

  return <Magnetic strength={0.35}>{el}</Magnetic>
}
