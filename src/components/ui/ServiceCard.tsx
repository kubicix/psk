import React from 'react';
import Link from 'next/link';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { Service } from '@/types';

interface ServiceCardProps {
  service: Service;
}

// One row of the services list: name on the left, what it covers on the right.
export function ServiceCard({ service }: ServiceCardProps) {
  return (
    <div className="grid gap-x-8 gap-y-1 border-b border-line py-5 sm:grid-cols-[minmax(0,15rem)_minmax(0,1fr)] sm:py-6">
      <h3 className="text-lg font-semibold text-text-dark">
        <Link
          href={service.href}
          className="flex min-h-11 items-center gap-3 text-inherit no-underline hover:text-accent-deep hover:underline sm:min-h-0 sm:items-start"
        >
          <FontAwesomeIcon
            icon={service.icon}
            className="h-5 w-5 shrink-0 text-accent sm:mt-1"
            aria-hidden="true"
          />
          {service.title}
        </Link>
      </h3>
      <div>
        <p className="m-0 text-text-light">{service.description}</p>
        <Link
          href={service.href}
          aria-label={`${service.title} hizmeti hakkında detaylı bilgi`}
          className="link mt-1 inline-flex min-h-11 items-center text-[0.9375rem]"
        >
          Detaylı Bilgi
        </Link>
      </div>
    </div>
  );
}
