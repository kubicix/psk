import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faMapMarkerAlt } from '@fortawesome/free-solid-svg-icons';
import { SectionTitle } from '@/components/ui/SectionTitle';
import { ServiceCard } from '@/components/ui/ServiceCard';
import { SERVICES, MAPS_IFRAME_SRC } from '@/lib/constants';

export function ServicesSection() {
  return (
    <section id="services" className="bg-bg-light py-section">
      <div className="shell">
        <div className="grid gap-x-16 gap-y-8 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionTitle
              title="Hizmetlerim"
              subtitle="Size sunduğum profesyonel psikolojik destek hizmetleri"
            />
          </div>

          {/* A ruled list instead of a card grid: five items read as one list, no orphan row */}
          <ul className="m-0 list-none border-t border-line p-0 lg:col-span-8">
            {SERVICES.map((service) => (
              <li key={service.href}>
                <ServiceCard service={service} />
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-12 grid gap-x-10 gap-y-6 rounded-panel border border-line bg-white p-5 sm:p-8 lg:grid-cols-2 lg:items-center">
          <div>
            <div className="mb-4 flex items-start gap-3">
              <FontAwesomeIcon
                icon={faMapMarkerAlt}
                className="mt-1 h-6 w-6 shrink-0 text-accent"
                aria-hidden="true"
              />
              <div>
                <h3 className="text-heading font-semibold text-text-dark">Hizmet Lokasyonları</h3>
                <p className="m-0 font-semibold text-accent-deep">Online Platform & İzmit Merkez</p>
              </div>
            </div>

            <p className="m-0 max-w-[34rem] text-text-light">
              Görüşmeleri güvenli online platformda ve talep hâlinde İzmit merkezde yüz
              yüze yapıyorum. Kocaeli ve çevre illerdeki danışanlarım için
              esnek randevu seçenekleri mevcuttur. İngilizce ve Almanca dillerinde de hizmet
              verebiliyorum.
            </p>
          </div>

          {/* content-visibility keeps the third-party map (≈0.5 MB of script) from loading
              until the box is about to scroll into view; the fixed aspect ratio holds its size. */}
          <div className="aspect-[4/3] w-full overflow-hidden rounded-control border border-line [content-visibility:auto] sm:aspect-video">
            <iframe
              src={MAPS_IFRAME_SRC}
              className="h-full w-full border-0"
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="İzmit / Kocaeli Haritası"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
