import type { Metadata } from 'next';
import {
  Plus_Jakarta_Sans,
  Instrument_Sans,
  Spline_Sans_Mono,
} from 'next/font/google';
import './globals.css';
import { SiteHeader } from '@/components/SiteHeader';
import { SiteFooter } from '@/components/SiteFooter';
import { MotionProvider } from '@/components/MotionProvider';
import { CartProvider } from '@/components/CartProvider';

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['600', '700'],
  variable: '--font-plus-jakarta-sans',
  display: 'swap',
});

const instrumentSans = Instrument_Sans({
  subsets: ['latin'],
  weight: ['400', '600'],
  variable: '--font-instrument-sans',
  display: 'swap',
});

const splineSansMono = Spline_Sans_Mono({
  subsets: ['latin'],
  weight: ['500'],
  variable: '--font-spline-sans-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Gulf Resource Trading Co. L.L.C. — Laboratory & Industrial Supply Partner',
  description:
    'Supplying quality laboratory equipment, industrial materials, chemicals, and engineering solutions to support industries across Saudi Arabia.',
  openGraph: {
    title: 'Gulf Resource Trading Co. L.L.C. — Laboratory & Industrial Supply Partner',
    description:
      'Supplying quality laboratory equipment, industrial materials, chemicals, and engineering solutions to support industries across Saudi Arabia.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Gulf Resource Trading Co. L.L.C. — Laboratory & Industrial Supply Partner',
    description:
      'Supplying quality laboratory equipment, industrial materials, chemicals, and engineering solutions to support industries across Saudi Arabia.',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${plusJakartaSans.variable} ${instrumentSans.variable} ${splineSansMono.variable}`}
    >
      <body className="bg-surface text-on-surface font-body antialiased" suppressHydrationWarning>
        <MotionProvider>
          <CartProvider>
            <div className="min-h-screen flex flex-col">
              <SiteHeader />
              <main className="flex-1">{children}</main>
              <SiteFooter />
            </div>
          </CartProvider>
        </MotionProvider>
      </body>
    </html>
  );
}
