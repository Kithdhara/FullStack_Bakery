import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react'
import { testimonials } from '../../lib/data'
import { Reveal } from '../Reveal'

export function Testimonials() {
  const [index, setIndex] = useState(0)
  const t = testimonials[index]

  const prev = () => setIndex((i) => (i - 1 + testimonials.length) % testimonials.length)
  const next = () => setIndex((i) => (i + 1) % testimonials.length)

  return (
    <section className="py-20 md:py-28">
      <div className="mx-auto max-w-[900px] px-5 text-center md:px-8">
        <Reveal>
          <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.24em] text-brand">
            Kind words
          </p>
          <h2 className="font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">
            From the neighborhood
          </h2>
        </Reveal>

        <Reveal delay={0.1} className="relative mt-12">
          <Quote className="mx-auto mb-6 text-brand/30" size={40} strokeWidth={1.25} />
          <div className="relative min-h-[160px] md:min-h-[140px]">
            <AnimatePresence mode="wait">
              <motion.blockquote
                key={t.id}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              >
                <p className="font-display text-xl font-medium leading-relaxed text-ink md:text-2xl md:leading-relaxed">
                  “{t.quote}”
                </p>
                <footer className="mt-8">
                  <p className="text-sm font-semibold text-ink">{t.name}</p>
                  <p className="mt-1 text-xs uppercase tracking-[0.16em] text-stone">{t.role}</p>
                </footer>
              </motion.blockquote>
            </AnimatePresence>
          </div>

          <div className="mt-10 flex items-center justify-center gap-4">
            <button
              type="button"
              onClick={prev}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-ink/10 text-ink transition hover:border-brand hover:text-brand"
              aria-label="Previous testimonial"
            >
              <ChevronLeft size={18} />
            </button>
            <div className="flex gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => setIndex(i)}
                  className={`h-1.5 rounded-full transition-all ${
                    i === index ? 'w-8 bg-brand' : 'w-1.5 bg-ink/15'
                  }`}
                  aria-label={`Go to testimonial ${i + 1}`}
                />
              ))}
            </div>
            <button
              type="button"
              onClick={next}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-ink/10 text-ink transition hover:border-brand hover:text-brand"
              aria-label="Next testimonial"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
