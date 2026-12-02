import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { SubPageNavbar } from '@/components/layout/SubPageNavbar';
import { Footer } from '@/components/layout/Footer';

export const metadata: Metadata = {
  title: 'Sayfa Bulunamadı',
};

export default function NotFound() {
  return (
    <>
      <SubPageNavbar />

      <main className="bg-bg-light pb-section pt-[calc(var(--spacing-header)+clamp(2.5rem,8vw,6rem))]">
        <div className="shell">
          <p className="m-0 text-sm font-semibold text-accent-deep">404</p>
          <h1 className="mt-2 text-page font-semibold text-text-dark">Sayfa Bulunamadı</h1>
          <p className="mt-4 max-w-[34rem] text-lead text-text-light">
            Aradığınız sayfa taşınmış veya kaldırılmış olabilir.
          </p>
          {/* Keeps the heading order unbroken before the footer's h3 column titles */}
          <h2 className="sr-only">Sayfalar</h2>
          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <Link href="/" className="btn btn-primary">
              Ana Sayfa
            </Link>
            <Link href="/hizmetler" className="btn btn-secondary">
              Hizmetler
            </Link>
            <Link href="/blog" className="btn btn-secondary">
              Blog
            </Link>
            <Link href="/iletisim" className="btn btn-secondary">
              İletişim
            </Link>
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
}
