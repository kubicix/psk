import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { SubPageNavbar } from '@/components/layout/SubPageNavbar';
import { PageHeader } from '@/components/layout/PageHeader';
import { Footer } from '@/components/layout/Footer';
import { SERVICE_PAGES } from '@/lib/services';
import { SITE_URL, DEFAULT_OG_IMAGE } from '@/lib/constants';

export const metadata: Metadata = {
  title: 'Hizmetler | Psikolojik Destek ve Terapi',
  description:
    'Psikolog Asya Özcan\'ın İzmit ve online sunduğu hizmetler: bireysel terapi, çocuk ve ergen psikolojisi, online terapi, gelişimsel değerlendirme, MMPI testleri.',
  alternates: {
    canonical: `${SITE_URL}/hizmetler`,
  },
  openGraph: {
    title: 'Hizmetler | Psikolog Asya Özcan',
    description:
      'Bireysel terapi, çocuk ve ergen psikolojisi, online terapi, gelişimsel değerlendirme ve MMPI testleri.',
    type: 'website',
    url: `${SITE_URL}/hizmetler`,
    siteName: 'Psikolog Asya Özcan',
    locale: 'tr_TR',
    images: [{ url: DEFAULT_OG_IMAGE, width: 1200, height: 630, alt: 'Psikolog Asya Özcan' }],
  },
};

const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Ana Sayfa', item: SITE_URL },
    { '@type': 'ListItem', position: 2, name: 'Hizmetler', item: `${SITE_URL}/hizmetler` },
  ],
};

const itemListSchema = {
  '@context': 'https://schema.org',
  '@type': 'ItemList',
  name: 'Psikolojik Destek Hizmetleri',
  itemListElement: SERVICE_PAGES.map((service, index) => ({
    '@type': 'ListItem',
    position: index + 1,
    name: service.title,
    url: `${SITE_URL}/hizmetler/${service.slug}`,
  })),
};

export default function ServicesIndexPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify([breadcrumbSchema, itemListSchema]) }}
      />

      <SubPageNavbar current="/hizmetler" />

      <main>
        <PageHeader
          crumbs={[{ label: 'Ana Sayfa', href: '/' }, { label: 'Hizmetler' }]}
          title="Psikolojik Destek Hizmetleri"
        >
          <p>
            Türkiye&apos;nin her yerinden online veya İzmit&apos;te yüz yüze olarak;
            çocuk, genç ve yetişkin ruh sağlığı alanında sunduğum hizmetler.
          </p>
        </PageHeader>

        <section className="bg-white py-section">
          <div className="shell">
            <div className="max-w-[52rem] border-t border-line">
              {SERVICE_PAGES.map((service) => (
                <article
                  key={service.slug}
                  className="grid gap-x-8 gap-y-1 border-b border-line py-5 sm:grid-cols-[minmax(0,17rem)_minmax(0,1fr)] sm:py-6"
                >
                  <h2 className="text-xl font-semibold text-text-dark">
                    <Link
                      href={`/hizmetler/${service.slug}`}
                      className="flex min-h-11 items-center text-inherit no-underline hover:text-accent-deep hover:underline sm:items-start"
                    >
                      {service.title}
                    </Link>
                  </h2>
                  <div>
                    <p className="m-0 text-text-light">{service.shortDescription}</p>
                    <Link
                      href={`/hizmetler/${service.slug}`}
                      className="link mt-1 inline-flex min-h-11 items-center text-[0.9375rem]"
                    >
                      Detaylı Bilgi
                    </Link>
                  </div>
                </article>
              ))}
            </div>

            <div className="mt-12 max-w-[52rem]">
              <p className="mb-5 text-text-light">
                Hangi hizmetin size uygun olduğundan emin değil misiniz? Birlikte değerlendirelim.
              </p>
              <Link href="/iletisim" className="btn btn-primary w-full sm:w-auto">
                İletişime Geç
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
