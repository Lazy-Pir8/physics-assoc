import React from 'react';

interface SectionHeadingProps {
  title: string;
  subtitle?: string;
  link?: {
    text: string;
    href: string;
  };
  centered?: boolean;
}

export default function SectionHeading({
  title,
  subtitle,
  link,
  centered = false,
}: SectionHeadingProps) {
  return (
    <div className={`pb-8 mb-12 ${centered ? 'text-center' : ''}`}>
      {/* Eyebrow line */}
      <div
        className={`flex items-center gap-3 mb-4 ${centered ? 'justify-center' : ''}`}
      >
        <div
          style={{
            width: '32px',
            height: '3px',
            background: 'linear-gradient(90deg, #fca311, #fb8500)',
            borderRadius: '9999px',
          }}
        />
        <div
          style={{
            width: '8px',
            height: '8px',
            borderRadius: '50%',
            background: 'var(--accent)',
            boxShadow: '0 0 8px rgba(252,163,17,0.6)',
          }}
        />
        <div
          style={{
            width: '16px',
            height: '3px',
            background: 'linear-gradient(90deg, #fb8500, transparent)',
            borderRadius: '9999px',
          }}
        />
      </div>

      <h2
        className="section-heading mb-2"
        style={{
          fontSize: 'clamp(1.75rem, 3.5vw, 2.75rem)',
          color: 'var(--text-primary)',
          lineHeight: 1.15,
        }}
      >
        {title}
      </h2>

      {/* Bottom gradient border */}
      <div
        className={`mt-4 h-px ${centered ? 'mx-auto' : ''}`}
        style={{
          width: centered ? '80px' : '100%',
          background: centered
            ? 'linear-gradient(90deg, transparent, var(--accent), transparent)'
            : 'linear-gradient(90deg, var(--accent), var(--border-accent), transparent)',
          opacity: 0.5,
        }}
      />

      {subtitle && (
        <p
          className="mt-4 text-lg"
          style={{
            color: 'var(--text-secondary)',
            fontFamily: 'Inter, sans-serif',
          }}
        >
          {subtitle}
        </p>
      )}

      {link && (
        <a
          href={link.href}
          className="mt-4 inline-flex items-center gap-1 font-semibold transition-colors"
          style={{
            color: 'var(--accent)',
            fontFamily: 'Inter, sans-serif',
          }}
        >
          {link.text} →
        </a>
      )}
    </div>
  );
}
