import { Link } from 'react-router-dom'
import { coffeeDetails, formatPrice, menuItems } from '../lib/data'
import { useCart } from '../lib/cart'
import { PageHero } from '../components/PageHero'
import { Reveal, Stagger, StaggerItem } from '../components/Reveal'
import { Plus } from 'lucide-react'

const drinks = menuItems.filter((m) => m.category === 'coffee')

export function Coffee() {
  const { addItem } = useCart()

  return (
    <>
      <PageHero
        eyebrow="Coffee program"
        title={
          <>
            Origin first.
            <br />
            <span className="italic text-brand">Cup second.</span>
          </>
        }
        description="We roast in small batches and dial in every espresso and pour-over before the doors open. Coffee that respects the farm and the barista."
        image="/images/barista.jpg"
      />

      <section className="pb-16 md:pb-24">
        <div className="mx-auto max-w-[1400px] space-y-8 px-5 md:px-8 lg:px-10">
          {coffeeDetails.map((block, i) => (
            <Reveal key={block.name}>
              <div
                className={`grid items-center gap-8 overflow-hidden rounded-[28px] border border-ink/6 bg-white lg:grid-cols-2 ${
                  i % 2 === 1 ? 'lg:[&>div:first-child]:order-2' : ''
                }`}
              >
                <div className="aspect-[16/11] overflow-hidden lg:aspect-auto lg:h-full lg:min-h-[360px]">
                  <img
                    src={block.image}
                    alt={block.title}
                    className="h-full w-full object-cover"
                    loading="lazy"
                  />
                </div>
                <div className="p-8 md:p-12">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-brand">
                    {block.name}
                  </p>
                  <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-ink md:text-4xl">
                    {block.title}
                  </h2>
                  <p className="mt-4 max-w-md text-[15px] leading-relaxed text-stone">
                    {block.body}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="bg-warm/70 py-20 md:py-28">
        <div className="mx-auto max-w-[1400px] px-5 md:px-8 lg:px-10">
          <Reveal className="mb-12 text-center">
            <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.24em] text-brand">
              On the bar
            </p>
            <h2 className="font-display text-3xl font-bold text-ink md:text-4xl">
              Drinks worth the line
            </h2>
          </Reveal>

          <Stagger className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4" delay={0.08}>
            {drinks.map((item) => (
              <StaggerItem key={item.id}>
                <article className="flex h-full flex-col overflow-hidden rounded-3xl border border-ink/6 bg-white shadow-sm">
                  <div className="aspect-square overflow-hidden">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="h-full w-full object-cover transition duration-500 hover:scale-105"
                      loading="lazy"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-5">
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="font-display text-lg font-semibold text-ink">{item.name}</h3>
                      <span className="text-sm font-semibold text-brand">
                        {formatPrice(item.price)}
                      </span>
                    </div>
                    <p className="mt-2 flex-1 text-sm text-stone line-clamp-3">{item.description}</p>
                    <button
                      type="button"
                      onClick={() => addItem(item)}
                      className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-ink hover:text-brand"
                    >
                      <Plus size={14} /> Add
                    </button>
                  </div>
                </article>
              </StaggerItem>
            ))}
          </Stagger>

          <Reveal className="mt-12 text-center">
            <Link to="/menu" className="btn-secondary">
              Full menu
            </Link>
          </Reveal>
        </div>
      </section>
    </>
  )
}
