import type { Metadata } from 'next';
import { ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { Reveal } from '@/components/Reveal';
import { SafeImage } from '@/components/SafeImage';
import { buildQuoteHref, SERVICE_CATEGORIES } from '@/lib/catalog';

export const metadata: Metadata = {
  title: 'Our Services | Gulf Resource Trading Co. L.L.C.',
  description:
    'Explore all eight industrial and laboratory supply divisions from Gulf Resource Trading Co. L.L.C. in Al Jubail, Saudi Arabia.',
};

export default function OurServicesPage() {
  return (
    <div>
      {/* Header Banner */}
      <section className="border-b border-outline-variant bg-surface-container-low py-14 lg:py-18">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="max-w-3xl space-y-4">
            <div className="flex items-center gap-3">
              <span
                className="inline-block h-0.5 w-8 bg-accent-orange"
                aria-hidden="true"
              />
              <span className="text-xs font-semibold uppercase tracking-[0.08em] text-primary">
                Eight Specialised Divisions
              </span>
            </div>
            <h1 className="font-display text-[2rem] sm:text-[2.75rem] font-bold leading-[1.12] tracking-[-0.025em] text-deep-navy text-balance">
              Our Supply Services &amp; Product Divisions
            </h1>
            <p className="text-[16px] sm:text-[17px] leading-relaxed text-on-surface-variant">
              Comprehensive B2B sourcing for research institutions, analytical
              laboratories, industrial plants, and EPC projects across the
              Kingdom of Saudi Arabia.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Divisions Grid */}
      <section className="py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-7 md:grid-cols-2">
            {SERVICE_CATEGORIES.map((category, index) => (
              <Reveal key={category.slug} delay={index * 0.03}>
                <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-outline-variant bg-surface transition-all hover:border-primary/40 hover:shadow-md">
                  <div className="aspect-[16/9] w-full overflow-hidden border-b border-outline-variant bg-surface-container-low">
                    <SafeImage
                      src={category.image}
                      alt={category.title}
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
                    <div>
                      <h2 className="font-headline text-xl font-bold text-deep-navy">
                        {category.title}
                      </h2>
                      <p className="mt-2.5 text-[15px] leading-relaxed text-on-surface-variant">
                        {category.servicesSummary}
                      </p>
                    </div>
                    <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-outline-variant/70 pt-4">
                      <Link
                        href={category.href}
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:text-deep-navy transition-colors"
                      >
                        <span>Explore Products</span>
                        <ArrowRight
                          className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                          aria-hidden="true"
                        />
                      </Link>
                      <Link
                        href={buildQuoteHref(category.selectValue)}
                        className="inline-flex items-center justify-center rounded-lg bg-accent-orange px-4 py-2 text-xs font-semibold text-on-accent-orange whitespace-nowrap shrink-0 transition-all hover:brightness-95"
                      >
                        Request a Quote
                      </Link>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="pb-16 lg:pb-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl bg-gradient-to-r from-deep-navy to-primary px-6 py-12 text-center text-white sm:px-12 shadow-lg">
            <h2 className="font-headline text-[1.75rem] sm:text-[2.25rem] font-bold tracking-[-0.02em] text-balance">
              Can&apos;t Find What You&apos;re Looking For?
            </h2>
            <p className="mx-auto mt-3 max-w-2xl text-[15px] sm:text-[17px] leading-relaxed text-white/85">
              Share your bill of quantities, part numbers, or laboratory
              specifications and our procurement specialists will source it for
              you.
            </p>
            <div className="mt-7">
              <Link
                href="/contact-us#quote-form"
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-accent-orange px-7 py-3.5 text-sm font-semibold text-on-accent-orange whitespace-nowrap shrink-0 transition-all hover:brightness-95"
              >
                <span>Submit an Enquiry</span>
                <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
