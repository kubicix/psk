import React from 'react';
import Link from 'next/link';
import { SectionTitle } from '@/components/ui/SectionTitle';

export const HOME_FAQS = [
  {
    question: 'Randevu nasıl alabilirim?',
    answer:
      'İletişim formunu doldurarak, e-posta göndererek veya Instagram üzerinden mesaj atarak randevu talebinde bulunabilirsiniz. En kısa sürede size dönüş yapılır ve uygun bir görüşme zamanı birlikte planlanır.',
  },
  {
    question: 'Hangi yaş gruplarıyla çalışıyorsunuz?',
    answer:
      'Çocuk, ergen ve yetişkinlerle çalışıyorum. Çocuklarda okula uyum, davranış sorunları ve gelişimsel destek; ergenlerde sınav stresi ve kimlik arayışı; yetişkinlerde stres, duygusal zorlanmalar ve yaşam geçişleri en sık çalıştığım alanlardır.',
  },
  {
    question: 'Online terapi mi yüz yüze terapi mi daha uygun?',
    answer:
      'Her ikisi de etkilidir; araştırmalar online terapinin birçok alanda yüz yüze terapiyle benzer sonuçlar verdiğini göstermektedir. İzmit ve çevresindeyseniz yüz yüze, başka bir şehirde veya yurt dışındaysanız online görüşme tercih edebilirsiniz.',
  },
  {
    question: 'Görüşmeler gizli midir?',
    answer:
      'Evet. Tüm görüşmeler, psikologların bağlı olduğu etik ilkeler çerçevesinde gizlilik esasıyla yürütülür. Bilgileriniz onayınız olmadan kimseyle paylaşılmaz.',
  },
  {
    question: 'Psikolog ile psikiyatrist arasındaki fark nedir?',
    answer:
      'Psikiyatristler tıp doktorudur; tanı koyar ve ilaç tedavisi düzenler. Psikologlar ise psikoterapi ve psikolojik değerlendirme alanında çalışır. İhtiyaç hâlinde iki uzmanlık birlikte, iş birliği içinde yürütülür.',
  },
  {
    question: 'İlk seansta neler olur?',
    answer:
      'İlk görüşme tanışma ve değerlendirme seansıdır: başvuru nedeninizi, beklentilerinizi ve geçmişinizi konuşuruz. Sürecin nasıl ilerleyeceği, görüşme sıklığı ve hedefler bu görüşmede birlikte belirlenir.',
  },
];

export function FAQSection() {
  return (
    <section id="faq" className="bg-bg-light py-section">
      <div className="shell grid gap-x-16 gap-y-8 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <SectionTitle
            title="Sıkça Sorulan Sorular"
            subtitle="Terapi süreci hakkında merak edilenler"
          />
        </div>

        <div className="lg:col-span-8">
          <div className="border-t border-line">
            {HOME_FAQS.map((faq) => (
              <details key={faq.question} className="group border-b border-line">
                <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 py-4 font-semibold text-text-dark select-none hover:text-accent-deep">
                  <span>{faq.question}</span>
                  <span aria-hidden="true" className="shrink-0 text-xl leading-none font-bold text-accent-deep transition-transform duration-200 group-open:rotate-45">+</span>
                </summary>
                <div className="max-w-[42rem] pb-5 leading-[1.75] text-text-light">
                  {faq.answer}
                </div>
              </details>
            ))}
          </div>

          <p className="mt-8 text-[0.9375rem] text-text-light">
            Başka sorularınız mı var?{' '}
            <Link href="#contact" className="link">
              İletişime geçin
            </Link>{' '}
            veya{' '}
            <Link href="/hizmetler" className="link">
              hizmet sayfalarını inceleyin
            </Link>
            .
          </p>
        </div>
      </div>
    </section>
  );
}
