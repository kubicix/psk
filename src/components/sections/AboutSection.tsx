import React from 'react';
import Image from 'next/image';
import { SectionTitle } from '@/components/ui/SectionTitle';
import Link from 'next/link';

export function AboutSection() {
  return (
    <section id="about" className="bg-white py-section">
      <div className="shell grid gap-x-16 gap-y-8 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <SectionTitle
            title="Hakkımda"
            subtitle="Profesyonel deneyimim ve yaklaşımım hakkında bilgi edinin"
          />
          <Image
            src="/images/asyaozcanpp.webp"
            alt="Psikolog Asya Özcan"
            width={280}
            height={280}
            loading="lazy"
            sizes="280px"
            className="mt-8 hidden h-[17.5rem] w-[17.5rem] rounded-panel border border-line object-cover object-[center_20%] lg:block"
          />
        </div>

        <div className="max-w-[42rem] text-[1.0625rem] leading-[1.75] text-text-light lg:col-span-8">
          <h3 className="mb-4 text-heading font-semibold text-text-dark">
            Merhaba, Ben Asya Özcan
          </h3>
          <p className="mb-4">
            Fenerbahçe Üniversitesi Psikoloji Bölümü&apos;nden &quot;Onur&quot; derecesi ile mezun oldum. Online
            ve İzmit&apos;te yüz yüze olarak çocuk, genç ve yetişkin ruh sağlığı alanında
            hizmet veriyorum. Sertifikalı MMPI ve Objektif Çocuk Testleri Uygulayıcısıyım; özel eğitim alanında çalışma deneyimim var.
          </p>
          <p className="mb-4">
            Gelişimi yaşıtlarından farklı ilerleyen çocuklarla ve aileleriyle çalışıyorum. Ayrıca çocuklarda okula uyum ve davranış sorunları, gençlerde çekingenlik ve kimlik arayışı, yetişkinlerde duygusal zorlanmalar konularında kişiye özel görüşme planları oluşturuyorum. İngilizce ve Almanca dillerinde de hizmet
            verebiliyorum.
          </p>
          <p className="mb-4">
            Yetişkinlerle; yoğun stres ve kaygı, yaşam geçişi zorlukları, iş stresi, ilişki sorunları ve kişisel gelişim konularında çalışıyorum. Hem
            yüz yüze hem de online platformda, yetişkinlerin ruhsal sağlığını güçlendirmek
            ve yaşam kalitelerini artırmak için bireyselleştirilmiş yaklaşımlar geliştiriyorum. MMPI
            testleri ile kapsamlı kişilik değerlendirmeleri yaparak, her bireye özgü terapi süreçleri
            tasarlıyorum.
          </p>
          <p className="mb-4">
            Multidisipliner ekiplerle iş birliği içinde çalışarak, çocukların gelişimini bütüncül bir
            yaklaşımla destekliyorum. MMPI ve Objektif Çocuk Testleri ile detaylı değerlendirmeler
            yaparak, aile katılımını güçlendirerek daha etkili ve kalıcı sonuçlar elde etmeyi
            hedefliyorum.
          </p>
          <p className="m-0">
            <Link href="/hakkimda" className="link inline-flex min-h-11 items-center">
              Eğitimim ve çalışma yaklaşımım hakkında daha fazla bilgi
            </Link>
          </p>
        </div>
      </div>
    </section>
  );
}
