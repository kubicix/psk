import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { BlogPostMeta } from '@/types/blog';
import { formatDate } from '@/lib/blog';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faClock, faCalendarAlt, faArrowRight } from '@fortawesome/free-solid-svg-icons';

interface BlogCardProps {
  post: BlogPostMeta;
  index: number;
}

export function BlogCard({ post, index }: BlogCardProps) {
  return (
    <article
      className="group relative bg-white rounded-[20px] overflow-hidden shadow-[0_5px_25px_rgba(0,0,0,0.08)] border border-[rgba(230,230,250,0.5)] transition-all duration-400 ease-[cubic-bezier(0.4,0,0.2,1)] hover:-translate-y-2.5 hover:shadow-[0_15px_40px_rgba(147,112,219,0.2)] hover:border-[rgba(147,112,219,0.3)]"
      style={{ animationDelay: `${index * 100}ms` }}
    >
      {/* Top Gradient Bar */}
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-accent to-secondary scale-x-0 transition-transform duration-400 ease-[cubic-bezier(0.4,0,0.2,1)] group-hover:scale-x-100 z-10" />

      {/* Image Container */}
      <div className="relative h-48 w-full overflow-hidden bg-bg-light">
        <Image
          src={post.image}
          alt={post.title}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </div>

      <div className="p-7 max-[767px]:p-5">
        {/* Tags */}
        <div className="flex flex-wrap gap-2 mb-4">
          {post.tags.slice(0, 3).map((tag) => (
            <span
              key={tag}
              className="inline-block text-xs font-medium px-3 py-1 rounded-full bg-[rgba(147,112,219,0.08)] text-accent"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Title */}
        <h3 className="text-xl font-bold text-text-dark mb-3 leading-[1.4] group-hover:text-[#5B3E9E] transition-colors duration-300 max-[767px]:text-lg">
          <Link href={`/blog/${post.slug}`} className="no-underline text-inherit hover:text-[#5B3E9E]">
            {post.title}
          </Link>
        </h3>

        {/* Description */}
        <p className="text-text-light text-[0.95rem] leading-[1.7] mb-5 line-clamp-3">
          {post.description}
        </p>

        {/* Meta Info */}
        <div className="flex items-center justify-between pt-4 border-t border-[rgba(0,0,0,0.06)]">
          <div className="flex items-center gap-4 text-sm text-text-light">
            <time dateTime={post.date} className="flex items-center gap-1.5">
              <FontAwesomeIcon icon={faCalendarAlt} className="h-3.5 w-3.5 text-accent opacity-75" aria-hidden="true" />
              {formatDate(post.date)}
            </time>
            <span className="flex items-center gap-1.5">
              <FontAwesomeIcon icon={faClock} className="h-3.5 w-3.5 text-accent opacity-75" aria-hidden="true" />
              {post.readingTime}
            </span>
          </div>

          <Link
            href={`/blog/${post.slug}`}
            aria-label={`"${post.title}" yazısını oku`}
            className="flex items-center gap-1.5 text-[#5B3E9E] hover:text-[#4A2E8E] font-semibold text-sm no-underline group/link"
          >
            Oku
            <FontAwesomeIcon
              icon={faArrowRight}
              className="h-3 w-3 transition-transform duration-300 group-hover/link:translate-x-1"
              aria-hidden="true"
            />
          </Link>
        </div>
      </div>
    </article>
  );
}
