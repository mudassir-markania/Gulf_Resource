import type { Metadata } from 'next';
import { CategoryCtaBanner } from '@/components/CategoryCtaBanner';
import { CategoryHero } from '@/components/CategoryHero';
import { InstrumentCatalogue } from '@/components/InstrumentCatalogue';
import { SectionHeading } from '@/components/SectionHeading';
import { ASSETS } from '@/lib/catalog';

export const metadata: Metadata = {
  title: 'Laboratory Tools & Instruments | Gulf Resource Trading Co. L.L.C.',
  description:
    'Browse 27 analytical, testing, thermal, and optical laboratory instruments supplied by Gulf Resource Trading Co. L.L.C. in Saudi Arabia.',
};

const CATEGORY_VALUE = 'Laboratory Tools & Instruments';

export default function LaboratoryToolsInstrumentsPage() {
  return (
    <div>
      <CategoryHero
        breadcrumbLabel="Lab Tools & Instruments"
        title="Laboratory Tools & Instruments"
        description="Precision load cells, testing devices, reactors, tube furnaces, analytical balances, optical microscopes, and measurement instruments for quality control and R&D."
        categorySelectValue={CATEGORY_VALUE}
        image={ASSETS.catLabInstruments}
        imageAlt="Laboratory Tools and Precision Instruments"
      />

      <section className="py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            kicker="Searchable Catalogue"
            title="Tools & Instruments Portfolio (27 Items)"
            description="Filter by application category or search by instrument name to request pricing and technical sheets."
            className="mb-8"
          />

          <InstrumentCatalogue />
        </div>
      </section>

      <CategoryCtaBanner
        title="Request Calibration & Instrument Pricing"
        description="Contact our team for model selection guidance, factory calibration documentation, and scheduled institutional deliveries."
        categorySelectValue={CATEGORY_VALUE}
      />
    </div>
  );
}
