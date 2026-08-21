'use client';

import React, { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { supabase } from '@/lib/supabase';
import { Article } from '@/lib/types';
import MarkdownRenderer from '@/components/MarkdownRenderer';

export default function ArticlePage() {
  const params = useParams();
  const router = useRouter();
  const slug = params.slug as string;

  const [article, setArticle] = useState<Article | null>(null);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    fetchArticle();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [slug]);

  async function fetchArticle() {
    const { data, error } = await supabase
      .from('articles')
      .select('*')
      .eq('slug', slug)
      .eq('published', true)
      .single();

    if (error || !data) {
      setNotFound(true);
      setLoading(false);
      return;
    }

    setArticle(data as Article);
    setLoading(false);
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center" style={{ background: 'var(--bg)' }}>
        <div className="text-xl text-text-muted font-medium tracking-widest uppercase">Loading Article...</div>
      </div>
    );
  }

  if (notFound || !article) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center px-4 text-center" style={{ background: 'var(--bg)' }}>
        <h1 className="text-4xl text-text mb-4 font-semibold" style={{ fontFamily: '"Playfair Display", serif' }}>Article Not Found</h1>
        <p className="text-lg text-text-dim mb-8">The requested article may have been unpublished or removed.</p>
        <Link href="/blog" className="btn-accent">
          Return to Blog
        </Link>
      </div>
    );
  }

  const formattedDate = new Date(article.created_at).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  return (
    <article className="min-h-screen pt-12 pb-24" style={{ background: 'transparent' }}>
      
      {/* Header */}
      <header className="max-w-4xl mx-auto px-5 md:px-8 mb-12 relative z-10 text-center">
        <button
          onClick={() => router.push('/blog')}
          className="text-sm font-semibold uppercase tracking-wider text-text-muted hover:text-accent transition-colors mb-12 inline-flex items-center gap-2"
        >
          <span>←</span> Back to Articles
        </button>

        {article.tags && article.tags.length > 0 && (
          <div className="flex flex-wrap justify-center gap-2 mb-6">
            {article.tags.map((tag) => (
              <span key={tag} className="text-xs font-mono px-2 py-1 bg-border/20 rounded text-text-muted border border-border">
                {tag}
              </span>
            ))}
          </div>
        )}

        <h1 className="text-4xl md:text-5xl text-text mb-6 font-semibold leading-tight" style={{ fontFamily: '"Playfair Display", serif' }}>
          {article.title}
        </h1>

        <div className="flex flex-wrap justify-center items-center gap-x-4 gap-y-2 text-sm uppercase tracking-widest font-medium" style={{ color: 'var(--text-dim)' }}>
          <p className="text-accent">
            {article.author}
          </p>
          <div className="w-1 h-1 rounded-full bg-border" />
          <p>{formattedDate}</p>
        </div>
      </header>

      {/* Cover Image */}
      {article.cover_image && (
        <div className="max-w-5xl mx-auto px-5 md:px-8 mb-16 relative z-10">
          <div className="relative aspect-[21/9] md:aspect-[2.5/1] overflow-hidden rounded-xl border border-border shadow-lg">
            <Image
              src={article.cover_image}
              alt={article.title}
              fill
              className="object-cover"
              priority
            />
          </div>
        </div>
      )}

      {/* Content */}
      <div className="max-w-3xl mx-auto px-5 md:px-8 relative z-10">
        <div className="p-8 md:p-12 rounded-xl border border-border bg-bg-surface shadow-sm">
          <MarkdownRenderer content={article.content} />
        </div>
      </div>
    </article>
  );
}
