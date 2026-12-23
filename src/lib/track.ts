import { pageview } from '@vercel/analytics';

/**
 * Counts a contact as a view of a virtual page (/temas/form, /temas/eposta, /temas/instagram),
 * because Vercel's custom events need a paid plan. No route exists at these paths.
 */
export function trackContact(channel: 'form' | 'eposta' | 'instagram') {
  const path = `/temas/${channel}`;
  pageview({ route: path, path });
}
