import type { Metadata } from 'next';
import { CategoryCtaBanner } from '@/components/CategoryCtaBanner';
import { CategoryHero } from '@/components/CategoryHero';
import { ProductGridCard } from '@/components/ProductGridCard';
import { Reveal } from '@/components/Reveal';
import { SectionHeading } from '@/components/SectionHeading';
import { ASSETS, ELECTRICAL_ITEMS } from '@/lib/catalog';

export const metadata: Metadata = {
  title: 'Industrial Electrical Materials | Gulf Resource Trading Co. L.L.C.',
  description:
    'Digital multimeters, insulation testers, electrical cables, switches, circuit breakers, distribution boards, control panels, and enclosures in Saudi Arabia.',
};

const CATEGORY_VALUE = 'Industrial Electrical Materials';

export default function IndustrialElectricalMaterialsPage() {
  return (
    <div>
      <CategoryHero
        breadcrumbLabel="Industrial Electrical Materials"
        title="Industrial Electrical Materials"
        description="Electrical testing instruments, cables, industrial switchgear, circuit protection, distribution boards, control panels, and durable enclosures for plant and project installations."
        categorySelectValue={CATEGORY_VALUE}
        image={ASSETS.catElectricalMaterials}
        imageAlt="Industrial Electrical Materials and Testing Instruments"
      />

      <section className="py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            kicker="Electrical Supply Range"
            title="Electrical Testing, Distribution & Control Components (13 Items)"
            description="Source dependable electrical equipment and accessories tailored to industrial maintenance and project BOQs."
            className="mb-10"
          />

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {ELECTRICAL_ITEMS.map((item, index) => (
              <Reveal key={item.name} delay={index * 0.025}>
                <ProductGridCard
                  name={item.name}
                  image={item.image}
                  category={CATEGORY_VALUE}
                  subCategory={item.subCategory}
                />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CategoryCtaBanner
        title="Project Electrical BOQ & Panel Supply"
        description="Share your electrical schedules, cable sizes, enclosure ratings, or testing instrument requirements for a detailed quotation."
        categorySelectValue={CATEGORY_VALUE}
      />
    </div>
  );
}
