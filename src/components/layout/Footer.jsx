import { Link } from 'react-router-dom'
import { NAV_LINKS, SERVICES, SOCIALS, CONTACT } from '../../data/site'
import RevealText from '../animation/RevealText'
import ButtonLink from '../ui/ButtonLink'
import Magnetic from '../animation/Magnetic'

export default function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-ink-900">
      <div className="pointer-events-none absolute -left-40 top-0 h-[500px] w-[500px] rounded-full bg-orbit-500/10 blur-[120px]" />
      <div className="container-x relative py-20 md:py-28">
        {/* CTA */}
        <div className="mb-20 flex flex-col items-start justify-between gap-8 border-b border-white/10 pb-16 md:flex-row md:items-end">
          <div>
            <p className="eyebrow mb-4">
              <span className="h-px w-8 bg-orbit-400" /> Let’s build
            </p>
            <RevealText
              as="h2"
              text="Have an idea worth"
              className="block font-display text-4xl font-semibold leading-[1.05] tracking-tightest text-fog-100 md:text-6xl"
            />
            <RevealText
              as="h2"
              text="putting into orbit?"
              delay={0.1}
              className="block font-display text-4xl font-semibold leading-[1.05] tracking-tightest text-gradient md:text-6xl"
            />
          </div>
          <ButtonLink to="/contact" className="!px-8 !py-4 text-base">
            Start a project
          </ButtonLink>
        </div>

        {/* Columns */}
        <div className="grid grid-cols-2 gap-10 md:grid-cols-4">
          <div className="col-span-2 md:col-span-1">
            <Link to="/" className="font-display text-xl font-semibold text-fog-100">
              Growth<span className="text-orbit-400">Orbit</span>
            </Link>
            <p className="mt-4 max-w-xs text-sm text-fog-400">
              A digital studio building web, mobile, and Web3 products — and the
              growth engines that scale them.
            </p>
          </div>

          <div>
            <h4 className="mb-4 text-xs uppercase tracking-[0.28em] text-fog-500">
              Pages
            </h4>
            <ul className="space-y-2.5">
              {NAV_LINKS.map((l) => (
                <li key={l.to}>
                  <Link
                    to={l.to}
                    className="link-underline text-sm text-fog-300 hover:text-fog-100"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="mb-4 text-xs uppercase tracking-[0.28em] text-fog-500">
              Services
            </h4>
            <ul className="space-y-2.5">
              {SERVICES.map((s) => (
                <li key={s.id}>
                  <Link
                    to="/services"
                    className="link-underline text-sm text-fog-300 hover:text-fog-100"
                  >
                    {s.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="mb-4 text-xs uppercase tracking-[0.28em] text-fog-500">
              Say hello
            </h4>
            <ul className="space-y-2.5">
              <li>
                <a
                  href={`mailto:${CONTACT.email}`}
                  className="link-underline text-sm text-fog-300 hover:text-fog-100"
                >
                  {CONTACT.email}
                </a>
              </li>
              <li className="text-sm text-fog-400">{CONTACT.phone}</li>
              <li className="text-sm text-fog-400">{CONTACT.location}</li>
            </ul>
            <div className="mt-5 flex flex-wrap gap-2">
              {SOCIALS.map((s) => (
                <Magnetic key={s.label} strength={0.3}>
                  <a
                    href={s.href}
                    className="grid h-10 w-10 place-items-center rounded-full border border-white/15 text-xs text-fog-300 transition-colors hover:border-orbit-400 hover:text-fog-100"
                    aria-label={s.label}
                  >
                    {s.label.charAt(0)}
                  </a>
                </Magnetic>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 text-xs text-fog-500 md:flex-row">
          <p>© {year} Growth Orbit. All rights reserved.</p>
          <p>Design. Build. Launch. Scale.</p>
        </div>
      </div>

      {/* Giant watermark word */}
      <div className="pointer-events-none select-none overflow-hidden">
        <p className="whitespace-nowrap text-center font-display text-[18vw] font-bold leading-none tracking-tightest text-white/[0.025]">
          GROWTH ORBIT
        </p>
      </div>
    </footer>
  )
}
