import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { MenuIcon } from '@/components/ui/MenuIcon';

const LINKS = [
  { href: '/hakkimda', label: 'Hakkımda' },
  { href: '/hizmetler', label: 'Hizmetler' },
  { href: '/blog', label: 'Blog' },
];

interface SubPageNavbarProps {
  /** Path of the section the current page belongs to, e.g. "/hizmetler". */
  current?: string;
}

export function SubPageNavbar({ current }: SubPageNavbarProps) {
  const linkClass = (href: string) =>
    `flex min-h-11 items-center rounded-control px-3 font-medium no-underline transition-colors duration-150 ${
      current === href
        ? 'bg-primary text-accent-deep'
        : 'text-text-dark hover:bg-bg-light hover:text-accent-deep'
    }`;

  return (
    <nav
      aria-label="Site navigasyonu"
      className="fixed inset-x-0 top-0 z-50 border-b border-line bg-white"
    >
      <div className="shell flex min-h-header items-center justify-between gap-3">
        <Link href="/" className="flex min-h-11 items-center gap-2.5 no-underline">
          <Image
            src="/images/logo.webp"
            alt="Psikolog Asya Özcan Logo"
            width={40}
            height={40}
            className="h-10 w-10 object-contain"
          />
          <span className="text-[1.0625rem] font-semibold text-text-dark sm:text-xl">
            Psikolog Asya Özcan
          </span>
        </Link>

        {/* Wide screens: links in the bar */}
        <div className="hidden items-center gap-1 text-[0.9375rem] md:flex">
          {LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              aria-current={current === link.href ? 'page' : undefined}
              className={linkClass(link.href)}
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/iletisim"
            aria-current={current === '/iletisim' ? 'page' : undefined}
            className="btn btn-secondary btn-sm ml-2"
          >
            Randevu Al
          </Link>
        </div>

        {/* Narrow screens: the same links in a disclosure, no JavaScript needed */}
        <details className="group md:hidden">
          <summary
            aria-label="Menüyü Aç/Kapat"
            className="grid h-11 w-11 cursor-pointer list-none place-items-center rounded-control text-accent-deep hover:bg-bg-light group-open:bg-primary"
          >
            <MenuIcon />
          </summary>
          <div className="absolute inset-x-0 top-full border-b border-line bg-white shadow-float">
            <div className="shell flex flex-col py-2">
              {LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={current === link.href ? 'page' : undefined}
                  className={linkClass(link.href)}
                >
                  {link.label}
                </Link>
              ))}
              <Link
                href="/iletisim"
                aria-current={current === '/iletisim' ? 'page' : undefined}
                className="btn btn-secondary btn-sm my-2"
              >
                Randevu Al
              </Link>
            </div>
          </div>
        </details>
      </div>
    </nav>
  );
}
