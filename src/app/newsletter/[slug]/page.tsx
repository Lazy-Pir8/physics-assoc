'use client';

import React, { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import dynamic from 'next/dynamic';
import { supabase } from '@/lib/supabase';
import { Newsletter } from '@/lib/types';

const PdfViewer = dynamic(() => import('@/components/PdfViewer'), {
  ssr: false,
  loading: () => (
    <div className="py-24 flex items-center justify-center">
      <div className="text-4xl text-accent hover-scribble">Loading PDF... ⏳</div>
    </div>
  ),
});

export default function NewsletterViewerPage() {
  const params = useParams();
  const router = useRouter();
  const slug = params.slug as string;

  const [newsletter, setNewsletter] = useState<Newsletter | null>(null);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    fetchNewsletter();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [slug]);

  async function fetchNewsletter() {
    const { data, error } = await supabase
      .from('newsletters')
      .select('*')
      .eq('slug', slug)
      .eq('published', true)
      .single();

    if (error || !data) {
      setNotFound(true);
      setLoading(false);
      return;
    }

    setNewsletter(data as Newsletter);
    setLoading(false);
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center" style={{ background: 'var(--bg)' }}>
        <div className="text-4xl text-accent hover-scribble">Searching archives... 🔍</div>
      </div>
    );
  }

  if (notFound || !newsletter) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center px-4 text-center" style={{ background: 'var(--bg)' }}>
        <h1 className="text-6xl text-accent3 mb-4 hover-scribble" style={{ transform: 'rotate(2deg)' }}>Newsletter not found! 📭</h1>
        <p className="text-3xl text-text-dim mb-8">It may have been unpublished or removed.</p>
        <Link
          href="/newsletter"
          className="btn-accent"
        >
          Back to Newsletters
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-12 pb-24" style={{ background: 'var(--bg)' }}>
      <div className="absolute inset-0 dot-grid" style={{ opacity: 0.3 }} />

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto mb-10 text-center">
          <button
            onClick={() => router.push('/newsletter')}
            className="text-2xl text-text-muted hover:text-accent transition-colors mb-6 inline-flex items-center gap-2 hover-scribble"
          >
            <span>←</span> Back to Newsletters
          </button>
          
          <div className="mb-2">
            {newsletter.issue && (
              <span className="text-3xl text-accent font-bold" style={{ transform: 'rotate(-2deg)', display: 'inline-block' }}>
                {newsletter.issue}
              </span>
            )}
          </div>
          
          <h1 className="text-6xl md:text-7xl text-text mb-4 hover-scribble inline-block" style={{ transform: 'rotate(1deg)' }}>
            {newsletter.title}
          </h1>
          
          {newsletter.description && (
            <p className="text-3xl text-text-dim mt-4 max-w-2xl mx-auto">
              {newsletter.description}
            </p>
          )}
        </div>

        <div className="max-w-5xl mx-auto border-4 border-dashed rounded-xl p-4 md:p-8" style={{ borderColor: 'var(--border)', background: 'var(--bg-raised)', transform: 'rotate(-1deg)' }}>
          <PdfViewer url={newsletter.file_url} />
        </div>
      </div>
    </div>
  );
}
