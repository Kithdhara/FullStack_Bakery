import { Link } from 'react-router-dom'
import { galleryItems } from '../../lib/data'
import { Reveal, Stagger, StaggerItem } from '../Reveal'

const preview = galleryItems.slice(0, 6)

export function GalleryPreview() {
  return (
    <section className="bg-warm/60 py-20 md:py-28">
      <div className="mx-auto max-w-[1400px] px-5 md:px-8 lg:px-10">
        <div className="mb-12 flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <Reveal>
            <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.24em] text-brand">
              Gallery
            </p>
            <h2 className="font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl md:text-5xl">
              Moments from the counter
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <Link to="/gallery" className="btn-secondary">
              Full gallery
            </Link>
          </Reveal>
        </div>

        <Stagger className="grid auto-rows-[200px] grid-cols-2 gap-3 md:auto-rows-[240px] md:grid-cols-4 md:gap-4" delay={0.08}>
          {preview.map((item, i) => {
            const wide = i === 0 || i === 5
            return (
              <StaggerItem
                key={item.id}
                className={wide ? 'col-span-2 row-span-1 md:row-span-1' : ''}
              >
                <Link
                  to="/gallery"
                  className="group relative block h-full overflow-hidden rounded-2xl md:rounded-3xl"
                >
                  <img
                    src={item.src}
                    alt={item.alt}
                    className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-ink/0 transition duration-400 group-hover:bg-ink/35" />
                  <div className="absolute inset-x-0 bottom-0 translate-y-3 p-4 opacity-0 transition duration-400 group-hover:translate-y-0 group-hover:opacity-100">
                    <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-brand-soft">
                      {item.category}
                    </p>
                    <p className="mt-1 text-sm font-medium text-white">{item.alt}</p>
                  </div>
                </Link>
              </StaggerItem>
            )
          })}
        </Stagger>
      </div>
    </section>
  )
}
