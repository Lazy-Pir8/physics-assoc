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
    <main className="min-h-screen" style={{ background: 'var(--bg)' }}>
      {/* ── Hero ── */}
      <section
        className="relative overflow-hidden border-b-4 border-dashed"
        style={{ borderColor: 'var(--border)', minHeight: '40vh' }}
      >
        <div className="absolute inset-0 dot-grid" style={{ opacity: 0.3 }} />

        <div className="relative z-10 max-w-7xl mx-auto px-5 md:px-8 flex items-center justify-center" style={{ minHeight: '40vh' }}>
          <div className="text-center max-w-2xl">
            <h1 className="text-7xl md:text-8xl text-text mb-6 hover-scribble inline-block" style={{ transform: 'rotate(-2deg)' }}>
              The <span className="text-accent underline decoration-wavy">Newsletter</span>
            </h1>
            <p className="text-3xl text-text-dim" style={{ transform: 'rotate(1deg)' }}>
              Read our beautifully crafted physics newsletters. Download the PDFs or read them directly in your browser. 📖
            </p>
          </div>
        </div>

        {/* Scribbles */}
        <div className="absolute top-1/4 left-10 text-6xl text-accent2 opacity-40 hover-scribble" style={{ transform: 'rotate(-15deg)' }}>
          ✉️
        </div>
        <div className="absolute bottom-1/4 right-20 text-5xl text-accent3 opacity-50 hover-scribble" style={{ transform: 'rotate(20deg)' }}>
          λ
        </div>
      </section>

      {/* ── Newsletter List ── */}
      <section className="py-20 md:py-28" style={{ background: 'var(--bg-raised)' }}>
        <div className="max-w-5xl mx-auto px-5 md:px-8">
          
          <h2 className="text-5xl text-accent2 mb-12 hover-scribble inline-block" style={{ transform: 'rotate(2deg)' }}>Past Issues</h2>

          {loading ? (
             <div className="space-y-6">
             {[1, 2, 3].map((i) => (
               <div
                 key={i}
                 className="h-32 border-4 border-dashed rounded-xl animate-pulse"
                 style={{ borderColor: 'var(--border)', background: 'var(--bg)' }}
               />
             ))}
           </div>
          ) : newsletters.length > 0 ? (
            <div className="grid sm:grid-cols-2 gap-8">
              {newsletters.map((newsletter, i) => (
                <div
                  key={newsletter.id}
                  className="p-6 border-4 border-dashed bg-bg hover-scribble shadow-[4px_4px_0_var(--border)]"
                  style={{ 
                    borderColor: 'var(--border)',
                    transform: `rotate(${i % 2 === 0 ? 1 : -1}deg)`,
                    borderRadius: '255px 15px 225px 15px / 15px 225px 15px 255px',
                  }}
                >
                  <div className="flex justify-between items-start mb-4">
                    <span className="text-2xl text-accent font-bold">
                      {newsletter.issue || `Issue #${newsletters.length - i}`}
                    </span>
                    <span className="text-xl text-text-muted">
                      {new Date(newsletter.created_at).toLocaleDateString('en-US', {
                        month: 'short',
                        year: 'numeric',
                      })}
                    </span>
                  </div>
                  
                  <Link href={`/newsletter/${newsletter.slug}`}>
                    <h3 className="text-4xl text-text mb-3 hover:text-accent2 transition-colors">
                      {newsletter.title}
                    </h3>
                  </Link>
                  
                  <p className="text-2xl text-text-dim mb-6 line-clamp-2">
                    {newsletter.description}
                  </p>
                  
                  <div className="flex items-center gap-4 mt-auto">
                    <Link
                      href={`/newsletter/${newsletter.slug}`}
                      className="btn-accent text-xl py-1 px-4"
                    >
                      Read Now
                    </Link>
                    <a
                      href={newsletter.file_url}
                      download
                      className="text-xl text-accent3 underline decoration-dashed hover:text-accent transition-colors"
                    >
                      Download PDF ({formatBytes(newsletter.file_size_bytes)})
                    </a>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div
              className="text-center py-20 border-4 border-dashed rounded-[255px_15px_225px_15px] shadow-[4px_4px_0_var(--border)]"
              style={{ borderColor: 'var(--border)', background: 'var(--bg)', transform: 'rotate(-1deg)' }}
            >
              <h3 className="text-5xl text-accent3 mb-4 hover-scribble inline-block">
                No newsletters yet! 📮
              </h3>
              <p className="text-3xl text-text-dim">
                We're currently working on our first issue. Check back soon!
              </p>
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
