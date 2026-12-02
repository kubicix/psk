import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { BlogPostMeta } from '@/types/blog';
import { formatDate } from '@/lib/blog';

interface BlogCardProps {
  post: BlogPostMeta;
  /** Heading level of the title, so each page keeps an unbroken heading order. */
  headingLevel?: 'h2' | 'h3';
}

export function BlogCard({ post, headingLevel = 'h3' }: BlogCardProps) {
  const Heading = headingLevel;
  return (
    <article className="group relative flex h-full flex-col">
      <div className="relative aspect-[16/10] w-full overflow-hidden rounded-panel border border-line bg-bg-light">
        <Image
          src={post.image}
          alt={post.title}
          fill
          sizes="(max-width: 767px) 100vw, (max-width: 1023px) 50vw, 352px"
          className="object-cover"
        />
      </div>

      {/* Tags */}
      <ul className="m-0 mt-4 flex list-none flex-wrap gap-x-3 gap-y-1 p-0 text-sm font-medium text-accent-deep">
        {post.tags.slice(0, 3).map((tag) => (
          <li key={tag}>{tag}</li>
        ))}
      </ul>

      {/* Title: its link is stretched over the whole card, so the card is one large target */}
      <Heading className="mt-2 text-xl font-semibold leading-snug text-text-dark">
        <Link
          href={`/blog/${post.slug}`}
          className="text-inherit no-underline after:absolute after:inset-0 after:content-[''] group-hover:text-accent-deep group-hover:underline"
        >
          {post.title}
        </Link>
      </Heading>

      <p className="mt-2 line-clamp-3 text-[0.9375rem] leading-[1.65] text-text-light">
        {post.description}
      </p>

      <div className="mt-auto flex flex-wrap items-center justify-between gap-x-4 pt-3 text-sm text-text-light">
        <div className="flex items-center gap-3 whitespace-nowrap">
          <time dateTime={post.date}>{formatDate(post.date)}</time>
          <span className="border-l border-line pl-3">{post.readingTime}</span>
        </div>

        <Link
          href={`/blog/${post.slug}`}
          aria-label={`"${post.title}" yazısını oku`}
          className="link relative z-10 ml-auto inline-flex min-h-11 min-w-11 items-center justify-end"
        >
          Oku
        </Link>
      </div>
    </article>
  );
}
