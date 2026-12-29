'use client';

import {
  ArrowRight,
  Minus,
  Plus,
  ShoppingCart,
  Trash2,
  X,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import Link from 'next/link';
import { useEffect } from 'react';
import { useCart } from './CartProvider';
import { SafeImage } from './SafeImage';

export function CartDrawer() {
  const {
    items,
    totalItems,
    distinctCount,
    isCartOpen,
    closeCart,
    incrementItem,
    decrementItem,
    updateQuantity,
    removeItem,
    clearCart,
    openEnquiry,
  } = useCart();

  useEffect(() => {
    if (!isCartOpen) return;
    function handleKey(e: KeyboardEvent) {
      if (e.key === 'Escape') closeCart();
    }
    document.addEventListener('keydown', handleKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', handleKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [isCartOpen, closeCart]);

  return (
    <AnimatePresence>
      {isCartOpen && (
        <div
          className="fixed inset-0 z-[60] flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-labelledby="cart-drawer-title"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={closeCart}
            className="absolute inset-0 bg-deep-navy/45 backdrop-blur-[2px]"
          />

          {/* Slide-over Panel */}
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            className="relative flex h-full w-full max-w-md flex-col bg-surface shadow-2xl border-l border-outline-variant"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-outline-variant px-5 py-4 bg-surface-container-low">
              <div className="flex items-center gap-2.5">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary-container text-primary">
                  <ShoppingCart className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <h2
                    id="cart-drawer-title"
                    className="font-headline text-lg font-bold text-deep-navy leading-tight"
                  >
                    Enquiry Cart
                  </h2>
                  <p className="text-xs text-on-surface-variant tabular-nums">
                    {distinctCount} product{distinctCount === 1 ? '' : 's'} •{' '}
                    {totalItems} total unit{totalItems === 1 ? '' : 's'}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={closeCart}
                aria-label="Close cart"
                className="rounded-lg border border-outline-variant bg-surface p-2 text-on-surface-variant hover:text-deep-navy hover:bg-surface-container transition-colors cursor-pointer"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto px-5 py-4">
              {items.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center py-12 text-center">
                  <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-surface-container-low text-outline">
                    <ShoppingCart className="h-8 w-8" aria-hidden="true" />
                  </div>
                  <h3 className="font-title text-lg font-semibold text-deep-navy">
                    Your enquiry cart is empty
                  </h3>
                  <p className="mt-1.5 max-w-xs text-sm text-on-surface-variant">
                    Browse our eight laboratory and industrial supply divisions
                    and click Add to Cart on any product.
                  </p>
                  <Link
                    href="/our-services"
                    onClick={closeCart}
                    className="mt-6 inline-flex items-center gap-2 rounded-lg bg-primary px-5 py-2.5 text-sm font-semibold text-white hover:bg-deep-navy transition-colors"
                  >
                    <span>Browse Products</span>
                    <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                  </Link>
                </div>
              ) : (
                <ul className="space-y-3">
                  {items.map((item) => (
                    <li
                      key={item.id}
                      className="flex gap-3.5 rounded-xl border border-outline-variant bg-surface p-3 shadow-2xs"
                    >
                      <div className="flex h-20 w-20 shrink-0 items-center justify-center overflow-hidden rounded-lg border border-outline-variant bg-white p-1.5">
                        <SafeImage
                          src={item.image}
                          alt={item.name}
                          className="h-full w-full object-contain"
                          fallbackLabel={item.name}
                        />
                      </div>

                      <div className="flex min-w-0 flex-1 flex-col justify-between">
                        <div className="flex items-start justify-between gap-2">
                          <div className="min-w-0">
                            <p className="truncate text-[11px] font-semibold uppercase tracking-wide text-secondary-blue">
                              {item.subCategory || item.category}
                            </p>
                            <h3 className="font-title text-sm font-semibold leading-snug text-deep-navy line-clamp-2">
                              {item.name}
                            </h3>
                          </div>
                          <button
                            type="button"
                            onClick={() => removeItem(item.id)}
                            aria-label={`Remove ${item.name}`}
                            className="rounded-md p-1.5 text-outline hover:bg-error/10 hover:text-error transition-colors cursor-pointer shrink-0"
                          >
                            <Trash2 className="h-4 w-4" aria-hidden="true" />
                          </button>
                        </div>

                        <div className="mt-2.5 flex items-center justify-between gap-2">
                          <div className="inline-flex items-center rounded-lg border border-outline-variant bg-surface-container-low">
                            <button
                              type="button"
                              onClick={() => decrementItem(item.id)}
                              aria-label={`Decrease quantity of ${item.name}`}
                              className="flex h-8 w-8 items-center justify-center text-on-surface hover:text-primary transition-colors cursor-pointer"
                            >
                              <Minus className="h-3.5 w-3.5" aria-hidden="true" />
                            </button>
                            <input
                              type="number"
                              min={1}
                              max={99999}
                              value={item.quantity}
                              aria-label={`Quantity for ${item.name}`}
                              onChange={(e) => {
                                const val = parseInt(e.target.value, 10);
                                if (!Number.isNaN(val) && val > 0) {
                                  updateQuantity(item.id, val);
                                }
                              }}
                              className="h-8 w-12 border-x border-outline-variant bg-white text-center font-mono text-xs font-semibold tabular-nums text-on-surface focus:outline-none focus:ring-1 focus:ring-primary"
                            />
                            <button
                              type="button"
                              onClick={() => incrementItem(item.id)}
                              aria-label={`Increase quantity of ${item.name}`}
                              className="flex h-8 w-8 items-center justify-center text-on-surface hover:text-primary transition-colors cursor-pointer"
                            >
                              <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                            </button>
                          </div>

                          <span className="text-[11px] font-medium text-on-surface-variant truncate max-w-[120px]">
                            {item.category}
                          </span>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {/* Footer */}
            {items.length > 0 && (
              <div className="border-t border-outline-variant bg-surface-container-low p-5 space-y-3">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-on-surface-variant">
                    Selected Products
                  </span>
                  <span className="font-semibold text-deep-navy tabular-nums">
                    {distinctCount} ({totalItems} units)
                  </span>
                </div>

                <button
                  type="button"
                  onClick={openEnquiry}
                  className="flex w-full items-center justify-center gap-2 rounded-lg bg-accent-orange px-5 py-3 text-sm font-semibold text-on-accent-orange shadow-xs transition-all hover:brightness-95 cursor-pointer"
                >
                  <span>Proceed to Enquiry</span>
                  <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </button>

                <div className="flex items-center justify-between gap-2 pt-1">
                  <button
                    type="button"
                    onClick={closeCart}
                    className="text-xs font-semibold text-primary hover:text-deep-navy cursor-pointer"
                  >
                    Continue Browsing
                  </button>
                  <button
                    type="button"
                    onClick={clearCart}
                    className="text-xs font-semibold text-outline hover:text-error cursor-pointer"
                  >
                    Clear Cart
                  </button>
                </div>
              </div>
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
