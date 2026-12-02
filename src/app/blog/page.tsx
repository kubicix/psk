import React from 'react';
import type { Metadata } from 'next';
import { getAllPosts } from '@/lib/blog';
import { BlogCard } from '@/components/blog/BlogCard';
import { SubPageNavbar } from '@/components/layout/SubPageNavbar';
import { PageHeader } from '@/components/layout/PageHeader';
import { Footer } from '@/components/layout/Footer';
import { SITE_URL, DEFAULT_OG_IMAGE } from '@/lib/constants';

export const metadata: Metadata = {
  title: 'Blog | Psikoloji ve Ruh Sağlığı Yazıları',
  description:
    'Psikolog Asya Özcan tarafından yazılan çocuk psikolojisi, depresyon, anksiyete, online terapi ve ruh sağlığı konularında bilgilendirici blog yazıları.',
  openGraph: {
    title: 'Blog | Psikolog Asya Özcan',
    description:
      'Çocuk psikolojisi, depresyon, anksiyete, online terapi ve ruh sağlığı konularında psikolog yazıları.',
    type: 'website',
    url: `${SITE_URL}/blog`,
    siteName: 'Psikolog Asya Özcan',
    locale: 'tr_TR',
    images: [{ url: DEFAULT_OG_IMAGE, width: 1200, height: 630, alt: 'Psikolog Asya Özcan Blog' }],
  },
  alternates: {
    canonical: `${SITE_URL}/blog`,
  },
};

export default function BlogPage() {
  const posts = getAllPosts();

  const schemas = [
    {
      '@context': 'https://schema.org',
      '@type': 'Blog',
      '@id': `${SITE_URL}/blog`,
      name: 'Psikolog Asya Özcan Blog',
      description:
        'Çocuk psikolojisi, depresyon, anksiyete, online terapi ve ruh sağlığı konularında psikolog yazıları.',
      url: `${SITE_URL}/blog`,
      inLanguage: 'tr-TR',
      publisher: { '@id': SITE_URL },
      blogPost: posts.map((post) => ({
        '@type': 'BlogPosting',
        headline: post.title,
        url: `${SITE_URL}/blog/${post.slug}`,
        datePublished: post.date,
        image: `${SITE_URL}${post.image}`,
      })),
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Ana Sayfa', item: SITE_URL },
        { '@type': 'ListItem', position: 2, name: 'Blog', item: `${SITE_URL}/blog` },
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
        <PageHeader
          crumbs={[{ label: 'Ana Sayfa', href: '/' }, { label: 'Blog' }]}
          title="Psikoloji Blog"
        >
          <p>
            Psikoloji, ruh sağlığı ve kişisel gelişim hakkında bilgilendirici yazılar ve rehberler
          </p>
        </PageHeader>

        {/* Blog Posts Grid */}
        <section className="bg-white py-section">
          <div className="shell">
            {posts.length === 0 ? (
              <p className="text-lead text-text-light">
                Henüz blog yazısı bulunmamaktadır. Yakında yeni içerikler eklenecektir.
              </p>
            ) : (
              <div className="grid grid-cols-1 gap-x-8 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
                {posts.map((post) => (
                  <BlogCard key={post.slug} post={post} headingLevel="h2" />
                ))}
              </div>
            )}
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
