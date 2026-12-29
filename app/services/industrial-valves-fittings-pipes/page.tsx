import type { Metadata } from 'next';
import { ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { CategoryCtaBanner } from '@/components/CategoryCtaBanner';
import { CategoryHero } from '@/components/CategoryHero';
import { ProductGridCard } from '@/components/ProductGridCard';
import { Reveal } from '@/components/Reveal';
import {
  ASSETS,
  buildQuoteHref,
  VALVES_GROUPS,
} from '@/lib/catalog';

export const metadata: Metadata = {
  title:
    'Industrial Valves, Fittings, Fasteners & Pipes | Gulf Resource Trading Co. L.L.C.',
  description:
    'Ball, gate, globe, check, butterfly, and instrumentation valves, pipe fittings, flanges, gaskets, fasteners, and industrial pipes supplied across Saudi Arabia.',
};

const CATEGORY_VALUE = 'Industrial Valves, Fittings, Fasteners & Pipes';

export default function IndustrialValvesFittingsPipesPage() {
  return (
    <div>
      <CategoryHero
        breadcrumbLabel="Valves, Fittings & Pipes"
        title="Industrial Valves, Fittings, Fasteners & Pipes"
        description="Dependable flow-control valves, piping fittings, flanges, gaskets, heavy-duty fasteners, and industrial piping supporting oil and gas, water, and plant construction."
        categorySelectValue={CATEGORY_VALUE}
        image={ASSETS.catValvesPipes}
        imageAlt="Industrial Valves, Fittings and Pipes"
      />

      <div className="py-16 lg:py-20 space-y-16">
        {VALVES_GROUPS.map((group) => (
          <section
            key={group.title}
            className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8"
          >
            <div className="mb-7 flex flex-col justify-between gap-3 border-b border-outline-variant pb-4 sm:flex-row sm:items-end">
              <div>
                <div className="mb-2 flex items-center gap-3">
                  <span
                    className="inline-block h-0.5 w-8 bg-accent-orange"
                    aria-hidden="true"
                  />
                  <span className="text-xs font-semibold uppercase tracking-[0.08em] text-primary">
                    Product Group
                  </span>
                </div>
                <h2 className="font-headline text-2xl sm:text-3xl font-bold text-deep-navy">
                  {group.title}
                </h2>
              </div>
              <Link
                href={buildQuoteHref(CATEGORY_VALUE, group.title)}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:text-deep-navy whitespace-nowrap shrink-0 transition-colors"
              >
                <span>{group.enquiryLabel}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {group.items.map((item, index) => (
                <Reveal key={item.name} delay={index * 0.025}>
                  <ProductGridCard
                    name={item.name}
                    image={item.image}
                    category={CATEGORY_VALUE}
                  />
                </Reveal>
              ))}
            </div>
          </section>
        ))}
      </div>

      <CategoryCtaBanner
        title="Project Piping & Flow Control Supply"
        description="Submit your valve schedules, material specifications, pressure classes, and pipe sizing requirements for comprehensive project pricing."
        categorySelectValue={CATEGORY_VALUE}
      />
    </div>
  );
}
