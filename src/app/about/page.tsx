import Image from 'next/image';
import Link from 'next/link';

export const metadata = {
  title: 'About Us - Physics Association | BITS Pilani',
  description:
    'Learn more about the Physics Association at BITS Pilani, our mission, and our team of passionate physics enthusiasts.',
};

export default function About() {
  const values = [
    { num: '01', title: 'Innovation', text: 'Pushing the boundaries of physics education through modern content and engaging discussions.' },
    { num: '02', title: 'Community', text: 'Building a vibrant community of physics enthusiasts at BITS Pilani.' },
    { num: '03', title: 'Excellence', text: 'Striving for the highest quality in our articles, events, and interactions.' },
    { num: '04', title: 'Accessibility', text: 'Making complex physics concepts accessible to everyone, regardless of background.' },
  ];

  const offerings = [
    { title: 'Blog Articles', text: 'In-depth articles covering quantum mechanics to cosmology.', link: '/blog', linkLabel: 'Read Articles', color: 'var(--accent)' },
    { title: 'Social Content', text: 'Engaging Instagram posts about fascinating physics phenomena.', link: 'https://www.instagram.com/bits_phyassoc/', linkLabel: 'Follow Us', external: true, color: 'var(--accent2)' },
    { title: 'Events & Talks', text: 'Seminars and interactive sessions with experts in physics.', link: '/', linkLabel: 'Learn More', color: 'var(--accent3)' },
  ];

  return (
    <main className="min-h-screen">
      {/* ── Hero ── */}
      <section
        className="relative overflow-hidden flex items-center"
        style={{ minHeight: '50vh', background: 'transparent' }}
      >
        <div className="relative z-10 max-w-7xl mx-auto px-5 md:px-8">
          <div className="max-w-3xl">
            <h1
              className="text-4xl md:text-6xl text-text mb-6 leading-tight"
              style={{ fontFamily: '"Playfair Display", serif' }}
            >
              Promoting the beautiful language of <span className="text-accent italic">physics</span>
            </h1>
            <div className="w-24 h-1 bg-accent rounded-full" />
          </div>
        </div>
      </section>

      {/* ── Mission ── */}
      <section style={{ background: 'var(--bg-raised)' }}>
        <div className="max-w-7xl mx-auto px-5 md:px-8 py-20 md:py-28">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            
            <div className="order-2 md:order-1 relative rounded-lg overflow-hidden shadow-2xl border border-border">
              <div className="relative aspect-[4/5]">
                <Image
                  src="https://raw.githubusercontent.com/bitsphyassoc/bitsphyassoc.github.io/main/assets/images/feature-image.jpg"
                  alt="Physics Association Team"
                  fill
                  className="object-cover grayscale hover:grayscale-0 transition-all duration-700"
                />
              </div>
            </div>

            <div className="order-1 md:order-2 flex flex-col">
              <h2 className="text-3xl md:text-4xl text-text mb-8 font-medium" style={{ fontFamily: '"Playfair Display", serif' }}>
                Our Mission
              </h2>
              
              <div className="space-y-6 text-lg text-text-dim leading-relaxed">
                <p>
                  We are a passionate group of students dedicated to promoting the beautiful language of
                  physics in all of its true glory. 
                </p>
                <p>
                  Based at BITS Pilani, we provide quality content through our blog, engaging
                  social media posts, and interactive events designed to spark curiosity and wonder.
                </p>
                <p>
                  Whether you're interested in quantum computing, cosmology, particle physics,
                  or any other field — we have something tailored just for you.
                </p>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ── Values ── */}
      <section style={{ background: 'transparent' }}>
        <div className="max-w-7xl mx-auto px-5 md:px-8 py-20 md:py-28 relative z-10">
          
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl text-text mb-4 font-medium" style={{ fontFamily: '"Playfair Display", serif' }}>
              Our Values
            </h2>
            <div className="w-24 h-1 bg-accent mx-auto rounded-full" />
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {values.map((v, i) => (
              <div
                key={v.num}
                className="p-8 rounded-xl border transition-colors hover:border-accent bg-bg-surface"
                style={{ borderColor: 'var(--border)' }}
              >
                <div className="flex items-start gap-6">
                  <span className="text-3xl font-light" style={{ color: `var(--accent${i === 0 ? '' : i === 1 ? '2' : i === 2 ? '3' : ''})`, fontFamily: '"Playfair Display", serif' }}>
                    {v.num}
                  </span>
                  <div>
                    <h3 className="text-xl font-semibold text-text mb-2">{v.title}</h3>
                    <p className="text-base text-text-dim leading-relaxed">
                      {v.text}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── What We Offer ── */}
      <section style={{ background: 'var(--bg-raised)' }}>
        <div className="max-w-7xl mx-auto px-5 md:px-8 py-20 md:py-28 text-center">
          
          <div className="mb-16">
            <h2 className="text-3xl md:text-4xl text-text mb-4 font-medium" style={{ fontFamily: '"Playfair Display", serif' }}>
              What We Offer
            </h2>
            <div className="w-24 h-1 bg-accent2 mx-auto rounded-full" />
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {offerings.map((item, i) => (
              <div 
                key={i} 
                className="p-8 rounded-xl border border-border shadow-lg flex flex-col items-center bg-bg-surface transition-transform hover:-translate-y-1"
              >
                <div 
                  className="w-16 h-16 rounded-full flex items-center justify-center mb-6"
                  style={{ background: `${item.color}20`, color: item.color }}
                >
                  <span className="text-2xl font-bold font-serif">{i + 1}</span>
                </div>
                <h3 className="text-xl font-semibold text-text mb-4">{item.title}</h3>
                <p className="text-base text-text-dim mb-8 flex-1 leading-relaxed">{item.text}</p>
                
                {item.external ? (
                  <a
                    href={item.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm font-semibold uppercase tracking-wider hover:text-accent transition-colors text-text"
                  >
                    {item.linkLabel} →
                  </a>
                ) : (
                  <Link
                    href={item.link}
                    className="text-sm font-semibold uppercase tracking-wider hover:text-accent transition-colors text-text"
                  >
                    {item.linkLabel} →
                  </Link>
                )}
              </div>
            ))}
          </div>

        </div>
      </section>
    </main>
  );
}
