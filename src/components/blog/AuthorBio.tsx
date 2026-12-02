import React from 'react';
import Link from 'next/link';
import Image from 'next/image';

export function AuthorBio() {
  return (
    <div className="mt-12 border-t border-line pt-8">
      <div className="flex items-start gap-4">
        <Image
          src="/images/asyaozcanpp.webp"
          alt="Psikolog Asya Özcan"
          width={64}
          height={64}
          className="h-16 w-16 shrink-0 rounded-control object-cover object-[center_20%]"
        />
        <div>
          <h3 className="mb-1 text-lg font-semibold text-text-dark">Psikolog Asya Özcan</h3>
          <p className="m-0 max-w-[34rem] text-[0.9375rem] leading-[1.7] text-text-light">
            Fenerbahçe Üniversitesi Psikoloji Bölümü onur derecesi mezunu; sertifikalı MMPI ve
            Objektif Çocuk Testleri uygulayıcısı. Online ve İzmit&apos;te yüz yüze olarak çocuk,
            genç ve yetişkin psikolojisi alanlarında hizmet vermektedir.
          </p>
          <p className="m-0 flex flex-wrap gap-x-5 text-[0.9375rem]">
            <Link href="/hakkimda" className="link inline-flex min-h-11 items-center">
              Hakkımda daha fazla bilgi
            </Link>
            <Link href="/hizmetler" className="link inline-flex min-h-11 items-center">
              Hizmetler
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
