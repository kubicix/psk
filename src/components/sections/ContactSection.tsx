import React from 'react';
import { SectionTitle } from '@/components/ui/SectionTitle';
import { ContactForm } from '@/components/ui/ContactForm';
import { ContactInfo } from '@/components/ui/ContactInfo';

export function ContactSection() {
  return (
    <section id="contact" className="bg-white py-section">
      <div className="shell">
        <SectionTitle
          title="İletişim"
          subtitle="Randevu almak ve daha fazla bilgi için benimle iletişime geçin"
        />

        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:items-start lg:gap-8">
          <ContactForm />
          <ContactInfo />
        </div>
      </div>
    </section>
  );
}
