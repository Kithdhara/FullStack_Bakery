import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { Menu, ShoppingBag, User, X } from 'lucide-react'
import { Logo } from './Logo'
import { useCart } from '../lib/cart'
import { useScrolled } from '../hooks/useScroll'

const leftLinks = [
  { to: '/', label: 'Home' },
  { to: '/coffee', label: 'Coffee' },
  { to: '/menu', label: 'Menu' },
  { to: '/gallery', label: 'Gallery' },
]

const rightLinks = [
  { to: '/about', label: 'About' },
  { to: '/locations', label: 'Locations' },
  { to: '/contact', label: 'Contact' },
]

const allLinks = [...leftLinks, ...rightLinks]

function linkClass({ isActive }: { isActive: boolean }) {
  return `relative text-[12px] font-semibold uppercase tracking-[0.18em] transition-colors duration-300 ${
    isActive ? 'text-brand' : 'text-ink/75 hover:text-ink'
  }`
}

export function Navbar() {
  const scrolled = useScrolled(12)
  const { count, openCart } = useCart()
  const [mobileOpen, setMobileOpen] = useState(false)
  const location = useLocation()

  useEffect(() => {
    setMobileOpen(false)
  }, [location.pathname])

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [mobileOpen])

  return (
    <>
      <motion.header
        initial={{ y: -24, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'border-b border-ink/5 bg-cream/90 shadow-[0_8px_30px_rgba(28,25,23,0.06)] backdrop-blur-xl'
            : 'bg-cream/70 backdrop-blur-md'
        }`}
      >
        <div className="mx-auto flex h-[76px] max-w-[1400px] items-center justify-between px-5 md:px-8 lg:px-10">
          {/* Desktop left */}
          <nav className="hidden items-center gap-7 xl:gap-9 lg:flex" aria-label="Primary left">
            {leftLinks.map((link) => (
              <NavLink key={link.to} to={link.to} end={link.to === '/'} className={linkClass}>
                {({ isActive }) => (
                  <span className="relative py-1">
                    {link.label}
                    {isActive && (
                      <motion.span
                        layoutId="nav-underline"
                        className="absolute -bottom-0.5 left-0 h-[2px] w-full rounded-full bg-brand"
                        transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                      />
                    )}
                  </span>
                )}
              </NavLink>
            ))}
          </nav>

          {/* Mobile menu button */}
          <button
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-ink/10 text-ink lg:hidden"
            onClick={() => setMobileOpen(true)}
            aria-label="Open menu"
          >
            <Menu size={20} strokeWidth={1.75} />
          </button>

          {/* Center logo */}
          <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
            <Logo showTagline className="scale-[0.92] sm:scale-100" />
          </div>

          {/* Desktop right */}
          <div className="hidden items-center gap-7 xl:gap-9 lg:flex">
            <nav className="flex items-center gap-7 xl:gap-9" aria-label="Primary right">
              {rightLinks.map((link) => (
                <NavLink key={link.to} to={link.to} className={linkClass}>
                  {({ isActive }) => (
                    <span className="relative py-1">
                      {link.label}
                      {isActive && (
                        <motion.span
                          layoutId="nav-underline"
                          className="absolute -bottom-0.5 left-0 h-[2px] w-full rounded-full bg-brand"
                          transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                        />
                      )}
                    </span>
                  )}
                </NavLink>
              ))}
            </nav>

            <div className="ml-1 flex items-center gap-2 border-l border-ink/10 pl-5">
              <Link
                to="/contact"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-ink/10 text-ink/70 transition hover:border-brand/40 hover:text-brand"
                aria-label="Account"
              >
                <User size={18} strokeWidth={1.75} />
              </Link>
              <button
                type="button"
                onClick={openCart}
                className="relative inline-flex h-10 w-10 items-center justify-center rounded-full border border-ink/10 text-ink/70 transition hover:border-brand/40 hover:text-brand"
                aria-label={`Open cart, ${count} items`}
              >
                <ShoppingBag size={18} strokeWidth={1.75} />
                <AnimatePresence>
                  {count > 0 && (
                    <motion.span
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      exit={{ scale: 0 }}
                      className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-brand px-1 text-[10px] font-bold text-white"
                    >
                      {count}
                    </motion.span>
                  )}
                </AnimatePresence>
              </button>
            </div>
          </div>

          {/* Mobile cart */}
          <button
            type="button"
            onClick={openCart}
            className="relative inline-flex h-11 w-11 items-center justify-center rounded-full border border-ink/10 text-ink lg:hidden"
            aria-label={`Open cart, ${count} items`}
          >
            <ShoppingBag size={18} strokeWidth={1.75} />
            {count > 0 && (
              <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-brand px-1 text-[10px] font-bold text-white">
                {count}
              </span>
            )}
          </button>
        </div>
      </motion.header>

      {/* Mobile drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              className="fixed inset-0 z-[60] bg-ink/40 backdrop-blur-sm lg:hidden"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileOpen(false)}
            />
            <motion.aside
              className="fixed inset-y-0 left-0 z-[70] flex w-[min(88vw,360px)] flex-col bg-cream shadow-2xl lg:hidden"
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', stiffness: 320, damping: 34 }}
            >
              <div className="flex items-center justify-between border-b border-ink/5 px-5 py-5">
                <Logo showTagline={false} />
                <button
                  type="button"
                  onClick={() => setMobileOpen(false)}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-ink/10"
                  aria-label="Close menu"
                >
                  <X size={18} />
                </button>
              </div>
              <nav className="flex flex-1 flex-col gap-1 px-4 py-6" aria-label="Mobile">
                {allLinks.map((link, i) => (
                  <motion.div
                    key={link.to}
                    initial={{ opacity: 0, x: -12 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.05 * i }}
                  >
                    <NavLink
                      to={link.to}
                      end={link.to === '/'}
                      className={({ isActive }) =>
                        `block rounded-2xl px-4 py-3.5 text-sm font-semibold uppercase tracking-[0.16em] transition ${
                          isActive ? 'bg-brand/10 text-brand' : 'text-ink hover:bg-ink/5'
                        }`
                      }
                    >
                      {link.label}
                    </NavLink>
                  </motion.div>
                ))}
              </nav>
              <div className="border-t border-ink/5 p-5">
                <Link
                  to="/menu"
                  className="btn-primary w-full justify-center"
                  onClick={() => setMobileOpen(false)}
                >
                  See bakery menu
                </Link>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  )
}
