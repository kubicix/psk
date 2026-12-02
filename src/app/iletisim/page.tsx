import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { SubPageNavbar } from '@/components/layout/SubPageNavbar';
import { PageHeader } from '@/components/layout/PageHeader';
import { Footer } from '@/components/layout/Footer';
import { ContactForm } from '@/components/ui/ContactForm';
import { ContactInfo } from '@/components/ui/ContactInfo';
import { SITE_URL, DEFAULT_OG_IMAGE } from '@/lib/constants';

const PAGE_URL = `${SITE_URL}/iletisim`;
const PAGE_TITLE = 'İletişim ve Randevu | İzmit Psikolog Asya Özcan';
const PAGE_DESCRIPTION =
  'İzmit\'te yüz yüze veya online psikolog randevusu için Psikolog Asya Özcan ile iletişime geçin. Form, e-posta ve Instagram üzerinden randevu talebi.';

export const metadata: Metadata = {
  title: { absolute: PAGE_TITLE },
  description: PAGE_DESCRIPTION,
  alternates: { canonical: PAGE_URL },
  openGraph: {
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    type: 'website',
    url: PAGE_URL,
    siteName: 'Psikolog Asya Özcan',
    locale: 'tr_TR',
    images: [{ url: DEFAULT_OG_IMAGE, width: 1200, height: 630, alt: 'Psikolog Asya Özcan' }],
  },
};

const schemas = [
  {
    '@context': 'https://schema.org',
    '@type': 'ContactPage',
    '@id': PAGE_URL,
    url: PAGE_URL,
    name: PAGE_TITLE,
    inLanguage: 'tr-TR',
    isPartOf: { '@id': `${SITE_URL}/#website` },
    about: { '@id': SITE_URL },
  },
  {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Ana Sayfa', item: SITE_URL },
      { '@type': 'ListItem', position: 2, name: 'İletişim', item: PAGE_URL },
    ],
  },
];

const STEPS = [
  {
    title: 'Talebinizi iletin',
    text: 'Formu doldurabilir, e-posta gönderebilir veya Instagram üzerinden mesaj atabilirsiniz. Kısaca başvuru nedeninizi ve yüz yüze mi online mı görüşmek istediğinizi yazmanız yeterlidir.',
  },
  {
    title: 'Uygun zamanı birlikte planlayalım',
    text: 'Talebinize en kısa sürede dönüş yapılır ve Pazartesi – Cumartesi 09:00 – 18:00 arasında size uygun bir görüşme zamanı belirlenir.',
  },
  {
    title: 'İlk görüşme',
    text: 'İlk seans tanışma ve değerlendirme görüşmesidir: başvuru nedeninizi ve beklentilerinizi konuşur, sürecin nasıl ilerleyeceğini birlikte belirleriz.',
  },
];

export default function ContactPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas) }}
      />

      <SubPageNavbar current="/iletisim" />

      <main>
        <PageHeader
          crumbs={[{ label: 'Ana Sayfa', href: '/' }, { label: 'İletişim' }]}
          title="İletişim ve Randevu"
        >
          <p>
            İzmit&apos;te yüz yüze veya Türkiye&apos;nin her yerinden online görüşme için randevu
            talebinizi iletebilirsiniz.
          </p>
        </PageHeader>

        <section className="bg-white pb-section pt-[clamp(1.5rem,4vw,3rem)]">
          <div className="shell">
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:items-start lg:gap-8">
              <ContactForm headingLevel="h2" />
              <ContactInfo headingLevel="h2" />
            </div>

            <div className="mt-14 max-w-[44rem]">
              <h2 className="mb-6 text-title font-semibold text-text-dark">
                Randevu Süreci Nasıl İşler?
              </h2>
              <ol className="m-0 list-none border-t border-line p-0">
                {STEPS.map((step, index) => (
                  <li key={step.title} className="flex items-start gap-4 border-b border-line py-5">
                    <span
                      aria-hidden="true"
                      className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary font-semibold text-accent-deep"
                    >
                      {index + 1}
                    </span>
                    <div>
                      <h3 className="mb-1 text-lg font-semibold text-text-dark">{step.title}</h3>
                      <p className="m-0 text-text-light">{step.text}</p>
                    </div>
                  </li>
                ))}
              </ol>

              <p className="mt-10 rounded-control border border-line bg-bg-light p-4 text-[0.9375rem] leading-[1.7] text-text-light">
                <strong className="text-text-dark">Acil durumlar:</strong>{' '}Bu sayfa acil destek hattı
                değildir. Kendinize veya bir başkasına zarar verme riski varsa lütfen 112 Acil Çağrı
                Merkezi&apos;ni arayın ya da en yakın acil servise başvurun.
              </p>

              <p className="mt-8 text-text-light">
                Hangi desteğin size uygun olduğundan emin değilseniz{' '}
                <Link href="/hizmetler" className="link">
                  hizmetler sayfasını
                </Link>{' '}
                inceleyebilir veya{' '}
                <Link href="/hakkimda" className="link">
                  çalışma yaklaşımım
                </Link>{' '}
                hakkında bilgi alabilirsiniz.
              </p>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
