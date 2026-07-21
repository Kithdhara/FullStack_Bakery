import { Link } from 'react-router-dom'
import { Clock, MapPin, Phone } from 'lucide-react'
import { locations } from '../lib/data'
import { PageHero } from '../components/PageHero'
import { Reveal, Stagger, StaggerItem } from '../components/Reveal'

export function Locations() {
  return (
    <>
      <PageHero
        eyebrow="Locations"
        title={
          <>
            Find your
            <br />
            <span className="italic text-brand">Thambili</span>
          </>
        }
        description="Three New York bakeries. Same dough, same standards — pick the one around the corner."
      />

      <section className="pb-24">
        <div className="mx-auto max-w-[1400px] px-5 md:px-8 lg:px-10">
          <Stagger className="grid gap-6 lg:grid-cols-3" delay={0.1}>
            {locations.map((loc, i) => (
              <StaggerItem key={loc.id}>
                <article className="flex h-full flex-col overflow-hidden rounded-[28px] border border-ink/6 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl">
                  <div className="relative aspect-[16/10] overflow-hidden bg-warm">
                    <img
                      src={
                        i === 0
                          ? '/images/cafe-interior.jpg'
                          : i === 1
                            ? '/images/gallery-dining.jpg'
                            : '/images/pastry-display.jpg'
                      }
                      alt={loc.name}
                      className="h-full w-full object-cover"
                      loading="lazy"
                    />
                    <div className="absolute left-4 top-4 rounded-full bg-cream/95 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-ink">
                      {i === 0 ? 'Flagship' : 'Neighborhood'}
                    </div>
                  </div>
                  <div className="flex flex-1 flex-col p-6 md:p-7">
                    <h2 className="font-display text-2xl font-bold text-ink">{loc.name}</h2>
                    <div className="mt-4 space-y-3 text-sm text-stone">
                      <p className="flex items-start gap-2.5">
                        <MapPin size={16} className="mt-0.5 shrink-0 text-brand" />
                        <span>
                          {loc.address}
                          <br />
                          {loc.city}
                        </span>
                      </p>
                      <a
                        href={`tel:${loc.phone.replace(/\D/g, '')}`}
                        className="flex items-center gap-2.5 transition hover:text-brand"
                      >
                        <Phone size={16} className="shrink-0 text-brand" />
                        {loc.phone}
                      </a>
                      <div className="flex items-start gap-2.5">
                        <Clock size={16} className="mt-0.5 shrink-0 text-brand" />
                        <div>
                          {loc.hours.map((h) => (
                            <p key={h.day}>
                              <span className="font-medium text-ink/80">{h.day}</span> · {h.time}
                            </p>
                          ))}
                        </div>
                      </div>
                    </div>
                    <div className="mt-5 flex flex-wrap gap-2">
                      {loc.features.map((f) => (
                        <span
                          key={f}
                          className="rounded-full bg-warm px-3 py-1 text-[11px] font-medium text-stone"
                        >
                          {f}
                        </span>
                      ))}
                    </div>
                    <div className="mt-auto flex gap-3 pt-7">
                      <a
                        href={`https://maps.google.com/?q=${encodeURIComponent(`${loc.address}, ${loc.city}`)}`}
                        target="_blank"
                        rel="noreferrer"
                        className="btn-primary flex-1 justify-center py-3 text-xs"
                      >
                        Directions
                      </a>
                      <Link to="/menu" className="btn-secondary flex-1 justify-center py-3 text-xs">
                        Order ahead
                      </Link>
                    </div>
                  </div>
                </article>
              </StaggerItem>
            ))}
          </Stagger>

          <Reveal className="mt-16 overflow-hidden rounded-[28px] border border-ink/6 bg-warm">
            <div className="grid lg:grid-cols-2">
              <div className="p-8 md:p-12">
                <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-brand">
                  Private events
                </p>
                <h3 className="mt-3 font-display text-2xl font-bold text-ink md:text-3xl">
                  Book the SoHo mezzanine
                </h3>
                <p className="mt-4 text-sm leading-relaxed text-stone">
                  Morning meetings, pastry tastings, and small celebrations. Catering trays available
                  with 48 hours notice.
                </p>
                <Link to="/contact" className="btn-primary mt-8">
                  Inquire
                </Link>
              </div>
              <div className="relative min-h-[240px]">
                <img
                  src="/images/gallery-dining.jpg"
                  alt="Event space"
                  className="absolute inset-0 h-full w-full object-cover"
                  loading="lazy"
                />
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  )
}
