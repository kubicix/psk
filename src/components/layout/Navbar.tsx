'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { NAV_LINKS } from '@/lib/constants';
import { useActiveSection } from '@/hooks/useActiveSection';
import { MenuIcon } from '@/components/ui/MenuIcon';

const SECTION_IDS = ['home', 'about', 'services', 'blog', 'faq', 'contact'];

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const activeSection = useActiveSection(SECTION_IDS);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    setIsOpen(false);

    // If it's a page link (not a hash), let the browser navigate normally
    if (!href.startsWith('#')) {
      return;
    }

    e.preventDefault();
    const targetId = href.replace('#', '');
    const targetElement = document.getElementById(targetId);

    if (targetElement) {
      targetElement.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      });
    }
  };

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-line bg-white">
      <nav
        aria-label="Ana Gezinti"
        className="shell flex min-h-header flex-wrap items-center justify-between"
      >
        {/* Brand */}
        <a
          href="#home"
          onClick={(e) => handleLinkClick(e, '#home')}
          className="flex min-h-11 items-center gap-2.5 no-underline"
          aria-label="Psikolog Asya Özcan - Ana Sayfa"
        >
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
        </a>

        {/* Toggler */}
        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          className="grid h-11 w-11 place-items-center rounded-control text-accent-deep hover:bg-bg-light lg:hidden"
          aria-label="Menüyü Aç/Kapat"
          aria-expanded={isOpen}
          aria-controls="main-nav-links"
        >
          <MenuIcon />
        </button>

        {/* Nav Links */}
        <div
          id="main-nav-links"
          className={`w-full border-t border-line py-2 lg:block lg:w-auto lg:border-0 lg:py-0 ${
            isOpen ? 'block' : 'hidden'
          }`}
        >
          <ul className="m-0 flex list-none flex-col p-0 lg:flex-row lg:gap-1">
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.href.replace('#', '');
              return (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(e) => handleLinkClick(e, link.href)}
                    aria-current={isActive ? 'true' : undefined}
                    className={`flex min-h-11 items-center rounded-control px-3 font-medium no-underline transition-colors duration-150 ${
                      isActive
                        ? 'bg-primary text-accent-deep'
                        : 'text-text-dark hover:bg-bg-light hover:text-accent-deep'
                    }`}
                  >
                    {link.label}
                  </a>
                </li>
              );
            })}
          </ul>
        </div>
      </nav>
    </header>
  );
}
