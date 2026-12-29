import type { Metadata } from 'next';
import {
  Activity,
  Blend,
  Box,
  CircleDot,
  Cog,
  Cylinder,
  Dna,
  Filter,
  Flame,
  Gauge,
  Recycle,
  RefreshCw,
  Settings,
  Snowflake,
  Sparkles,
  Thermometer,
  Wind,
} from 'lucide-react';
import { AddToCartButton } from '@/components/AddToCartButton';
import { CategoryCtaBanner } from '@/components/CategoryCtaBanner';
import { CategoryHero } from '@/components/CategoryHero';
import { Reveal } from '@/components/Reveal';
import { SectionHeading } from '@/components/SectionHeading';
import {
  ASSETS,
  LAB_EQUIPMENT_ITEMS,
  type LabEquipmentItem,
} from '@/lib/catalog';

export const metadata: Metadata = {
  title: 'Laboratory Equipment | Gulf Resource Trading Co. L.L.C.',
  description:
    'Supplying 3D printers, industrial ovens, muffle furnaces, benchtop freeze dryers, planetary ball mills, and specialised laboratory equipment across Saudi Arabia.',
};

const CATEGORY_VALUE = 'Laboratory Equipment';

const EQUIPMENT_ICONS: Record<LabEquipmentItem['icon'], typeof Box> = {
  Box,
  Flame,
  Cog,
  Recycle,
  Blend,
  Filter,
  Settings,
  Dna,
  Wind,
  Snowflake,
  Thermometer,
  Cylinder,
  Sparkles,
  Gauge,
  RefreshCw,
  CircleDot,
  Activity,
};

export default function LaboratoryEquipmentPage() {
  return (
    <div>
      <CategoryHero
        breadcrumbLabel="Laboratory Equipment"
        title="Laboratory Equipment"
        description="High-performance thermal, analytical, processing, and fabrication systems engineered for research universities, petrochemical labs, and industrial testing centers."
        categorySelectValue={CATEGORY_VALUE}
        image={ASSETS.catLabEquipment}
        imageAlt="Laboratory Equipment Systems"
      />

      <section className="py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            kicker="Equipment Range"
            title="Available Equipment Portfolio (17 Systems)"
            description="Add systems to your enquiry cart or click Order Now to request technical datasheets and formal quotations."
            className="mb-10"
          />

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {LAB_EQUIPMENT_ITEMS.map((item, index) => {
              const Icon = EQUIPMENT_ICONS[item.icon];
              return (
                <Reveal key={item.name} delay={index * 0.02}>
                  <article className="group flex h-full flex-col justify-between rounded-xl border border-outline-variant bg-surface p-6 transition-all hover:border-primary/40 hover:shadow-md">
                    <div>
                      <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-lg bg-primary-container text-primary">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <h3 className="font-title text-[16px] font-semibold leading-snug text-deep-navy">
                        {item.name}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-on-surface-variant">
                        {item.description}
                      </p>
                    </div>
                    <div className="mt-5 border-t border-outline-variant/60 pt-3">
                      <AddToCartButton
                        name={item.name}
                        category={CATEGORY_VALUE}
                        image={ASSETS.catLabEquipment}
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
        title="Need Technical Specifications or a Bulk Quotation?"
        description="Send us your lab layout requirements or tender BOQ and our specialists will prepare competitive pricing with delivery timelines."
        categorySelectValue={CATEGORY_VALUE}
      />
    </div>
  );
}
