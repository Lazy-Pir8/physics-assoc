'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';

interface ArticleCardProps {
  title: string;
  description: string;
  author: string;
  image: string;
  url: string;
}

export default function ArticleCard({
  title,
  description,
  author,
  image,
  url,
}: ArticleCardProps) {
  return (
    <article className="group flex flex-col h-full rounded-lg overflow-hidden transition-all duration-300 hover:shadow-xl bg-bg-surface border border-border">
      <Link
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        className="block relative aspect-[4/3] overflow-hidden"
      >
        <Image
          src={image}
          alt={title}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      </Link>

      <div className="p-6 flex flex-col flex-1">
        <p className="text-xs uppercase tracking-widest text-text-muted mb-2 font-medium">
          By {author}
        </p>
        
        <Link href={url} target="_blank" rel="noopener noreferrer">
          <h3 className="text-xl md:text-2xl text-text mb-3 leading-tight font-semibold group-hover:text-accent transition-colors" style={{ fontFamily: '"Playfair Display", serif' }}>
            {title}
          </h3>
        </Link>
        
        <p className="text-sm text-text-dim line-clamp-3 mb-6 flex-1">
          {description}
        </p>
        
        <Link
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block text-sm font-semibold text-accent hover:text-accent-hover transition-colors uppercase tracking-wider"
        >
          Read Article →
        </Link>
      </div>
    </article>
  );
}
