import { Link } from 'react-router-dom'
import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import { values } from '../../lib/data'
import { Reveal } from '../Reveal'

export function StoryBand() {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  })
  const imgY = useTransform(scrollYProgress, [0, 1], ['-8%', '8%'])

  return (
    <section ref={ref} className="relative overflow-hidden bg-ink py-20 text-cream md:py-28">
      <div className="pointer-events-none absolute inset-0 opacity-30">
        <div className="absolute -left-20 top-20 h-64 w-64 rounded-full bg-brand/40 blur-[100px]" />
        <div className="absolute bottom-10 right-10 h-72 w-72 rounded-full bg-brand/20 blur-[120px]" />
      </div>

      <div className="relative mx-auto grid max-w-[1400px] items-center gap-12 px-5 md:px-8 lg:grid-cols-2 lg:gap-16 lg:px-10">
        <Reveal>
          <div className="relative overflow-hidden rounded-[28px]">
            <motion.div style={{ y: imgY }} className="aspect-[4/5] md:aspect-[5/6]">
              <img
                src="/images/cafe-interior.jpg"
                alt="Thambili café interior"
                className="h-[115%] w-full object-cover"
                loading="lazy"
              />
            </motion.div>
            <div className="absolute inset-0 bg-gradient-to-t from-ink/50 to-transparent" />
            <div className="absolute bottom-6 left-6 right-6 rounded-2xl border border-white/10 bg-black/40 p-5 backdrop-blur-md">
              <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-brand-soft">
                Since 2019
              </p>
              <p className="mt-1 font-display text-lg font-semibold text-white">
                Three bakeries. One obsession with time.
              </p>
            </div>
          </div>
        </Reveal>

        <div>
          <Reveal>
            <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.24em] text-brand-soft">
              The Thambili way
            </p>
            <h2 className="font-display text-3xl font-bold leading-tight tracking-tight sm:text-4xl md:text-5xl">
              We don’t cut corners.
              <br />
              <span className="italic text-brand-soft">We fold them.</span>
            </h2>
            <p className="mt-6 max-w-md text-[15px] leading-relaxed text-cream/65">
              Named for Sri Lanka’s golden king coconut, Thambili began as a 4am experiment —
              European lamination, island hospitality, and a stubborn belief that every croissant
              should taste like it took three days. We still roll every sheet by hand.
            </p>
          </Reveal>

          <div className="mt-10 grid gap-4 sm:grid-cols-2">
            {values.map((v, i) => (
              <Reveal key={v.title} delay={0.08 * i}>
                <div className="rounded-2xl border border-cream/10 bg-cream/[0.03] p-5 transition hover:border-brand/40 hover:bg-cream/[0.06]">
                  <div className="mb-3 flex h-8 w-8 items-center justify-center rounded-full bg-brand/20 text-xs font-bold text-brand-soft">
                    {String(i + 1).padStart(2, '0')}
                  </div>
                  <h3 className="font-display text-base font-semibold text-cream">{v.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-cream/55">{v.body}</p>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal className="mt-10" delay={0.2}>
            <Link to="/about" className="btn-primary">
              Read our story
            </Link>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
