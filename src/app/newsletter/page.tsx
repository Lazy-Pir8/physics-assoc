'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { supabase } from '@/lib/supabase';
import { Newsletter } from '@/lib/types';

export default function NewsletterPage() {
  const [newsletters, setNewsletters] = useState<Newsletter[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchNewsletters();
  }, []);

  async function fetchNewsletters() {
    const { data, error } = await supabase
      .from('newsletters')
      .select('*')
      .eq('published', true)
      .order('created_at', { ascending: false });

    if (error) {
      console.error('Error fetching newsletters:', error);
      setLoading(false);
      return;
    }

    setNewsletters(data || []);
    setLoading(false);
  }

  function formatBytes(bytes: number) {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(1)) + ' ' + sizes[i];
  }

  return (
    <main className="min-h-screen" style={{ background: 'transparent' }}>
      {/* ── Hero ── */}
      <section
        className="relative overflow-hidden flex items-center justify-center"
        style={{ minHeight: '40vh' }}
      >
        <div className="relative z-10 max-w-7xl mx-auto px-5 md:px-8 text-center">
          <div className="max-w-2xl mx-auto">
            <h1 className="text-4xl md:text-6xl text-text mb-6 font-medium" style={{ fontFamily: '"Playfair Display", serif' }}>
              The <span className="italic text-accent">Newsletter</span>
            </h1>
            <p className="text-lg md:text-xl text-text-dim leading-relaxed mb-8">
              Read our beautifully crafted physics newsletters. Download the PDFs or read them directly in your browser.
            </p>
            <div className="w-24 h-1 bg-accent mx-auto rounded-full" />
          </div>
        </div>
      </section>

      {/* ── Newsletter List ── */}
      <section className="py-20 md:py-28" style={{ background: 'var(--bg-raised)' }}>
        <div className="max-w-5xl mx-auto px-5 md:px-8">
          
          <h2 className="text-3xl text-text mb-12 font-medium" style={{ fontFamily: '"Playfair Display", serif' }}>
            Past Issues
          </h2>

          {loading ? (
             <div className="space-y-6">
             {[1, 2, 3].map((i) => (
               <div
                 key={i}
                 className="h-40 rounded-lg border border-border bg-bg-surface animate-pulse"
               />
             ))}
           </div>
          ) : newsletters.length > 0 ? (
            <div className="grid sm:grid-cols-2 gap-8">
              {newsletters.map((newsletter, i) => (
                <div
                  key={newsletter.id}
                  className="p-8 rounded-lg border border-border bg-bg-surface hover:border-accent hover:shadow-lg transition-all duration-300 flex flex-col"
                >
                  <div className="flex justify-between items-start mb-4">
                    <span className="text-sm uppercase tracking-widest font-semibold text-accent">
                      {newsletter.issue || `Issue #${newsletters.length - i}`}
                    </span>
                    <span className="text-xs text-text-muted font-mono uppercase">
                      {new Date(newsletter.created_at).toLocaleDateString('en-US', {
                        month: 'short',
                        year: 'numeric',
                      })}
                    </span>
                  </div>
                  
                  <Link href={`/newsletter/${newsletter.slug}`}>
                    <h3 
                      className="text-2xl text-text mb-3 hover:text-accent transition-colors font-medium leading-snug"
                      style={{ fontFamily: '"Playfair Display", serif' }}
                    >
                      {newsletter.title}
                    </h3>
                  </Link>
                  
                  <p className="text-sm text-text-dim mb-8 line-clamp-2 leading-relaxed">
                    {newsletter.description}
                  </p>
                  
                  <div className="flex items-center justify-between mt-auto border-t border-border pt-4">
                    <Link
                      href={`/newsletter/${newsletter.slug}`}
                      className="text-sm font-semibold uppercase tracking-wider text-text hover:text-accent transition-colors"
                    >
                      Read Now →
                    </Link>
                    <a
                      href={newsletter.file_url}
                      download
                      className="text-xs font-mono text-text-muted hover:text-accent transition-colors"
                    >
                      PDF ({formatBytes(newsletter.file_size_bytes)})
                    </a>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-24 rounded-lg border border-border bg-bg-surface">
              <h3 className="text-2xl text-text font-medium mb-4" style={{ fontFamily: '"Playfair Display", serif' }}>
                No newsletters available
              </h3>
              <p className="text-text-dim">
                We're currently working on our first issue. Check back soon!
              </p>
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
