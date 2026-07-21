import { Link } from 'react-router-dom'
import { MapPin, Clock } from 'lucide-react'
import { locations } from '../../lib/data'
import { Reveal, Stagger, StaggerItem } from '../Reveal'

export function LocationsCTA() {
  return (
    <section className="pb-20 md:pb-28">
      <div className="mx-auto max-w-[1400px] px-5 md:px-8 lg:px-10">
        <div className="overflow-hidden rounded-[32px] bg-warm px-6 py-14 md:px-12 md:py-16 lg:px-16">
          <div className="mb-12 flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
            <Reveal>
              <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.24em] text-brand">
                Find us
              </p>
              <h2 className="font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">
                Three doors. Same butter.
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <Link to="/locations" className="btn-primary">
                All locations
              </Link>
            </Reveal>
          </div>

          <Stagger className="grid gap-5 md:grid-cols-3" delay={0.1}>
            {locations.map((loc) => (
              <StaggerItem key={loc.id}>
                <article className="h-full rounded-3xl border border-ink/6 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg md:p-7">
                  <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-full bg-brand/10 text-brand">
                    <MapPin size={18} />
                  </div>
                  <h3 className="font-display text-xl font-semibold text-ink">{loc.name}</h3>
                  <p className="mt-2 text-sm text-stone">
                    {loc.address}
                    <br />
                    {loc.city}
                  </p>
                  <div className="mt-5 flex items-start gap-2 border-t border-ink/6 pt-5 text-sm text-stone">
                    <Clock size={15} className="mt-0.5 shrink-0 text-brand" />
                    <div>
                      {loc.hours.map((h) => (
                        <p key={h.day}>
                          <span className="font-medium text-ink/80">{h.day}</span> · {h.time}
                        </p>
                      ))}
                    </div>
                  </div>
                </article>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </div>
    </section>
  )
}
