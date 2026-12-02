import React from 'react';
import Link from 'next/link';

interface Crumb {
  label: string;
  href?: string;
}

interface PageHeaderProps {
  crumbs: Crumb[];
  title: string;
  /** Intro text under the title. */
  children?: React.ReactNode;
  /** Optional image shown beside the title block. */
  media?: React.ReactNode;
  /** Reading-width column, for pages whose body is a single text column. */
  narrow?: boolean;
}

// Shared top band of every sub-page: breadcrumb, H1, intro.
export function PageHeader({ crumbs, title, children, media, narrow = false }: PageHeaderProps) {
  return (
    <section className="border-b border-line bg-bg-light pb-[clamp(2rem,5vw,3.5rem)] pt-[calc(var(--spacing-header)+clamp(1rem,3vw,2.5rem))]">
      <div className="shell">
        <div className={narrow ? 'mx-auto max-w-[44rem]' : ''}>
          <nav aria-label="Sayfa konumu" className="mb-3 flex flex-wrap items-center text-sm text-text-light">
            {crumbs.map((crumb, i) => (
              <React.Fragment key={crumb.label}>
                {i > 0 && <span className="mx-2">/</span>}
                {crumb.href ? (
                  <Link
                    href={crumb.href}
                    className="inline-flex min-h-11 items-center text-accent-deep underline underline-offset-4 hover:text-accent-deeper"
                  >
                    {crumb.label}
                  </Link>
                ) : (
                  <span>{crumb.label}</span>
                )}
              </React.Fragment>
            ))}
          </nav>
          <div className="flex flex-col gap-x-8 gap-y-5 sm:flex-row sm:items-center">
            {media}
            <div className="max-w-[44rem]">
              <h1 className="text-page font-semibold text-text-dark">{title}</h1>
              {children && <div className="mt-4 space-y-4 text-lead text-text-light">{children}</div>}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
