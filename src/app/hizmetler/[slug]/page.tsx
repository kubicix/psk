import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCheck } from '@fortawesome/free-solid-svg-icons';
import { SubPageNavbar } from '@/components/layout/SubPageNavbar';
import { PageHeader } from '@/components/layout/PageHeader';
import { CtaPanel } from '@/components/ui/CtaPanel';
import { MobileCta } from '@/components/layout/MobileCta';
import { Footer } from '@/components/layout/Footer';
import { getAllServiceSlugs, getServiceBySlug, SERVICE_PAGES } from '@/lib/services';
import { getPostMetaBySlug } from '@/lib/blog';
import { SITE_URL, DEFAULT_OG_IMAGE } from '@/lib/constants';

interface ServicePageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return getAllServiceSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: ServicePageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) return { title: 'Sayfa Bulunamadı' };

  const url = `${SITE_URL}/hizmetler/${service.slug}`;
  return {
    title: { absolute: service.metaTitle },
    description: service.metaDescription,
    alternates: { canonical: url },
    openGraph: {
      title: service.metaTitle,
      description: service.metaDescription,
      type: 'website',
      url,
      siteName: 'Psikolog Asya Özcan',
      locale: 'tr_TR',
      images: [{ url: DEFAULT_OG_IMAGE, width: 1200, height: 630, alt: 'Psikolog Asya Özcan' }],
    },
  };
}

export default async function ServiceDetailPage({ params }: ServicePageProps) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) notFound();

  const url = `${SITE_URL}/hizmetler/${service.slug}`;
  const relatedServices = service.relatedSlugs
    .map((s) => SERVICE_PAGES.find((p) => p.slug === s))
    .filter((s): s is NonNullable<typeof s> => Boolean(s));
  const relatedPosts = service.relatedPostSlugs
    .map((s) => getPostMetaBySlug(s))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  const schemas = [
    {
      '@context': 'https://schema.org',
      '@type': 'Service',
      name: service.title,
      description: service.metaDescription,
      url,
      serviceType: service.title,
      areaServed: [
        { '@type': 'City', name: 'İzmit' },
        { '@type': 'AdministrativeArea', name: 'Kocaeli' },
        { '@type': 'Country', name: 'Türkiye' },
      ],
      availableChannel: [
        { '@type': 'ServiceChannel', name: 'Yüz yüze görüşme (İzmit)' },
        { '@type': 'ServiceChannel', name: 'Online görüşme' },
      ],
      provider: { '@id': SITE_URL },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Ana Sayfa', item: SITE_URL },
        { '@type': 'ListItem', position: 2, name: 'Hizmetler', item: `${SITE_URL}/hizmetler` },
        { '@type': 'ListItem', position: 3, name: service.title, item: url },
      ],
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: service.faqs.map((faq) => ({
        '@type': 'Question',
        name: faq.question,
        acceptedAnswer: { '@type': 'Answer', text: faq.answer },
      })),
    },
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas) }}
      />

      <SubPageNavbar current="/hizmetler" />

      <main>
        <PageHeader
          narrow
          crumbs={[
            { label: 'Ana Sayfa', href: '/' },
            { label: 'Hizmetler', href: '/hizmetler' },
            { label: service.title },
          ]}
          title={service.title}
        >
          {service.intro.map((paragraph, i) => (
            <p key={i}>{paragraph}</p>
          ))}
        </PageHeader>

        <article className="bg-white py-section">
          <div className="shell">
            <div className="mx-auto max-w-[44rem]">
              {service.sections.map((section) => (
                <section key={section.heading} className="mb-12">
                  <h2 className="mb-4 text-heading font-semibold text-text-dark">
                    {section.heading}
                  </h2>
                  {section.paragraphs.map((paragraph, i) => (
                    <p key={i} className="mb-4 leading-[1.75] text-text-light">
                      {paragraph}
                    </p>
                  ))}
                  {section.list && (
                    <ul className="m-0 list-none space-y-3 p-0">
                      {section.list.map((item) => (
                        <li key={item} className="flex items-start gap-3 leading-[1.75] text-text-light">
                          <FontAwesomeIcon icon={faCheck} className="mt-1.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  )}
                </section>
              ))}

              <section className="mb-12">
                <h2 className="mb-4 text-heading font-semibold text-text-dark">
                  Sıkça Sorulan Sorular
                </h2>
                <div className="border-t border-line">
                  {service.faqs.map((faq) => (
                    <details key={faq.question} className="group border-b border-line">
                      <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 py-4 font-semibold text-text-dark hover:text-accent-deep">
                        {faq.question}
                        <span aria-hidden className="shrink-0 text-xl leading-none font-bold text-accent-deep transition-transform duration-200 group-open:rotate-45">+</span>
                      </summary>
                      <p className="m-0 pb-5 leading-[1.75] text-text-light">{faq.answer}</p>
                    </details>
                  ))}
                </div>
              </section>

              <CtaPanel title="Randevu Almak İster misiniz?" className="mb-12">
                {service.title}{' '}için online veya İzmit&apos;te yüz yüze görüşme
                planlayabiliriz. Sorularınız için iletişime geçmekten çekinmeyin.
              </CtaPanel>

              {relatedServices.length > 0 && (
                <section className="mb-12">
                  <h2 className="mb-4 text-heading font-semibold text-text-dark">İlgili Hizmetler</h2>
                  {/* Stacked: three columns inside the 44rem reading column left ~14rem per tile */}
                  <div className="grid grid-cols-1 gap-3">
                    {relatedServices.map((related) => (
                      <Link
                        key={related.slug}
                        href={`/hizmetler/${related.slug}`}
                        className="block rounded-panel border border-line bg-white p-5 no-underline transition-colors duration-150 hover:border-accent-deep"
                      >
                        <span className="mb-1 block font-semibold text-text-dark">{related.title}</span>
                        <span className="block text-[0.9375rem] leading-[1.6] text-text-light">
                          {related.shortDescription}
                        </span>
                      </Link>
                    ))}
                  </div>
                </section>
              )}

              {relatedPosts.length > 0 && (
                <section>
                  <h2 className="mb-4 text-heading font-semibold text-text-dark">Blog&apos;dan İlgili Yazılar</h2>
                  <ul className="m-0 list-none border-t border-line p-0">
                    {relatedPosts.map((post) => (
                      <li key={post.slug} className="border-b border-line">
                        <Link
                          href={`/blog/${post.slug}`}
                          className="flex min-h-12 items-center py-2.5 font-semibold text-accent-deep no-underline underline-offset-4 hover:text-accent-deeper hover:underline"
                        >
                          {post.title}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </section>
              )}
            </div>
          </div>
        </article>

        <MobileCta />
      </main>

      <Footer />
    </>
  );
}
