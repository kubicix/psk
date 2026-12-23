import React from 'react';
import Link from 'next/link';

// Phones only: keeps the booking link in reach while reading; the first contact link of a
// blog post is otherwise about eight screens down. Render it as the last child of <main>:
// it sticks to the bottom edge of the screen and comes to rest above the footer.
export function MobileCta() {
  return (
    <div className="sticky bottom-0 z-40 border-t border-line bg-white px-[clamp(1.125rem,4vw,2.5rem)] pb-[max(0.625rem,env(safe-area-inset-bottom))] pt-2.5 md:hidden">
      <Link href="/iletisim" className="btn btn-primary w-full">
        Randevu Talep Et
      </Link>
    </div>
  );
}
