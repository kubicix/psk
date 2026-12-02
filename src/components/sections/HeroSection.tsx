import React from 'react';
import Link from 'next/link';
import Image from 'next/image';

export function HeroSection() {
  return (
    <section
      id="home"
      aria-label="Ana Bölüm"
      className="bg-primary pb-[clamp(2.5rem,7vw,5rem)] pt-[calc(var(--spacing-header)+clamp(1.5rem,5vw,4.5rem))]"
    >
      <div className="shell grid gap-x-10 gap-y-5 md:grid-cols-[minmax(0,1fr)_auto] md:items-center lg:gap-x-14">
        {/* Portrait: small above the name on phones, its own column from tablet up.
            No entrance animation or filter on it; it is the priority image of the page. */}
        <div className="md:order-2">
          <Image
            src="/images/asyaozcanpp.webp"
            alt="Psikolog Asya Özcan"
            width={360}
            height={360}
            priority
            fetchPriority="high"
            quality={75}
            sizes="(min-width: 1024px) 360px, (min-width: 768px) 240px, 112px"
            className="h-28 w-28 rounded-panel border-4 border-white object-cover object-[center_20%] md:h-60 md:w-60 lg:h-[22.5rem] lg:w-[22.5rem] lg:rounded-[1.75rem] lg:border-[6px]"
          />
        </div>

        <div>
          {/* Name + local intent live in one H1. The name is already in the header bar,
              so the line that answers the visitor's search carries the display size. */}
          <h1 className="text-text-dark">
            <span className="block text-lg font-semibold sm:text-xl">Psikolog Asya Özcan</span>{' '}
            <span className="mt-2 block text-display font-semibold">
              İzmit&apos;te Çocuk, Ergen ve Yetişkin Psikoloğu
            </span>
          </h1>
          <p className="mt-4 max-w-[34rem] text-lead text-text-dark">
            Çocuk, genç ve yetişkinlerle online ve İzmit&apos;te yüz yüze görüşmeler
            yapıyorum. Duygusal zorlanmalar, kaygı, çocukluk ve ergenlik dönemi sorunları ile
            gelişimsel konularda size destek oluyorum.
          </p>
          <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
            <a href="#contact" className="btn btn-primary">
              İletişime Geç
            </a>
            <Link href="/hizmetler" className="btn btn-secondary">
              Hizmetleri İncele
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
