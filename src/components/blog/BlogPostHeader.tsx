import React from 'react';
import Link from 'next/link';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faArrowLeft } from '@fortawesome/free-solid-svg-icons';
import { BlogPost } from '@/types/blog';
import { formatDate } from '@/lib/blog';

interface BlogPostHeaderProps {
  post: BlogPost;
}

export function BlogPostHeader({ post }: BlogPostHeaderProps) {
  return (
    <header className="mb-8">
      {/* Back Link */}
      <Link
        href="/blog"
        className="mb-3 inline-flex min-h-11 items-center gap-2 text-[0.9375rem] font-semibold text-accent-deep no-underline underline-offset-4 hover:text-accent-deeper hover:underline"
      >
        <FontAwesomeIcon icon={faArrowLeft} className="h-3.5 w-3.5" aria-hidden="true" />
        Tüm Yazılar
      </Link>

      {/* Tags */}
      <ul className="m-0 flex list-none flex-wrap gap-x-3 gap-y-1 p-0 text-sm font-medium text-accent-deep">
        {post.tags.map((tag) => (
          <li key={tag}>{tag}</li>
        ))}
      </ul>

      {/* Title */}
      <h1 className="mt-2 text-page font-semibold text-text-dark">{post.title}</h1>

      {/* Meta */}
      {/* Every item carries a left rule; the negative margin clips the one that starts a line */}
      <div className="mt-5 overflow-hidden border-b border-line pb-6 text-sm text-text-light">
        <div className="-ml-[calc(1rem+1px)] flex flex-wrap gap-y-1 [&>*]:border-l [&>*]:border-line [&>*]:px-4">
          <span>{post.author}</span>
          <time dateTime={post.date}>{formatDate(post.date)}</time>
          {post.updated && post.updated !== post.date && (
            <span>
              Güncelleme: <time dateTime={post.updated}>{formatDate(post.updated)}</time>
            </span>
          )}
          <span>{post.readingTime}</span>
        </div>
      </div>
    </header>
  );
}
