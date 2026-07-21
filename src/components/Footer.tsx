import { Link } from 'react-router-dom'
import { Instagram, MapPin, Mail, Phone } from 'lucide-react'
import { Logo } from './Logo'

const footerLinks = {
  Explore: [
    { to: '/menu', label: 'Menu' },
    { to: '/coffee', label: 'Coffee' },
    { to: '/gallery', label: 'Gallery' },
    { to: '/about', label: 'Our story' },
  ],
  Visit: [
    { to: '/locations', label: 'Locations' },
    { to: '/contact', label: 'Contact' },
    { to: '/menu', label: 'Order ahead' },
  ],
}

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-ink text-cream">
      <div className="pointer-events-none absolute -right-24 top-0 h-72 w-72 rounded-full bg-brand/20 blur-3xl" />
      <div className="pointer-events-none absolute -left-16 bottom-0 h-56 w-56 rounded-full bg-brand/10 blur-3xl" />

      <div className="relative mx-auto max-w-[1400px] px-5 py-16 md:px-8 lg:px-10 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Logo inverted showTagline />
            <p className="mt-6 max-w-md text-[15px] leading-relaxed text-cream/65">
              An artisan café & bakery named for Sri Lanka’s king coconut — where slow fermentation
              meets specialty coffee. Baked before dawn. Served with intention.
            </p>
            <div className="mt-8 flex flex-col gap-3 text-sm text-cream/70">
              <a href="tel:+12125550142" className="inline-flex items-center gap-2.5 transition hover:text-brand-soft">
                <Phone size={15} className="text-brand-soft" /> (212) 555-0142
              </a>
              <a href="mailto:hello@thambili.com" className="inline-flex items-center gap-2.5 transition hover:text-brand-soft">
                <Mail size={15} className="text-brand-soft" /> hello@thambili.com
              </a>
              <span className="inline-flex items-center gap-2.5">
                <MapPin size={15} className="text-brand-soft" /> Three locations across NYC
              </span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-10 sm:grid-cols-3 lg:col-span-7 lg:justify-items-end">
            {Object.entries(footerLinks).map(([title, links]) => (
              <div key={title}>
                <h4 className="text-[11px] font-semibold uppercase tracking-[0.22em] text-cream/45">
                  {title}
                </h4>
                <ul className="mt-4 space-y-3">
                  {links.map((link) => (
                    <li key={link.label}>
                      <Link
                        to={link.to}
                        className="text-sm text-cream/80 transition hover:text-brand-soft"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}

            <div className="col-span-2 sm:col-span-1">
              <h4 className="text-[11px] font-semibold uppercase tracking-[0.22em] text-cream/45">
                Follow
              </h4>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                className="mt-4 inline-flex items-center gap-2 rounded-full border border-cream/15 px-4 py-2.5 text-sm text-cream/85 transition hover:border-brand-soft hover:text-brand-soft"
              >
                <Instagram size={16} /> @thambili
              </a>
              <p className="mt-5 text-xs leading-relaxed text-cream/45">
                Fresh drops daily at 7am. Stories from the oven after midnight.
              </p>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-cream/10 pt-8 text-xs text-cream/40 sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} Thambili Café & Bakery. All rights reserved.</p>
          <p className="tracking-wide">Sip, Crunch, Repeat.</p>
        </div>
      </div>
    </footer>
  )
}
