'use client';

import React, { useState, useEffect, useCallback } from 'react';
import { quotes } from '@/constants';

export default function Banner() {
  const [qi, setQi] = useState(0);
  const [visible, setVisible] = useState(true);

  const go = useCallback(
    (next: number) => {
      setVisible(false);
      setTimeout(() => {
        setQi(next);
        setVisible(true);
      }, 300);
    },
    [],
  );

  useEffect(() => {
    const id = setInterval(() => {
      go((qi + 1) % quotes.length);
    }, 7000);
    return () => clearInterval(id);
  }, [qi, go]);

  const q = quotes[qi];

  return (
    <section
      className="relative overflow-hidden flex flex-col justify-center"
      style={{ minHeight: 'calc(100vh - 80px)' }}
    >
      {/* Decorative math symbols - clean and subtle */}
      <div
        className="absolute select-none hidden lg:block font-mono"
        style={{
          top: '20%',
          right: '10%',
          fontSize: '1rem',
          color: 'var(--text-muted)',
          opacity: 0.3,
          letterSpacing: '0.1em',
        }}
      >
        E = mc²
      </div>

      <div
        className="absolute select-none hidden lg:block font-mono"
        style={{
          bottom: '20%',
          left: '10%',
          fontSize: '1rem',
          color: 'var(--text-muted)',
          opacity: 0.3,
          letterSpacing: '0.1em',
        }}
      >
        iℏ ∂ψ/∂t = Hψ
      </div>

      {/* Main content */}
      <div className="relative z-10 max-w-7xl mx-auto px-5 md:px-8 w-full">
        <div className="max-w-4xl mx-auto text-center" style={{ padding: '8vh 0' }}>
          
          <h1 
            className="mb-8" 
            style={{ 
              fontFamily: '"Playfair Display", serif',
              fontSize: 'clamp(2.5rem, 6vw, 4.5rem)',
              lineHeight: 1.1,
              color: 'var(--text)'
            }}
          >
            Explore the <span style={{ fontStyle: 'italic', color: 'var(--accent)' }}>Universe</span>
          </h1>

          <div
            className="p-8 md:p-12"
            style={{
              background: 'var(--bg-surface)',
              border: '1px solid var(--border)',
              borderRadius: '8px',
              backdropFilter: 'blur(8px)',
            }}
          >
            <div
              style={{
                transition: 'opacity 0.5s ease',
                opacity: visible ? 1 : 0,
              }}
            >
              <blockquote className="mb-6">
                <p
                  style={{
                    fontFamily: '"Playfair Display", serif',
                    fontSize: 'clamp(1.5rem, 3vw, 2.2rem)',
                    fontStyle: 'italic',
                    lineHeight: 1.4,
                    color: 'var(--text-dim)',
                  }}
                >
                  "{q.text}"
                </p>
              </blockquote>
              <p
                className="font-medium tracking-wide uppercase text-sm"
                style={{ color: 'var(--accent)' }}
              >
                — {q.author}
              </p>
            </div>
          </div>

          {/* Quote dots */}
          <div className="flex justify-center gap-3 mt-12">
            {quotes.map((_, i) => (
              <button
                key={i}
                onClick={() => go(i)}
                className="transition-all duration-300"
                style={{
                  width: i === qi ? '32px' : '8px',
                  height: '8px',
                  background: i === qi ? 'var(--accent)' : 'var(--border)',
                  borderRadius: '4px',
                }}
                aria-label={`Quote ${i + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
