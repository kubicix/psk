import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faInstagram } from '@fortawesome/free-brands-svg-icons';

export function FloatingInstagram() {
  return (
    <a
      href="https://www.instagram.com/psikologasyaozcan/"
      target="_blank"
      rel="noopener noreferrer"
      className="ig-float group fixed bottom-[max(1rem,env(safe-area-inset-bottom))] right-4 z-40 flex h-[3.25rem] w-[3.25rem] items-center justify-center rounded-full text-white shadow-float sm:bottom-6 sm:right-6"
      aria-label="Instagram DM'den Ulaş"
    >
      <span className="pointer-events-none invisible absolute right-full mr-3 whitespace-nowrap rounded-control bg-text-dark px-3 py-2 text-sm font-medium text-white opacity-0 transition-opacity duration-150 group-hover:visible group-hover:opacity-100 group-focus-visible:visible group-focus-visible:opacity-100 max-md:hidden">
        Instagram DM&apos;den Ulaş
      </span>
      <FontAwesomeIcon icon={faInstagram} className="h-6 w-6" aria-hidden="true" />
    </a>
  );
}
