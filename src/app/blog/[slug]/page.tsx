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
        <div className="text-4xl text-accent hover-scribble">Loading notes... 📝</div>
      </div>
    );
  }

  if (notFound || !article) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center px-4 text-center" style={{ background: 'var(--bg)' }}>
        <h1 className="text-6xl text-accent3 mb-4 hover-scribble" style={{ transform: 'rotate(-2deg)' }}>Article not found! 🕵️</h1>
        <p className="text-3xl text-text-dim mb-8">It may have been unpublished or removed.</p>
        <Link href="/blog" className="btn-accent">
          Back to Blog ➔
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
    <article className="min-h-screen pt-12 pb-24" style={{ background: 'var(--bg)' }}>
      <div className="absolute inset-0 dot-grid" style={{ opacity: 0.3 }} />
      
      {/* Header */}
      <header className="max-w-4xl mx-auto px-5 md:px-8 mb-16 relative z-10">
        <button
          onClick={() => router.push('/blog')}
          className="text-2xl text-text-muted hover:text-accent transition-colors mb-8 inline-flex items-center gap-2 hover-scribble"
        >
          <span>←</span> Back to Articles
        </button>

        {article.tags && article.tags.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-6">
            {article.tags.map((tag) => (
              <span key={tag} className="tag text-xl">
                #{tag}
              </span>
            ))}
          </div>
        )}

        <h1 className="text-6xl md:text-7xl text-text mb-6 hover-scribble inline-block" style={{ transform: 'rotate(1deg)' }}>
          {article.title}
        </h1>

        <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-2xl" style={{ color: 'var(--text-dim)' }}>
          <p className="flex items-center gap-2">
            <span className="text-accent2">✎</span> {article.author}
          </p>
          <div className="w-1.5 h-1.5 rounded-full bg-border" />
          <p>{formattedDate}</p>
        </div>
      </header>

      {/* Cover Image */}
      {article.cover_image && (
        <div className="max-w-5xl mx-auto px-5 md:px-8 mb-16 relative z-10">
          <div className="relative aspect-[21/9] md:aspect-[2.5/1] overflow-hidden bg-white p-3 shadow-xl hover-scribble border-2 border-dashed border-gray-400" style={{ transform: 'rotate(-1deg)' }}>
            <div className="absolute -top-4 left-1/4 w-24 h-8 bg-white/50 backdrop-blur-sm z-10" style={{ transform: 'rotate(4deg)' }} />
            <div className="absolute -bottom-4 right-1/4 w-24 h-8 bg-white/50 backdrop-blur-sm z-10" style={{ transform: 'rotate(-4deg)' }} />
            <Image
              src={article.cover_image}
              alt={article.title}
              fill
              className="object-cover sepia-[.2]"
              priority
            />
          </div>
        </div>
      )}

      {/* Content */}
      <div className="max-w-3xl mx-auto px-5 md:px-8 relative z-10">
        <MarkdownRenderer content={article.content} />
      </div>
    </article>
  );
}
