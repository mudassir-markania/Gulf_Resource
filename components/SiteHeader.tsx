'use client';

import {
  ArrowRight,
  ChevronDown,
  Menu,
  ShoppingCart,
  X,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { ASSETS, COMPANY, SERVICE_CATEGORIES } from '@/lib/catalog';
import { useCart } from './CartProvider';
import { SafeImage } from './SafeImage';

export function SiteHeader() {
  const pathname = usePathname();
  const { totalItems, openCart } = useCart();
  const [openDropdownPath, setOpenDropdownPath] = useState<string | null>(null);
  const [openMobilePath, setOpenMobilePath] = useState<string | null>(null);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const dropdownOpen = openDropdownPath === pathname;
  const mobileOpen = openMobilePath === pathname;

  const setDropdownOpen = (next: boolean | ((prev: boolean) => boolean)) => {
    setOpenDropdownPath((prev) => {
      const current = prev === pathname;
      const value = typeof next === 'function' ? next(current) : next;
      return value ? pathname : null;
    });
  };

  const setMobileOpen = (next: boolean | ((prev: boolean) => boolean)) => {
    const current = openMobilePath === pathname;
    const value = typeof next === 'function' ? next(current) : next;
    setOpenMobilePath(value ? pathname : null);
    if (!value) setMobileServicesOpen(false);
  };

  const isServicesActive =
    pathname === '/our-services' || pathname.startsWith('/services/');

  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') {
        setOpenDropdownPath(null);
        setOpenMobilePath(null);
        setMobileServicesOpen(false);
      }
    }
    function handleClickOutside(e: MouseEvent) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target as Node)
      ) {
        setOpenDropdownPath(null);
      }
    }
    document.addEventListener('keydown', handleKeyDown);
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const navLinkClass = (active: boolean) =>
    `inline-flex items-center px-1 py-2 text-[14px] font-semibold leading-5 tracking-[0.006em] whitespace-nowrap shrink-0 transition-colors border-b-2 ${
      active
        ? 'text-primary border-accent-orange'
        : 'text-on-surface-variant border-transparent hover:text-primary'
    }`;

  return (
    <header className="sticky top-0 z-50 h-20 w-full bg-surface/95 backdrop-blur-md border-b border-outline-variant">
      <div className="mx-auto flex h-full max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="flex items-center shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-md"
          aria-label={COMPANY.name}
        >
          <SafeImage
            src={ASSETS.logo}
            alt={COMPANY.name}
            loading="eager"
            className="h-12 w-auto max-w-[180px] object-contain"
            fallbackLabel="Gulf Resource Trading"
          />
        </Link>

        <nav
          className="hidden lg:flex items-center gap-7"
          aria-label="Primary navigation"
        >
          <Link href="/" className={navLinkClass(pathname === '/')}>
            Home
          </Link>
          <Link
            href="/about-us"
            className={navLinkClass(pathname === '/about-us')}
          >
            About Us
          </Link>

          <div
            ref={dropdownRef}
            className="relative"
            onMouseEnter={() => setDropdownOpen(true)}
            onMouseLeave={() => setDropdownOpen(false)}
          >
            <button
              type="button"
              onClick={() => setDropdownOpen((prev) => !prev)}
              aria-expanded={dropdownOpen}
              aria-haspopup="menu"
              className={`${navLinkClass(isServicesActive)} gap-1 cursor-pointer`}
            >
              <span>Services</span>
              <ChevronDown
                className={`h-4 w-4 transition-transform duration-200 ${
                  dropdownOpen ? 'rotate-180' : ''
                }`}
                aria-hidden="true"
              />
            </button>

            <AnimatePresence>
              {dropdownOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 4 }}
                  transition={{ duration: 0.16, ease: 'easeOut' }}
                  role="menu"
                  className="absolute left-0 top-full pt-2 w-80 z-50"
                >
                  <div className="rounded-xl border border-outline-variant bg-surface p-2 shadow-lg">
                    <Link
                      href="/our-services"
                      role="menuitem"
                      className="flex items-center justify-between rounded-lg bg-primary-container/60 px-3 py-2.5 text-sm font-semibold text-primary transition-colors hover:bg-primary-container mb-1"
                    >
                      <span>All Services Overview</span>
                      <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                    </Link>
                    <div className="my-1 h-px bg-outline-variant" />
                    <ul className="space-y-0.5">
                      {SERVICE_CATEGORIES.map((cat) => {
                        const active = pathname === cat.href;
                        return (
                          <li key={cat.slug}>
                            <Link
                              href={cat.href}
                              role="menuitem"
                              className={`block rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                                active
                                  ? 'bg-surface-container-low text-primary font-semibold'
                                  : 'text-on-surface-variant hover:bg-surface-container-low hover:text-primary'
                              }`}
                            >
                              {cat.navLabel}
                            </Link>
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <Link
            href="/our-clients"
            className={navLinkClass(pathname === '/our-clients')}
          >
            Our Clients
          </Link>
          <Link
            href="/contact-us"
            className={navLinkClass(pathname === '/contact-us')}
          >
            Contact Us
          </Link>
        </nav>

        <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
          <button
            type="button"
            onClick={openCart}
            aria-label={`Open enquiry cart (${totalItems} item${totalItems === 1 ? '' : 's'})`}
            className="relative inline-flex items-center justify-center rounded-lg border border-outline-variant bg-surface p-2.5 text-deep-navy transition-colors hover:border-primary/40 hover:bg-primary-container/50 cursor-pointer shrink-0"
          >
            <ShoppingCart className="h-5 w-5" aria-hidden="true" />
            {totalItems > 0 && (
              <motion.span
                key={totalItems}
                initial={{ scale: 0.7 }}
                animate={{ scale: 1 }}
                transition={{ duration: 0.18, ease: 'easeOut' }}
                className="absolute -right-1.5 -top-1.5 flex h-5 min-w-[20px] items-center justify-center rounded-full bg-accent-orange px-1 font-mono text-[11px] font-bold leading-none text-on-accent-orange shadow-xs tabular-nums"
              >
                {totalItems > 99 ? '99+' : totalItems}
              </motion.span>
            )}
          </button>

          <Link
            href="/contact-us#quote-form"
            className="hidden sm:inline-flex items-center justify-center rounded-lg bg-accent-orange px-5 py-2.5 text-[14px] font-semibold text-on-accent-orange whitespace-nowrap shrink-0 transition-all hover:brightness-95 shadow-xs"
          >
            Request a Quote
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
            className="inline-flex lg:hidden items-center justify-center rounded-lg border border-outline-variant p-2 text-on-surface hover:bg-surface-container-low cursor-pointer"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            className="lg:hidden overflow-hidden border-b border-outline-variant bg-surface shadow-lg"
          >
            <nav
              className="mx-auto max-w-7xl px-4 py-4 sm:px-6 max-h-[calc(100vh-5rem)] overflow-y-auto"
              aria-label="Mobile navigation"
            >
              <div className="flex flex-col space-y-1">
                <Link
                  href="/"
                  className={`rounded-lg px-3 py-2.5 text-sm font-semibold ${
                    pathname === '/'
                      ? 'bg-primary-container/60 text-primary'
                      : 'text-on-surface hover:bg-surface-container-low'
                  }`}
                >
                  Home
                </Link>
                <Link
                  href="/about-us"
                  className={`rounded-lg px-3 py-2.5 text-sm font-semibold ${
                    pathname === '/about-us'
                      ? 'bg-primary-container/60 text-primary'
                      : 'text-on-surface hover:bg-surface-container-low'
                  }`}
                >
                  About Us
                </Link>

                <div>
                  <button
                    type="button"
                    onClick={() => setMobileServicesOpen((prev) => !prev)}
                    aria-expanded={mobileServicesOpen}
                    className={`flex w-full items-center justify-between rounded-lg px-3 py-2.5 text-sm font-semibold cursor-pointer ${
                      isServicesActive
                        ? 'bg-primary-container/60 text-primary'
                        : 'text-on-surface hover:bg-surface-container-low'
                    }`}
                  >
                    <span>Services</span>
                    <ChevronDown
                      className={`h-4 w-4 transition-transform ${
                        mobileServicesOpen ? 'rotate-180' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>

                  <AnimatePresence>
                    {mobileServicesOpen && (
                      <motion.ul
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.16 }}
                        className="ml-3 mt-1 space-y-0.5 overflow-hidden border-l-2 border-outline-variant pl-3"
                      >
                        <li>
                          <Link
                            href="/our-services"
                            className="block rounded-md px-2 py-2 text-sm font-semibold text-primary hover:bg-surface-container-low"
                          >
                            All Services Overview
                          </Link>
                        </li>
                        {SERVICE_CATEGORIES.map((cat) => (
                          <li key={cat.slug}>
                            <Link
                              href={cat.href}
                              className={`block rounded-md px-2 py-2 text-sm ${
                                pathname === cat.href
                                  ? 'font-semibold text-primary bg-surface-container-low'
                                  : 'text-on-surface-variant hover:text-primary hover:bg-surface-container-low'
                              }`}
                            >
                              {cat.navLabel}
                            </Link>
                          </li>
                        ))}
                      </motion.ul>
                    )}
                  </AnimatePresence>
                </div>

                <Link
                  href="/our-clients"
                  className={`rounded-lg px-3 py-2.5 text-sm font-semibold ${
                    pathname === '/our-clients'
                      ? 'bg-primary-container/60 text-primary'
                      : 'text-on-surface hover:bg-surface-container-low'
                  }`}
                >
                  Our Clients
                </Link>
                <Link
                  href="/contact-us"
                  className={`rounded-lg px-3 py-2.5 text-sm font-semibold ${
                    pathname === '/contact-us'
                      ? 'bg-primary-container/60 text-primary'
                      : 'text-on-surface hover:bg-surface-container-low'
                  }`}
                >
                  Contact Us
                </Link>

                <div className="pt-3 mt-2 border-t border-outline-variant">
                  <Link
                    href="/contact-us#quote-form"
                    className="flex w-full items-center justify-center rounded-lg bg-accent-orange px-5 py-3 text-sm font-semibold text-on-accent-orange"
                  >
                    Request a Quote
                  </Link>
                </div>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
