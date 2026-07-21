import { useState, type FormEvent, type ReactNode } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Mail, MapPin, Phone, Send } from 'lucide-react'
import { PageHero } from '../components/PageHero'
import { Reveal } from '../components/Reveal'

export function Contact() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    location: 'SoHo Flagship',
    topic: 'General',
    message: '',
  })
  const [sent, setSent] = useState(false)

  const onSubmit = (e: FormEvent) => {
    e.preventDefault()
    setSent(true)
    setForm({
      name: '',
      email: '',
      location: 'SoHo Flagship',
      topic: 'General',
      message: '',
    })
  }

  return (
    <>
      <PageHero
        eyebrow="Contact"
        title={
          <>
            Say hello.
            <br />
            <span className="italic text-brand">We’ll write back.</span>
          </>
        }
        description="Questions about catering, wholesale bread, careers, or just a note about your favorite pastry — we’re listening."
      />

      <section className="pb-24">
        <div className="mx-auto grid max-w-[1400px] gap-10 px-5 md:px-8 lg:grid-cols-12 lg:px-10">
          <Reveal className="lg:col-span-5">
            <div className="rounded-[28px] border border-ink/6 bg-white p-8 shadow-sm md:p-10">
              <h2 className="font-display text-2xl font-bold text-ink">Direct lines</h2>
              <ul className="mt-8 space-y-6">
                <li>
                  <a
                    href="mailto:hello@thambili.com"
                    className="group flex items-start gap-4 transition"
                  >
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-brand/10 text-brand">
                      <Mail size={18} />
                    </span>
                    <span>
                      <span className="block text-xs font-semibold uppercase tracking-[0.16em] text-stone">
                        Email
                      </span>
                      <span className="mt-1 block text-ink group-hover:text-brand">
                        hello@thambili.com
                      </span>
                    </span>
                  </a>
                </li>
                <li>
                  <a href="tel:+12125550142" className="group flex items-start gap-4">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-brand/10 text-brand">
                      <Phone size={18} />
                    </span>
                    <span>
                      <span className="block text-xs font-semibold uppercase tracking-[0.16em] text-stone">
                        Phone
                      </span>
                      <span className="mt-1 block text-ink group-hover:text-brand">
                        (212) 555-0142
                      </span>
                    </span>
                  </a>
                </li>
                <li className="flex items-start gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-brand/10 text-brand">
                    <MapPin size={18} />
                  </span>
                  <span>
                    <span className="block text-xs font-semibold uppercase tracking-[0.16em] text-stone">
                      HQ
                    </span>
                    <span className="mt-1 block text-ink">
                      214 Spring Street
                      <br />
                      New York, NY 10012
                    </span>
                  </span>
                </li>
              </ul>

              <div className="mt-10 overflow-hidden rounded-2xl">
                <img
                  src="/images/cafe-interior.jpg"
                  alt="Thambili SoHo"
                  className="aspect-[16/10] w-full object-cover"
                  loading="lazy"
                />
              </div>
            </div>
          </Reveal>

          <Reveal className="lg:col-span-7" delay={0.1}>
            <div className="rounded-[28px] border border-ink/6 bg-warm/80 p-8 md:p-10">
              <AnimatePresence mode="wait">
                {sent ? (
                  <motion.div
                    key="done"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="flex min-h-[420px] flex-col items-center justify-center text-center"
                  >
                    <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-brand text-white">
                      <Send size={24} />
                    </div>
                    <h3 className="font-display text-3xl font-bold text-ink">Message sent</h3>
                    <p className="mt-3 max-w-sm text-sm text-stone">
                      Thanks for reaching out. A human on our team will reply within one business day.
                    </p>
                    <button
                      type="button"
                      onClick={() => setSent(false)}
                      className="btn-secondary mt-8"
                    >
                      Send another
                    </button>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    onSubmit={onSubmit}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="space-y-5"
                  >
                    <div>
                      <h2 className="font-display text-2xl font-bold text-ink">Send a message</h2>
                      <p className="mt-2 text-sm text-stone">
                        Fields marked required. We never share your details.
                      </p>
                    </div>

                    <div className="grid gap-5 sm:grid-cols-2">
                      <Field label="Name" htmlFor="name">
                        <input
                          id="name"
                          required
                          value={form.name}
                          onChange={(e) => setForm({ ...form, name: e.target.value })}
                          className="field-input"
                          placeholder="Your name"
                        />
                      </Field>
                      <Field label="Email" htmlFor="email">
                        <input
                          id="email"
                          type="email"
                          required
                          value={form.email}
                          onChange={(e) => setForm({ ...form, email: e.target.value })}
                          className="field-input"
                          placeholder="you@email.com"
                        />
                      </Field>
                    </div>

                    <div className="grid gap-5 sm:grid-cols-2">
                      <Field label="Preferred location" htmlFor="location">
                        <select
                          id="location"
                          value={form.location}
                          onChange={(e) => setForm({ ...form, location: e.target.value })}
                          className="field-input"
                        >
                          <option>SoHo Flagship</option>
                          <option>Williamsburg</option>
                          <option>West Village</option>
                          <option>Any / Online</option>
                        </select>
                      </Field>
                      <Field label="Topic" htmlFor="topic">
                        <select
                          id="topic"
                          value={form.topic}
                          onChange={(e) => setForm({ ...form, topic: e.target.value })}
                          className="field-input"
                        >
                          <option>General</option>
                          <option>Catering</option>
                          <option>Wholesale</option>
                          <option>Careers</option>
                          <option>Press</option>
                        </select>
                      </Field>
                    </div>

                    <Field label="Message" htmlFor="message">
                      <textarea
                        id="message"
                        required
                        rows={5}
                        value={form.message}
                        onChange={(e) => setForm({ ...form, message: e.target.value })}
                        className="field-input resize-y"
                        placeholder="How can we help?"
                      />
                    </Field>

                    <button type="submit" className="btn-primary gap-2">
                      <Send size={16} /> Send message
                    </button>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  )
}

function Field({
  label,
  htmlFor,
  children,
}: {
  label: string
  htmlFor: string
  children: ReactNode
}) {
  return (
    <label htmlFor={htmlFor} className="block">
      <span className="mb-2 block text-xs font-semibold uppercase tracking-[0.14em] text-stone">
        {label}
      </span>
      {children}
    </label>
  )
}
