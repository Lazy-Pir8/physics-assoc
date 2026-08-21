import React from 'react';

export default function BlogHero() {
  return (
    <section
      className="relative overflow-hidden border-b-4 border-dashed"
      style={{ background: 'var(--bg)', minHeight: '40vh', borderColor: 'var(--border)' }}
    >
      <div className="absolute inset-0 dot-grid" style={{ opacity: 0.4 }} />

      <div
        className="relative z-10 max-w-7xl mx-auto px-5 md:px-8 flex items-center justify-center"
        style={{ minHeight: '40vh' }}
      >
        <div className="text-center max-w-3xl">
          <h1
            className="text-7xl md:text-8xl text-text mb-4 hover-scribble inline-block"
            style={{ transform: 'rotate(2deg)' }}
          >
            Explore the <span className="text-accent underline decoration-dashed">Universe</span>
          </h1>
          <p
            className="text-3xl text-text-dim"
            style={{ transform: 'rotate(-1deg)' }}
          >
            Articles covering quantum mechanics, astrophysics, particle physics,
            and the fundamental forces that shape our universe. 🪐
          </p>
        </div>
      </div>

      <div
        className="absolute hidden lg:block hover-scribble"
        style={{
          right: '8%',
          bottom: '20%',
          fontSize: '6rem',
          color: 'var(--accent3)',
          opacity: 0.5,
          transform: 'rotate(-20deg)',
        }}
      >
        Δx Δp ≥ ℏ/2
      </div>
    </section>
  );
}
