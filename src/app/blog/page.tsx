'use client';

import React, { useState, useEffect } from 'react';
import { supabase } from '@/lib/supabase';
import { Article } from '@/lib/types';
import BlogCard from '@/components/BlogCard';
import BlogHero from '@/components/BlogHero';

export default function BlogPage() {
  const [articles, setArticles] = useState<Article[]>([]);
  const [filteredArticles, setFilteredArticles] = useState<Article[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTag, setSelectedTag] = useState<string | null>(null);
  const [allTags, setAllTags] = useState<string[]>([]);

  useEffect(() => {
    fetchArticles();
  }, []);

  useEffect(() => {
    filterArticles();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchQuery, selectedTag, articles]);

  async function fetchArticles() {
    const { data, error } = await supabase
      .from('articles')
      .select('*')
      .eq('published', true)
      .order('created_at', { ascending: false });

    if (error) {
      console.error('Error fetching articles:', error);
      setLoading(false);
      return;
    }

    setArticles(data || []);
    setLoading(false);

    const tags = new Set<string>();
    (data || []).forEach((article: Article) => {
      article.tags?.forEach((tag) => tags.add(tag));
    });
    setAllTags(Array.from(tags).sort());
  }

  function filterArticles() {
    let filtered = articles;

    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(
        (a) =>
          a.title.toLowerCase().includes(query) ||
          a.excerpt.toLowerCase().includes(query) ||
          a.author.toLowerCase().includes(query),
      );
    }

    if (selectedTag) {
      filtered = filtered.filter((a) => a.tags?.includes(selectedTag));
    }

    setFilteredArticles(filtered);
  }

  return (
    <>
      <BlogHero />

      <section style={{ background: 'var(--bg-raised)' }}>
        <div className="max-w-7xl mx-auto px-5 md:px-8 py-16">
          
          {/* Search & Filter */}
          <div className="flex flex-col md:flex-row gap-6 mb-12 p-6 rounded-lg border border-border bg-bg-surface shadow-sm">
            
            {/* Search input */}
            <div className="relative flex-1">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-text-muted">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>
              </span>
              <input
                type="text"
                placeholder="Search articles..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-3 text-sm outline-none transition-colors border border-border rounded bg-bg text-text focus:border-accent"
              />
            </div>

            {/* Tags */}
            <div className="flex flex-wrap gap-2 items-center">
              <span className="text-sm uppercase tracking-wider text-text-dim font-medium mr-2">Tags:</span>
              <button
                onClick={() => setSelectedTag(null)}
                className="text-xs font-mono px-3 py-1.5 rounded transition-colors border"
                style={{
                  background: selectedTag === null ? 'var(--accent)' : 'transparent',
                  color: selectedTag === null ? 'var(--bg)' : 'var(--text-dim)',
                  borderColor: selectedTag === null ? 'var(--accent)' : 'var(--border)',
                }}
              >
                All
              </button>
              {allTags.map((tag) => (
                <button
                  key={tag}
                  onClick={() => setSelectedTag(tag === selectedTag ? null : tag)}
                  className="text-xs font-mono px-3 py-1.5 rounded transition-colors border"
                  style={{
                    background: selectedTag === tag ? 'var(--accent)' : 'transparent',
                    color: selectedTag === tag ? 'var(--bg)' : 'var(--text-dim)',
                    borderColor: selectedTag === tag ? 'var(--accent)' : 'var(--border)',
                  }}
                >
                  {tag}
                </button>
              ))}
            </div>
          </div>

          {/* Articles */}
          {loading ? (
            <div className="space-y-6">
              {[1, 2, 3].map((i) => (
                <div
                  key={i}
                  className="h-48 rounded-lg border border-border bg-bg-surface animate-pulse"
                />
              ))}
            </div>
          ) : filteredArticles.length > 0 ? (
            <div className="space-y-6">
              {filteredArticles.map((article) => (
                <BlogCard key={article.id} article={article} />
              ))}
            </div>
          ) : (
            <div className="text-center py-24 rounded-lg border border-border bg-bg-surface">
              <h3 className="text-2xl text-text font-medium mb-4" style={{ fontFamily: '"Playfair Display", serif' }}>
                {searchQuery || selectedTag ? 'No articles found' : 'No articles available'}
              </h3>
              <p className="text-text-dim">
                {searchQuery || selectedTag
                  ? 'Try adjusting your search query or selected tags.'
                  : 'Check back soon for new insights and updates.'}
              </p>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
