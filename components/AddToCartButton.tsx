'use client';

import { ArrowRight, Check, ShoppingCart } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { createCartItemId } from '@/lib/enquiry';
import { useCart } from './CartProvider';

interface AddToCartButtonProps {
  name: string;
  category: string;
  image: string;
  subCategory?: string;
  showOrderNow?: boolean;
  className?: string;
}

export function AddToCartButton({
  name,
  category,
  image,
  subCategory,
  showOrderNow = true,
  className = '',
}: AddToCartButtonProps) {
  const { addItem, orderNow, items } = useCart();
  const [justAdded, setJustAdded] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const id = createCartItemId(category, name);
  const inCart = items.find((item) => item.id === id);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  const handleAdd = () => {
    addItem({ id, name, category, image, subCategory }, 1);
    setJustAdded(true);
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => setJustAdded(false), 1400);
  };

  const handleOrderNow = () => {
    orderNow({ id, name, category, image, subCategory }, 1);
  };

  return (
    <div className={`flex flex-col gap-2 ${className}`}>
      <button
        type="button"
        onClick={handleAdd}
        className={`inline-flex w-full items-center justify-center gap-2 rounded-lg px-3.5 py-2.5 text-sm font-semibold whitespace-nowrap transition-all cursor-pointer ${
          justAdded
            ? 'bg-success text-white shadow-xs'
            : 'bg-primary text-white hover:bg-deep-navy shadow-xs'
        }`}
      >
        {justAdded ? (
          <>
            <Check className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Added to Cart</span>
          </>
        ) : (
          <>
            <ShoppingCart className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>
              Add to Cart{inCart ? ` (${inCart.quantity})` : ''}
            </span>
          </>
        )}
      </button>

      {showOrderNow && (
        <button
          type="button"
          onClick={handleOrderNow}
          className="inline-flex w-full items-center justify-center gap-1.5 rounded-lg border border-outline-variant bg-surface-container-low px-3 py-2 text-xs font-semibold text-primary whitespace-nowrap transition-colors hover:border-primary/40 hover:bg-primary-container/60 cursor-pointer"
        >
          <span>Order Now</span>
          <ArrowRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
        </button>
      )}
    </div>
  );
}
