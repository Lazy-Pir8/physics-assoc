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
          
          {/* Search & Filter - Drawn Box Style */}
          <div className="flex flex-col md:flex-row gap-6 mb-12 p-6 border-4 border-dashed rounded-[20px_255px_15px_225px] shadow-[4px_4px_0_var(--border)]" style={{ borderColor: 'var(--border)', background: 'var(--bg)' }}>
            
            {/* Search input */}
            <div className="relative flex-1">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-2xl" style={{ color: 'var(--text-muted)' }}>
                🔍
              </span>
              <input
                type="text"
                placeholder="Search articles..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-3 text-2xl outline-none transition-colors border-b-2 border-dashed bg-transparent"
                style={{
                  borderColor: 'var(--border)',
                  color: 'var(--text)',
                }}
              />
            </div>

            {/* Tags */}
            <div className="flex flex-wrap gap-2 items-center">
              <span className="text-2xl text-accent2 mr-2" style={{ transform: 'rotate(-2deg)' }}>Tags:</span>
              <button
                onClick={() => setSelectedTag(null)}
                className="tag text-xl"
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
                  className="tag text-xl"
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
                  className="h-32 border-4 border-dashed rounded-xl animate-pulse"
                  style={{ borderColor: 'var(--border)', background: 'var(--bg)' }}
                />
              ))}
            </div>
          ) : filteredArticles.length > 0 ? (
            <div className="space-y-4">
              {filteredArticles.map((article) => (
                <BlogCard key={article.id} article={article} />
              ))}
            </div>
          ) : (
            <div
              className="text-center py-20 border-4 border-dashed rounded-[255px_15px_225px_15px] shadow-[4px_4px_0_var(--border)]"
              style={{ borderColor: 'var(--border)', background: 'var(--bg)', transform: 'rotate(1deg)' }}
            >
              <h3 className="text-5xl text-accent3 mb-4 hover-scribble inline-block">
                {searchQuery || selectedTag ? 'Nothing found! 🕵️' : 'No articles yet! 📝'}
              </h3>
              <p className="text-3xl text-text-dim">
                {searchQuery || selectedTag
                  ? 'Try adjusting your search or filter.'
                  : 'Check back soon for amazing physics articles.'}
              </p>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
