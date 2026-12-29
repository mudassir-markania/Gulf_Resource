'use client';

import { CheckCircle2, ShoppingCart, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import {
  createContext,
  type ReactNode,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
} from 'react';
import type { CartItem } from '@/lib/enquiry';
import { CartDrawer } from './CartDrawer';
import { EnquiryModal } from './EnquiryModal';

const STORAGE_KEY = 'grt_cart_v1';
const EMPTY_ITEMS: CartItem[] = [];

type Listener = () => void;

const listeners = new Set<Listener>();
let memorySnapshot: CartItem[] = EMPTY_ITEMS;
let hydrated = false;

function readStorage(): CartItem[] {
  if (typeof window === 'undefined') return EMPTY_ITEMS;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return EMPTY_ITEMS;
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return EMPTY_ITEMS;
    return parsed
      .filter(
        (item): item is CartItem =>
          Boolean(item) &&
          typeof item.id === 'string' &&
          typeof item.name === 'string' &&
          typeof item.category === 'string' &&
          typeof item.image === 'string' &&
          typeof item.quantity === 'number' &&
          Number.isFinite(item.quantity) &&
          item.quantity > 0
      )
      .map((item) => ({
        ...item,
        quantity: Math.min(99999, Math.max(1, Math.round(item.quantity))),
      }));
  } catch {
    return EMPTY_ITEMS;
  }
}

function writeStorage(next: CartItem[]) {
  memorySnapshot = next;
  if (typeof window !== 'undefined') {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Ignore quota / privacy mode failures gracefully
    }
  }
  listeners.forEach((listener) => listener());
}

function ensureHydrated() {
  if (hydrated || typeof window === 'undefined') return;
  hydrated = true;
  memorySnapshot = readStorage();
}

function subscribeCart(listener: Listener): () => void {
  listeners.add(listener);
  ensureHydrated();
  const handleStorage = (event: StorageEvent) => {
    if (event.key === STORAGE_KEY) {
      memorySnapshot = readStorage();
      listener();
    }
  };
  if (typeof window !== 'undefined') {
    window.addEventListener('storage', handleStorage);
  }
  return () => {
    listeners.delete(listener);
    if (typeof window !== 'undefined') {
      window.removeEventListener('storage', handleStorage);
    }
  };
}

function getCartSnapshot(): CartItem[] {
  ensureHydrated();
  return memorySnapshot;
}

function getServerCartSnapshot(): CartItem[] {
  return EMPTY_ITEMS;
}

interface CartContextValue {
  items: CartItem[];
  totalItems: number;
  distinctCount: number;
  isCartOpen: boolean;
  isEnquiryOpen: boolean;
  addItem: (item: Omit<CartItem, 'quantity'>, quantity?: number, silent?: boolean) => void;
  updateQuantity: (id: string, quantity: number) => void;
  incrementItem: (id: string) => void;
  decrementItem: (id: string) => void;
  removeItem: (id: string) => void;
  clearCart: () => void;
  openCart: () => void;
  closeCart: () => void;
  openEnquiry: () => void;
  closeEnquiry: () => void;
  orderNow: (item: Omit<CartItem, 'quantity'>, quantity?: number) => void;
}

const CartContext = createContext<CartContextValue | null>(null);

interface ToastState {
  id: number;
  name: string;
}

export function CartProvider({ children }: { children: ReactNode }) {
  const items = useSyncExternalStore(
    subscribeCart,
    getCartSnapshot,
    getServerCartSnapshot
  );
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isEnquiryOpen, setIsEnquiryOpen] = useState(false);
  const [toast, setToast] = useState<ToastState | null>(null);
  const toastTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const showToast = useCallback((name: string) => {
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    setToast({ id: Date.now(), name });
    toastTimerRef.current = setTimeout(() => {
      setToast(null);
    }, 3200);
  }, []);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    };
  }, []);

  const addItem = useCallback(
    (item: Omit<CartItem, 'quantity'>, quantity = 1, silent = false) => {
      const safeQty = Math.min(99999, Math.max(1, Math.round(quantity)));
      const current = getCartSnapshot();
      const existingIndex = current.findIndex((entry) => entry.id === item.id);
      const next =
        existingIndex >= 0
          ? current.map((entry, idx) =>
              idx === existingIndex
                ? { ...entry, quantity: Math.min(99999, entry.quantity + safeQty) }
                : entry
            )
          : [...current, { ...item, quantity: safeQty }];
      writeStorage(next);
      if (!silent) showToast(item.name);
    },
    [showToast]
  );

  const updateQuantity = useCallback((id: string, quantity: number) => {
    const safeQty = Math.round(quantity);
    const current = getCartSnapshot();
    if (!Number.isFinite(safeQty) || safeQty <= 0) {
      writeStorage(current.filter((entry) => entry.id !== id));
      return;
    }
    const clamped = Math.min(99999, safeQty);
    writeStorage(
      current.map((entry) =>
        entry.id === id ? { ...entry, quantity: clamped } : entry
      )
    );
  }, []);

  const incrementItem = useCallback((id: string) => {
    const current = getCartSnapshot();
    writeStorage(
      current.map((entry) =>
        entry.id === id
          ? { ...entry, quantity: Math.min(99999, entry.quantity + 1) }
          : entry
      )
    );
  }, []);

  const decrementItem = useCallback((id: string) => {
    const current = getCartSnapshot();
    const target = current.find((entry) => entry.id === id);
    if (!target) return;
    if (target.quantity <= 1) {
      writeStorage(current.filter((entry) => entry.id !== id));
      return;
    }
    writeStorage(
      current.map((entry) =>
        entry.id === id ? { ...entry, quantity: entry.quantity - 1 } : entry
      )
    );
  }, []);

  const removeItem = useCallback((id: string) => {
    const current = getCartSnapshot();
    writeStorage(current.filter((entry) => entry.id !== id));
  }, []);

  const clearCart = useCallback(() => {
    writeStorage(EMPTY_ITEMS);
  }, []);

  const openCart = useCallback(() => {
    setIsEnquiryOpen(false);
    setIsCartOpen(true);
  }, []);

  const closeCart = useCallback(() => {
    setIsCartOpen(false);
  }, []);

  const openEnquiry = useCallback(() => {
    setIsCartOpen(false);
    setIsEnquiryOpen(true);
  }, []);

  const closeEnquiry = useCallback(() => {
    setIsEnquiryOpen(false);
  }, []);

  const orderNow = useCallback(
    (item: Omit<CartItem, 'quantity'>, quantity = 1) => {
      addItem(item, quantity, true);
      setIsCartOpen(false);
      setIsEnquiryOpen(true);
    },
    [addItem]
  );

  const totalItems = useMemo(
    () => items.reduce((sum, item) => sum + item.quantity, 0),
    [items]
  );

  const value = useMemo<CartContextValue>(
    () => ({
      items,
      totalItems,
      distinctCount: items.length,
      isCartOpen,
      isEnquiryOpen,
      addItem,
      updateQuantity,
      incrementItem,
      decrementItem,
      removeItem,
      clearCart,
      openCart,
      closeCart,
      openEnquiry,
      closeEnquiry,
      orderNow,
    }),
    [
      items,
      totalItems,
      isCartOpen,
      isEnquiryOpen,
      addItem,
      updateQuantity,
      incrementItem,
      decrementItem,
      removeItem,
      clearCart,
      openCart,
      closeCart,
      openEnquiry,
      closeEnquiry,
      orderNow,
    ]
  );

  return (
    <CartContext.Provider value={value}>
      {children}
      <CartDrawer />
      <EnquiryModal />

      {/* Subtle Added-to-Cart Toast */}
      <AnimatePresence>
        {toast && (
          <motion.div
            key={toast.id}
            initial={{ opacity: 0, y: 16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            role="status"
            aria-live="polite"
            className="fixed bottom-5 right-5 z-[70] flex max-w-sm items-center gap-3 rounded-xl border border-outline-variant bg-deep-navy px-4 py-3 text-white shadow-xl"
          >
            <CheckCircle2
              className="h-5 w-5 text-accent-orange shrink-0"
              aria-hidden="true"
            />
            <div className="min-w-0 flex-1">
              <p className="text-xs font-semibold text-accent-orange uppercase tracking-wide">
                Added to Cart
              </p>
              <p className="truncate text-sm font-medium text-white">
                {toast.name}
              </p>
            </div>
            <button
              type="button"
              onClick={() => {
                setToast(null);
                openCart();
              }}
              className="inline-flex items-center gap-1 rounded-lg bg-white/15 px-2.5 py-1.5 text-xs font-semibold text-white whitespace-nowrap shrink-0 hover:bg-white/25 transition-colors cursor-pointer"
            >
              <ShoppingCart className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>View</span>
            </button>
            <button
              type="button"
              onClick={() => setToast(null)}
              aria-label="Dismiss notification"
              className="rounded-md p-1 text-white/70 hover:text-white cursor-pointer"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </CartContext.Provider>
  );
}

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error('useCart must be used inside CartProvider');
  }
  return ctx;
}
