import type { Metadata } from 'next';
import {
  Droplets,
  Factory,
  FlaskConical,
  TestTube2,
} from 'lucide-react';
import { AddToCartButton } from '@/components/AddToCartButton';
import { CategoryCtaBanner } from '@/components/CategoryCtaBanner';
import { CategoryHero } from '@/components/CategoryHero';
import { Reveal } from '@/components/Reveal';
import { SectionHeading } from '@/components/SectionHeading';
import {
  ASSETS,
  INDUSTRIAL_CHEMICALS,
} from '@/lib/catalog';

export const metadata: Metadata = {
  title: 'Industrial Lab Chemicals | Gulf Resource Trading Co. L.L.C.',
  description:
    'Supplying acids, solvents, alkalis, and speciality industrial chemicals for manufacturing, petrochemicals, and analytical labs in Saudi Arabia.',
};

const CATEGORY_VALUE = 'Industrial Lab Chemicals';

const CHEM_ICONS = {
  FlaskConical,
  Droplets,
  TestTube2,
  Factory,
} as const;

export default function IndustrialLabChemicalsPage() {
  return (
    <div>
      <CategoryHero
        breadcrumbLabel="Industrial Lab Chemicals"
        title="Industrial Lab Chemicals"
        description="Dependable supply of acids, solvents, alkalis, and speciality chemical formulations supporting manufacturing, analytical laboratories, and large-scale production."
        categorySelectValue={CATEGORY_VALUE}
        image={ASSETS.catIndustrialChemicals}
        imageAlt="Industrial and Laboratory Chemicals"
      />

      <section className="py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-12 space-y-4">
            <SectionHeading
              kicker="Chemical Supply Overview"
              title="Safe, Consistent Sourcing for Process & Analytical Needs"
            />
            <p className="text-[16px] leading-relaxed text-on-surface-variant">
              Gulf Resource Trading coordinates the procurement and packaging of
              laboratory-grade and industrial chemical products for water
              treatment, petrochemicals, metallurgy, research testing, and plant
              maintenance operations across Saudi Arabia. Add chemical groups to
              your enquiry cart and specify purity grade, packaging volume, and
              SDS documentation needs at checkout.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {INDUSTRIAL_CHEMICALS.map((chem, index) => {
              const Icon = CHEM_ICONS[chem.icon];
              return (
                <Reveal key={chem.name} delay={index * 0.05}>
                  <article className="group flex h-full flex-col justify-between rounded-2xl border border-outline-variant bg-surface p-7 sm:p-8 transition-all hover:border-primary/40 hover:shadow-md">
                    <div>
                      <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-primary-container text-primary">
                        <Icon className="h-6 w-6" aria-hidden="true" />
                      </div>
                      <h3 className="font-headline text-xl font-bold text-deep-navy">
                        {chem.name}
                      </h3>
                      <p className="mt-2.5 text-[15px] leading-relaxed text-on-surface-variant">
                        {chem.description}
                      </p>
                    </div>
                    <div className="mt-6 border-t border-outline-variant/60 pt-4">
                      <AddToCartButton
                        name={chem.name}
                        category={CATEGORY_VALUE}
                        image={ASSETS.catIndustrialChemicals}
                        className="sm:flex-row"
                      />
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <CategoryCtaBanner
        title="Discuss Your Chemical Supply Requirements"
        description="Provide CAS numbers, purity grades, container sizes, and delivery destinations for fast pricing and documentation support."
        categorySelectValue={CATEGORY_VALUE}
      />
    </div>
  );
}
