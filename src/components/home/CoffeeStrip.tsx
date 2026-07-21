import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Reveal } from '../Reveal'

export function CoffeeStrip() {
  return (
    <section className="py-20 md:py-28">
      <div className="mx-auto max-w-[1400px] px-5 md:px-8 lg:px-10">
        <div className="grid items-stretch gap-6 lg:grid-cols-12">
          <Reveal className="relative overflow-hidden rounded-[28px] lg:col-span-7">
            <div className="relative aspect-[16/11] lg:aspect-auto lg:h-full lg:min-h-[480px]">
              <img
                src="/images/coffee-latte.jpg"
                alt="Specialty latte"
                className="absolute inset-0 h-full w-full object-cover"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-tr from-ink/70 via-ink/30 to-transparent" />
              <div className="absolute bottom-0 left-0 p-8 md:p-10">
                <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-brand-soft">
                  Specialty coffee
                </p>
                <h2 className="mt-3 max-w-md font-display text-3xl font-bold text-white md:text-4xl">
                  Roasted in-house.
                  <br />
                  Pulled with care.
                </h2>
                <Link to="/coffee" className="btn-primary mt-6">
                  Explore coffee
                </Link>
              </div>
            </div>
          </Reveal>

          <div className="flex flex-col gap-6 lg:col-span-5">
            <Reveal delay={0.1} className="flex-1 overflow-hidden rounded-[28px] border border-ink/6 bg-white p-8 shadow-sm md:p-10">
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-brand">
                Today’s pour
              </p>
              <h3 className="mt-4 font-display text-2xl font-bold text-ink md:text-3xl">
                Yirgacheffe · Washed
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-stone">
                Jasmine, bergamot, and honeyed peach. Light roast, high elevation, flashy and clean
                as a pour-over or delicate espresso.
              </p>
              <div className="mt-8 grid grid-cols-3 gap-3 border-t border-ink/6 pt-6">
                {[
                  { label: 'Process', value: 'Washed' },
                  { label: 'Elevation', value: '2,100m' },
                  { label: 'Notes', value: 'Floral' },
                ].map((s) => (
                  <div key={s.label}>
                    <p className="text-[10px] uppercase tracking-[0.16em] text-stone">{s.label}</p>
                    <p className="mt-1 text-sm font-semibold text-ink">{s.value}</p>
                  </div>
                ))}
              </div>
            </Reveal>

            <Reveal delay={0.18} className="overflow-hidden rounded-[28px]">
              <div className="relative aspect-[16/9] lg:aspect-[21/9]">
                <img
                  src="/images/barista.jpg"
                  alt="Barista preparing coffee"
                  className="h-full w-full object-cover"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-ink/35" />
                <motion.div
                  className="absolute inset-0 flex items-center justify-center"
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                >
                  <span className="rounded-full border border-white/30 bg-white/10 px-5 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-white backdrop-blur">
                    Dialed in daily · 6:30 AM
                  </span>
                </motion.div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}
