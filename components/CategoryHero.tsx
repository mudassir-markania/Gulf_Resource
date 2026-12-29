import { ChevronRight, Phone } from 'lucide-react';
import Link from 'next/link';
import { buildQuoteHref, COMPANY } from '@/lib/catalog';
import { Reveal } from './Reveal';
import { SafeImage } from './SafeImage';

interface CategoryHeroProps {
  breadcrumbLabel: string;
  title: string;
  description: string;
  categorySelectValue: string;
  image: string;
  imageAlt: string;
  quoteLabel?: string;
}

export function CategoryHero({
  breadcrumbLabel,
  title,
  description,
  categorySelectValue,
  image,
  imageAlt,
  quoteLabel = 'Request a Quote',
}: CategoryHeroProps) {
  return (
    <section className="bg-surface-container-low border-b border-outline-variant py-12 lg:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <nav
          aria-label="Breadcrumb"
          className="mb-6 flex flex-wrap items-center gap-1.5 text-xs font-semibold text-on-surface-variant"
        >
          <Link href="/" className="hover:text-primary transition-colors">
            Home
          </Link>
          <ChevronRight className="h-3.5 w-3.5 text-outline shrink-0" aria-hidden="true" />
          <Link
            href="/our-services"
            className="hover:text-primary transition-colors"
          >
            Our Services
          </Link>
          <ChevronRight className="h-3.5 w-3.5 text-outline shrink-0" aria-hidden="true" />
          <span className="text-primary">{breadcrumbLabel}</span>
        </nav>

        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          <Reveal className="lg:col-span-7 space-y-5">
            <div className="flex items-center gap-3">
              <span
                className="inline-block h-0.5 w-8 bg-accent-orange"
                aria-hidden="true"
              />
              <span className="text-xs font-semibold uppercase tracking-[0.08em] text-primary">
                Supply Division
              </span>
            </div>
            <h1 className="font-display text-[2rem] sm:text-[2.75rem] font-bold leading-[1.12] tracking-[-0.025em] text-deep-navy text-balance">
              {title}
            </h1>
            <p className="max-w-2xl text-[16px] sm:text-[17px] leading-relaxed text-on-surface-variant">
              {description}
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Link
                href={buildQuoteHref(categorySelectValue)}
                className="inline-flex items-center justify-center rounded-lg bg-accent-orange px-6 py-3 text-sm font-semibold text-on-accent-orange whitespace-nowrap shrink-0 transition-all hover:brightness-95 shadow-xs"
              >
                {quoteLabel}
              </Link>
              <a
                href={COMPANY.phoneHref}
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-outline-variant bg-surface px-6 py-3 text-sm font-semibold text-primary whitespace-nowrap shrink-0 transition-colors hover:bg-primary-container/50"
              >
                <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Contact Sales</span>
              </a>
            </div>
          </Reveal>

          <Reveal delay={0.08} className="lg:col-span-5">
            <div className="overflow-hidden rounded-xl border border-outline-variant bg-surface shadow-sm aspect-[4/3]">
              <SafeImage
                src={image}
                alt={imageAlt}
                loading="eager"
                className="h-full w-full object-cover"
              />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
