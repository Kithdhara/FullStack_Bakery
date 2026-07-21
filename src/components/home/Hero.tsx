import { Link } from 'react-router-dom'
import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import { ArrowUpRight } from 'lucide-react'

const pills = [
  '72-hour fermentation',
  'Laminated by hand',
  'Baked before dawn',
  'No preservatives',
]

export function Hero() {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  })
  const imageY = useTransform(scrollYProgress, [0, 1], ['0%', '18%'])
  const imageScale = useTransform(scrollYProgress, [0, 1], [1, 1.08])
  const contentY = useTransform(scrollYProgress, [0, 1], ['0%', '12%'])
  const opacity = useTransform(scrollYProgress, [0, 0.75], [1, 0.35])

  return (
    <section ref={ref} className="relative px-4 pb-6 pt-[92px] md:px-6 lg:px-8">
      <div className="relative mx-auto min-h-[min(88vh,820px)] max-w-[1400px] overflow-hidden rounded-[28px] md:rounded-[36px]">
        {/* Background image with parallax */}
        <motion.div className="absolute inset-0" style={{ y: imageY, scale: imageScale }}>
          <img
            src="/images/hero-croissant.jpg"
            alt="Artisan butter croissant"
            className="h-[120%] w-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/50 to-black/25" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-black/20" />
        </motion.div>

        <motion.div
          style={{ y: contentY, opacity }}
          className="relative z-10 flex min-h-[min(88vh,820px)] flex-col justify-center px-6 py-16 sm:px-10 md:px-14 lg:px-16 lg:py-20"
        >
          <div className="max-w-xl lg:max-w-2xl">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.15 }}
              className="mb-7 inline-flex items-center gap-2 rounded-full border border-white/20 bg-black/25 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.24em] text-brand-soft backdrop-blur-md"
            >
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-brand-soft" />
              Artisan Bakery
            </motion.div>

            <div className="overflow-hidden">
              <motion.h1
                initial={{ y: '110%' }}
                animate={{ y: 0 }}
                transition={{ duration: 0.85, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
                className="font-display text-[clamp(2.75rem,7vw,5.75rem)] font-bold leading-[0.95] tracking-tight text-white"
              >
                Sip, Crunch,
              </motion.h1>
            </div>
            <div className="overflow-hidden">
              <motion.h1
                initial={{ y: '110%' }}
                animate={{ y: 0 }}
                transition={{ duration: 0.85, delay: 0.38, ease: [0.22, 1, 0.36, 1] }}
                className="font-display text-[clamp(2.75rem,7vw,5.75rem)] font-bold italic leading-[0.95] tracking-tight text-brand-soft"
              >
                Repeat....
              </motion.h1>
            </div>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.55 }}
              className="mt-7 max-w-md text-[15px] leading-relaxed text-white/75 md:text-base md:leading-relaxed"
            >
              Each croissant takes 3 days to make. 72 layers of hand-rolled French dough,
              fermented slowly, baked at exactly 210°C until perfectly caramelised. That’s our
              promise, every single morning.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.7 }}
              className="mt-8 flex flex-wrap gap-2.5"
            >
              {pills.map((pill, i) => (
                <motion.span
                  key={pill}
                  initial={{ opacity: 0, scale: 0.92 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.75 + i * 0.07 }}
                  className="rounded-full border border-brand-soft/40 bg-black/20 px-3.5 py-1.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-brand-soft backdrop-blur-sm md:text-[11px]"
                >
                  {pill}
                </motion.span>
              ))}
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.95 }}
              className="mt-10 flex flex-wrap items-center gap-4"
            >
              <Link to="/menu" className="btn-primary text-sm">
                See bakery menu
              </Link>
              <Link
                to="/about"
                className="group inline-flex items-center gap-2 text-sm font-semibold text-white/85 transition hover:text-white"
              >
                Our craft
                <ArrowUpRight
                  size={16}
                  className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </Link>
            </motion.div>
          </div>
        </motion.div>

        {/* Fresh today card */}
        <motion.div
          initial={{ opacity: 0, x: 24, y: 24 }}
          animate={{ opacity: 1, x: 0, y: 0 }}
          transition={{ duration: 0.7, delay: 1.05, ease: [0.22, 1, 0.36, 1] }}
          className="absolute bottom-5 right-5 z-20 hidden max-w-[220px] overflow-hidden rounded-2xl border border-white/10 bg-black/55 p-4 shadow-2xl backdrop-blur-xl sm:block md:bottom-8 md:right-8"
        >
          <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-brand-soft">
            Fresh today
          </p>
          <p className="mt-2 font-display text-lg font-semibold leading-snug text-white">
            Golden croissants &amp; single-origin espresso
          </p>
          <div className="mt-3 h-1 overflow-hidden rounded-full bg-white/15">
            <motion.div
              className="h-full rounded-full bg-brand"
              initial={{ width: 0 }}
              animate={{ width: '72%' }}
              transition={{ delay: 1.3, duration: 1.2, ease: 'easeOut' }}
            />
          </div>
          <p className="mt-2 text-[11px] text-white/55">Case restocked · 6:48 AM</p>
        </motion.div>
      </div>
    </section>
  )
}
