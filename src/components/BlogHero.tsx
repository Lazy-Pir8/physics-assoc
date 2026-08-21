import React from 'react';

export default function BlogHero() {
  return (
    <section
      className="relative overflow-hidden flex items-center justify-center"
      style={{ minHeight: '40vh', background: 'transparent' }}
    >
      <div className="relative z-10 max-w-7xl mx-auto px-5 md:px-8 text-center">
        <div className="max-w-3xl mx-auto">
          <h1
            className="text-4xl md:text-6xl text-text mb-6 font-medium"
            style={{ fontFamily: '"Playfair Display", serif' }}
          >
            Insights & <span className="italic text-accent">Discoveries</span>
          </h1>
          <p className="text-lg md:text-xl text-text-dim leading-relaxed mb-8">
            Articles covering quantum mechanics, astrophysics, particle physics,
            and the fundamental forces that shape our universe.
          </p>
          <div className="w-24 h-1 bg-accent mx-auto rounded-full" />
        </div>
      </div>
    </section>
  );
}
