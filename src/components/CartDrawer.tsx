import { AnimatePresence, motion } from 'framer-motion'
import { Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react'
import { useCart } from '../lib/cart'
import { formatPrice } from '../lib/data'
import { useEffect, useState } from 'react'

export function CartDrawer() {
  const { lines, isOpen, closeCart, setQty, removeItem, subtotal, clear, count } = useCart()
  const [checkedOut, setCheckedOut] = useState(false)

  useEffect(() => {
    if (!isOpen) {
      const t = setTimeout(() => setCheckedOut(false), 300)
      return () => clearTimeout(t)
    }
  }, [isOpen])

  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [isOpen])

  const handleCheckout = () => {
    setCheckedOut(true)
    clear()
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            className="fixed inset-0 z-[80] bg-ink/45 backdrop-blur-[3px]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeCart}
          />
          <motion.aside
            className="fixed inset-y-0 right-0 z-[90] flex w-full max-w-md flex-col bg-cream shadow-2xl"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 320, damping: 34 }}
            role="dialog"
            aria-modal="true"
            aria-label="Shopping cart"
          >
            <div className="flex items-center justify-between border-b border-ink/8 px-6 py-5">
              <div>
                <h2 className="font-display text-xl font-bold text-ink">Your order</h2>
                <p className="mt-0.5 text-xs text-stone">
                  {count === 0 ? 'Cart is empty' : `${count} item${count === 1 ? '' : 's'}`}
                </p>
              </div>
              <button
                type="button"
                onClick={closeCart}
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-ink/10 text-ink"
                aria-label="Close cart"
              >
                <X size={18} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-6 py-5">
              {checkedOut ? (
                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex h-full flex-col items-center justify-center text-center"
                >
                  <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-brand/15 text-brand">
                    <ShoppingBag size={28} />
                  </div>
                  <h3 className="font-display text-2xl font-bold text-ink">Order received</h3>
                  <p className="mt-3 max-w-xs text-sm leading-relaxed text-stone">
                    Thanks for choosing Thambili. We’ll have your pastries warm and coffee ready for pickup.
                  </p>
                  <button type="button" onClick={closeCart} className="btn-primary mt-8">
                    Keep browsing
                  </button>
                </motion.div>
              ) : lines.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center text-center">
                  <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-ink/5 text-stone">
                    <ShoppingBag size={26} />
                  </div>
                  <p className="font-display text-lg font-semibold text-ink">Nothing here yet</p>
                  <p className="mt-2 max-w-[240px] text-sm text-stone">
                    Add a croissant or flat white from the menu to get started.
                  </p>
                  <button type="button" onClick={closeCart} className="btn-secondary mt-6">
                    Browse menu
                  </button>
                </div>
              ) : (
                <ul className="space-y-4">
                  {lines.map(({ item, qty }) => (
                    <motion.li
                      layout
                      key={item.id}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, x: 24 }}
                      className="flex gap-4 rounded-2xl border border-ink/6 bg-white p-3 shadow-sm"
                    >
                      <img
                        src={item.image}
                        alt=""
                        className="h-20 w-20 shrink-0 rounded-xl object-cover"
                      />
                      <div className="flex min-w-0 flex-1 flex-col">
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <h3 className="truncate text-sm font-semibold text-ink">{item.name}</h3>
                            <p className="mt-0.5 text-sm text-brand">{formatPrice(item.price)}</p>
                          </div>
                          <button
                            type="button"
                            onClick={() => removeItem(item.id)}
                            className="rounded-lg p-1.5 text-stone transition hover:bg-ink/5 hover:text-ink"
                            aria-label={`Remove ${item.name}`}
                          >
                            <Trash2 size={15} />
                          </button>
                        </div>
                        <div className="mt-auto flex items-center gap-2 pt-2">
                          <button
                            type="button"
                            onClick={() => setQty(item.id, qty - 1)}
                            className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-ink/10 text-ink"
                            aria-label="Decrease quantity"
                          >
                            <Minus size={14} />
                          </button>
                          <span className="w-6 text-center text-sm font-semibold">{qty}</span>
                          <button
                            type="button"
                            onClick={() => setQty(item.id, qty + 1)}
                            className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-ink/10 text-ink"
                            aria-label="Increase quantity"
                          >
                            <Plus size={14} />
                          </button>
                          <span className="ml-auto text-sm font-semibold text-ink">
                            {formatPrice(item.price * qty)}
                          </span>
                        </div>
                      </div>
                    </motion.li>
                  ))}
                </ul>
              )}
            </div>

            {!checkedOut && lines.length > 0 && (
              <div className="border-t border-ink/8 bg-white/60 px-6 py-5 backdrop-blur">
                <div className="mb-4 flex items-center justify-between text-sm">
                  <span className="text-stone">Subtotal</span>
                  <span className="font-display text-lg font-bold text-ink">
                    {formatPrice(subtotal)}
                  </span>
                </div>
                <p className="mb-4 text-xs text-stone">
                  Pickup at your preferred Thambili location. Tax calculated at confirmation.
                </p>
                <button type="button" onClick={handleCheckout} className="btn-primary w-full justify-center">
                  Place pickup order
                </button>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  )
}
