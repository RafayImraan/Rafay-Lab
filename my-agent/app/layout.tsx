import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import { Analytics } from '@vercel/analytics/react';
import { SpeedInsights } from '@vercel/speed-insights/next';
import { Providers } from './providers';
import PerformanceMonitor from '@/components/PerformanceMonitor';
import './globals.css';

const inter = Inter({ 
  subsets: ['latin'],
  display: 'swap',
  preload: true,
});

export const metadata: Metadata = {
  metadataBase: new URL('https://example.com'),
  title: {
    default: 'NextDigital - Web Design & Development Services',
    template: '%s | NextDigital'
  },
  description: 'Professional web design, development, SEO, and branding services. Clean, modern, responsive, and SEO-friendly digital experiences that drive results.',
  keywords: ['web design', 'web development', 'SEO', 'branding', 'digital services', 'responsive design', 'UI/UX', 'graphic design'],
  authors: [{ name: 'NextDigital', url: 'https://example.com' }],
  creator: 'NextDigital',
  publisher: 'NextDigital',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://example.com/',
    title: 'NextDigital - Build, Design & Grow Your Online Presence',
    description: 'Expert Web Design, Development, SEO & Branding Services.',
    siteName: 'NextDigital',
    images: [
      {
        url: 'https://dummyimage.com/1200x630/1F3A8A/ffffff&text=NextDigital',
        width: 1200,
        height: 630,
        alt: 'NextDigital Services',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'NextDigital - Build, Design & Grow Your Online Presence',
    description: 'Expert Web Design, Development, SEO & Branding Services.',
    images: ['https://dummyimage.com/1200x630/1F3A8A/ffffff&text=NextDigital'],
    creator: '@nextdigital',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  verification: {
    google: 'your-google-verification-code',
    yandex: 'your-yandex-verification-code',
  },
  alternates: {
    canonical: 'https://example.com',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="/images/photo1768372568.jpg" />
        <link rel="dns-prefetch" href="/images/photo1768372568.jpg" />
        <link rel="manifest" href="/manifest.json" />
        <meta name="theme-color" content="#1F3A8A" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />
        <link rel="apple-touch-icon" href="/images/AppleTouchIcon.jpg" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'Organization',
              name: 'NextDigital',
              url: 'https://example.com/',
              logo: 'https://example.com/logo.png',
              sameAs: [
                'https://www.linkedin.com/company/nextdigital',
                'https://twitter.com/nextdigital',
                'https://github.com/nextdigital',
                'https://instagram.com/nextdigital',
              ],
              description: 'Expert Web Design, Development, SEO & Branding Services.',
              address: {
                '@type': 'PostalAddress',
                addressCountry: 'US',
              },
              contactPoint: {
                '@type': 'ContactPoint',
                email: 'aburafayyy@gmail.com',
                contactType: 'Customer Service',
                availableLanguage: ['English'],
              },
              aggregateRating: {
                '@type': 'AggregateRating',
                ratingValue: '5',
                reviewCount: '127',
              },
              offers: {
                '@type': 'AggregateOffer',
                priceCurrency: 'USD',
                lowPrice: '499',
                highPrice: '9999',
                offerCount: '4',
              },
            }),
          }}
        />
      </head>
      <body className={inter.className}>
        <Providers>
          <PerformanceMonitor />
          {children}
          <Analytics />
          <SpeedInsights />
        </Providers>
      </body>
    </html>
  );
}