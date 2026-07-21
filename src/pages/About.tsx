import { Link } from 'react-router-dom'
import { values } from '../lib/data'
import { PageHero } from '../components/PageHero'
import { Reveal, Stagger, StaggerItem } from '../components/Reveal'

const timeline = [
  {
    year: '2019',
    title: 'First oven, rented kitchen',
    body: 'Two bakers, one obsession: croissants that took three days and tasted like they mattered.',
  },
  {
    year: '2021',
    title: 'SoHo flagship opens',
    body: 'A full café with espresso, slow bread, and a morning line that became a neighborhood ritual.',
  },
  {
    year: '2023',
    title: 'In-house roasting',
    body: 'We brought coffee roasting under our roof — small batches, transparent sourcing, better cups.',
  },
  {
    year: '2025',
    title: 'Three locations',
    body: 'Williamsburg and West Village joined SoHo. Same dough, same standards, different streets.',
  },
]

export function About() {
  return (
    <>
      <PageHero
        eyebrow="Our story"
        title={
          <>
            Built on butter,
            <br />
            <span className="italic text-brand">time &amp; stubbornness</span>
          </>
        }
        description="Thambili — named for Sri Lanka’s king coconut — is a café and bakery that treats fermentation like a craft and hospitality like a daily practice."
        image="/images/cafe-interior.jpg"
      />

      <section className="pb-20 md:pb-28">
        <div className="mx-auto grid max-w-[1400px] items-center gap-12 px-5 md:px-8 lg:grid-cols-2 lg:px-10">
          <Reveal>
            <div className="overflow-hidden rounded-[28px]">
              <img
                src="/images/pastry-display.jpg"
                alt="Pastries at Thambili"
                className="aspect-[4/5] w-full object-cover"
                loading="lazy"
              />
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-brand">
              Why we bake
            </p>
            <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-ink md:text-4xl">
              Good food is patient.
            </h2>
            <div className="mt-6 space-y-4 text-[15px] leading-relaxed text-stone">
              <p>
                Thambili is the bright orange king coconut of Sri Lanka — sweet, refreshing, and
                impossible to mistake. That spirit shapes how we bake: generous, patient, and full of
                colour.
              </p>
              <p>
                Most bakeries rush. We don’t. Laminated dough rests between folds. Levain matures for
                two days. Espresso is tasted before doors open. European craft meets island warmth —
                pastries with depth, coffee with character, hospitality you can feel.
              </p>
            </div>
            <Link to="/menu" className="btn-primary mt-8">
              Taste the difference
            </Link>
          </Reveal>
        </div>
      </section>

      <section className="bg-ink py-20 text-cream md:py-28">
        <div className="mx-auto max-w-[1400px] px-5 md:px-8 lg:px-10">
          <Reveal className="mb-14 max-w-xl">
            <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.24em] text-brand-soft">
              Timeline
            </p>
            <h2 className="font-display text-3xl font-bold md:text-4xl">How we got here</h2>
          </Reveal>
          <div className="relative grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            <div className="pointer-events-none absolute left-0 right-0 top-6 hidden h-px bg-cream/10 lg:block" />
            {timeline.map((item, i) => (
              <Reveal key={item.year} delay={i * 0.08}>
                <div className="relative">
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full border border-brand/40 bg-brand/15 font-display text-sm font-bold text-brand-soft">
                    {item.year.slice(2)}
                  </div>
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brand-soft">
                    {item.year}
                  </p>
                  <h3 className="mt-2 font-display text-xl font-semibold">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-cream/60">{item.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 md:py-28">
        <div className="mx-auto max-w-[1400px] px-5 md:px-8 lg:px-10">
          <Reveal className="mb-12 text-center">
            <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.24em] text-brand">
              Non-negotiables
            </p>
            <h2 className="font-display text-3xl font-bold text-ink md:text-4xl">
              What we won’t compromise
            </h2>
          </Reveal>
          <Stagger className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4" delay={0.08}>
            {values.map((v) => (
              <StaggerItem key={v.title}>
                <div className="h-full rounded-3xl border border-ink/6 bg-white p-6 shadow-sm">
                  <h3 className="font-display text-lg font-semibold text-ink">{v.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-stone">{v.body}</p>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      <section className="pb-24">
        <div className="mx-auto max-w-[1400px] px-5 md:px-8 lg:px-10">
          <Reveal>
            <div className="grid overflow-hidden rounded-[32px] lg:grid-cols-2">
              <div className="bg-warm p-10 md:p-14">
                <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-brand">
                  Join the team
                </p>
                <h2 className="mt-3 font-display text-3xl font-bold text-ink">
                  Bakers, baristas, hosts
                </h2>
                <p className="mt-4 max-w-md text-sm leading-relaxed text-stone">
                  We’re always looking for people who care about craft and guests equally. Early
                  mornings welcome.
                </p>
                <Link to="/contact" className="btn-primary mt-8">
                  Get in touch
                </Link>
              </div>
              <div className="relative min-h-[280px]">
                <img
                  src="/images/gallery-dining.jpg"
                  alt="Guests at Thambili"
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
