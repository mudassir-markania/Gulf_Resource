import type { Metadata } from 'next';
import {
  ArrowRight,
  Building2,
  Droplets,
  Eye,
  Factory,
  FlaskConical,
  HardHat,
  Target,
  Waves,
  Zap,
} from 'lucide-react';
import Link from 'next/link';
import { Reveal } from '@/components/Reveal';
import { SafeImage } from '@/components/SafeImage';
import { SectionHeading } from '@/components/SectionHeading';
import {
  ASSETS,
  COMPANY,
  INDUSTRIES,
  OUR_APPROACH,
} from '@/lib/catalog';

export const metadata: Metadata = {
  title: 'About Us | Gulf Resource Trading Co. L.L.C.',
  description:
    'Learn about Gulf Resource Trading Co. L.L.C., our mission, vision, approach, and commitment to industrial and laboratory supply excellence across Saudi Arabia.',
};

const INDUSTRY_ICONS = {
  Droplets,
  FlaskConical,
  HardHat,
  Factory,
  Zap,
  Waves,
  Building2,
} as const;

export default function AboutUsPage() {
  return (
    <div>
      {/* Hero Banner */}
      <section className="relative overflow-hidden bg-deep-navy py-16 lg:py-24 text-white">
        <SafeImage
          src={ASSETS.aboutFacility}
          alt="Gulf Resource Trading facility backdrop"
          loading="eager"
          className="absolute inset-0 h-full w-full object-cover opacity-30"
          fallbackClassName="hidden"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-deep-navy via-deep-navy/90 to-primary/75"
        />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="max-w-3xl space-y-5">
            <div className="flex items-center gap-3">
              <span
                className="inline-block h-0.5 w-8 bg-accent-orange"
                aria-hidden="true"
              />
              <span className="text-xs font-semibold uppercase tracking-[0.08em] text-accent-orange">
                About Our Company
              </span>
            </div>
            <h1 className="font-display text-[2rem] sm:text-[3rem] font-bold leading-[1.12] tracking-[-0.025em] text-balance">
              Reliable Industrial &amp; Laboratory Supply Partner in Saudi Arabia
            </h1>
            <p className="text-[16px] sm:text-[17px] leading-relaxed text-white/85">
              Operating from Al Jubail, {COMPANY.name} connects global quality
              with local responsiveness for industrial plants, engineering
              contractors, and scientific institutions across the Kingdom.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Company Overview */}
      <section className="py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <Reveal className="lg:col-span-6 space-y-5">
              <SectionHeading
                kicker="Company Overview"
                title="Dedicated to Quality, Continuity & Technical Precision"
              />
              <p className="text-[16px] leading-relaxed text-on-surface-variant">
                {COMPANY.name} is a specialised trading and supply company
                headquartered in Al Jubail, the industrial heartland of Saudi
                Arabia. We support enterprises that demand consistent quality,
                accurate specifications, and timely delivery.
              </p>
              <p className="text-[16px] leading-relaxed text-on-surface-variant">
                Our portfolio spans eight core divisions—laboratory equipment,
                precision tools and instruments, daily laboratory consumables,
                industrial lab chemicals, equipment spare parts, valves and
                piping, workplace safety materials, and electrical components.
              </p>
              <p className="text-[16px] leading-relaxed text-on-surface-variant">
                By aligning with trusted international and regional suppliers,
                we help procurement teams reduce lead times and maintain smooth
                operations across laboratories, plants, and active project
                sites.
              </p>
            </Reveal>

            <Reveal delay={0.08} className="lg:col-span-6">
              <div className="overflow-hidden rounded-2xl border border-outline-variant bg-surface shadow-sm aspect-[4/3]">
                <SafeImage
                  src={ASSETS.aboutFacility}
                  alt="Gulf Resource Trading Al Jubail facility"
                  className="h-full w-full object-cover"
                />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="border-y border-outline-variant bg-surface-container-low py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <Reveal>
              <div className="h-full rounded-2xl border border-outline-variant bg-surface p-8 shadow-xs">
                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-primary-container text-primary">
                  <Target className="h-6 w-6" aria-hidden="true" />
                </div>
                <h2 className="font-headline text-2xl font-bold text-deep-navy">
                  Our Mission
                </h2>
                <p className="mt-3 text-[16px] leading-relaxed text-on-surface-variant">
                  To deliver dependable, specification-accurate laboratory
                  systems, industrial equipment, chemicals, and plant materials
                  that empower our clients&apos; safety, research accuracy, and
                  operational continuity across the Kingdom of Saudi Arabia.
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.06}>
              <div className="h-full rounded-2xl border border-outline-variant bg-surface p-8 shadow-xs">
                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-accent-orange-tint text-accent-orange">
                  <Eye className="h-6 w-6" aria-hidden="true" />
                </div>
                <h2 className="font-headline text-2xl font-bold text-deep-navy">
                  Our Vision
                </h2>
                <p className="mt-3 text-[16px] leading-relaxed text-on-surface-variant">
                  To be recognised as a preferred Saudi industrial and
                  laboratory supply partner supporting Vision 2030 growth
                  through trusted global sourcing, technical integrity, and
                  enduring customer partnerships.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Industries We Support */}
      <section className="py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            kicker="Industries"
            title="Industries We Support"
            description="Serving critical industrial, energy, construction, and research sectors across the region."
            centered
            className="mb-10"
          />

          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7">
            {INDUSTRIES.map((industry, index) => {
              const Icon = INDUSTRY_ICONS[industry.icon];
              return (
                <Reveal key={industry.name} delay={index * 0.03}>
                  <div className="flex h-full flex-col items-center justify-center rounded-xl border border-outline-variant bg-surface px-3 py-6 text-center transition-colors hover:border-primary/40">
                    <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-primary-container text-primary">
                      <Icon className="h-6 w-6" aria-hidden="true" />
                    </div>
                    <span className="text-sm font-semibold text-on-surface">
                      {industry.name}
                    </span>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Our Approach */}
      <section className="border-y border-outline-variant bg-surface-container-low py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            kicker="How We Work"
            title="Our Approach"
            description="A structured four-step procurement process designed for clarity, quality assurance, and dependable delivery."
            className="mb-10"
          />

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {OUR_APPROACH.map((item, index) => (
              <Reveal key={item.step} delay={index * 0.05}>
                <div className="flex h-full flex-col rounded-xl border border-outline-variant bg-surface p-6">
                  <span className="font-mono text-xs font-semibold tracking-wider text-accent-orange">
                    {item.step}
                  </span>
                  <h3 className="mt-3 font-title text-[17px] font-semibold leading-snug text-deep-navy">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-on-surface-variant">
                    {item.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Partnership CTA */}
      <section className="py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl bg-gradient-to-r from-deep-navy to-primary px-6 py-12 text-center text-white sm:px-12 shadow-lg">
            <h2 className="font-headline text-[1.75rem] sm:text-[2.25rem] font-bold tracking-[-0.02em] text-balance">
              Partner With Gulf Resource Trading
            </h2>
            <p className="mx-auto mt-3 max-w-2xl text-[15px] sm:text-[17px] leading-relaxed text-white/85">
              Connect with our sales and project team in Al Jubail to discuss
              your ongoing supply requirements or upcoming tender.
            </p>
            <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
              <Link
                href="/our-services"
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-accent-orange px-7 py-3.5 text-sm font-semibold text-on-accent-orange whitespace-nowrap shrink-0 transition-all hover:brightness-95"
              >
                <span>Explore Our Services</span>
                <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </Link>
              <Link
                href="/contact-us#quote-form"
                className="inline-flex items-center justify-center rounded-lg border border-white/30 bg-white/10 px-7 py-3.5 text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-colors hover:bg-white/20"
              >
                Request a Quote
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
