import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { CONTACT, SERVICES, SOCIALS } from '../data/site'
import PageHeader from '../components/ui/PageHeader'
import Reveal from '../components/animation/Reveal'
import ButtonLink from '../components/ui/ButtonLink'
import Magnetic from '../components/animation/Magnetic'

function Field({ label, name, type = 'text', value, onChange, error, textarea }) {
  return (
    <label className="group block">
      <span className="mb-2 flex items-center justify-between text-sm text-fog-400">
        {label}
        <AnimatePresence>
          {error && (
            <motion.span
              initial={{ opacity: 0, x: -6 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0 }}
              className="text-xs text-[#ff7b7b]"
            >
              {error}
            </motion.span>
          )}
        </AnimatePresence>
      </span>
      <div className="relative">
        {textarea ? (
          <textarea
            name={name}
            value={value}
            onChange={onChange}
            rows={5}
            className="peer w-full resize-none rounded-2xl border border-white/10 bg-white/[0.02] px-4 py-3.5 text-fog-100 outline-none transition-colors placeholder:text-fog-600 focus:border-orbit-400/60"
            placeholder=" "
          />
        ) : (
          <input
            name={name}
            type={type}
            value={value}
            onChange={onChange}
            className="peer w-full rounded-2xl border border-white/10 bg-white/[0.02] px-4 py-3.5 text-fog-100 outline-none transition-colors placeholder:text-fog-600 focus:border-orbit-400/60"
            placeholder=" "
          />
        )}
        {/* animated focus underline */}
        <span className="pointer-events-none absolute inset-x-4 bottom-0 h-px origin-left scale-x-0 bg-gradient-to-r from-orbit-400 to-glow-cyan transition-transform duration-500 peer-focus:scale-x-100" />
      </div>
    </label>
  )
}

const BUDGETS = ['< $5k', '$5k–15k', '$15k–50k', '$50k+']

export default function Contact() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    company: '',
    message: '',
  })
  const [service, setService] = useState(SERVICES[0].id)
  const [budget, setBudget] = useState(BUDGETS[1])
  const [errors, setErrors] = useState({})
  const [sent, setSent] = useState(false)

  const onChange = (e) => {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }))
    setErrors((err) => ({ ...err, [e.target.name]: undefined }))
  }

  const validate = () => {
    const e = {}
    if (!form.name.trim()) e.name = 'Required'
    if (!form.email.trim()) e.email = 'Required'
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      e.email = 'Enter a valid email'
    if (!form.message.trim()) e.message = 'Tell us a little'
    return e
  }

  const onSubmit = (e) => {
    e.preventDefault()
    const eObj = validate()
    if (Object.keys(eObj).length) {
      setErrors(eObj)
      return
    }
    // Dummy submit — front-end only, no network request.
    setSent(true)
  }

  return (
    <>
      <PageHeader
        eyebrow="Contact"
        title="Let’s build"
        titleAccent="something great."
        intro="Tell us about your project and we’ll get back within one business day. No forms lost in a void — a real human replies."
      />

      <section className="pb-28">
        <div className="container-x grid gap-12 lg:grid-cols-[1.2fr_0.8fr] lg:gap-20">
          {/* form */}
          <Reveal>
            <div className="glass rounded-3xl p-6 md:p-10">
              <AnimatePresence mode="wait">
                {sent ? (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="flex min-h-[420px] flex-col items-center justify-center text-center"
                  >
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ type: 'spring', stiffness: 200, damping: 14 }}
                      className="grid h-20 w-20 place-items-center rounded-full bg-gradient-to-br from-orbit-500 to-glow-cyan"
                    >
                      <svg width="34" height="34" viewBox="0 0 24 24" fill="none">
                        <path
                          d="M5 12.5l4.5 4.5L19 7.5"
                          stroke="#050507"
                          strokeWidth="2.4"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </motion.div>
                    <h3 className="mt-6 font-display text-3xl font-semibold text-fog-100">
                      Message launched 🚀
                    </h3>
                    <p className="mt-3 max-w-sm text-fog-400">
                      Thanks {form.name.split(' ')[0] || 'there'} — this is a demo
                      form, so nothing was actually sent. In production we’d reply
                      within a day.
                    </p>
                    <button
                      onClick={() => {
                        setSent(false)
                        setForm({ name: '', email: '', company: '', message: '' })
                      }}
                      className="mt-8 text-sm text-orbit-400 link-underline"
                    >
                      Send another
                    </button>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    onSubmit={onSubmit}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="space-y-6"
                  >
                    <div className="grid gap-6 md:grid-cols-2">
                      <Field
                        label="Your name"
                        name="name"
                        value={form.name}
                        onChange={onChange}
                        error={errors.name}
                      />
                      <Field
                        label="Email"
                        name="email"
                        type="email"
                        value={form.email}
                        onChange={onChange}
                        error={errors.email}
                      />
                    </div>
                    <Field
                      label="Company (optional)"
                      name="company"
                      value={form.company}
                      onChange={onChange}
                    />

                    {/* service selector */}
                    <div>
                      <span className="mb-3 block text-sm text-fog-400">
                        What do you need?
                      </span>
                      <div className="flex flex-wrap gap-2">
                        {SERVICES.map((s) => (
                          <button
                            type="button"
                            key={s.id}
                            onClick={() => setService(s.id)}
                            className={`rounded-full border px-4 py-2 text-sm transition-colors duration-300 ${
                              service === s.id
                                ? 'border-transparent bg-orbit-500 text-white'
                                : 'border-white/15 text-fog-300 hover:text-fog-100'
                            }`}
                          >
                            {s.title}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* budget */}
                    <div>
                      <span className="mb-3 block text-sm text-fog-400">
                        Ballpark budget
                      </span>
                      <div className="flex flex-wrap gap-2">
                        {BUDGETS.map((b) => (
                          <button
                            type="button"
                            key={b}
                            onClick={() => setBudget(b)}
                            className={`rounded-full border px-4 py-2 text-sm transition-colors duration-300 ${
                              budget === b
                                ? 'border-transparent bg-fog-100 text-ink-950'
                                : 'border-white/15 text-fog-300 hover:text-fog-100'
                            }`}
                          >
                            {b}
                          </button>
                        ))}
                      </div>
                    </div>

                    <Field
                      label="Tell us about the project"
                      name="message"
                      value={form.message}
                      onChange={onChange}
                      error={errors.message}
                      textarea
                    />

                    <ButtonLink type="submit" className="!px-8 !py-4 text-base">
                      Send message
                    </ButtonLink>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </Reveal>

          {/* aside */}
          <Reveal delay={0.15}>
            <div className="flex flex-col gap-8">
              <div>
                <p className="text-xs uppercase tracking-[0.28em] text-fog-500">
                  Email
                </p>
                <a
                  href={`mailto:${CONTACT.email}`}
                  className="link-underline mt-2 block font-display text-xl text-fog-100"
                >
                  {CONTACT.email}
                </a>
              </div>
              <div>
                <p className="text-xs uppercase tracking-[0.28em] text-fog-500">
                  Phone
                </p>
                <p className="mt-2 font-display text-xl text-fog-100">
                  {CONTACT.phone}
                </p>
              </div>
              <div>
                <p className="text-xs uppercase tracking-[0.28em] text-fog-500">
                  Based
                </p>
                <p className="mt-2 font-display text-xl text-fog-100">
                  {CONTACT.location}
                </p>
              </div>
              <div className="border-t border-white/10 pt-8">
                <p className="mb-4 text-xs uppercase tracking-[0.28em] text-fog-500">
                  Follow
                </p>
                <div className="flex flex-wrap gap-2">
                  {SOCIALS.map((s) => (
                    <Magnetic key={s.label} strength={0.3}>
                      <a
                        href={s.href}
                        className="rounded-full border border-white/15 px-4 py-2 text-sm text-fog-300 transition-colors hover:border-orbit-400 hover:text-fog-100"
                      >
                        {s.label}
                      </a>
                    </Magnetic>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  )
}
