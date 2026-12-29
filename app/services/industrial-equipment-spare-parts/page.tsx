import type { Metadata } from 'next';
import { CategoryCtaBanner } from '@/components/CategoryCtaBanner';
import { CategoryHero } from '@/components/CategoryHero';
import { ProductGridCard } from '@/components/ProductGridCard';
import { Reveal } from '@/components/Reveal';
import { SectionHeading } from '@/components/SectionHeading';
import { ASSETS, SPARE_PARTS_ITEMS } from '@/lib/catalog';

export const metadata: Metadata = {
  title: 'Industrial Equipment Spare Parts | Gulf Resource Trading Co. L.L.C.',
  description:
    'Bearings, seals, O-rings, springs, shafts, gears, motors, couplings, hydraulic components, and industrial filters supplied in Al Jubail, Saudi Arabia.',
};

const CATEGORY_VALUE = 'Industrial Equipment Spare Parts';

export default function IndustrialEquipmentSparePartsPage() {
  return (
    <div>
      <CategoryHero
        breadcrumbLabel="Industrial Spare Parts"
        title="Industrial Equipment Spare Parts"
        description="Precision mechanical, rotating, and hydraulic replacement components sourced to minimise plant downtime across petrochemical, manufacturing, and utility operations."
        categorySelectValue={CATEGORY_VALUE}
        image={ASSETS.catSpareParts}
        imageAlt="Industrial Equipment Spare Parts"
      />

      <section className="py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            kicker="Spare Parts Catalogue"
            title="Replacement Parts & Mechanical Components (12 Groups)"
            description="Share part numbers, OEM references, or dimensional drawings to verify availability and lead times."
            className="mb-10"
          />

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {SPARE_PARTS_ITEMS.map((item, index) => (
              <Reveal key={item.name} delay={index * 0.025}>
                <ProductGridCard
                  name={item.name}
                  image={item.image}
                  category={CATEGORY_VALUE}
                />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CategoryCtaBanner
        title="Need a Specific Spare Part?"
        description="Send us your OEM part number, equipment nameplate details, or quantity list and our sourcing specialists will respond promptly."
        categorySelectValue={CATEGORY_VALUE}
      />
    </div>
  );
}
