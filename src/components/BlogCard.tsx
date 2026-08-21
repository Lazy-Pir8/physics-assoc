'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Article } from '@/lib/types';

interface BlogCardProps {
  article: Article;
}

export default function BlogCard({ article }: BlogCardProps) {
  const formattedDate = new Date(article.created_at).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });

  return (
    <article className="article-entry group hover-scribble">
      <div className="flex flex-col sm:flex-row gap-6">
        
        {/* Sketchy image frame */}
        {article.cover_image && (
          <Link
            href={`/blog/${article.slug}`}
            className="flex-shrink-0 relative overflow-hidden bg-white p-2 shadow-md transition-transform duration-300 group-hover:scale-105"
            style={{
              width: '160px',
              height: '120px',
              transform: 'rotate(-2deg)',
            }}
          >
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-8 h-4 bg-white/50 backdrop-blur-sm z-10" style={{ transform: 'rotate(5deg)' }} />
            <div className="relative w-full h-full border-2 border-dashed border-gray-300 overflow-hidden">
              <Image
                src={article.cover_image}
                alt={article.title}
                fill
                className="object-cover grayscale group-hover:grayscale-0 transition-all duration-300"
              />
            </div>
          </Link>
        )}

        <div className="flex-1 min-w-0 flex flex-col justify-center">
          
          <div className="flex items-center gap-4 mb-2">
            <span className="text-xl text-accent underline decoration-wavy">
              By {article.author}
            </span>
            <span className="text-xl text-text-muted">
              {formattedDate}
            </span>
          </div>

          <Link href={`/blog/${article.slug}`}>
            <h3 className="text-4xl text-text mb-2 line-clamp-2 transition-colors group-hover:text-accent2">
              {article.title}
            </h3>
          </Link>

          <p className="text-2xl text-text-dim line-clamp-2 mb-4">
            {article.excerpt}
          </p>

          {article.tags && article.tags.length > 0 && (
            <div className="flex flex-wrap gap-2 mt-auto">
              {article.tags.slice(0, 3).map((tag) => (
                <span key={tag} className="tag text-xl">
                  #{tag}
                </span>
              ))}
            </div>
          )}
        </div>
      </div>
    </article>
  );
}
