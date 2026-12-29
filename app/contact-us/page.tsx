import type { Metadata } from 'next';
import {
  Clock,
  ExternalLink,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from 'lucide-react';
import { Suspense } from 'react';
import { ContactForm } from '@/components/ContactForm';
import { Reveal } from '@/components/Reveal';
import { COMPANY } from '@/lib/catalog';

export const metadata: Metadata = {
  title: 'Contact Us | Gulf Resource Trading Co. L.L.C.',
  description:
    'Request a quotation or contact Gulf Resource Trading Co. L.L.C. in Al Jubail, Saudi Arabia for laboratory and industrial supplies.',
};

export default function ContactUsPage() {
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
                Al Jubail Headquarters
              </span>
            </div>
            <h1 className="font-display text-[2rem] sm:text-[2.75rem] font-bold leading-[1.12] tracking-[-0.025em] text-deep-navy text-balance">
              Contact Gulf Resource Trading
            </h1>
            <p className="text-[16px] sm:text-[17px] leading-relaxed text-on-surface-variant">
              Reach our sales and project procurement team for technical
              specifications, quotation requests, or vendor registration
              enquiries.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Main Content */}
      <section id="quote-form" className="scroll-mt-24 py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Left Sidebar Info */}
            <div className="lg:col-span-5 space-y-6">
              <Reveal>
                <div className="rounded-2xl border border-outline-variant bg-surface p-6 sm:p-8 shadow-xs space-y-6">
                  <div>
                    <h2 className="font-headline text-xl font-bold text-deep-navy">
                      Direct Contact Details
                    </h2>
                    <p className="mt-1 text-sm text-on-surface-variant">
                      Connect directly with our office in Al Jubail, Kingdom of
                      Saudi Arabia.
                    </p>
                  </div>

                  <ul className="space-y-5 text-sm">
                    <li className="flex items-start gap-3.5">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary-container text-primary">
                        <MapPin className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <div>
                        <p className="font-semibold text-on-surface">
                          Office Address
                        </p>
                        <p className="mt-0.5 leading-relaxed text-on-surface-variant">
                          {COMPANY.address}
                        </p>
                      </div>
                    </li>

                    <li className="flex items-start gap-3.5">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary-container text-primary">
                        <Phone className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <div>
                        <p className="font-semibold text-on-surface">
                          Phone / Mobile
                        </p>
                        <a
                          href={COMPANY.phoneHref}
                          className="mt-0.5 inline-block font-mono text-[14px] tabular-nums font-medium text-primary hover:underline"
                        >
                          {COMPANY.phoneDisplay}
                        </a>
                      </div>
                    </li>

                    <li className="flex items-start gap-3.5">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary-container text-primary">
                        <Mail className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <div className="space-y-1">
                        <p className="font-semibold text-on-surface">
                          Email Addresses
                        </p>
                        <div className="flex flex-col space-y-1">
                          <a
                            href={`mailto:${COMPANY.salesEmail}`}
                            className="text-primary hover:underline"
                          >
                            Sales: {COMPANY.salesEmail}
                          </a>
                          <a
                            href={`mailto:${COMPANY.projectEmail}`}
                            className="text-primary hover:underline"
                          >
                            Projects: {COMPANY.projectEmail}
                          </a>
                        </div>
                      </div>
                    </li>

                    <li className="flex items-start gap-3.5">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary-container text-primary">
                        <Clock className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <div>
                        <p className="font-semibold text-on-surface">
                          Business Hours
                        </p>
                        <p className="mt-0.5 text-on-surface-variant">
                          Sunday – Thursday, 8:00 AM – 5:00 PM AST
                        </p>
                      </div>
                    </li>
                  </ul>

                  <a
                    href={COMPANY.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex w-full items-center justify-center gap-2 rounded-lg bg-success px-5 py-3 text-sm font-semibold text-white transition-all hover:brightness-110"
                  >
                    <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>Chat on WhatsApp</span>
                  </a>
                </div>
              </Reveal>

              {/* Location Card */}
              <Reveal delay={0.06}>
                <div className="overflow-hidden rounded-2xl border border-outline-variant bg-deep-navy text-white p-6 sm:p-8 shadow-xs">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-accent-orange">
                        Al Jubail Location
                      </p>
                      <h3 className="mt-1 font-headline text-lg font-bold">
                        {COMPANY.shortAddress}
                      </h3>
                      <p className="mt-1.5 text-sm text-white/80">
                        {COMPANY.buildingInfo}
                      </p>
                    </div>
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/10 text-accent-orange">
                      <MapPin className="h-5 w-5" aria-hidden="true" />
                    </div>
                  </div>

                  <a
                    href={COMPANY.mapsHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-6 inline-flex items-center gap-2 rounded-lg bg-white px-4 py-2.5 text-sm font-semibold text-deep-navy transition-colors hover:bg-primary-container"
                  >
                    <span>Open in Google Maps</span>
                    <ExternalLink className="h-4 w-4 shrink-0" aria-hidden="true" />
                  </a>
                </div>
              </Reveal>
            </div>

            {/* Right Quote Form */}
            <div className="lg:col-span-7">
              <Suspense
                fallback={
                  <div className="rounded-2xl border border-outline-variant bg-surface p-8 text-sm text-on-surface-variant">
                    Loading enquiry form…
                  </div>
                }
              >
                <ContactForm />
              </Suspense>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
