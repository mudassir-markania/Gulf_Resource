'use client';

import {
  AlertCircle,
  CheckCircle2,
  Loader2,
  Mail,
  MessageCircle,
  Minus,
  Plus,
  Send,
  ShoppingBag,
  Trash2,
  X,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import Link from 'next/link';
import { type FormEvent, useEffect, useState } from 'react';
import type { CartItem, EnquiryResponse } from '@/lib/enquiry';
import { useCart } from './CartProvider';
import { SafeImage } from './SafeImage';

interface FormValues {
  fullName: string;
  companyName: string;
  email: string;
  phone: string;
  message: string;
}

type FormErrors = Partial<Record<keyof FormValues, string>>;

const EMPTY_FORM: FormValues = {
  fullName: '',
  companyName: '',
  email: '',
  phone: '',
  message: '',
};

interface SubmissionSnapshot {
  customer: FormValues;
  items: CartItem[];
  result: EnquiryResponse;
}

export function EnquiryModal() {
  const {
    items,
    totalItems,
    isEnquiryOpen,
    closeEnquiry,
    incrementItem,
    decrementItem,
    removeItem,
    clearCart,
  } = useCart();

  const [form, setForm] = useState<FormValues>(EMPTY_FORM);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);
  const [snapshot, setSnapshot] = useState<SubmissionSnapshot | null>(null);

  useEffect(() => {
    if (!isEnquiryOpen) return;
    function handleKey(e: KeyboardEvent) {
      if (e.key === 'Escape') closeEnquiry();
    }
    document.addEventListener('keydown', handleKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', handleKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [isEnquiryOpen, closeEnquiry]);

  function validate(values: FormValues): FormErrors {
    const next: FormErrors = {};
    if (!values.fullName.trim()) {
      next.fullName = 'Please enter your full name.';
    }
    if (!values.companyName.trim()) {
      next.companyName = 'Please enter your company or institution name.';
    }
    if (!values.email.trim()) {
      next.email = 'Please enter your email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!values.phone.trim()) {
      next.phone = 'Please enter your phone or WhatsApp number.';
    } else if (values.phone.replace(/\D/g, '').length < 7) {
      next.phone = 'Phone number looks too short.';
    }
    if (!values.message.trim()) {
      next.message = 'Please add your requirements, delivery location, or specifications.';
    }
    return next;
  }

  function updateField<K extends keyof FormValues>(key: K, value: FormValues[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[key];
        return next;
      });
    }
    if (serverError) setServerError(null);
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const validationErrors = validate(form);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    setSubmitting(true);
    setServerError(null);
    const submittedItems = [...items];
    const submittedCustomer = { ...form };

    try {
      const res = await fetch('/api/enquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...submittedCustomer,
          items: submittedItems,
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        setServerError(
          data.error || 'Unable to submit your enquiry. Please try again.'
        );
        return;
      }

      setSnapshot({
        customer: submittedCustomer,
        items: submittedItems,
        result: data as EnquiryResponse,
      });
      setForm(EMPTY_FORM);
      clearCart();
    } catch {
      setServerError(
        'Network error while submitting your enquiry. Please check your connection and try again.'
      );
    } finally {
      setSubmitting(false);
    }
  }

  function handleClose() {
    setSnapshot(null);
    setServerError(null);
    closeEnquiry();
  }

  const inputClass = (hasError: boolean) =>
    `mt-1 block w-full rounded-lg border px-3.5 py-2.5 text-sm text-on-surface bg-surface placeholder:text-outline transition-colors focus:outline-none focus:ring-2 ${
      hasError
        ? 'border-error focus:ring-error/30'
        : 'border-outline-variant focus:border-primary focus:ring-primary/20'
    }`;

  return (
    <AnimatePresence>
      {isEnquiryOpen && (
        <div
          className="fixed inset-0 z-[65] flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="enquiry-modal-title"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={handleClose}
            className="absolute inset-0 bg-deep-navy/55 backdrop-blur-[2px]"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 10 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="relative flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-outline-variant bg-surface shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-outline-variant bg-surface-container-low px-6 py-4">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-primary">
                  Gulf Resource Trading
                </p>
                <h2
                  id="enquiry-modal-title"
                  className="font-headline text-xl font-bold text-deep-navy"
                >
                  {snapshot ? 'Enquiry Submitted' : 'Product Enquiry Form'}
                </h2>
              </div>
              <button
                type="button"
                onClick={handleClose}
                aria-label="Close enquiry form"
                className="rounded-lg border border-outline-variant bg-surface p-2 text-on-surface-variant hover:text-deep-navy hover:bg-surface-container transition-colors cursor-pointer"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto p-6">
              {snapshot ? (
                <div className="space-y-6">
                  {/* Success Banner */}
                  <div className="flex items-start gap-4 rounded-xl border border-success/30 bg-success/5 p-5">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-success/15 text-success">
                      <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
                    </div>
                    <div>
                      <h3 className="font-headline text-lg font-bold text-deep-navy">
                        Thank you, {snapshot.customer.fullName}!
                      </h3>
                      <p className="mt-1 text-sm text-on-surface-variant">
                        Your enquiry reference is{' '}
                        <span className="font-mono font-semibold text-primary">
                          {snapshot.result.referenceId}
                        </span>
                        . Review your email and WhatsApp confirmation options
                        below.
                      </p>
                    </div>
                  </div>

                  {/* Journey Status */}
                  <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                    <div
                      className={`rounded-xl border p-4 ${
                        snapshot.result.salesEmailSent
                          ? 'border-success/30 bg-success/5'
                          : 'border-accent-orange/50 bg-accent-orange-tint/40'
                      }`}
                    >
                      <div className="flex items-center gap-2">
                        <Mail
                          className={`h-4 w-4 shrink-0 ${
                            snapshot.result.salesEmailSent
                              ? 'text-success'
                              : 'text-deep-navy'
                          }`}
                          aria-hidden="true"
                        />
                        <h4 className="text-sm font-semibold text-deep-navy">
                          Email Delivery
                        </h4>
                      </div>
                      {snapshot.result.salesEmailSent ? (
                        <ul className="mt-2 space-y-1 text-xs text-on-surface-variant">
                          <li>
                            • Sales team notified at{' '}
                            <strong className="text-on-surface">
                              sales@gulfrst.com
                            </strong>
                          </li>
                          <li>
                            • Confirmation sent to{' '}
                            <strong className="text-on-surface">
                              {snapshot.customer.email}
                            </strong>
                            {snapshot.result.confirmationEmailSent
                              ? ''
                              : ' (pending delivery)'}
                          </li>
                        </ul>
                      ) : (
                        <p className="mt-2 text-xs leading-relaxed text-on-surface-variant">
                          {snapshot.result.emailConfigured
                            ? 'Automatic email delivery encountered an error. You can send the prefilled enquiry directly using Email App or WhatsApp below.'
                            : 'Automatic SMTP email delivery is not configured on this server yet. Use the Email App or WhatsApp buttons below to deliver your enquiry immediately.'}
                        </p>
                      )}
                    </div>

                    <div className="rounded-xl border border-success/30 bg-success/5 p-4 flex flex-col justify-between gap-3">
                      <div>
                        <div className="flex items-center gap-2">
                          <MessageCircle
                            className="h-4 w-4 text-success shrink-0"
                            aria-hidden="true"
                          />
                          <h4 className="text-sm font-semibold text-deep-navy">
                            Send via WhatsApp
                          </h4>
                        </div>
                        <p className="mt-1.5 text-xs leading-relaxed text-on-surface-variant">
                          Open WhatsApp with your customer details and selected
                          products prefilled for Gulf Resource sales.
                        </p>
                      </div>
                      <a
                        href={snapshot.result.whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-2 rounded-lg bg-success px-4 py-2.5 text-sm font-semibold text-white transition-all hover:brightness-110"
                      >
                        <MessageCircle
                          className="h-4 w-4 shrink-0"
                          aria-hidden="true"
                        />
                        <span>Open WhatsApp &amp; Send</span>
                      </a>
                    </div>
                  </div>

                  {/* Submitted Products Snapshot */}
                  {snapshot.items.length > 0 && (
                    <div className="rounded-xl border border-outline-variant bg-surface-container-low p-4">
                      <h4 className="text-xs font-semibold uppercase tracking-wider text-outline mb-3">
                        Selected Products ({snapshot.items.length})
                      </h4>
                      <ul className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                        {snapshot.items.map((item) => (
                          <li
                            key={item.id}
                            className="flex items-center gap-3 rounded-lg border border-outline-variant bg-surface p-2.5"
                          >
                            <div className="h-12 w-12 shrink-0 overflow-hidden rounded-md border border-outline-variant bg-white p-1">
                              <SafeImage
                                src={item.image}
                                alt={item.name}
                                className="h-full w-full object-contain"
                                fallbackLabel={item.name}
                              />
                            </div>
                            <div className="min-w-0 flex-1">
                              <p className="truncate text-sm font-semibold text-deep-navy">
                                {item.name}
                              </p>
                              <p className="text-xs text-on-surface-variant font-mono tabular-nums">
                                Quantity: {item.quantity}
                              </p>
                            </div>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  <p className="text-[11px] text-on-surface-variant leading-relaxed">
                    Note: WhatsApp opens with a prefilled enquiry message ready
                    for you to tap Send. Automatic background delivery without
                    pressing Send requires connecting the WhatsApp Business
                    Platform API.
                  </p>

                  <div className="flex flex-wrap items-center justify-between gap-3 border-t border-outline-variant pt-4">
                    <a
                      href={snapshot.result.mailtoUrl}
                      className="inline-flex items-center gap-2 rounded-lg border border-outline-variant bg-surface px-4 py-2.5 text-sm font-semibold text-primary hover:bg-primary-container/50 transition-colors"
                    >
                      <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>Open in Email App</span>
                    </a>
                    <button
                      type="button"
                      onClick={handleClose}
                      className="inline-flex items-center justify-center rounded-lg bg-primary px-6 py-2.5 text-sm font-semibold text-white hover:bg-deep-navy transition-colors cursor-pointer"
                    >
                      Done &amp; Continue Browsing
                    </button>
                  </div>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  noValidate
                  className="grid grid-cols-1 gap-7 lg:grid-cols-12"
                >
                  {/* Customer Details */}
                  <div className="lg:col-span-7 space-y-4">
                    <div className="flex items-center gap-2.5 border-b border-outline-variant pb-2">
                      <span className="h-0.5 w-6 bg-accent-orange" aria-hidden="true" />
                      <h3 className="text-xs font-semibold uppercase tracking-[0.08em] text-primary">
                        Customer Details
                      </h3>
                    </div>

                    {serverError && (
                      <div
                        role="alert"
                        className="flex items-start gap-2.5 rounded-lg border border-error/40 bg-error/5 p-3 text-xs font-medium text-error"
                      >
                        <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" aria-hidden="true" />
                        <span>{serverError}</span>
                      </div>
                    )}

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="eq-fullName"
                          className="block text-sm font-semibold text-on-surface"
                        >
                          Full Name *
                        </label>
                        <input
                          id="eq-fullName"
                          type="text"
                          value={form.fullName}
                          onChange={(e) => updateField('fullName', e.target.value)}
                          placeholder="e.g. Tariq Al-Harbi"
                          className={inputClass(Boolean(errors.fullName))}
                        />
                        {errors.fullName && (
                          <p className="mt-1 flex items-center gap-1 text-xs text-error">
                            <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                            <span>{errors.fullName}</span>
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="eq-companyName"
                          className="block text-sm font-semibold text-on-surface"
                        >
                          Company / Institution *
                        </label>
                        <input
                          id="eq-companyName"
                          type="text"
                          value={form.companyName}
                          onChange={(e) => updateField('companyName', e.target.value)}
                          placeholder="e.g. Al Jubail Petrochemicals"
                          className={inputClass(Boolean(errors.companyName))}
                        />
                        {errors.companyName && (
                          <p className="mt-1 flex items-center gap-1 text-xs text-error">
                            <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                            <span>{errors.companyName}</span>
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="eq-email"
                          className="block text-sm font-semibold text-on-surface"
                        >
                          Work Email *
                        </label>
                        <input
                          id="eq-email"
                          type="email"
                          value={form.email}
                          onChange={(e) => updateField('email', e.target.value)}
                          placeholder="name@company.com"
                          className={inputClass(Boolean(errors.email))}
                        />
                        {errors.email && (
                          <p className="mt-1 flex items-center gap-1 text-xs text-error">
                            <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                            <span>{errors.email}</span>
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="eq-phone"
                          className="block text-sm font-semibold text-on-surface"
                        >
                          Phone / WhatsApp *
                        </label>
                        <input
                          id="eq-phone"
                          type="tel"
                          value={form.phone}
                          onChange={(e) => updateField('phone', e.target.value)}
                          placeholder="+966 5X XXX XXXX"
                          className={inputClass(Boolean(errors.phone))}
                        />
                        {errors.phone && (
                          <p className="mt-1 flex items-center gap-1 text-xs text-error">
                            <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                            <span>{errors.phone}</span>
                          </p>
                        )}
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="eq-message"
                        className="block text-sm font-semibold text-on-surface"
                      >
                        Additional Requirements *
                      </label>
                      <textarea
                        id="eq-message"
                        rows={4}
                        value={form.message}
                        onChange={(e) => updateField('message', e.target.value)}
                        placeholder="Delivery location, technical specifications, material grades, or target timeline..."
                        className={inputClass(Boolean(errors.message))}
                      />
                      {errors.message && (
                        <p className="mt-1 flex items-center gap-1 text-xs text-error">
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          <span>{errors.message}</span>
                        </p>
                      )}
                    </div>

                    <div className="pt-2">
                      <button
                        type="submit"
                        disabled={submitting}
                        className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-accent-orange px-6 py-3.5 text-sm font-semibold text-on-accent-orange shadow-xs transition-all hover:brightness-95 disabled:opacity-70 cursor-pointer"
                      >
                        {submitting ? (
                          <>
                            <Loader2
                              className="h-4 w-4 animate-spin shrink-0"
                              aria-hidden="true"
                            />
                            <span>Submitting Enquiry…</span>
                          </>
                        ) : (
                          <>
                            <Send className="h-4 w-4 shrink-0" aria-hidden="true" />
                            <span>Submit the Enquiry</span>
                          </>
                        )}
                      </button>
                      <p className="mt-2 text-center text-[11px] text-on-surface-variant">
                        Sends an enquiry to Gulf Resource sales, sends a
                        confirmation to your email, and prepares a prefilled
                        WhatsApp message.
                      </p>
                    </div>
                  </div>

                  {/* Selected Products Column */}
                  <div className="lg:col-span-5">
                    <div className="rounded-xl border border-outline-variant bg-surface-container-low p-4 sm:p-5">
                      <div className="flex items-center justify-between border-b border-outline-variant pb-3 mb-4">
                        <div className="flex items-center gap-2">
                          <ShoppingBag
                            className="h-4 w-4 text-primary shrink-0"
                            aria-hidden="true"
                          />
                          <h3 className="text-xs font-semibold uppercase tracking-[0.08em] text-deep-navy">
                            Selected Products
                          </h3>
                        </div>
                        <span className="font-mono text-xs font-semibold text-primary tabular-nums">
                          {totalItems} unit{totalItems === 1 ? '' : 's'}
                        </span>
                      </div>

                      {items.length === 0 ? (
                        <div className="py-8 text-center">
                          <p className="text-sm font-medium text-on-surface">
                            No products in cart
                          </p>
                          <p className="mt-1 text-xs text-on-surface-variant">
                            You can still submit a general enquiry, or browse
                            categories to add items.
                          </p>
                          <Link
                            href="/our-services"
                            onClick={handleClose}
                            className="mt-4 inline-flex text-xs font-semibold text-primary hover:underline"
                          >
                            Browse Product Divisions
                          </Link>
                        </div>
                      ) : (
                        <ul className="max-h-80 space-y-3 overflow-y-auto pr-1">
                          {items.map((item) => (
                            <li
                              key={item.id}
                              className="flex gap-3 rounded-lg border border-outline-variant bg-surface p-2.5"
                            >
                              <div className="h-16 w-16 shrink-0 overflow-hidden rounded-md border border-outline-variant bg-white p-1">
                                <SafeImage
                                  src={item.image}
                                  alt={item.name}
                                  className="h-full w-full object-contain"
                                  fallbackLabel={item.name}
                                />
                              </div>
                              <div className="min-w-0 flex-1 flex flex-col justify-between">
                                <div className="flex items-start justify-between gap-2">
                                  <div className="min-w-0">
                                    <p className="truncate text-[10px] font-semibold uppercase tracking-wide text-secondary-blue">
                                      {item.subCategory || item.category}
                                    </p>
                                    <p className="text-sm font-semibold leading-snug text-deep-navy line-clamp-2">
                                      {item.name}
                                    </p>
                                  </div>
                                  <button
                                    type="button"
                                    onClick={() => removeItem(item.id)}
                                    aria-label={`Remove ${item.name}`}
                                    className="p-1 text-outline hover:text-error cursor-pointer shrink-0"
                                  >
                                    <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                                  </button>
                                </div>
                                <div className="mt-2 flex items-center justify-between">
                                  <span className="text-xs font-medium text-on-surface-variant">
                                    Quantity:{' '}
                                    <strong className="font-mono text-deep-navy tabular-nums">
                                      {item.quantity}
                                    </strong>
                                  </span>
                                  <div className="inline-flex items-center rounded border border-outline-variant bg-surface-container-low">
                                    <button
                                      type="button"
                                      onClick={() => decrementItem(item.id)}
                                      aria-label={`Decrease quantity of ${item.name}`}
                                      className="px-1.5 py-1 text-on-surface hover:text-primary cursor-pointer"
                                    >
                                      <Minus className="h-3 w-3" aria-hidden="true" />
                                    </button>
                                    <button
                                      type="button"
                                      onClick={() => incrementItem(item.id)}
                                      aria-label={`Increase quantity of ${item.name}`}
                                      className="border-l border-outline-variant px-1.5 py-1 text-on-surface hover:text-primary cursor-pointer"
                                    >
                                      <Plus className="h-3 w-3" aria-hidden="true" />
                                    </button>
                                  </div>
                                </div>
                              </div>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  </div>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
