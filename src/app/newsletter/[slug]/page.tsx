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
      <div className="text-lg text-text-muted font-medium tracking-widest uppercase">Loading Document...</div>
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
      <div className="min-h-screen flex items-center justify-center" style={{ background: 'transparent' }}>
        <div className="text-lg text-text-muted font-medium tracking-widest uppercase">Searching Archives...</div>
      </div>
    );
  }

  if (notFound || !newsletter) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center px-4 text-center" style={{ background: 'transparent' }}>
        <h1 className="text-4xl text-text mb-4 font-semibold" style={{ fontFamily: '"Playfair Display", serif' }}>Newsletter Not Found</h1>
        <p className="text-lg text-text-dim mb-8">The requested issue may have been unpublished or removed.</p>
        <Link
          href="/newsletter"
          className="btn-accent"
        >
          Return to Newsletters
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-12 pb-24" style={{ background: 'transparent' }}>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto mb-10 text-center">
          <button
            onClick={() => router.push('/newsletter')}
            className="text-sm font-semibold uppercase tracking-wider text-text-muted hover:text-accent transition-colors mb-8 inline-flex items-center gap-2"
          >
            <span>←</span> Back to Newsletters
          </button>
          
          <div className="mb-4">
            {newsletter.issue && (
              <span className="text-sm uppercase tracking-widest font-semibold text-accent border border-accent/30 px-3 py-1 rounded-full">
                {newsletter.issue}
              </span>
            )}
          </div>
          
          <h1 className="text-4xl md:text-5xl text-text mb-6 font-semibold" style={{ fontFamily: '"Playfair Display", serif' }}>
            {newsletter.title}
          </h1>
          
          {newsletter.description && (
            <p className="text-lg text-text-dim mt-4 max-w-2xl mx-auto leading-relaxed">
              {newsletter.description}
            </p>
          )}
        </div>

        <div className="max-w-5xl mx-auto border border-border rounded-xl p-4 md:p-8 bg-bg-surface shadow-sm">
          <PdfViewer url={newsletter.file_url} />
        </div>
      </div>
    </div>
  );
}
