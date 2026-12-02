import React from 'react';
import Link from 'next/link';
import { SectionTitle } from '@/components/ui/SectionTitle';
import { BlogCard } from '@/components/blog/BlogCard';
import { getAllPosts } from '@/lib/blog';

export function BlogSection() {
  const latestPosts = getAllPosts().slice(0, 3);

  if (latestPosts.length === 0) return null;

  return (
    <section id="blog" className="bg-white py-section">
      <div className="shell">
        <SectionTitle
          title="Blog & Güncel Yazılar"
          subtitle="Ruh sağlığı, çocuk gelişimi ve psikoloji üzerine en son yazılarım"
        />

        <div className="mt-10 grid grid-cols-1 gap-x-8 gap-y-10 md:grid-cols-3">
          {latestPosts.map((post) => (
            <BlogCard key={post.slug} post={post} />
          ))}
        </div>

        <div className="mt-10">
          <Link href="/blog" className="btn btn-secondary">
            Tüm Yazıları Gör
          </Link>
        </div>
      </div>
    </section>
  );
}
