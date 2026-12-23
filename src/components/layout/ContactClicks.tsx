'use client';

import { useEffect } from 'react';
import { trackContact } from '@/lib/track';

/** Counts clicks on e-mail and Instagram links anywhere on the site. */
export function ContactClicks() {
  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      const href = (event.target as Element | null)?.closest('a')?.href ?? '';
      if (href.startsWith('mailto:')) trackContact('eposta');
      else if (href.includes('instagram.com')) trackContact('instagram');
    };
    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, []);

  return null;
}
