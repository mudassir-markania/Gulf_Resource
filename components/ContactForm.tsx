'use client';

import {
  AlertCircle,
  CheckCircle2,
  Loader2,
  Mail,
  MessageCircle,
  Minus,
  Plus,
  RotateCcw,
  Send,
  ShoppingBag,
  Trash2,
} from 'lucide-react';
import { useSearchParams } from 'next/navigation';
import { type FormEvent, useState } from 'react';
import { COMPANY, SERVICE_CATEGORIES } from '@/lib/catalog';
import type { CartItem, EnquiryResponse } from '@/lib/enquiry';
import { useCart } from './CartProvider';
import { SafeImage } from './SafeImage';

interface FormState {
  fullName: string;
  companyName: string;
  email: string;
  phone: string;
  category: string;
  product: string;
  quantity: string;
  message: string;
}

type FormErrors = Partial<Record<keyof FormState, string>>;

const INITIAL_STATE: FormState = {
  fullName: '',
  companyName: '',
  email: '',
  phone: '',
  category: SERVICE_CATEGORIES[0].selectValue,
  product: '',
  quantity: '',
  message: '',
};

function getInitialFormState(
  queryCategory: string,
  queryProduct: string
): FormState {
  if (!queryCategory && !queryProduct) return INITIAL_STATE;
  const matchedCategory = SERVICE_CATEGORIES.find(
    (cat) =>
      cat.selectValue.toLowerCase() === queryCategory.toLowerCase() ||
      cat.slug.toLowerCase() === queryCategory.toLowerCase()
  );
  return {
    ...INITIAL_STATE,
    category: matchedCategory
      ? matchedCategory.selectValue
      : queryCategory || INITIAL_STATE.category,
    product: queryProduct,
    message: queryProduct
      ? `Please provide pricing, availability, and lead time for ${queryProduct}.`
      : '',
  };
}

interface SubmissionSnapshot {
  customer: FormState;
  items: CartItem[];
  result: EnquiryResponse;
}

export function ContactForm() {
  const searchParams = useSearchParams();
  const queryCategory = searchParams.get('category') ?? '';
  const queryProduct = searchParams.get('product') ?? '';
  const formKey = `${queryCategory}::${queryProduct}`;

  return (
    <ContactFormInner
      key={formKey}
      queryCategory={queryCategory}
      queryProduct={queryProduct}
    />
  );
}

function ContactFormInner({
  queryCategory,
  queryProduct,
}: {
  queryCategory: string;
  queryProduct: string;
}) {
  const { items, totalItems, incrementItem, decrementItem, removeItem, clearCart } =
    useCart();

  const [form, setForm] = useState<FormState>(() =>
    getInitialFormState(queryCategory, queryProduct)
  );
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);
  const [snapshot, setSnapshot] = useState<SubmissionSnapshot | null>(null);

  function validate(values: FormState): FormErrors {
    const next: FormErrors = {};
    if (!values.fullName.trim()) {
      next.fullName = 'Please enter your full name.';
    }
    if (!values.companyName.trim()) {
      next.companyName = 'Please enter your company or institution name.';
    }
    if (!values.email.trim()) {
      next.email = 'Please enter a valid work email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
      next.email = 'Please provide a properly formatted email address.';
    }
    if (!values.phone.trim()) {
      next.phone = 'Please enter a contact phone or WhatsApp number.';
    } else if (values.phone.replace(/\D/g, '').length < 7) {
      next.phone = 'Phone number looks too short. Include country code if needed.';
    }
    if (!values.message.trim()) {
      next.message = 'Please describe your requirement or specification.';
    }
    return next;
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
          fullName: submittedCustomer.fullName,
          companyName: submittedCustomer.companyName,
          email: submittedCustomer.email,
          phone: submittedCustomer.phone,
          message: submittedCustomer.message,
          items: submittedItems,
          fallbackCategory: submittedItems.length === 0 ? submittedCustomer.category : undefined,
          fallbackProduct: submittedItems.length === 0 ? submittedCustomer.product : undefined,
          fallbackQuantity: submittedItems.length === 0 ? submittedCustomer.quantity : undefined,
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
      if (submittedItems.length > 0) clearCart();
    } catch {
      setServerError(
        'Network error while submitting your enquiry. Please try again.'
      );
    } finally {
      setSubmitting(false);
    }
  }

  function updateField<K extends keyof FormState>(field: K, value: FormState[K]) {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const copy = { ...prev };
        delete copy[field];
        return copy;
      });
    }
    if (serverError) setServerError(null);
  }

  if (snapshot) {
    return (
      <div className="rounded-2xl border border-success/30 bg-surface p-6 sm:p-8 shadow-sm space-y-6">
        <div className="flex items-start gap-3">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-success/10 text-success">
            <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
          </div>
          <div>
            <h2 className="font-headline text-2xl font-bold text-deep-navy">
              Enquiry Submitted
            </h2>
            <p className="mt-1 text-sm leading-relaxed text-on-surface-variant">
              Reference:{' '}
              <span className="font-mono font-semibold text-primary">
                {snapshot.result.referenceId}
              </span>
              . Your enquiry has been processed for {snapshot.customer.companyName}.
            </p>
          </div>
        </div>

        <div
          className={`rounded-xl border p-4 text-sm ${
            snapshot.result.salesEmailSent
              ? 'border-success/30 bg-success/5 text-on-surface'
              : 'border-accent-orange/50 bg-accent-orange-tint/40 text-on-surface'
          }`}
        >
          <p className="font-semibold text-deep-navy flex items-center gap-2">
            <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>
              {snapshot.result.salesEmailSent
                ? 'Emails Sent Automatically'
                : 'Email Delivery Status'}
            </span>
          </p>
          {snapshot.result.salesEmailSent ? (
            <p className="mt-1 text-xs text-on-surface-variant">
              Sent to <strong>{COMPANY.salesEmail}</strong> and confirmation sent to{' '}
              <strong>{snapshot.customer.email}</strong>.
            </p>
          ) : (
            <p className="mt-1 text-xs text-on-surface-variant">
              {snapshot.result.emailConfigured
                ? 'Automatic SMTP sending failed. Please use the Email App or WhatsApp buttons below to complete delivery.'
                : 'Automatic SMTP email delivery is not configured yet on this server. Use the Email App or WhatsApp buttons below to send immediately.'}
            </p>
          )}
        </div>

        {snapshot.items.length > 0 && (
          <div className="rounded-xl border border-outline-variant bg-surface-container-low p-4">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-outline mb-3">
              Submitted Products ({snapshot.items.length})
            </h3>
            <ul className="space-y-2">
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
                    <p className="font-mono text-xs text-on-surface-variant tabular-nums">
                      Quantity: {item.quantity}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        )}

        <div className="flex flex-wrap items-center gap-3">
          <a
            href={snapshot.result.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-success px-5 py-3 text-sm font-semibold text-white transition-all hover:brightness-110"
          >
            <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Open WhatsApp &amp; Send</span>
          </a>
          <a
            href={snapshot.result.mailtoUrl}
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-primary px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-deep-navy"
          >
            <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Open in Email App</span>
          </a>
          <button
            type="button"
            onClick={() => {
              setSnapshot(null);
              setForm(INITIAL_STATE);
            }}
            className="inline-flex items-center justify-center gap-2 rounded-lg border border-outline-variant bg-surface px-5 py-3 text-sm font-semibold text-on-surface hover:bg-surface-container-low cursor-pointer"
          >
            <RotateCcw className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Send Another Enquiry</span>
          </button>
        </div>

        <p className="text-[11px] text-on-surface-variant">
          Note: WhatsApp opens with a prefilled message ready for you to tap Send.
          Automatic delivery without clicking Send requires the WhatsApp Business Platform API.
        </p>
      </div>
    );
  }

  const inputClass = (hasError: boolean) =>
    `mt-1.5 block w-full rounded-lg border px-3.5 py-2.5 text-sm text-on-surface bg-surface placeholder:text-outline transition-colors focus:outline-none focus:ring-2 ${
      hasError
        ? 'border-error focus:ring-error/30'
        : 'border-outline-variant focus:border-primary focus:ring-primary/20'
    }`;

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="rounded-2xl border border-outline-variant bg-surface p-6 sm:p-8 shadow-sm space-y-6"
    >
      <div className="space-y-1.5">
        <h2 className="font-headline text-2xl font-bold text-deep-navy">
          Request a Quotation
        </h2>
        <p className="text-sm text-on-surface-variant">
          Complete the form below with your technical or material requirements.
          Fields marked with * are required.
        </p>
      </div>

      {/* Synced Cart Products Preview */}
      {items.length > 0 && (
        <div className="rounded-xl border border-outline-variant bg-surface-container-low p-4">
          <div className="mb-3 flex items-center justify-between border-b border-outline-variant pb-2.5">
            <div className="flex items-center gap-2">
              <ShoppingBag className="h-4 w-4 text-primary shrink-0" aria-hidden="true" />
              <h3 className="text-xs font-semibold uppercase tracking-wider text-deep-navy">
                Selected Cart Products
              </h3>
            </div>
            <span className="font-mono text-xs font-semibold text-primary tabular-nums">
              {totalItems} unit{totalItems === 1 ? '' : 's'}
            </span>
          </div>
          <ul className="space-y-2.5 max-h-60 overflow-y-auto pr-1">
            {items.map((item) => (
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
                  <p className="truncate text-[11px] text-on-surface-variant">
                    {item.subCategory || item.category}
                  </p>
                </div>
                <div className="inline-flex items-center rounded border border-outline-variant bg-surface-container-low shrink-0">
                  <button
                    type="button"
                    onClick={() => decrementItem(item.id)}
                    aria-label={`Decrease quantity of ${item.name}`}
                    className="p-1.5 hover:text-primary cursor-pointer"
                  >
                    <Minus className="h-3 w-3" aria-hidden="true" />
                  </button>
                  <span className="px-2 font-mono text-xs font-semibold tabular-nums">
                    {item.quantity}
                  </span>
                  <button
                    type="button"
                    onClick={() => incrementItem(item.id)}
                    aria-label={`Increase quantity of ${item.name}`}
                    className="p-1.5 hover:text-primary cursor-pointer"
                  >
                    <Plus className="h-3 w-3" aria-hidden="true" />
                  </button>
                </div>
                <button
                  type="button"
                  onClick={() => removeItem(item.id)}
                  aria-label={`Remove ${item.name}`}
                  className="p-1 text-outline hover:text-error cursor-pointer shrink-0"
                >
                  <Trash2 className="h-4 w-4" aria-hidden="true" />
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}

      {serverError && (
        <div
          role="alert"
          className="flex items-start gap-2.5 rounded-lg border border-error/40 bg-error/5 p-3 text-xs font-medium text-error"
        >
          <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" aria-hidden="true" />
          <span>{serverError}</span>
        </div>
      )}

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="fullName"
            className="block text-sm font-semibold text-on-surface"
          >
            Full Name *
          </label>
          <input
            id="fullName"
            name="fullName"
            type="text"
            autoComplete="name"
            value={form.fullName}
            onChange={(e) => updateField('fullName', e.target.value)}
            placeholder="e.g. Tariq Al-Harbi"
            aria-invalid={Boolean(errors.fullName)}
            className={inputClass(Boolean(errors.fullName))}
          />
          {errors.fullName && (
            <p className="mt-1 flex items-center gap-1 text-xs font-medium text-error">
              <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>{errors.fullName}</span>
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="companyName"
            className="block text-sm font-semibold text-on-surface"
          >
            Company / Institution *
          </label>
          <input
            id="companyName"
            name="companyName"
            type="text"
            autoComplete="organization"
            value={form.companyName}
            onChange={(e) => updateField('companyName', e.target.value)}
            placeholder="e.g. Al Jubail Petrochemicals"
            aria-invalid={Boolean(errors.companyName)}
            className={inputClass(Boolean(errors.companyName))}
          />
          {errors.companyName && (
            <p className="mt-1 flex items-center gap-1 text-xs font-medium text-error">
              <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>{errors.companyName}</span>
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="email"
            className="block text-sm font-semibold text-on-surface"
          >
            Work Email *
          </label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            value={form.email}
            onChange={(e) => updateField('email', e.target.value)}
            placeholder="name@company.com"
            aria-invalid={Boolean(errors.email)}
            className={inputClass(Boolean(errors.email))}
          />
          {errors.email && (
            <p className="mt-1 flex items-center gap-1 text-xs font-medium text-error">
              <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>{errors.email}</span>
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="phone"
            className="block text-sm font-semibold text-on-surface"
          >
            Phone / WhatsApp *
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            value={form.phone}
            onChange={(e) => updateField('phone', e.target.value)}
            placeholder="+966 5X XXX XXXX"
            aria-invalid={Boolean(errors.phone)}
            className={inputClass(Boolean(errors.phone))}
          />
          {errors.phone && (
            <p className="mt-1 flex items-center gap-1 text-xs font-medium text-error">
              <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>{errors.phone}</span>
            </p>
          )}
        </div>

        {items.length === 0 && (
          <>
            <div className="sm:col-span-2">
              <label
                htmlFor="category"
                className="block text-sm font-semibold text-on-surface"
              >
                Supply Category
              </label>
              <select
                id="category"
                name="category"
                value={form.category}
                onChange={(e) => updateField('category', e.target.value)}
                className={inputClass(false)}
              >
                {SERVICE_CATEGORIES.map((cat) => (
                  <option key={cat.slug} value={cat.selectValue}>
                    {cat.selectValue}
                  </option>
                ))}
                <option value="General / Multi-Category BOQ">
                  General / Multi-Category BOQ
                </option>
              </select>
            </div>

            <div>
              <label
                htmlFor="product"
                className="block text-sm font-semibold text-on-surface"
              >
                Product / Part Name
              </label>
              <input
                id="product"
                name="product"
                type="text"
                value={form.product}
                onChange={(e) => updateField('product', e.target.value)}
                placeholder="Optional — specific item or model"
                className={inputClass(false)}
              />
            </div>

            <div>
              <label
                htmlFor="quantity"
                className="block text-sm font-semibold text-on-surface"
              >
                Estimated Quantity
              </label>
              <input
                id="quantity"
                name="quantity"
                type="text"
                value={form.quantity}
                onChange={(e) => updateField('quantity', e.target.value)}
                placeholder="e.g. 5 units, 200 m, annual supply"
                className={inputClass(false)}
              />
            </div>
          </>
        )}

        <div className="sm:col-span-2">
          <label
            htmlFor="message"
            className="block text-sm font-semibold text-on-surface"
          >
            Requirement Details &amp; Specifications *
          </label>
          <textarea
            id="message"
            name="message"
            rows={5}
            value={form.message}
            onChange={(e) => updateField('message', e.target.value)}
            placeholder="Include material grades, pressure ratings, model numbers, delivery location, or required timeline..."
            aria-invalid={Boolean(errors.message)}
            className={inputClass(Boolean(errors.message))}
          />
          {errors.message && (
            <p className="mt-1 flex items-center gap-1 text-xs font-medium text-error">
              <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>{errors.message}</span>
            </p>
          )}
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-4 border-t border-outline-variant/70 pt-5">
        <p className="text-xs text-on-surface-variant">
          Direct email:{' '}
          <a
            href={`mailto:${COMPANY.salesEmail}`}
            className="font-semibold text-primary hover:underline"
          >
            {COMPANY.salesEmail}
          </a>
        </p>
        <button
          type="submit"
          disabled={submitting}
          className="inline-flex items-center justify-center gap-2 rounded-lg bg-accent-orange px-7 py-3 text-sm font-semibold text-on-accent-orange whitespace-nowrap shrink-0 transition-all hover:brightness-95 shadow-xs disabled:opacity-70 cursor-pointer"
        >
          {submitting ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin shrink-0" aria-hidden="true" />
              <span>Submitting…</span>
            </>
          ) : (
            <>
              <Send className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Submit Enquiry</span>
            </>
          )}
        </button>
      </div>
    </form>
  );
}
