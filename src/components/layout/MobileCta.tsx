import React from 'react';
import Link from 'next/link';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faInstagram } from '@fortawesome/free-brands-svg-icons';

// Phones only: keeps the ways to get in touch in reach while reading; the first contact link
// of a blog post is otherwise about eight screens down. Render it as the last child of <main>:
// it sticks to the bottom edge of the screen and comes to rest above the footer.
export function MobileCta() {
  return (
    <div className="sticky bottom-0 z-40 flex gap-2.5 border-t border-line bg-white px-[clamp(1.125rem,4vw,2.5rem)] pb-[max(0.625rem,env(safe-area-inset-bottom))] pt-2.5 md:hidden">
      <Link href="/iletisim" className="btn btn-primary flex-1 px-3">
        Randevu Talep Et
      </Link>
      <a
        href="https://www.instagram.com/psikologasyaozcan/"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Instagram'dan mesaj gönder"
        className="btn btn-secondary px-4"
      >
        <FontAwesomeIcon icon={faInstagram} className="h-5 w-5" aria-hidden="true" />
        <span className="max-[359px]:hidden">Mesaj</span>
      </a>
    </div>
  );
}
