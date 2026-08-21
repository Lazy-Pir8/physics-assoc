import type { Metadata } from 'next';
import './globals.css';
import { Toaster } from 'react-hot-toast';
import { Header, Footer, ThemeProvider } from '@/components';
import ParticleBackground from '@/components/ParticleBackground';

export const metadata: Metadata = {
  title: 'Physics Association | BITS Pilani',
  description:
    'Promoting the beautiful language of physics at BITS Pilani. Explore articles, events, and insights from our community of physics enthusiasts.',
  keywords: [
    'physics',
    'BITS Pilani',
    'association',
    'quantum computing',
    'science',
  ],
  authors: [{ name: 'Physics Association' }],
  creator: 'Physics Association',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://bitsphyassoc.github.io',
    title: 'Physics Association | BITS Pilani',
    description:
      'Promoting the beautiful language of physics at BITS Pilani.',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Playfair+Display:ital,wght@0,400;0,600;1,400;1,600&family=JetBrains+Mono:wght@400;500&display=swap"
          rel="stylesheet"
        />
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem('pa-theme');var d=window.matchMedia('(prefers-color-scheme:dark)').matches;var v=t||(d?'dark':'light');if(v==='light')document.documentElement.classList.add('light');}catch(e){}})();`,
          }}
        />
      </head>
      <body className="antialiased">
        <ThemeProvider>
          <ParticleBackground />
          <Toaster
            position="top-right"
            containerStyle={{ top: 80, zIndex: 9999 }}
            toastOptions={{
              duration: 4500,
              style: {
                background: 'var(--bg-surface)',
                color: 'var(--text)',
                border: '1px solid var(--border)',
                maxWidth: '420px',
                fontFamily: '"Inter", sans-serif',
                fontSize: '0.9rem',
              },
            }}
          />
          <Header />
          <main className="relative">{children}</main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
