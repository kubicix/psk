import React from 'react';

interface SectionTitleProps {
  title: string;
  subtitle: string;
  className?: string;
}

export function SectionTitle({ title, subtitle, className = '' }: SectionTitleProps) {
  return (
    <div className={`max-w-[38rem] ${className}`}>
      <h2 className="text-title font-semibold text-text-dark">{title}</h2>
      <p className="mt-3 text-lead text-text-light">{subtitle}</p>
    </div>
  );
}
