import { ArrowRight, Phone } from 'lucide-react';
import Link from 'next/link';
import { buildQuoteHref, COMPANY } from '@/lib/catalog';

interface CategoryCtaBannerProps {
  title: string;
  description: string;
  categorySelectValue: string;
  primaryLabel?: string;
}

export function CategoryCtaBanner({
  title,
  description,
  categorySelectValue,
  primaryLabel = 'Request a Quote',
}: CategoryCtaBannerProps) {
  return (
    <section className="py-12 lg:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-6 rounded-2xl border border-outline-variant bg-primary-container/60 p-8 sm:p-10 lg:flex-row lg:items-center">
          <div className="max-w-2xl space-y-2">
            <h2 className="font-headline text-2xl font-bold text-deep-navy text-balance">
              {title}
            </h2>
            <p className="text-[15px] sm:text-[16px] leading-relaxed text-on-surface-variant">
              {description}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <Link
              href={buildQuoteHref(categorySelectValue)}
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-accent-orange px-6 py-3 text-sm font-semibold text-on-accent-orange whitespace-nowrap shrink-0 transition-all hover:brightness-95 shadow-xs"
            >
              <span>{primaryLabel}</span>
              <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            </Link>
            <a
              href={COMPANY.phoneHref}
              className="inline-flex items-center justify-center gap-2 rounded-lg border border-outline-variant bg-surface px-5 py-3 text-sm font-semibold text-primary whitespace-nowrap shrink-0 transition-colors hover:bg-surface-container-low"
            >
              <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span className="font-mono text-[13px] tabular-nums">
                {COMPANY.phoneDisplay}
              </span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
