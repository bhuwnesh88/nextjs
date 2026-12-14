import type { Metadata, Viewport } from 'next';
import localFont from 'next/font/local';
import { Header, Footer } from '@/components/Chrome';
import { CartProvider } from '@/components/Cart';
import { CarFlag } from '@/components/CarFlag';
import { SITE } from '@/lib/catalog';
import './globals.css';

const sans = localFont({
  src: [
    { path: './fonts/is-400.woff2', weight: '400', style: 'normal' },
    { path: './fonts/is-500.woff2', weight: '500', style: 'normal' },
    { path: './fonts/is-600.woff2', weight: '600', style: 'normal' },
  ],
  variable: '--font-is',
  display: 'swap',
  fallback: ['Helvetica Neue', 'Arial', 'sans-serif'],
  adjustFontFallback: 'Arial',
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: 'AudioX by MotoStudio · Premium car audio, delivered across India', template: '%s · AudioX by MotoStudio' },
  description: 'Genuine BLAM, Focal, Hertz, Morel and more, matched to your car. Authorised dealer with India warranty, GST invoice and free delivery to any PIN code.',
  openGraph: { type: 'website', siteName: SITE.name, locale: 'en_IN' },
  icons: { icon: '/icon.svg' },
};
export const viewport: Viewport = { themeColor: '#0a0e13', width: 'device-width', initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" className={sans.variable}>
      <body className="aph">
        <CartProvider>
          <CarFlag />
          <Header />
          {children}
          <Footer />
        </CartProvider>
      </body>
    </html>
  );
}
