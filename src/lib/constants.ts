import {
  faUser,
  faPuzzlePiece,
  faChild,
  faLaptop,
  faClipboardCheck,
  faMapMarkerAlt,
  faEnvelope,
  faClock,
} from '@fortawesome/free-solid-svg-icons';
import { faInstagram, faLinkedinIn } from '@fortawesome/free-brands-svg-icons';
import { NavLink, Service, ContactItem, SocialLink } from '@/types';

export const SITE_URL = 'https://www.psikologasyaozcan.com.tr';
export const GBP_URL = 'https://share.google/qD4DmH3iIr6EYw8Ke';
export const DEFAULT_OG_IMAGE = `${SITE_URL}/images/og-default.jpg`;

export const NAV_LINKS: NavLink[] = [
  { href: '#home', label: 'Ana Sayfa' },
  { href: '#about', label: 'Hakkımda' },
  { href: '#services', label: 'Hizmetler' },
  { href: '#blog', label: 'Blog' },
  { href: '#faq', label: 'SSS' },
  { href: '#contact', label: 'İletişim' },
];

export const SERVICES: Service[] = [
  {
    icon: faUser,
    title: 'Bireysel Terapi',
    description: 'Stres, duygusal zorlanmalar, ilişki sorunları ve yaşam geçişlerinde yetişkinlere birebir psikolojik destek sağlıyorum.',
    href: '/hizmetler/bireysel-terapi',
  },
  {
    icon: faPuzzlePiece,
    title: 'Gelişimsel Değerlendirme',
    description: 'Gelişimi yaşıtlarından farklı ilerleyen çocuklar için gelişimsel değerlendirme, sosyal beceri çalışmaları ve aile katılımlı destek.',
    href: '/hizmetler/gelisimsel-degerlendirme',
  },
  {
    icon: faChild,
    title: 'Çocuk & Genç Psikolojisi',
    description: 'Okula uyum, davranış sorunları, ergenlik dönemi zorlukları ve kimlik arayışında yaş grubuna uygun psikolojik destek.',
    href: '/hizmetler/cocuk-ergen-psikolojisi',
  },
  {
    icon: faLaptop,
    title: 'Online Seanslar',
    description: 'İzmit dışından da erişebileceğiniz güvenli online terapi seansları. Esnek saatler ve gizlilik esasıyla uzaktan psikolojik destek.',
    href: '/hizmetler/online-terapi',
  },
  {
    icon: faClipboardCheck,
    title: 'MMPI & Objektif Testler',
    description: 'Sertifikalı MMPI ve diğer objektif psikolojik testlerle değerlendirme, raporlama ve geri bildirim görüşmesi sunuyorum.',
    href: '/hizmetler/mmpi-testi',
  },
];

export const CONTACT_ITEMS: ContactItem[] = [
  {
    icon: faInstagram,
    title: 'Instagram',
    content: '@psikologasyaozcan',
    href: 'https://www.instagram.com/psikologasyaozcan/',
  },
  {
    icon: faEnvelope,
    title: 'E-posta',
    content: 'psikologasyaozcan@gmail.com',
    href: 'mailto:psikologasyaozcan@gmail.com',
  },
  {
    icon: faMapMarkerAlt,
    title: 'Adres',
    content: 'İzmit, Kocaeli\nTürkiye',
  },
  {
    icon: faClock,
    title: 'Çalışma Saatleri',
    content: 'Pazartesi - Cumartesi\n09:00 - 18:00',
  },
];

export const SOCIAL_LINKS: SocialLink[] = [
  {
    icon: faLinkedinIn,
    href: 'https://www.linkedin.com/in/asya-ozcan/',
    label: 'LinkedIn',
  },
  {
    icon: faMapMarkerAlt,
    href: GBP_URL,
    label: 'Konum',
  },
  {
    icon: faInstagram,
    href: 'https://www.instagram.com/psikologasyaozcan/',
    label: 'Instagram',
  },
];

export const MAPS_IFRAME_SRC = 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3561.0660668980313!2d29.932822299999998!3d40.76229839999999!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x14cb457e887328c7%3A0xd43ccb3d60c9347f!2zxLB6bWl0IEtlbnQgTWV5ZGFuxLE!5e1!3m2!1str!2str!4v1770936844413!5m2!1str!2str';
