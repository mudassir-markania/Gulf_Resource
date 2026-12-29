import { Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import Link from 'next/link';
import { ASSETS, COMPANY, SERVICE_CATEGORIES } from '@/lib/catalog';
import { SafeImage } from './SafeImage';

export function SiteFooter() {
  return (
    <footer className="bg-deep-navy text-white border-t-4 border-accent-orange">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-4">
            <Link
              href="/"
              className="inline-flex rounded-lg bg-white p-2.5 shadow-sm"
            >
              <SafeImage
                src={ASSETS.logo}
                alt={COMPANY.name}
                className="h-11 w-auto max-w-[175px] object-contain"
                fallbackLabel="Gulf Resource Trading"
              />
            </Link>
            <p className="text-sm leading-relaxed text-white/80">
              {COMPANY.footerSummary}
            </p>
          </div>

          <div>
            <h2 className="text-sm font-semibold uppercase tracking-wider text-accent-orange mb-4">
              Quick Links
            </h2>
            <ul className="space-y-2.5 text-sm text-white/85">
              <li>
                <Link href="/" className="hover:text-white transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link
                  href="/about-us"
                  className="hover:text-white transition-colors"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  href="/our-services"
                  className="hover:text-white transition-colors"
                >
                  Our Services
                </Link>
              </li>
              <li>
                <Link
                  href="/our-clients"
                  className="hover:text-white transition-colors"
                >
                  Our Clients
                </Link>
              </li>
              <li>
                <Link
                  href="/contact-us"
                  className="hover:text-white transition-colors"
                >
                  Contact Us
                </Link>
              </li>
              <li>
                <Link
                  href="/contact-us#quote-form"
                  className="hover:text-white transition-colors"
                >
                  Request a Quote
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="text-sm font-semibold uppercase tracking-wider text-accent-orange mb-4">
              Supply Categories
            </h2>
            <ul className="space-y-2.5 text-sm text-white/85">
              {SERVICE_CATEGORIES.map((cat) => (
                <li key={cat.slug}>
                  <Link
                    href={cat.href}
                    className="hover:text-white transition-colors"
                  >
                    {cat.navLabel}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-sm font-semibold uppercase tracking-wider text-accent-orange mb-4">
              Contact Al Jubail HQ
            </h2>
            <ul className="space-y-3 text-sm text-white/85">
              <li className="flex items-start gap-2.5">
                <MapPin
                  className="h-4 w-4 text-accent-orange shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <span>{COMPANY.address}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone
                  className="h-4 w-4 text-accent-orange shrink-0"
                  aria-hidden="true"
                />
                <a
                  href={COMPANY.phoneHref}
                  className="font-mono text-[13px] tabular-nums hover:text-white transition-colors"
                >
                  {COMPANY.phoneDisplay}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail
                  className="h-4 w-4 text-accent-orange shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <div className="flex flex-col space-y-1">
                  <a
                    href={`mailto:${COMPANY.salesEmail}`}
                    className="hover:text-white transition-colors"
                  >
                    {COMPANY.salesEmail}
                  </a>
                  <a
                    href={`mailto:${COMPANY.projectEmail}`}
                    className="hover:text-white transition-colors"
                  >
                    {COMPANY.projectEmail}
                  </a>
                </div>
              </li>
            </ul>

            <a
              href={COMPANY.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex items-center justify-center gap-2 rounded-lg bg-success px-4 py-2.5 text-sm font-semibold text-white transition-all hover:brightness-110 whitespace-nowrap"
            >
              <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>WhatsApp Sales</span>
            </a>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-white/15 pt-6 text-xs text-white/70 sm:flex-row">
          <p>© 2026 {COMPANY.name} All rights reserved.</p>
          <p>{COMPANY.location}</p>
        </div>
      </div>
    </footer>
  );
}
