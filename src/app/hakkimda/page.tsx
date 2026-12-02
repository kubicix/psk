import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faArrowRight, faCheck } from '@fortawesome/free-solid-svg-icons';
import { SubPageNavbar } from '@/components/layout/SubPageNavbar';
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

const linkClass = 'text-accent font-medium no-underline hover:underline';

export default function AboutPage() {
  const latestPosts = getAllPosts().slice(0, 3);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas) }}
      />

      <SubPageNavbar />

      <section className="pt-[120px] pb-14 bg-gradient-to-br from-primary to-bg-light">
        <div className="container mx-auto px-4">
          <div className="max-w-[820px] mx-auto">
            <nav aria-label="Sayfa konumu" className="text-sm text-text-light mb-4">
              <Link href="/" className="text-accent no-underline hover:underline">Ana Sayfa</Link>
              <span className="mx-2">/</span>
              <span>Hakkımda</span>
            </nav>
            <div className="flex items-center gap-8 max-[767px]:flex-col max-[767px]:text-center">
              <Image
                src="/images/asyaozcanpp.webp"
                alt="Psikolog Asya Özcan"
                width={180}
                height={180}
                priority
                sizes="180px"
                className="w-[180px] h-[180px] rounded-full object-cover object-[center_20%] border-8 border-white shadow-[0_10px_30px_rgba(0,0,0,0.1)] shrink-0"
              />
              <div>
                <h1 className="text-[2.6rem] font-bold text-text-dark mb-4 leading-[1.25] max-[767px]:text-[1.9rem] max-[480px]:text-[1.6rem]">
                  Psikolog Asya Özcan Hakkında
                </h1>
                <p className="text-text-light text-[1.05rem] leading-[1.8] m-0">
                  İzmit (Kocaeli) merkezli psikoloğum. Çocuk, ergen ve yetişkinlerle yüz yüze ve
                  online görüşmeler yapıyor; gelişimsel destek ve psikolojik değerlendirme
                  alanlarında çalışıyorum.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <article className="py-16 bg-white max-[767px]:py-10">
        <div className="container mx-auto px-4">
          <div className="max-w-[820px] mx-auto">
            <section className="mb-12">
              <h2 className="text-[1.6rem] font-bold text-text-dark mb-4 max-[767px]:text-[1.35rem]">
                Eğitim ve Sertifikalar
              </h2>
              <ul className="list-none m-0 p-0 space-y-3">
                {CREDENTIALS.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-text-light leading-[1.7]">
                    <FontAwesomeIcon icon={faCheck} className="h-4 w-4 text-accent mt-1 shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </section>

            <section className="mb-12">
              <h2 className="text-[1.6rem] font-bold text-text-dark mb-6 max-[767px]:text-[1.35rem]">
                Çalışma Alanlarım
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {WORK_AREAS.map((area) => (
                  <div
                    key={area.heading}
                    className="bg-bg-light rounded-[16px] p-6 border border-[rgba(230,230,250,0.7)]"
                  >
                    <h3 className="text-lg font-semibold text-text-dark mb-2">{area.heading}</h3>
                    <p className="text-text-light text-[0.95rem] leading-[1.7] mb-3">{area.text}</p>
                    <ul className="list-none m-0 p-0 space-y-1.5">
                      {area.links.map((link) => (
                        <li key={link.href}>
                          <Link href={link.href} className={`inline-flex items-center gap-2 text-sm ${linkClass}`}>
                            <FontAwesomeIcon icon={faArrowRight} className="h-3 w-3" />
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
              <h2 className="text-[1.6rem] font-bold text-text-dark mb-4 max-[767px]:text-[1.35rem]">
                Çalışma Yaklaşımım
              </h2>
              <p className="text-text-light leading-[1.8] mb-4">
                Her danışanın hikâyesi farklıdır. Bu nedenle hazır bir program yerine, ilk
                görüşmede başvuru nedenini ve hedefleri birlikte netleştirip kişiye özel bir yol
                haritası oluşturuyorum. Gerekli görüldüğünde MMPI ve objektif çocuk testleri gibi
                değerlendirme araçlarıyla süreci daha sağlam bir zemine oturtuyorum.
              </p>
              <p className="text-text-light leading-[1.8] mb-4">
                Çocuklarla çalışırken aileyi sürecin aktif ortağı olarak görüyorum: düzenli ebeveyn
                görüşmeleri yapıyor, evde uygulanabilecek somut öneriler paylaşıyorum. İhtiyaç
                hâlinde çocuk psikiyatristi, konuşma terapisti, ergoterapist ve öğretmenlerle iş
                birliği içinde ilerliyorum.
              </p>
              <p className="text-text-light leading-[1.8] m-0">
                Tanı koymak ve ilaç düzenlemek hekimlerin yetki alanındadır. Böyle bir ihtiyaç
                gördüğümde danışanlarımı bir psikiyatri hekimine yönlendiriyor ve süreci iş birliği
                içinde sürdürüyorum.
              </p>
            </section>

            <section className="mb-12">
              <h2 className="text-[1.6rem] font-bold text-text-dark mb-4 max-[767px]:text-[1.35rem]">
                Görüşme Biçimi ve Çalışma Saatleri
              </h2>
              <p className="text-text-light leading-[1.8] mb-4">
                Görüşmeler güvenli video bağlantısıyla{' '}
                <Link href="/hizmetler/online-terapi" className={linkClass}>online</Link> olarak,
                talep hâlinde İzmit&apos;te yüz yüze yapılır. Kocaeli dışında ve yurt dışında yaşayan danışanlarla online çalışıyorum;
                görüşmeler Türkçe, İngilizce veya Almanca yürütülebilir.
              </p>
              <p className="text-text-light leading-[1.8] m-0">
                Çalışma saatleri Pazartesi – Cumartesi, 09:00 – 18:00 arasıdır. Randevu talebi için{' '}
                <Link href="/iletisim" className={linkClass}>iletişim sayfasını</Link>{' '}
                kullanabilirsiniz.
              </p>
            </section>

            <section className="mb-12">
              <h2 className="text-[1.6rem] font-bold text-text-dark mb-4 max-[767px]:text-[1.35rem]">
                Etik ve Gizlilik
              </h2>
              <p className="text-text-light leading-[1.8] m-0">
                Tüm görüşmeler, psikologların bağlı olduğu etik ilkeler çerçevesinde gizlilik
                esasıyla yürütülür. Bilgileriniz onayınız olmadan üçüncü kişilerle paylaşılmaz;
                yalnızca yasal zorunluluk gerektiren istisnai durumlar bunun dışındadır. Online
                görüşmeler kayıt altına alınmaz.
              </p>
            </section>

            <div className="p-8 bg-gradient-to-br from-primary to-bg-light rounded-[20px] text-center border border-[rgba(230,230,250,0.5)] max-[575px]:p-5 mb-12">
              <h2 className="text-xl font-bold text-text-dark mb-3">Tanışma Görüşmesi Planlayalım</h2>
              <p className="text-text-light text-sm mb-5 max-w-[440px] mx-auto">
                İlk görüşme tanışma ve değerlendirme seansıdır. Sorularınız için iletişime
                geçmekten çekinmeyin.
              </p>
              <Link
                href="/iletisim"
                className="inline-block bg-accent hover:bg-opacity-95 text-white font-semibold py-3.5 px-[35px] rounded-[30px] transition-all duration-300 shadow-[0_4px_15px_rgba(147,112,219,0.3)] hover:-translate-y-[3px] hover:shadow-[0_8px_25px_rgba(147,112,219,0.5)] no-underline text-sm"
              >
                İletişime Geç
              </Link>
            </div>

            {latestPosts.length > 0 && (
              <section>
                <h2 className="text-[1.35rem] font-bold text-text-dark mb-5">Son Blog Yazılarım</h2>
                <ul className="list-none m-0 p-0 space-y-3">
                  {latestPosts.map((post) => (
                    <li key={post.slug}>
                      <Link href={`/blog/${post.slug}`} className={`inline-flex items-center gap-2 ${linkClass}`}>
                        <FontAwesomeIcon icon={faArrowRight} className="h-3 w-3" />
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

      <Footer />
    </>
  );
}
