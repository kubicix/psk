import type { Metadata, Viewport } from 'next';
import localFont from 'next/font/local';
import { SpeedInsights } from '@vercel/speed-insights/next';
import { Analytics } from '@vercel/analytics/next';
import { config } from '@fortawesome/fontawesome-svg-core';
import '@fortawesome/fontawesome-svg-core/styles.css';
import './globals.css';
import { SITE_URL, GBP_URL } from '@/lib/constants';
import { ContactClicks } from '@/components/layout/ContactClicks';

// Prevent FontAwesome from dynamically adding CSS on the client (causes hydration shifts)
config.autoAddCss = false;

// Inter as a variable font (100-900), self-hosted from two files. Google's split
// needed an 85 KB latin-ext file for five Turkish glyphs; inter-tr.woff2 is a 3 KB
// subset of that file holding only Ğ ğ İ Ş ş (ı and the rest are in the latin file).
// The stack is assembled in globals.css as --font-sans.
const inter = localFont({
  src: './fonts/inter-latin.woff2',
  weight: '100 900',
  style: 'normal',
  variable: '--font-inter',
  display: 'swap',
});

const interTr = localFont({
  src: './fonts/inter-tr.woff2',
  weight: '100 900',
  style: 'normal',
  variable: '--font-inter-tr',
  display: 'swap',
  // No metric-adjusted fallback here: it would sit ahead of the latin file in the stack.
  adjustFontFallback: false,
  declarations: [{ prop: 'unicode-range', value: 'U+011E-011F, U+0130, U+015E-015F' }],
});

const OG_IMAGE = `${SITE_URL}/images/og-default.jpg`;
const HOME_TITLE = 'İzmit Psikolog Asya Özcan | Çocuk ve Yetişkin Psikoloğu';

const schemaData = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Psychologist',
      '@id': SITE_URL,
      name: 'Psikolog Asya Özcan',
      description:
        'İzmit / Kocaeli merkezli psikolog. Çocuk, ergen ve yetişkinlerle online ve yüz yüze görüşme; bireysel görüşmeler, çocuk ve ergen psikolojisi, gelişimsel destek, MMPI ve objektif testler.',
      image: `${SITE_URL}/images/asyaozcanpp.webp`,
      logo: `${SITE_URL}/images/logo.webp`,
      url: SITE_URL,
      email: 'psikologasyaozcan@gmail.com',
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'İzmit',
        addressRegion: 'Kocaeli',
        addressCountry: 'TR',
      },
      geo: {
        '@type': 'GeoCoordinates',
        latitude: 40.7622984,
        longitude: 29.9328223,
      },
      hasMap: GBP_URL,
      areaServed: [
        { '@type': 'City', name: 'İzmit' },
        { '@type': 'AdministrativeArea', name: 'Kocaeli' },
        { '@type': 'Country', name: 'Türkiye' },
      ],
      knowsLanguage: ['tr', 'en', 'de'],
      openingHoursSpecification: {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
        opens: '09:00',
        closes: '18:00',
      },
      founder: { '@id': `${SITE_URL}/#person` },
      sameAs: [
        'https://www.instagram.com/psikologasyaozcan/',
        'https://www.linkedin.com/in/asya-ozcan/',
        GBP_URL,
      ],
    },
    {
      '@type': 'Person',
      '@id': `${SITE_URL}/#person`,
      name: 'Asya Özcan',
      jobTitle: 'Psikolog',
      image: `${SITE_URL}/images/asyaozcanpp.webp`,
      url: `${SITE_URL}/hakkimda`,
      mainEntityOfPage: `${SITE_URL}/hakkimda`,
      worksFor: { '@id': SITE_URL },
      alumniOf: {
        '@type': 'CollegeOrUniversity',
        name: 'Fenerbahçe Üniversitesi',
      },
      knowsAbout: [
        'Çocuk psikolojisi',
        'Ergen psikolojisi',
        'Yetişkin psikolojisi',
        'Gelişimsel değerlendirme',
        'MMPI',
        'Online terapi',
      ],
      knowsLanguage: ['tr', 'en', 'de'],
      sameAs: [
        'https://www.instagram.com/psikologasyaozcan/',
        'https://www.linkedin.com/in/asya-ozcan/',
      ],
    },
    {
      '@type': 'WebSite',
      '@id': `${SITE_URL}/#website`,
      name: 'Psikolog Asya Özcan',
      url: SITE_URL,
      inLanguage: 'tr-TR',
      publisher: { '@id': SITE_URL },
    },
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: HOME_TITLE,
    template: '%s | Psikolog Asya Özcan',
  },
  description:
    'İzmit\'te psikolog arıyorsanız: Psikolog Asya Özcan çocuk, ergen ve yetişkinlere yüz yüze ve online psikolojik destek sunar. Bireysel terapi, çocuk ve ergen psikolojisi, MMPI.',
  keywords: [
    'izmit psikolog',
    'kocaeli psikolog',
    'izmit çocuk psikoloğu',
    'izmit ergen psikoloğu',
    'online psikolog',
    'bireysel terapi',
    'gelişimsel değerlendirme',
    'MMPI testi',
  ],
  authors: [{ name: 'Psikolog Asya Özcan', url: `${SITE_URL}/hakkimda` }],
  creator: 'Psikolog Asya Özcan',
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  alternates: {
    canonical: SITE_URL,
    types: {
      'application/rss+xml': `${SITE_URL}/feed.xml`,
    },
  },
  openGraph: {
    type: 'website',
    url: SITE_URL,
    title: HOME_TITLE,
    description:
      'İzmit\'te çocuk, ergen ve yetişkin psikoloğu. Bireysel terapi, çocuk ve ergen psikolojisi, gelişimsel değerlendirme ve MMPI. Yüz yüze ve online görüşme.',
    images: [
      {
        url: OG_IMAGE,
        width: 1200,
        height: 630,
        alt: 'İzmit Psikolog Asya Özcan - Çocuk ve Yetişkin Psikoloğu',
      },
    ],
    siteName: 'Psikolog Asya Özcan',
    locale: 'tr_TR',
  },
  // No title/description here on purpose: Next fills them from each page's own
  // openGraph block. Setting them at the root made every sub-page tweet the home title.
  twitter: {
    card: 'summary_large_image',
    images: [OG_IMAGE],
  },
  other: {
    'geo.region': 'TR-41',
    'geo.placename': 'İzmit, Kocaeli',
    'geo.position': '40.7622984;29.9328223',
    ICBM: '40.7622984, 29.9328223',
  },
};

export const viewport: Viewport = {
  themeColor: '#9370DB',
  colorScheme: 'light',
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const isVercel = Boolean(process.env.VERCEL === '1' || process.env.NEXT_PUBLIC_VERCEL_ENV);

  return (
    <html lang="tr" className="scroll-smooth">
      <head>
        <meta name="format-detection" content="telephone=no" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="default" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaData) }}
        />
      </head>
      <body className={`${inter.variable} ${interTr.variable} font-sans antialiased text-text-dark bg-white m-0 p-0`}>
        {children}
        {isVercel && <SpeedInsights />}
        {isVercel && <Analytics />}
        {isVercel && <ContactClicks />}
      </body>
    </html>
  );
}
