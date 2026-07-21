import { useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { X } from 'lucide-react'
import { galleryItems } from '../lib/data'
import { PageHero } from '../components/PageHero'
import { Reveal } from '../components/Reveal'

const categories = ['All', ...Array.from(new Set(galleryItems.map((g) => g.category)))]

export function Gallery() {
  const [filter, setFilter] = useState('All')
  const [active, setActive] = useState<string | null>(null)

  const items = useMemo(
    () =>
      filter === 'All' ? galleryItems : galleryItems.filter((g) => g.category === filter),
    [filter]
  )

  const activeItem = items.find((i) => i.id === active) ?? galleryItems.find((i) => i.id === active)

  return (
    <>
      <PageHero
        eyebrow="Gallery"
        title={
          <>
            Light, layers,
            <br />
            <span className="italic text-brand">&amp; late nights</span>
          </>
        }
        description="A look inside the ovens, the bar, and the rooms where people linger longer than planned."
        compact
      />

      <section className="pb-24">
        <div className="mx-auto max-w-[1400px] px-5 md:px-8 lg:px-10">
          <Reveal className="mb-10 flex flex-wrap justify-center gap-2">
            {categories.map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => setFilter(c)}
                className={`rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] transition ${
                  filter === c
                    ? 'bg-brand text-white'
                    : 'border border-ink/10 bg-white text-ink/70 hover:text-ink'
                }`}
              >
                {c}
              </button>
            ))}
          </Reveal>

          <motion.div layout className="columns-1 gap-4 sm:columns-2 lg:columns-3">
            <AnimatePresence>
              {items.map((item, i) => (
                <motion.button
                  layout
                  key={item.id}
                  type="button"
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ delay: i * 0.03, duration: 0.4 }}
                  onClick={() => setActive(item.id)}
                  className="mb-4 block w-full break-inside-avoid overflow-hidden rounded-2xl focus:outline-none focus-visible:ring-2 focus-visible:ring-brand"
                >
                  <span className="group relative block overflow-hidden">
                    <img
                      src={item.src}
                      alt={item.alt}
                      className={`w-full object-cover transition duration-700 group-hover:scale-105 ${
                        item.span === 'tall'
                          ? 'aspect-[3/4]'
                          : item.span === 'wide'
                            ? 'aspect-[16/10]'
                            : 'aspect-square'
                      }`}
                      loading="lazy"
                    />
                    <span className="absolute inset-0 bg-ink/0 transition group-hover:bg-ink/30" />
                    <span className="absolute bottom-0 left-0 right-0 translate-y-2 p-4 opacity-0 transition group-hover:translate-y-0 group-hover:opacity-100">
                      <span className="block text-[10px] font-semibold uppercase tracking-[0.18em] text-brand-soft">
                        {item.category}
                      </span>
                      <span className="mt-1 block text-left text-sm font-medium text-white">
                        {item.alt}
                      </span>
                    </span>
                  </span>
                </motion.button>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      <AnimatePresence>
        {activeItem && (
          <motion.div
            className="fixed inset-0 z-[90] flex items-center justify-center bg-ink/80 p-4 backdrop-blur-md"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActive(null)}
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              transition={{ type: 'spring', stiffness: 320, damping: 28 }}
              className="relative max-h-[90vh] w-full max-w-4xl overflow-hidden rounded-3xl bg-ink"
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={activeItem.src}
                alt={activeItem.alt}
                className="max-h-[80vh] w-full object-contain"
              />
              <div className="flex items-center justify-between gap-4 border-t border-white/10 px-5 py-4">
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-brand-soft">
                    {activeItem.category}
                  </p>
                  <p className="text-sm text-white">{activeItem.alt}</p>
                </div>
                <button
                  type="button"
                  onClick={() => setActive(null)}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/20 text-white"
                  aria-label="Close"
                >
                  <X size={18} />
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
