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
    <article className="group flex flex-col hover-scribble">
      <Link
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        className="block relative bg-white p-3 pb-8 shadow-md transition-transform duration-300 group-hover:scale-105"
        style={{
          transform: `rotate(${Math.random() > 0.5 ? 2 : -2}deg)`,
        }}
      >
        {/* Tape piece */}
        <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-16 h-6 bg-white/60 backdrop-blur-sm shadow-sm z-10" style={{ transform: 'rotate(-3deg)' }} />

        <div className="relative aspect-[4/3] overflow-hidden border-2 border-dashed border-gray-300">
          <Image
            src={image}
            alt={title}
            fill
            className="object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
          />
        </div>
        
        <p className="absolute bottom-1 right-2 text-black text-xl">
          By {author}
        </p>
      </Link>

      <div className="mt-6 flex flex-col items-center text-center px-2">
        <Link href={url} target="_blank" rel="noopener noreferrer">
          <h3 className="text-3xl text-accent2 mb-3 leading-tight group-hover:text-accent transition-colors">
            {title}
          </h3>
        </Link>
        <p className="text-xl text-text-dim line-clamp-3 mb-4">
          {description}
        </p>
        
        <Link
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          className="text-2xl text-text underline decoration-wavy decoration-accent hover:text-accent transition-colors"
        >
          Read Article
        </Link>
      </div>
    </article>
  );
}
