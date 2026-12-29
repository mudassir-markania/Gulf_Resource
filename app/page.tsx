import {
  ArrowRight,
  Award,
  BadgeCheck,
  Building2,
  Compass,
  Droplets,
  Factory,
  FlaskConical,
  Handshake,
  HardHat,
  Package,
  Truck,
  Waves,
  Zap,
} from 'lucide-react';
import Link from 'next/link';
import { Reveal } from '@/components/Reveal';
import { SafeImage } from '@/components/SafeImage';
import { SectionHeading } from '@/components/SectionHeading';
import {
  ASSETS,
  CLIENTS,
  COMPANY,
  FEATURED_CATEGORIES,
  HOME_CLIENTS_ORDER,
  HOME_CORE_SERVICES,
  INDUSTRIES,
  WHY_CHOOSE_US,
} from '@/lib/catalog';

const INDUSTRY_ICONS = {
  Droplets,
  FlaskConical,
  HardHat,
  Factory,
  Zap,
  Waves,
  Building2,
} as const;

const WHY_ICONS = {
  BadgeCheck,
  Award,
  Package,
  Truck,
  Compass,
  Handshake,
} as const;

export default function HomePage() {
  const homeClients = HOME_CLIENTS_ORDER.map((name) =>
    CLIENTS.find((c) => c.name === name)
  ).filter((c): c is NonNullable<typeof c> => Boolean(c));

  return (
    <div>
      {/* 1. Hero Section */}
      <section className="relative overflow-hidden bg-surface py-14 sm:py-20 lg:py-24">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-secondary-container/60 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-24 bottom-0 h-72 w-72 rounded-full bg-accent-orange-tint/60 blur-3xl"
        />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <Reveal className="lg:col-span-6 space-y-6">
              <div className="inline-flex items-center gap-2 rounded-full border border-outline-variant bg-primary-container/70 px-4 py-1.5 text-xs font-semibold text-primary">
                <span
                  className="h-2 w-2 rounded-full bg-accent-orange shrink-0"
                  aria-hidden="true"
                />
                <span>{COMPANY.tagline}</span>
              </div>

              <h1 className="font-display text-[2.25rem] sm:text-[3rem] font-bold leading-[1.1] tracking-[-0.03em] text-deep-navy text-balance">
                Your Trusted Partner in Industrial &amp; Laboratory Solutions
              </h1>

              <p className="max-w-xl text-[16px] sm:text-[17px] leading-relaxed text-on-surface-variant">
                Supplying quality laboratory equipment, scientific instruments,
                industrial spare parts, consumables, valves, safety gear,
                electrical materials, and specialised chemicals across the
                Kingdom of Saudi Arabia.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <Link
                  href="/our-services"
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-primary px-6 py-3.5 text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-colors hover:bg-deep-navy shadow-xs"
                >
                  <span>Explore Our Services</span>
                  <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </Link>
                <Link
                  href="/contact-us#quote-form"
                  className="inline-flex items-center justify-center rounded-lg bg-accent-orange px-6 py-3.5 text-sm font-semibold text-on-accent-orange whitespace-nowrap shrink-0 transition-all hover:brightness-95 shadow-xs"
                >
                  Request a Quote
                </Link>
              </div>
            </Reveal>

            <Reveal delay={0.1} className="lg:col-span-6">
              <div className="mx-auto max-w-xl rounded-[2rem] bg-gradient-to-tr from-primary via-secondary-blue to-accent-orange p-2.5 shadow-xl">
                <div className="overflow-hidden rounded-[1.5rem] bg-white aspect-[4/3]">
                  <SafeImage
                    src={ASSETS.heroIndustrialLab}
                    alt="Industrial facility and analytical laboratory supply solutions"
                    loading="eager"
                    fetchPriority="high"
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 2. Company Introduction */}
      <section className="border-y border-outline-variant bg-surface-container-low py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <Reveal className="lg:col-span-5">
              <div className="overflow-hidden rounded-2xl border border-outline-variant bg-surface shadow-sm aspect-[4/3]">
                <SafeImage
                  src={ASSETS.aboutFacility}
                  alt="Gulf Resource Trading Al Jubail operations and facility"
                  className="h-full w-full object-cover"
                />
              </div>
            </Reveal>

            <Reveal delay={0.08} className="lg:col-span-7 space-y-5">
              <SectionHeading
                kicker="Who We Are"
                title="Built for Reliability Across Industrial & Academic Operations"
              />
              <p className="text-[16px] leading-relaxed text-on-surface-variant">
                Headquartered in Al Jubail, {COMPANY.name} serves Saudi
                Arabia&apos;s leading energy enterprises, petrochemical
                facilities, research universities, EPC contractors, and
                manufacturing plants.
              </p>
              <p className="text-[16px] leading-relaxed text-on-surface-variant">
                With eight dedicated supply divisions, we streamline B2B
                procurement—delivering precision laboratory equipment, critical
                plant spares, flow-control hardware, HSE protection, electrical
                materials, and chemical reagents aligned with Vision 2030.
              </p>
              <div className="pt-2">
                <Link
                  href="/about-us"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-primary transition-colors hover:text-deep-navy"
                >
                  <span>About Gulf Resource</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 3. Core Services */}
      <section className="py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end mb-10">
            <SectionHeading
              kicker="Our Capabilities"
              title="Core Supply Services"
              description="Specialised sourcing divisions tailored for laboratories, plants, and industrial projects."
            />
            <Link
              href="/our-services"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary whitespace-nowrap shrink-0 hover:text-deep-navy transition-colors"
            >
              <span>View All 8 Categories</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {HOME_CORE_SERVICES.map((service, index) => (
              <Reveal key={service.href} delay={index * 0.04}>
                <Link
                  href={service.href}
                  className="group flex h-full flex-col overflow-hidden rounded-xl border border-outline-variant bg-surface transition-all hover:border-primary/40 hover:shadow-md"
                >
                  <div className="aspect-[16/10] w-full overflow-hidden border-b border-outline-variant bg-surface-container-low">
                    <SafeImage
                      src={service.image}
                      alt={service.alt}
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="flex flex-1 flex-col justify-between p-6">
                    <div>
                      <h3 className="font-title text-lg font-semibold text-on-surface group-hover:text-primary transition-colors">
                        {service.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-on-surface-variant">
                        {service.description}
                      </p>
                    </div>
                    <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-primary">
                      <span>Explore Division</span>
                      <ArrowRight
                        className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Industries We Serve */}
      <section className="border-y border-outline-variant bg-surface-container-low py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            kicker="Sectors"
            title="Industries We Serve"
            description="Supporting critical operations across key industrial and infrastructure sectors in Saudi Arabia."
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

      {/* 5. Why Choose Us */}
      <section className="py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            kicker="Our Advantage"
            title="Why Choose Gulf Resource Trading"
            description="Consistent quality, dependable logistics, and responsive procurement expertise."
            className="mb-10"
          />

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {WHY_CHOOSE_US.map((item, index) => {
              const Icon = WHY_ICONS[item.icon];
              return (
                <Reveal key={item.title} delay={index * 0.04}>
                  <div className="h-full rounded-xl border border-outline-variant bg-surface p-6 transition-colors hover:border-primary/40">
                    <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-lg bg-accent-orange-tint text-accent-orange">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <h3 className="font-title text-[17px] font-semibold text-on-surface">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-on-surface-variant">
                      {item.description}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6. Featured Product Categories */}
      <section className="border-y border-outline-variant bg-surface-container-low py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            kicker="Featured Portfolio"
            title="Featured Product Categories"
            description="Direct access to our most requested laboratory and industrial supply lines."
            className="mb-10"
          />

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {FEATURED_CATEGORIES.map((item, index) => (
              <Reveal key={item.title} delay={index * 0.04}>
                <Link
                  href={item.href}
                  className="group relative flex aspect-[16/10] items-end overflow-hidden rounded-xl border border-outline-variant bg-deep-navy shadow-xs"
                >
                  <SafeImage
                    src={item.image}
                    alt={item.alt}
                    className="absolute inset-0 h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-deep-navy/90 via-deep-navy/40 to-transparent"
                  />
                  <div className="relative flex w-full items-center justify-between gap-3 p-5 text-white">
                    <h3 className="font-title text-base sm:text-lg font-semibold leading-snug">
                      {item.title}
                    </h3>
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white/15 backdrop-blur-xs transition-colors group-hover:bg-accent-orange group-hover:text-on-accent-orange">
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Trusted Clients */}
      <section className="py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end mb-10">
            <SectionHeading
              kicker="Our Clients"
              title="Trusted by Leading Saudi Enterprises & Institutions"
              description="Long-standing supply relationships across energy, petrochemicals, mining, engineering, and higher education."
            />
            <Link
              href="/our-clients"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary whitespace-nowrap shrink-0 hover:text-deep-navy transition-colors"
            >
              <span>View All 15 Clients</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
            {homeClients.map((client, index) => (
              <Reveal key={client.name} delay={index * 0.03}>
                <div className="flex h-28 items-center justify-center rounded-xl border border-outline-variant bg-white p-5 transition-all hover:border-primary/40 hover:shadow-xs">
                  <SafeImage
                    src={client.logo}
                    alt={client.alt}
                    className={`w-auto max-w-full object-contain ${
                      client.compactHeight ? 'max-h-10' : 'max-h-14'
                    }`}
                    fallbackLabel={client.name}
                  />
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Final Gradient CTA */}
      <section className="pb-16 lg:pb-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl bg-gradient-to-r from-deep-navy to-primary px-6 py-12 text-center text-white sm:px-12 lg:py-16 shadow-lg">
            <h2 className="font-headline text-[1.75rem] sm:text-[2.25rem] font-bold tracking-[-0.02em] text-balance">
              Ready to Streamline Your Industrial &amp; Laboratory Procurement?
            </h2>
            <p className="mx-auto mt-3 max-w-2xl text-[15px] sm:text-[17px] leading-relaxed text-white/85">
              Speak with our Al Jubail team for technical specifications, BOQ
              pricing, or scheduled supply agreements.
            </p>
            <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
              <Link
                href="/contact-us#quote-form"
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-accent-orange px-7 py-3.5 text-sm font-semibold text-on-accent-orange whitespace-nowrap shrink-0 transition-all hover:brightness-95 shadow-xs"
              >
                <span>Request a Quote</span>
                <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </Link>
              <Link
                href="/contact-us"
                className="inline-flex items-center justify-center rounded-lg border border-white/30 bg-white/10 px-7 py-3.5 text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-colors hover:bg-white/20"
              >
                Contact Our Team
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
