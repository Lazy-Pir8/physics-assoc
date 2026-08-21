import { Banner, ArticleCard } from '@/components';
import { featuredArticles, aboutContent } from '@/constants';
import Image from 'next/image';
import Link from 'next/link';

export default function Home() {
  return (
    <>
      <Banner />

      {/* ── About — sketchbook style ── */}
      <section style={{ background: 'var(--bg-raised)', borderColor: 'var(--border)' }} className="border-t-4 border-dashed">
        <div className="max-w-7xl mx-auto px-5 md:px-8 py-20 md:py-28">
          
          <div className="text-center mb-12">
            <h2 className="text-5xl text-accent2 inline-block relative hover-scribble" style={{ transform: 'rotate(-2deg)' }}>
              About Us
              <div className="absolute -bottom-2 left-0 w-full h-1 bg-accent2 rounded-full" style={{ transform: 'rotate(1deg)' }} />
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Image as a polaroid/taped photo */}
            <div className="relative group">
              <div
                className="relative overflow-hidden bg-white p-4 pb-12 shadow-xl hover-scribble"
                style={{
                  transform: 'rotate(2deg)',
                  transition: 'transform 0.3s',
                }}
              >
                <div className="relative aspect-[4/3]">
                  <Image
                    src={aboutContent.image}
                    alt="Physics Association team"
                    fill
                    className="object-cover"
                  />
                </div>
                <p className="absolute bottom-3 left-0 w-full text-center text-black text-xl" style={{ fontFamily: '"Slackside One", cursive' }}>
                  The Team!
                </p>
              </div>
              {/* Tape */}
              <div className="absolute -top-4 left-1/2 -translate-x-1/2 w-24 h-8 bg-white/50 backdrop-blur-sm" style={{ transform: 'rotate(-4deg)' }} />
            </div>

            {/* Text */}
            <div className="flex flex-col items-start">
              <h3 className="text-4xl text-text mb-6 leading-tight" style={{ transform: 'rotate(1deg)' }}>
                A bunch of nerds promoting the beautiful language of physics!
              </h3>
              <p
                className="mb-8 text-2xl text-text-dim"
              >
                {aboutContent.description}
              </p>
              <Link href="/about" className="btn-accent">
                Read More ➔
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── Events — Sticky note style ── */}
      <section style={{ background: 'var(--bg)' }}>
        <div className="max-w-7xl mx-auto px-5 md:px-8 py-20 md:py-28">
          
          <div className="text-center mb-12">
            <h2 className="text-5xl text-accent3 inline-block relative hover-scribble" style={{ transform: 'rotate(1deg)' }}>
              Events
              <div className="absolute -bottom-2 left-0 w-full h-1 bg-accent3 rounded-full" style={{ transform: 'rotate(-2deg)' }} />
            </h2>
          </div>

          <div className="flex justify-center">
            <div
              className="p-10 max-w-xl w-full text-center hover-scribble shadow-xl"
              style={{
                background: 'var(--accent)',
                color: 'var(--bg)',
                transform: 'rotate(-2deg)',
                borderRadius: '2px 15px 4px 20px',
              }}
            >
              <p className="text-2xl mb-4 font-bold" style={{ opacity: 0.7 }}>
                STATUS: UPCOMING
              </p>
              <h3 className="text-4xl mb-6">
                Exciting new physics events and seminars are being planned!
              </h3>
              <p className="text-2xl">
                Check back soon. 🚀
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── Featured Articles ── */}
      <section style={{ background: 'var(--bg-raised)', borderColor: 'var(--border)' }} className="border-t-4 border-dashed">
        <div className="max-w-7xl mx-auto px-5 md:px-8 py-20 md:py-28">
          
          <div className="flex flex-col sm:flex-row items-center justify-between gap-6 mb-16">
            <h2 className="text-5xl text-accent inline-block relative hover-scribble" style={{ transform: 'rotate(-1deg)' }}>
              Featured Articles
              <div className="absolute -bottom-2 left-0 w-full h-1 bg-accent rounded-full" style={{ transform: 'rotate(1deg)' }} />
            </h2>
            <Link
              href="/blog"
              className="btn-outline text-2xl"
            >
              All Articles ➔
            </Link>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {featuredArticles.map((article) => (
              <ArticleCard key={article.id} {...article} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
