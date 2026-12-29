import type { Metadata } from 'next';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import Link from 'next/link';
import { Reveal } from '@/components/Reveal';
import { SafeImage } from '@/components/SafeImage';
import { CLIENTS } from '@/lib/catalog';

export const metadata: Metadata = {
  title: 'Our Clients | Gulf Resource Trading Co. L.L.C.',
  description:
    'Discover the leading Saudi enterprises, universities, and industrial organizations served by Gulf Resource Trading Co. L.L.C.',
};

const COMMITMENTS = [
  'Consistent specification compliance and verified product quality',
  'Responsive quotation turnaround for tenders and urgent plant needs',
  'Coordinated delivery schedules from our Al Jubail base',
  'Dedicated long-term account support for repeat supply agreements',
];

export default function OurClientsPage() {
  return (
    <div>
      {/* Header Banner */}
      <section className="border-b border-outline-variant bg-surface-container-low py-14 lg:py-18">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="max-w-3xl space-y-4">
            <div className="flex items-center gap-3">
              <span
                className="inline-block h-0.5 w-8 bg-accent-orange"
                aria-hidden="true"
              />
              <span className="text-xs font-semibold uppercase tracking-[0.08em] text-primary">
                Trusted Partnerships
              </span>
            </div>
            <h1 className="font-display text-[2rem] sm:text-[2.75rem] font-bold leading-[1.12] tracking-[-0.025em] text-deep-navy text-balance">
              Our Clients Across Saudi Arabia
            </h1>
            <p className="text-[16px] sm:text-[17px] leading-relaxed text-on-surface-variant">
              We are proud to support leading oil and gas corporations,
              petrochemical leaders, academic research institutions, EPC
              contractors, and industrial manufacturers.
            </p>
          </Reveal>
        </div>
      </section>

      {/* 15 Client Logos Grid */}
      <section className="py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
            {CLIENTS.map((client, index) => (
              <Reveal key={client.name} delay={index * 0.02}>
                <div className="flex h-full flex-col items-center justify-between rounded-xl border border-outline-variant bg-white p-5 text-center transition-all hover:border-primary/40 hover:shadow-xs">
                  <div className="flex h-20 w-full items-center justify-center">
                    <SafeImage
                      src={client.logo}
                      alt={client.alt}
                      className={`w-auto max-w-full object-contain ${
                        client.compactHeight ? 'max-h-10' : 'max-h-14'
                      }`}
                      fallbackLabel={client.name}
                    />
                  </div>
                  <div className="mt-4 w-full border-t border-outline-variant/60 pt-3">
                    <p className="text-sm font-semibold text-on-surface leading-snug">
                      {client.name}
                    </p>
                    <p className="mt-0.5 text-xs text-on-surface-variant">
                      {client.sector}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Commitment Panel */}
      <section className="border-y border-outline-variant bg-surface-container-low py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-8 rounded-2xl border border-outline-variant bg-surface p-8 sm:p-10 lg:grid-cols-12">
            <div className="lg:col-span-5 space-y-3">
              <div className="flex items-center gap-3">
                <span
                  className="inline-block h-0.5 w-8 bg-accent-orange"
                  aria-hidden="true"
                />
                <span className="text-xs font-semibold uppercase tracking-[0.08em] text-primary">
                  Our Commitment
                </span>
              </div>
              <h2 className="font-headline text-2xl sm:text-3xl font-bold text-deep-navy text-balance">
                Partnerships Built on Reliability
              </h2>
              <p className="text-[15px] leading-relaxed text-on-surface-variant">
                Every enquiry—from a single calibrated instrument to bulk plant
                consumables—receives the same attention to technical detail and
                schedule dependability.
              </p>
            </div>
            <div className="lg:col-span-7 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {COMMITMENTS.map((text) => (
                <div
                  key={text}
                  className="flex items-start gap-3 rounded-xl border border-outline-variant bg-surface-container-low p-4"
                >
                  <CheckCircle2
                    className="h-5 w-5 text-success shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <p className="text-sm font-medium leading-snug text-on-surface">
                    {text}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl bg-gradient-to-r from-deep-navy to-primary px-6 py-12 text-center text-white sm:px-12 shadow-lg">
            <h2 className="font-headline text-[1.75rem] sm:text-[2.25rem] font-bold tracking-[-0.02em] text-balance">
              Become Our Next Business Partner
            </h2>
            <p className="mx-auto mt-3 max-w-2xl text-[15px] sm:text-[17px] leading-relaxed text-white/85">
              Reach out to our team in Al Jubail for vendor registration,
              quotation requests, or ongoing supply inquiries.
            </p>
            <div className="mt-7">
              <Link
                href="/contact-us#quote-form"
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-accent-orange px-7 py-3.5 text-sm font-semibold text-on-accent-orange whitespace-nowrap shrink-0 transition-all hover:brightness-95"
              >
                <span>Request a Quote</span>
                <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
