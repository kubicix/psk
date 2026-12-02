import React from 'react';
import Link from 'next/link';

interface CtaPanelProps {
  title: string;
  children: React.ReactNode;
  className?: string;
}

// The "get in touch" block that closes service, about and blog pages.
export function CtaPanel({ title, children, className = '' }: CtaPanelProps) {
  return (
    <div className={`rounded-panel bg-primary p-6 sm:p-8 ${className}`}>
      <h2 className="text-heading font-semibold text-text-dark">{title}</h2>
      <p className="mb-5 mt-2 max-w-[34rem] text-text-light">{children}</p>
      <Link href="/iletisim" className="btn btn-primary w-full sm:w-auto">
        İletişime Geç
      </Link>
    </div>
  );
}
