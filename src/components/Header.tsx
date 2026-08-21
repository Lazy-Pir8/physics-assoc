'use client';

import React, { useState, useEffect } from 'react';
import { socialLinks, navigationLinks } from '@/constants';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import ThemeToggle from './ThemeToggle';

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  const isActive = (href: string) =>
    href === '/' ? pathname === '/' : pathname.startsWith(href);

  return (
    <header
      className="sticky top-0 z-50 transition-all duration-300"
      style={{
        background: scrolled ? 'var(--bg)' : 'transparent',
        borderBottom: scrolled ? '2px dashed var(--border)' : '2px dashed transparent',
      }}
    >
      <nav className="max-w-7xl mx-auto px-5 md:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Hand-drawn Logo */}
          <Link href="/" className="flex flex-col items-start group hover-scribble">
            <span
              className="text-4xl text-accent"
              style={{ lineHeight: 0.8 }}
            >
              Physics
            </span>
            <span
              className="text-2xl text-text-dim"
              style={{ marginLeft: '1rem', transform: 'rotate(-2deg)' }}
            >
              Assoc.
            </span>
          </Link>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-6">
            {navigationLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="nav-link"
                data-active={isActive(link.href) ? 'true' : undefined}
                {...(link.href.startsWith('http')
                  ? { target: '_blank', rel: 'noopener noreferrer' }
                  : {})}
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Right cluster */}
          <div className="hidden md:flex items-center gap-4">
            <div className="flex items-center gap-3">
              {socialLinks.map((social) => {
                const Icon = social.icon;
                return (
                  <a
                    key={social.name}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover-scribble"
                    style={{ color: 'var(--text-dim)', fontSize: '1.5rem' }}
                    aria-label={social.name}
                  >
                    <Icon />
                  </a>
                );
              })}
            </div>

            <div className="rule-v h-8" />
            <ThemeToggle />
          </div>

          {/* Mobile controls */}
          <div className="md:hidden flex items-center gap-4">
            <ThemeToggle />
            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              className="flex items-center justify-center hover-scribble"
              style={{ color: 'var(--text)', fontSize: '2rem' }}
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? '✕' : '☰'}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile menu */}
      {mobileOpen && (
        <div
          className="md:hidden"
          style={{
            background: 'var(--bg)',
            borderTop: '2px dashed var(--border)',
            borderBottom: '2px dashed var(--border)',
          }}
        >
          <div className="px-5 py-6 flex flex-col gap-2">
            {navigationLinks.map((link, i) => (
              <Link
                key={link.label}
                href={link.href}
                className="py-2 text-2xl hover-scribble block w-fit"
                style={{
                  color: isActive(link.href) ? 'var(--accent)' : 'var(--text)',
                }}
                {...(link.href.startsWith('http')
                  ? { target: '_blank', rel: 'noopener noreferrer' }
                  : {})}
              >
                {isActive(link.href) ? '→ ' : ''}{link.label}
              </Link>
            ))}
          </div>

          <div
            className="px-5 py-6 flex items-center gap-6"
            style={{ borderTop: '2px dashed var(--rule)' }}
          >
            {socialLinks.map((social) => {
              const Icon = social.icon;
              return (
                <a
                  key={social.name}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover-scribble"
                  style={{ color: 'var(--text-dim)', fontSize: '2rem' }}
                  aria-label={social.name}
                >
                  <Icon />
                </a>
              );
            })}
          </div>
        </div>
      )}
    </header>
  );
}
