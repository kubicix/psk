import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { SubPageNavbar } from '@/components/layout/SubPageNavbar';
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

      <SubPageNavbar />

      <section className="pt-[120px] pb-14 bg-gradient-to-br from-primary to-bg-light">
        <div className="container mx-auto px-4 text-center">
          <nav aria-label="Sayfa konumu" className="text-sm text-text-light mb-4">
            <Link href="/" className="text-accent no-underline hover:underline">Ana Sayfa</Link>
            <span className="mx-2">/</span>
            <span>İletişim</span>
          </nav>
          <h1 className="text-[3rem] font-bold text-text-dark mb-4 max-[767px]:text-[2rem] max-[480px]:text-[1.7rem]">
            İletişim ve Randevu
          </h1>
          <p className="text-text-light text-lg max-w-[680px] mx-auto max-[767px]:text-base">
            İzmit&apos;te yüz yüze veya Türkiye&apos;nin her yerinden online görüşme için randevu
            talebinizi iletebilirsiniz.
          </p>
        </div>
      </section>

      <section className="py-16 bg-white max-[767px]:py-10">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <ContactForm />
            <ContactInfo />
          </div>

          <div className="max-w-[820px] mx-auto mt-16">
            <h2 className="text-[1.6rem] font-bold text-text-dark mb-6 max-[767px]:text-[1.35rem]">
              Randevu Süreci Nasıl İşler?
            </h2>
            <ol className="list-none m-0 p-0 space-y-4">
              {STEPS.map((step, index) => (
                <li
                  key={step.title}
                  className="flex items-start gap-4 bg-bg-light rounded-[16px] p-5 border border-[rgba(230,230,250,0.7)]"
                >
                  <span
                    aria-hidden="true"
                    className="flex items-center justify-center w-9 h-9 rounded-full bg-accent text-white font-semibold shrink-0"
                  >
                    {index + 1}
                  </span>
                  <div>
                    <h3 className="text-base font-semibold text-text-dark mb-1">{step.title}</h3>
                    <p className="text-text-light leading-[1.7] m-0">{step.text}</p>
                  </div>
                </li>
              ))}
            </ol>

            <p className="mt-10 p-4 bg-bg-light rounded-[12px] text-text-light text-sm leading-[1.7] border border-[rgba(230,230,250,0.7)]">
              <strong className="text-text-dark">Acil durumlar:</strong> Bu sayfa acil destek hattı
              değildir. Kendinize veya bir başkasına zarar verme riski varsa lütfen 112 Acil Çağrı
              Merkezi&apos;ni arayın ya da en yakın acil servise başvurun.
            </p>

            <p className="mt-8 text-text-light leading-[1.8]">
              Hangi desteğin size uygun olduğundan emin değilseniz{' '}
              <Link href="/hizmetler" className="text-accent font-medium no-underline hover:underline">
                hizmetler sayfasını
              </Link>{' '}
              inceleyebilir veya{' '}
              <Link href="/hakkimda" className="text-accent font-medium no-underline hover:underline">
                çalışma yaklaşımım
              </Link>{' '}
              hakkında bilgi alabilirsiniz.
            </p>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
