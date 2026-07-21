import { useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Plus, Search } from 'lucide-react'
import { PageHero } from '../components/PageHero'
import { Reveal, Stagger, StaggerItem } from '../components/Reveal'
import {
  categoryLabels,
  formatPrice,
  menuItems,
  type MenuCategory,
} from '../lib/data'
import { useCart } from '../lib/cart'

const filters: Array<MenuCategory | 'all'> = [
  'all',
  'pastries',
  'bread',
  'coffee',
  'brunch',
  'sweets',
]

export function Menu() {
  const [filter, setFilter] = useState<MenuCategory | 'all'>('all')
  const [query, setQuery] = useState('')
  const { addItem } = useCart()

  const items = useMemo(() => {
    return menuItems.filter((item) => {
      const matchCat = filter === 'all' || item.category === filter
      const q = query.trim().toLowerCase()
      const matchQ =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q)
      return matchCat && matchQ
    })
  }, [filter, query])

  return (
    <>
      <PageHero
        eyebrow="The menu"
        title={
          <>
            Everything we bake,
            <br />
            <span className="italic text-brand">brew &amp; plate</span>
          </>
        }
        description="Order ahead for pickup at any Thambili location. Pastries are limited and sell out — mornings are best."
        image="/images/pastry-display.jpg"
      />

      <section className="pb-24">
        <div className="mx-auto max-w-[1400px] px-5 md:px-8 lg:px-10">
          <Reveal className="sticky top-[76px] z-30 -mx-1 mb-10 rounded-2xl border border-ink/6 bg-cream/90 p-3 shadow-sm backdrop-blur-xl md:p-4">
            <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
              <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-none">
                {filters.map((f) => (
                  <button
                    key={f}
                    type="button"
                    onClick={() => setFilter(f)}
                    className={`relative shrink-0 rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] transition ${
                      filter === f
                        ? 'text-white'
                        : 'bg-white text-ink/70 hover:text-ink border border-ink/8'
                    }`}
                  >
                    {filter === f && (
                      <motion.span
                        layoutId="menu-filter"
                        className="absolute inset-0 rounded-full bg-brand"
                        transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      />
                    )}
                    <span className="relative z-10">{categoryLabels[f]}</span>
                  </button>
                ))}
              </div>
              <div className="relative w-full lg:max-w-xs">
                <Search
                  size={16}
                  className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-stone"
                />
                <input
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search the menu…"
                  className="h-11 w-full rounded-full border border-ink/10 bg-white pl-10 pr-4 text-sm text-ink outline-none placeholder:text-stone focus:border-brand/40 focus:ring-2 focus:ring-brand/15"
                />
              </div>
            </div>
          </Reveal>

          <AnimatePresence mode="wait">
            <motion.div
              key={filter + query}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.3 }}
            >
              {items.length === 0 ? (
                <p className="py-20 text-center text-stone">No items match your search.</p>
              ) : (
                <Stagger className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3" delay={0.06}>
                  {items.map((item) => (
                    <StaggerItem key={item.id}>
                      <article className="group flex h-full flex-col overflow-hidden rounded-[24px] border border-ink/6 bg-white shadow-sm transition duration-400 hover:-translate-y-1 hover:shadow-xl">
                        <div className="relative aspect-[5/4] overflow-hidden">
                          <img
                            src={item.image}
                            alt={item.name}
                            className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                            loading="lazy"
                          />
                          <span className="absolute left-3 top-3 rounded-full bg-cream/95 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-ink">
                            {categoryLabels[item.category]}
                          </span>
                        </div>
                        <div className="flex flex-1 flex-col p-5">
                          <div className="flex items-start justify-between gap-3">
                            <h3 className="font-display text-xl font-semibold text-ink">
                              {item.name}
                            </h3>
                            <span className="shrink-0 font-semibold text-brand">
                              {formatPrice(item.price)}
                            </span>
                          </div>
                          <p className="mt-2 flex-1 text-sm leading-relaxed text-stone">
                            {item.description}
                          </p>
                          {item.tags && (
                            <div className="mt-3 flex flex-wrap gap-1.5">
                              {item.tags.map((tag) => (
                                <span
                                  key={tag}
                                  className="rounded-full bg-warm px-2.5 py-0.5 text-[10px] font-medium uppercase tracking-wider text-stone"
                                >
                                  {tag}
                                </span>
                              ))}
                            </div>
                          )}
                          <button
                            type="button"
                            onClick={() => addItem(item)}
                            className="btn-primary mt-5 w-full justify-center gap-2 py-3 text-xs"
                          >
                            <Plus size={16} /> Add to order
                          </button>
                        </div>
                      </article>
                    </StaggerItem>
                  ))}
                </Stagger>
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </section>
    </>
  )
}
