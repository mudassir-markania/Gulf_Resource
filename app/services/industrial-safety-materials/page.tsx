import type { Metadata } from 'next';
import { CategoryCtaBanner } from '@/components/CategoryCtaBanner';
import { CategoryHero } from '@/components/CategoryHero';
import { ProductGridCard } from '@/components/ProductGridCard';
import { Reveal } from '@/components/Reveal';
import { SectionHeading } from '@/components/SectionHeading';
import { ASSETS, SAFETY_ITEMS } from '@/lib/catalog';

export const metadata: Metadata = {
  title: 'Industrial Safety Materials | Gulf Resource Trading Co. L.L.C.',
  description:
    'Safety helmets, eyewear, gloves, footwear, reflective jackets, harnesses, respiratory protection, fire extinguishers, and first-aid kits across Saudi Arabia.',
};

const CATEGORY_VALUE = 'Industrial Safety Materials';

export default function IndustrialSafetyMaterialsPage() {
  return (
    <div>
      <CategoryHero
        breadcrumbLabel="Industrial Safety Materials"
        title="Industrial Safety Materials"
        description="Workplace personal protective equipment (PPE), fall protection, respiratory gear, fire safety, and site traffic control supplies built for demanding industrial environments."
        categorySelectValue={CATEGORY_VALUE}
        image={ASSETS.catSafetyMaterials}
        imageAlt="Industrial Safety Materials and PPE"
      />

      <section className="py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-10 space-y-4">
            <SectionHeading
              kicker="HSE & PPE Portfolio"
              title="Comprehensive Protection for Plant & Laboratory Teams (15 Items)"
            />
            <p className="text-[16px] leading-relaxed text-on-surface-variant">
              From daily head, eye, and hand protection to emergency response
              equipment and site hazard demarcation, we supply reliable safety
              materials for industrial shutdowns, construction projects, and
              facility operations across Saudi Arabia.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {SAFETY_ITEMS.map((item, index) => (
              <Reveal key={item.name} delay={index * 0.02}>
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
        title="Bulk HSE & Site Safety Outfitting"
        description="Request volume pricing for project mobilization, contractor crew PPE kits, and scheduled safety consumables replenishment."
        categorySelectValue={CATEGORY_VALUE}
      />
    </div>
  );
}
