import { motion } from 'framer-motion'
import type { ReactNode } from 'react'

interface PageHeroProps {
  eyebrow?: string
  title: ReactNode
  description?: string
  image?: string
  compact?: boolean
}

export function PageHero({
  eyebrow,
  title,
  description,
  image,
  compact = false,
}: PageHeroProps) {
  return (
    <section
      className={`relative overflow-hidden ${compact ? 'pt-28 pb-12 md:pt-32 md:pb-16' : 'pt-32 pb-16 md:pt-36 md:pb-24'}`}
    >
      {image && (
        <div className="pointer-events-none absolute inset-0">
          <img src={image} alt="" className="h-full w-full object-cover opacity-[0.12]" />
          <div className="absolute inset-0 bg-gradient-to-b from-cream via-cream/95 to-cream" />
        </div>
      )}
      <div className="relative mx-auto max-w-[1400px] px-5 md:px-8 lg:px-10">
        {eyebrow && (
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-4 inline-flex items-center gap-2 rounded-full border border-brand/25 bg-brand/5 px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-brand"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-brand" />
            {eyebrow}
          </motion.p>
        )}
        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-3xl font-display text-4xl font-bold leading-[1.08] tracking-tight text-ink sm:text-5xl md:text-6xl lg:text-[4.25rem]"
        >
          {title}
        </motion.h1>
        {description && (
          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="mt-5 max-w-xl text-base leading-relaxed text-stone md:text-lg"
          >
            {description}
          </motion.p>
        )}
      </div>
    </section>
  )
}
