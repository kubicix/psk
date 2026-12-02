import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCheck } from '@fortawesome/free-solid-svg-icons';
import { SubPageNavbar } from '@/components/layout/SubPageNavbar';
import { PageHeader } from '@/components/layout/PageHeader';
import { CtaPanel } from '@/components/ui/CtaPanel';
import { Footer } from '@/components/layout/Footer';
import { getAllPosts } from '@/lib/blog';
import { SITE_URL, DEFAULT_OG_IMAGE } from '@/lib/constants';

const PAGE_URL = `${SITE_URL}/hakkimda`;
const PAGE_TITLE = 'Psikolog Asya Özcan Kimdir? | İzmit Psikolog';
const PAGE_DESCRIPTION =
  'Psikolog Asya Özcan: Fenerbahçe Üniversitesi Psikoloji onur mezunu, MMPI ve Objektif Çocuk Testleri uygulayıcısı. İzmit\'te yüz yüze ve online görüşme.';

export const metadata: Metadata = {
  title: { absolute: PAGE_TITLE },
  description: PAGE_DESCRIPTION,
  alternates: { canonical: PAGE_URL },
  openGraph: {
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    type: 'profile',
    url: PAGE_URL,
    siteName: 'Psikolog Asya Özcan',
    locale: 'tr_TR',
    images: [{ url: DEFAULT_OG_IMAGE, width: 1200, height: 630, alt: 'Psikolog Asya Özcan' }],
  },
};

const schemas = [
  {
    '@context': 'https://schema.org',
    '@type': 'ProfilePage',
    '@id': PAGE_URL,
    url: PAGE_URL,
    name: PAGE_TITLE,
    inLanguage: 'tr-TR',
    isPartOf: { '@id': `${SITE_URL}/#website` },
    mainEntity: { '@id': `${SITE_URL}/#person` },
  },
  {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Ana Sayfa', item: SITE_URL },
      { '@type': 'ListItem', position: 2, name: 'Hakkımda', item: PAGE_URL },
    ],
  },
];

const CREDENTIALS = [
  'Fenerbahçe Üniversitesi Psikoloji Bölümü — "Onur" derecesi ile mezuniyet',
  'Sertifikalı MMPI (Minnesota Çok Yönlü Kişilik Envanteri) uygulayıcısı',
  'Sertifikalı Objektif Çocuk Testleri uygulayıcısı',
  'Özel eğitim alanında, gelişimsel farklılıkları olan çocuklarla çalışma deneyimi',
  'Görüşme dilleri: Türkçe, İngilizce ve Almanca',
];

const WORK_AREAS = [
  {
    heading: 'Çocuk ve Ergenler',
    text: 'Okula uyum, ebeveynden ayrılmakta zorlanma, davranış sorunları, sınav dönemi stresi, çekingenlik ve ergenlik dönemindeki kimlik arayışı.',
    links: [{ href: '/hizmetler/cocuk-ergen-psikolojisi', label: 'Çocuk ve ergen psikolojisi' }],
  },
  {
    heading: 'Yetişkinler',
    text: 'Yoğun stres ve kaygı, uzun süren mutsuzluk hâli, iş stresi, ilişki sorunları ve yaşam geçişlerinde birebir psikolojik destek.',
    links: [
      { href: '/hizmetler/bireysel-terapi', label: 'Bireysel terapi' },
      { href: '/hizmetler/online-terapi', label: 'Online terapi' },
    ],
  },
  {
    heading: 'Gelişimsel Değerlendirme ve Aile Desteği',
    text: 'Gelişimi yaşıtlarından farklı ilerleyen çocuklar için değerlendirme, sosyal beceri çalışmaları ve aile görüşmeleri.',
    links: [{ href: '/hizmetler/gelisimsel-degerlendirme', label: 'Gelişimsel değerlendirme' }],
  },
  {
    heading: 'Psikolojik Değerlendirme',
    text: 'MMPI kişilik değerlendirmesi ve yaşa uygun objektif çocuk testleri; puanlama, raporlama ve geri bildirim görüşmesi.',
    links: [{ href: '/hizmetler/mmpi-testi', label: 'MMPI ve objektif testler' }],
  },
];

const h2Class = 'mb-4 text-heading font-semibold text-text-dark';
const pClass = 'leading-[1.75] text-text-light';

export default function AboutPage() {
  const latestPosts = getAllPosts().slice(0, 3);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas) }}
      />

      <SubPageNavbar current="/hakkimda" />

      <main>
        <PageHeader
          narrow
          crumbs={[{ label: 'Ana Sayfa', href: '/' }, { label: 'Hakkımda' }]}
          title="Psikolog Asya Özcan Hakkında"
          media={
            <Image
              src="/images/asyaozcanpp.webp"
              alt="Psikolog Asya Özcan"
              width={180}
              height={180}
              priority
              sizes="(min-width: 640px) 160px, 112px"
              className="h-28 w-28 shrink-0 rounded-panel border-4 border-white object-cover object-[center_20%] sm:h-40 sm:w-40"
            />
          }
        >
          <p>
            İzmit (Kocaeli) merkezli psikoloğum. Çocuk, ergen ve yetişkinlerle yüz yüze ve
            online görüşmeler yapıyor; gelişimsel destek ve psikolojik değerlendirme
            alanlarında çalışıyorum.
          </p>
        </PageHeader>

        <article className="bg-white py-section">
          <div className="shell">
            <div className="mx-auto max-w-[44rem]">
              <section className="mb-12">
                <h2 className={h2Class}>Eğitim ve Sertifikalar</h2>
                <ul className="m-0 list-none space-y-3 p-0">
                  {CREDENTIALS.map((item) => (
                    <li key={item} className={`flex items-start gap-3 ${pClass}`}>
                      <FontAwesomeIcon icon={faCheck} className="mt-1.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                      {item}
                    </li>
                  ))}
                </ul>
              </section>

              <section className="mb-12">
                <h2 className={h2Class}>Çalışma Alanlarım</h2>
                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                  {WORK_AREAS.map((area) => (
                    <div key={area.heading} className="rounded-panel border border-line p-5">
                      <h3 className="mb-2 text-lg font-semibold text-text-dark">{area.heading}</h3>
                      <p className="m-0 text-[0.9375rem] leading-[1.7] text-text-light">{area.text}</p>
                      <ul className="m-0 mt-1 list-none p-0">
                        {area.links.map((link) => (
                          <li key={link.href}>
                            <Link href={link.href} className="link inline-flex min-h-11 items-center text-[0.9375rem]">
                              {link.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </section>

              <section className="mb-12">
                <h2 className={h2Class}>Çalışma Yaklaşımım</h2>
                <p className={`mb-4 ${pClass}`}>
                  Her danışanın hikâyesi farklıdır. Bu nedenle hazır bir program yerine, ilk
                  görüşmede başvuru nedenini ve hedefleri birlikte netleştirip kişiye özel bir yol
                  haritası oluşturuyorum. Gerekli görüldüğünde MMPI ve objektif çocuk testleri gibi
                  değerlendirme araçlarıyla süreci daha sağlam bir zemine oturtuyorum.
                </p>
                <p className={`mb-4 ${pClass}`}>
                  Çocuklarla çalışırken aileyi sürecin aktif ortağı olarak görüyorum: düzenli ebeveyn
                  görüşmeleri yapıyor, evde uygulanabilecek somut öneriler paylaşıyorum. İhtiyaç
                  hâlinde çocuk psikiyatristi, konuşma terapisti, ergoterapist ve öğretmenlerle iş
                  birliği içinde ilerliyorum.
                </p>
                <p className={`m-0 ${pClass}`}>
                  Tanı koymak ve ilaç düzenlemek hekimlerin yetki alanındadır. Böyle bir ihtiyaç
                  gördüğümde danışanlarımı bir psikiyatri hekimine yönlendiriyor ve süreci iş birliği
                  içinde sürdürüyorum.
                </p>
              </section>

              <section className="mb-12">
                <h2 className={h2Class}>Görüşme Biçimi ve Çalışma Saatleri</h2>
                <p className={`mb-4 ${pClass}`}>
                  Görüşmeler güvenli video bağlantısıyla{' '}
                  <Link href="/hizmetler/online-terapi" className="link">online</Link>{' '}olarak,
                  talep hâlinde İzmit&apos;te yüz yüze yapılır. Kocaeli dışında ve yurt dışında yaşayan danışanlarla online çalışıyorum;
                  görüşmeler Türkçe, İngilizce veya Almanca yürütülebilir.
                </p>
                <p className={`m-0 ${pClass}`}>
                  Çalışma saatleri Pazartesi – Cumartesi, 09:00 – 18:00 arasıdır. Randevu talebi için{' '}
                  <Link href="/iletisim" className="link">iletişim sayfasını</Link>{' '}
                  kullanabilirsiniz.
                </p>
              </section>

              <section className="mb-12">
                <h2 className={h2Class}>Etik ve Gizlilik</h2>
                <p className={`m-0 ${pClass}`}>
                  Tüm görüşmeler, psikologların bağlı olduğu etik ilkeler çerçevesinde gizlilik
                  esasıyla yürütülür. Bilgileriniz onayınız olmadan üçüncü kişilerle paylaşılmaz;
                  yalnızca yasal zorunluluk gerektiren istisnai durumlar bunun dışındadır. Online
                  görüşmeler kayıt altına alınmaz.
                </p>
              </section>

              <CtaPanel title="Tanışma Görüşmesi Planlayalım" className="mb-12">
                İlk görüşme tanışma ve değerlendirme seansıdır. Sorularınız için iletişime
                geçmekten çekinmeyin.
              </CtaPanel>

              {latestPosts.length > 0 && (
                <section>
                  <h2 className={h2Class}>Son Blog Yazılarım</h2>
                  <ul className="m-0 list-none border-t border-line p-0">
                    {latestPosts.map((post) => (
                      <li key={post.slug} className="border-b border-line">
                        <Link
                          href={`/blog/${post.slug}`}
                          className="flex min-h-12 items-center py-2.5 font-semibold text-accent-deep no-underline underline-offset-4 hover:text-accent-deeper hover:underline"
                        >
                          {post.title}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </section>
              )}
            </div>
          </div>
        </article>
      </main>

      <Footer />
    </>
  );
}
