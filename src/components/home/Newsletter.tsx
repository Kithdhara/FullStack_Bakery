import { useState, type FormEvent } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Reveal } from '../Reveal'

export function Newsletter() {
  const [email, setEmail] = useState('')
  const [done, setDone] = useState(false)

  const onSubmit = (e: FormEvent) => {
    e.preventDefault()
    if (!email.trim()) return
    setDone(true)
    setEmail('')
  }

  return (
    <section className="pb-6">
      <div className="mx-auto max-w-[1400px] px-5 md:px-8 lg:px-10">
        <Reveal>
          <div className="relative overflow-hidden rounded-[32px] bg-brand px-6 py-14 text-white md:px-12 md:py-16">
            <div className="pointer-events-none absolute -right-10 -top-10 h-56 w-56 rounded-full bg-white/15 blur-2xl" />
            <div className="pointer-events-none absolute -bottom-16 left-1/3 h-48 w-48 rounded-full bg-black/10 blur-2xl" />

            <div className="relative mx-auto max-w-2xl text-center">
              <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-white/80">
                Stay close
              </p>
              <h2 className="mt-3 font-display text-3xl font-bold tracking-tight sm:text-4xl">
                Weekend specials, first.
              </h2>
              <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-white/80">
                One thoughtful note a week — new pastries, coffee drops, and the occasional secret
                menu item.
              </p>

              <AnimatePresence mode="wait">
                {done ? (
                  <motion.p
                    key="thanks"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="mt-8 font-display text-xl font-semibold"
                  >
                    You’re on the list. See you at the counter.
                  </motion.p>
                ) : (
                  <motion.form
                    key="form"
                    onSubmit={onSubmit}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="mx-auto mt-8 flex max-w-md flex-col gap-3 sm:flex-row"
                  >
                    <label className="sr-only" htmlFor="newsletter-email">
                      Email
                    </label>
                    <input
                      id="newsletter-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@email.com"
                      className="h-12 flex-1 rounded-full border-0 bg-white/95 px-5 text-sm text-ink outline-none ring-0 placeholder:text-stone focus:ring-2 focus:ring-white/60"
                    />
                    <button
                      type="submit"
                      className="h-12 shrink-0 rounded-full bg-ink px-7 text-sm font-semibold uppercase tracking-[0.12em] text-white transition hover:bg-ink/90"
                    >
                      Subscribe
                    </button>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
