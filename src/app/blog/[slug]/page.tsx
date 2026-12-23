import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faArrowLeft, faArrowRight } from '@fortawesome/free-solid-svg-icons';
import { MDXRemote } from 'next-mdx-remote/rsc';
import { getAllPostSlugs, getAllPosts, getPostBySlug } from '@/lib/blog';
import { BlogPostHeader } from '@/components/blog/BlogPostHeader';
import { AuthorBio } from '@/components/blog/AuthorBio';
import { BlogCard } from '@/components/blog/BlogCard';
import { SubPageNavbar } from '@/components/layout/SubPageNavbar';
import { CtaPanel } from '@/components/ui/CtaPanel';
import { MobileCta } from '@/components/layout/MobileCta';
import { Footer } from '@/components/layout/Footer';
import { SITE_URL } from '@/lib/constants';
import { SERVICE_PAGES } from '@/lib/services';

interface BlogPostPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const slugs = getAllPostSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) return { title: 'Yazı Bulunamadı' };

  const url = `${SITE_URL}/blog/${post.slug}`;
  const imageUrl = `${SITE_URL}${post.image}`;

  return {
    title: post.title,
    description: post.description,
    keywords: post.tags,
    authors: [{ name: post.author, url: `${SITE_URL}/hakkimda` }],
    openGraph: {
      title: post.title,
      description: post.description,
      type: 'article',
      publishedTime: post.date,
      modifiedTime: post.updated || post.date,
      authors: [post.author],
      url,
      siteName: 'Psikolog Asya Özcan',
      locale: 'tr_TR',
      images: [{ url: imageUrl, width: 1200, height: 630, alt: post.title }],
    },
    twitter: {
      card: 'summary_large_image',
      title: post.title,
      description: post.description,
      images: [imageUrl],
    },
    alternates: {
      canonical: url,
    },
  };
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  if (!post) {
    notFound();
  }

  const url = `${SITE_URL}/blog/${post.slug}`;
  const allPosts = getAllPosts();
  const currentIndex = allPosts.findIndex((p) => p.slug === post.slug);
  const previousPost = currentIndex < allPosts.length - 1 ? allPosts[currentIndex + 1] : null;
  const nextPost = currentIndex > 0 ? allPosts[currentIndex - 1] : null;

  // Related: shared tags first, then recency; exclude self
  const relatedPosts = allPosts
    .filter((p) => p.slug !== post.slug)
    .sort((a, b) => {
      const sharedA = a.tags.filter((t) => post.tags.includes(t)).length;
      const sharedB = b.tags.filter((t) => post.tags.includes(t)).length;
      return sharedB - sharedA;
    })
    .slice(0, 2);

  // Services that list this post in `relatedPostSlugs` (reverse lookup — no per-post upkeep)
  const relatedServices = SERVICE_PAGES.filter((s) => s.relatedPostSlugs.includes(post.slug));

  const schemas = [
    {
      '@context': 'https://schema.org',
      '@type': 'BlogPosting',
      headline: post.title,
      description: post.description,
      image: `${SITE_URL}${post.image}`,
      inLanguage: 'tr-TR',
      keywords: post.tags.join(', '),
      author: {
        '@type': 'Person',
        '@id': `${SITE_URL}/#person`,
        name: post.author,
        jobTitle: 'Psikolog',
        url: `${SITE_URL}/hakkimda`,
      },
      publisher: { '@id': SITE_URL },
      datePublished: post.date,
      dateModified: post.updated || post.date,
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': url,
      },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Ana Sayfa', item: SITE_URL },
        { '@type': 'ListItem', position: 2, name: 'Blog', item: `${SITE_URL}/blog` },
        { '@type': 'ListItem', position: 3, name: post.title, item: url },
      ],
    },
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas) }}
      />

      <SubPageNavbar current="/blog" />

      <main>
        {/* Article Content */}
        <article className="pb-section pt-[calc(var(--spacing-header)+clamp(0.75rem,3vw,2.5rem))]">
          <div className="shell">
            <div className="mx-auto max-w-[44rem]">
              <BlogPostHeader post={post} />

              {/* MDX Content */}
              <div className="prose max-w-none md:prose-lg
                prose-headings:text-text-dark prose-headings:font-semibold
                prose-h2:text-heading prose-h2:mt-10 prose-h2:mb-4
                prose-h3:text-[1.25rem] prose-h3:mt-8 prose-h3:mb-3
                prose-p:text-text-light prose-p:leading-[1.75] prose-p:mb-5
                prose-a:text-accent-deep prose-a:underline prose-a:underline-offset-4 hover:prose-a:text-accent-deeper
                prose-strong:text-text-dark prose-strong:font-semibold
                prose-ul:text-text-light prose-ul:leading-[1.75]
                prose-ol:text-text-light prose-ol:leading-[1.75]
                prose-li:mb-2
                prose-blockquote:border-l-4 prose-blockquote:border-accent prose-blockquote:bg-bg-light prose-blockquote:py-3 prose-blockquote:px-5 prose-blockquote:rounded-r-control prose-blockquote:text-text-light prose-blockquote:italic
                prose-table:w-full
                prose-th:bg-bg-light prose-th:text-text-dark prose-th:font-semibold prose-th:p-3 prose-th:text-left
                prose-td:p-3 prose-td:border-b prose-td:border-line
                prose-hr:border-line prose-hr:my-10
                prose-code:text-accent-deep prose-code:bg-bg-light prose-code:px-1.5 prose-code:py-0.5 prose-code:rounded prose-code:text-sm
              ">
                <MDXRemote source={post.content} />
              </div>

              {/* Medical Disclaimer */}
              <p className="mt-10 rounded-control border border-line bg-bg-light p-4 text-[0.9375rem] leading-[1.7] text-text-light">
                <strong className="text-text-dark">Not:</strong> Bu yazı bilgilendirme amaçlıdır;
                psikolojik değerlendirme, tanı veya tedavi önerisi yerine geçmez. Yaşadığınız
                zorluklar için bir ruh sağlığı uzmanına başvurmanızı öneririm.
              </p>

              {relatedServices.length > 0 && (
                <section className="mt-10">
                  <h2 className="mb-4 text-heading font-semibold text-text-dark">Görüşme Seçenekleri</h2>
                  <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                    {relatedServices.map((service) => (
                      <Link
                        key={service.slug}
                        href={`/hizmetler/${service.slug}`}
                        className="block rounded-panel border border-line bg-white p-5 no-underline transition-colors duration-150 hover:border-accent-deep"
                      >
                        <span className="mb-1 block font-semibold text-text-dark">{service.title}</span>
                        <span className="block text-[0.9375rem] leading-[1.6] text-text-light">
                          {service.shortDescription}
                        </span>
                      </Link>
                    ))}
                  </div>
                </section>
              )}

              {/* Author Bio */}
              <AuthorBio />

              {/* CTA Section */}
              <CtaPanel title="Profesyonel Destek mi Arıyorsunuz?" className="mt-10">
                İzmit&apos;te yüz yüze veya online görüşme için randevu talebi oluşturabilirsiniz.
              </CtaPanel>

              {/* Previous / Next Navigation */}
              {(previousPost || nextPost) && (
                <nav aria-label="Yazı gezinmesi" className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-2">
                  {previousPost ? (
                    <Link
                      href={`/blog/${previousPost.slug}`}
                      className="block rounded-panel border border-line bg-white p-5 no-underline transition-colors duration-150 hover:border-accent-deep"
                    >
                      <span className="mb-2 flex items-center gap-2 text-sm text-text-light">
                        <FontAwesomeIcon icon={faArrowLeft} className="h-3 w-3" aria-hidden="true" />
                        Önceki Yazı
                      </span>
                      <span className="block text-[0.9375rem] font-semibold leading-[1.5] text-text-dark">
                        {previousPost.title}
                      </span>
                    </Link>
                  ) : (
                    <span aria-hidden />
                  )}
                  {nextPost && (
                    <Link
                      href={`/blog/${nextPost.slug}`}
                      className="block rounded-panel border border-line bg-white p-5 text-right no-underline transition-colors duration-150 hover:border-accent-deep"
                    >
                      <span className="mb-2 flex items-center justify-end gap-2 text-sm text-text-light">
                        Sonraki Yazı
                        <FontAwesomeIcon icon={faArrowRight} className="h-3 w-3" aria-hidden="true" />
                      </span>
                      <span className="block text-[0.9375rem] font-semibold leading-[1.5] text-text-dark">
                        {nextPost.title}
                      </span>
                    </Link>
                  )}
                </nav>
              )}

              {/* Related Posts */}
              {relatedPosts.length > 0 && (
                <section className="mt-14">
                  <h2 className="mb-6 text-heading font-semibold text-text-dark">İlgili Yazılar</h2>
                  <div className="grid grid-cols-1 gap-x-8 gap-y-10 md:grid-cols-2">
                    {relatedPosts.map((related) => (
                      <BlogCard key={related.slug} post={related} />
                    ))}
                  </div>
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
