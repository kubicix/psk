import React from 'react';
import Link from 'next/link';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { SOCIAL_LINKS } from '@/lib/constants';
import { SERVICE_PAGES } from '@/lib/services';

const footerLink =
  'flex min-h-11 items-center py-1.5 text-[0.9375rem] leading-snug text-white/85 underline-offset-4 hover:text-white hover:underline lg:min-h-8';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-text-dark py-12 text-white [&_:focus-visible]:outline-white">
      <div className="shell">
        <div className="mb-10 grid grid-cols-1 gap-x-10 gap-y-8 md:grid-cols-3">
          <div>
            <h3 className="mb-3 text-base font-semibold text-white">Psikolog Asya Özcan</h3>
            <p className="m-0 max-w-[26rem] text-[0.9375rem] leading-[1.7] text-white/85">
              İzmit / Kocaeli merkezli psikolog. Çocuk, genç ve yetişkin ruh sağlığı
              alanında yüz yüze ve online psikolojik destek.
            </p>
            <address className="m-0 mt-3 text-[0.9375rem] not-italic text-white/85">
              İzmit, Kocaeli · Pazartesi - Cumartesi 09:00 - 18:00
            </address>
          </div>

          <nav aria-label="Hizmetler">
            <h3 className="mb-1 text-base font-semibold text-white md:mb-3">Hizmetler</h3>
            <ul className="m-0 list-none p-0">
              {SERVICE_PAGES.map((service) => (
                <li key={service.slug}>
                  <Link href={`/hizmetler/${service.slug}`} className={footerLink}>
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Site haritası">
            <h3 className="mb-1 text-base font-semibold text-white md:mb-3">Keşfet</h3>
            <ul className="m-0 list-none p-0">
              <li>
                <Link href="/" className={footerLink}>
                  Ana Sayfa
                </Link>
              </li>
              <li>
                <Link href="/hakkimda" className={footerLink}>
                  Hakkımda
                </Link>
              </li>
              <li>
                <Link href="/hizmetler" className={footerLink}>
                  Tüm Hizmetler
                </Link>
              </li>
              <li>
                <Link href="/blog" className={footerLink}>
                  Blog
                </Link>
              </li>
              <li>
                <Link href="/iletisim" className={footerLink}>
                  İletişim & Randevu
                </Link>
              </li>
            </ul>
          </nav>
        </div>

        <div className="border-t border-white/15 pt-8">
          <div className="mb-6 flex gap-2">
            {SOCIAL_LINKS.map((link, index) => (
              <a
                key={index}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 w-11 items-center justify-center rounded-control border border-white/25 text-white transition-colors duration-150 hover:bg-white/10"
                aria-label={link.label}
              >
                <FontAwesomeIcon icon={link.icon} className="h-5 w-5" aria-hidden="true" />
              </a>
            ))}
          </div>
          <p className="mb-4 max-w-[40rem] text-[0.8125rem] leading-[1.6] text-white/75">
            Bu web sitesindeki içerikler bilgilendirme amaçlıdır; tıbbi tanı veya tedavi
            önerisi yerine geçmez. Acil durumlarda 112 Acil Çağrı Merkezi&apos;ni arayınız.
          </p>
          <p className="m-0 text-sm text-white/85">
            &copy; {currentYear} Psikolog Asya Özcan. Tüm hakları saklıdır.
          </p>
        </div>
      </div>
    </footer>
  );
}
