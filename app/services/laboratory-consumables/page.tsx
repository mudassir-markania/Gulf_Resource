import type { Metadata } from 'next';
import { CheckCircle2 } from 'lucide-react';
import { AddToCartButton } from '@/components/AddToCartButton';
import { CategoryCtaBanner } from '@/components/CategoryCtaBanner';
import { CategoryHero } from '@/components/CategoryHero';
import { Reveal } from '@/components/Reveal';
import { SectionHeading } from '@/components/SectionHeading';
import {
  ASSETS,
  LAB_CONSUMABLES,
} from '@/lib/catalog';

export const metadata: Metadata = {
  title: 'Laboratory Consumables | Gulf Resource Trading Co. L.L.C.',
  description:
    'Daily laboratory glassware, pipettes, petri dishes, filaments, desiccators, and sample preparation consumables supplied across Saudi Arabia.',
};

const CATEGORY_VALUE = 'Laboratory Consumables';

export default function LaboratoryConsumablesPage() {
  return (
    <div>
      <CategoryHero
        breadcrumbLabel="Lab Consumables"
        title="Laboratory Consumables"
        description="Reliable everyday glassware, plasticware, sample preparation media, filaments, and protective labwear keeping analytical and academic laboratories running smoothly."
        categorySelectValue={CATEGORY_VALUE}
        image={ASSETS.catLabConsumables}
        imageAlt="Laboratory Glassware and Consumables"
      />

      <section className="py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            kicker="Consumables Range"
            title="Available Consumables Portfolio (28 Items)"
            description="Add consumables to your enquiry cart for bulk packs and recurring supply quotations."
            className="mb-10"
          />

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {LAB_CONSUMABLES.map((item, index) => (
              <Reveal key={item} delay={index * 0.015}>
                <article className="group flex h-full flex-col justify-between rounded-xl border border-outline-variant bg-surface p-5 transition-all hover:border-primary/40 hover:shadow-md">
                  <div className="flex items-start gap-3">
                    <CheckCircle2
                      className="h-5 w-5 text-secondary-blue shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <h3 className="font-title text-[15px] font-semibold leading-snug text-deep-navy">
                      {item}
                    </h3>
                  </div>
                  <div className="mt-4 border-t border-outline-variant/60 pt-3">
                    <AddToCartButton
                      name={item}
                      category={CATEGORY_VALUE}
                      image={ASSETS.catLabConsumables}
                    />
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CategoryCtaBanner
        title="Annual Consumables Supply Agreements"
        description="Set up blanket purchase orders or recurring monthly deliveries to ensure uninterrupted stock of critical lab consumables."
        categorySelectValue={CATEGORY_VALUE}
      />
    </div>
  );
}
