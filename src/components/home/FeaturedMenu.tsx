import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Plus } from 'lucide-react'
import { formatPrice, menuItems } from '../../lib/data'
import { useCart } from '../../lib/cart'
import { Reveal, Stagger, StaggerItem } from '../Reveal'

const featured = menuItems.filter((m) => m.featured).slice(0, 6)

export function FeaturedMenu() {
  const { addItem } = useCart()

  return (
    <section className="relative py-20 md:py-28">
      <div className="mx-auto max-w-[1400px] px-5 md:px-8 lg:px-10">
        <div className="mb-12 flex flex-col items-start justify-between gap-6 md:mb-16 md:flex-row md:items-end">
          <Reveal>
            <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.24em] text-brand">
              From the case
            </p>
            <h2 className="max-w-lg font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl md:text-5xl">
              Baked this morning.
              <span className="italic text-brand"> Gone by noon.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="max-w-sm text-sm leading-relaxed text-stone md:text-right">
              A rotating selection of laminated pastries, slow breads, and drinks worth lingering over.
            </p>
          </Reveal>
        </div>

        <Stagger className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3" delay={0.1}>
          {featured.map((item) => (
            <StaggerItem key={item.id}>
              <article className="group relative flex h-full flex-col overflow-hidden rounded-[24px] border border-ink/6 bg-white shadow-[0_4px_24px_rgba(28,25,23,0.04)] transition duration-500 hover:-translate-y-1 hover:shadow-[0_20px_50px_rgba(28,25,23,0.1)]">
                <div className="relative aspect-[4/3] overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="h-full w-full object-cover transition duration-700 ease-out group-hover:scale-105"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink/40 via-transparent to-transparent opacity-60" />
                  {item.tags?.[0] && (
                    <span className="absolute left-4 top-4 rounded-full bg-cream/95 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-ink backdrop-blur">
                      {item.tags[0]}
                    </span>
                  )}
                  <motion.button
                    type="button"
                    whileTap={{ scale: 0.92 }}
                    onClick={() => addItem(item)}
                    className="absolute bottom-4 right-4 inline-flex h-11 w-11 items-center justify-center rounded-full bg-brand text-white shadow-lg opacity-100 transition duration-300 md:translate-y-2 md:opacity-0 md:group-hover:translate-y-0 md:group-hover:opacity-100"
                    aria-label={`Add ${item.name} to cart`}
                  >
                    <Plus size={20} strokeWidth={2.25} />
                  </motion.button>
                </div>
                <div className="flex flex-1 flex-col p-5 md:p-6">
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="font-display text-xl font-semibold text-ink">{item.name}</h3>
                    <span className="shrink-0 text-sm font-semibold text-brand">
                      {formatPrice(item.price)}
                    </span>
                  </div>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-stone line-clamp-2">
                    {item.description}
                  </p>
                  <button
                    type="button"
                    onClick={() => addItem(item)}
                    className="mt-5 self-start text-xs font-semibold uppercase tracking-[0.16em] text-ink underline decoration-brand/40 decoration-2 underline-offset-4 transition hover:text-brand hover:decoration-brand"
                  >
                    Add to order
                  </button>
                </div>
              </article>
            </StaggerItem>
          ))}
        </Stagger>

        <Reveal className="mt-12 text-center" delay={0.1}>
          <Link to="/menu" className="btn-secondary">
            View full menu
          </Link>
        </Reveal>
      </div>
    </section>
  )
}
