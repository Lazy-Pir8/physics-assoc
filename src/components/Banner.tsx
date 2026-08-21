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
      style={{ minHeight: 'calc(100vh - 80px)', background: 'var(--bg)' }}
    >
      <div className="absolute inset-0 dot-grid" style={{ opacity: 0.5 }} />

      {/* Decorative scribbles */}
      <div
        className="absolute select-none hidden lg:block hover-scribble"
        style={{
          top: '20%',
          right: '15%',
          fontSize: '3rem',
          color: 'var(--accent2)',
          opacity: 0.6,
          transform: 'rotate(12deg)',
        }}
      >
        E = mc²
      </div>

      <div
        className="absolute select-none hidden lg:block hover-scribble"
        style={{
          bottom: '15%',
          left: '10%',
          fontSize: '4rem',
          color: 'var(--accent3)',
          opacity: 0.5,
          transform: 'rotate(-15deg)',
        }}
      >
        ∫ f(x) dx
      </div>

      {/* Main content */}
      <div className="relative z-10 max-w-7xl mx-auto px-5 md:px-8 w-full">
        <div className="max-w-4xl mx-auto text-center" style={{ padding: '8vh 0' }}>
          
          <h1 className="text-accent mb-8" style={{ fontSize: 'var(--title-size, 4rem)', lineHeight: 1.1, transform: 'rotate(-2deg)' }}>
            Physics Association <br/>
            <span className="text-text" style={{ fontSize: '0.7em' }}>@ BITS Pilani</span>
          </h1>

          <div
            className="p-8 md:p-12"
            style={{
              border: '3px dashed var(--border)',
              borderRadius: '255px 15px 225px 15px / 15px 225px 15px 255px',
              background: 'var(--bg-raised)',
              transform: 'rotate(1deg)',
            }}
          >
            <div
              style={{
                transition: 'opacity 0.3s ease, transform 0.3s ease',
                opacity: visible ? 1 : 0,
                transform: visible ? 'scale(1)' : 'scale(0.95)',
              }}
            >
              <blockquote className="mb-4">
                <p
                  className="text-text"
                  style={{
                    fontSize: 'clamp(2rem, 4vw, 3.5rem)',
                    lineHeight: 1.2,
                  }}
                >
                  "{q.text}"
                </p>
              </blockquote>
              <p
                className="text-accent2 text-2xl"
                style={{ textAlign: 'right' }}
              >
                — {q.author}
              </p>
            </div>
          </div>

          {/* Quote dots (chalk dashes) */}
          <div className="flex justify-center gap-3 mt-12">
            {quotes.map((_, i) => (
              <button
                key={i}
                onClick={() => go(i)}
                className="transition-all duration-300"
                style={{
                  width: i === qi ? '30px' : '15px',
                  height: '4px',
                  background: i === qi ? 'var(--accent)' : 'var(--border)',
                  borderRadius: '10px',
                  transform: `rotate(${i % 2 === 0 ? '2deg' : '-2deg'})`,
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
