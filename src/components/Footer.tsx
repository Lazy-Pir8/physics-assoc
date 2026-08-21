import React from 'react';
import { socialLinks } from '@/constants';
import Link from 'next/link';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer
      className="relative z-10"
      style={{
        background: 'var(--bg)',
        borderTop: '4px dashed var(--border)',
      }}
    >
      <div className="max-w-7xl mx-auto px-5 md:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-8 py-16">
          
          {/* Brand */}
          <div className="md:col-span-5">
            <h3
              className="text-5xl text-accent2 hover-scribble inline-block mb-4"
              style={{ transform: 'rotate(-2deg)' }}
            >
              Physics Association
            </h3>
            <p className="text-2xl text-text-dim mt-2">
              Promoting the beautiful language of physics at BITS Pilani.
              A community of passionate nerds exploring the universe!
            </p>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-3 md:col-start-7">
            <p className="text-3xl text-accent3 mb-4 underline decoration-wavy">
              Navigate
            </p>
            <ul className="space-y-3">
              {[
                { label: 'Home', href: '/' },
                { label: 'About', href: '/about' },
                { label: 'Blog', href: '/blog' },
                { label: 'Newsletter', href: '/newsletter' },
              ].map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="text-2xl text-text hover:text-accent transition-colors hover-scribble inline-block"
                  >
                    ➔ {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Social */}
          <div className="md:col-span-3">
            <p className="text-3xl text-accent mb-4 underline decoration-wavy">
              Connect
            </p>
            <div className="flex flex-wrap gap-4">
              {socialLinks.map((social) => {
                const Icon = social.icon;
                return (
                  <a
                    key={social.name}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-12 h-12 flex items-center justify-center text-3xl hover-scribble shadow-[3px_3px_0_var(--border)]"
                    style={{
                      border: '2px dashed var(--border)',
                      color: 'var(--text-dim)',
                      borderRadius: '50% 40% 50% 40%',
                      background: 'var(--bg-surface)'
                    }}
                    aria-label={social.name}
                  >
                    <Icon />
                  </a>
                );
              })}
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div
          className="py-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-center text-xl text-text-muted"
          style={{ borderTop: '2px dashed var(--rule)' }}
        >
          <p>
            © {currentYear} Physics Association, BITS Pilani.
          </p>
          <p className="hover-scribble">
            Made with ☕ and <span className="text-accent3">math</span>.
          </p>
        </div>
      </div>
    </footer>
  );
}
