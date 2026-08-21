import Image from 'next/image';
import Link from 'next/link';

export const metadata = {
  title: 'About Us - Physics Association | BITS Pilani',
  description:
    'Learn more about the Physics Association at BITS Pilani, our mission, and our team of passionate physics enthusiasts.',
};

export default function About() {
  const values = [
    { num: '01.', title: 'Innovation', text: 'Pushing the boundaries of physics education through modern content and engaging discussions.' },
    { num: '02.', title: 'Community', text: 'Building a vibrant community of physics enthusiasts at BITS Pilani.' },
    { num: '03.', title: 'Excellence', text: 'Striving for the highest quality in our articles, events, and interactions.' },
    { num: '04.', title: 'Accessibility', text: 'Making complex physics concepts accessible to everyone, regardless of background.' },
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
        className="relative overflow-hidden border-b-4 border-dashed"
        style={{ background: 'var(--bg)', minHeight: '50vh', borderColor: 'var(--border)' }}
      >
        <div className="absolute inset-0 dot-grid" style={{ opacity: 0.5 }} />

        {/* Scribbles */}
        <div className="absolute top-1/4 right-10 text-6xl text-accent2 opacity-50 hover-scribble" style={{ transform: 'rotate(15deg)' }}>
          F = ma
        </div>
        <div className="absolute bottom-10 left-20 text-5xl text-accent3 opacity-40 hover-scribble" style={{ transform: 'rotate(-10deg)' }}>
          ∇ × E = -∂B/∂t
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-5 md:px-8 flex items-center" style={{ minHeight: '50vh' }}>
          <div className="text-center w-full">
            <h1
              className="text-7xl md:text-8xl text-text hover-scribble inline-block"
              style={{ transform: 'rotate(-2deg)' }}
            >
              Promoting the beautiful <br/>
              language of <span className="text-accent underline decoration-wavy">physics</span>
            </h1>
          </div>
        </div>
      </section>

      {/* ── Mission ── */}
      <section style={{ background: 'var(--bg-raised)', borderColor: 'var(--border)' }} className="border-b-4 border-dashed">
        <div className="max-w-7xl mx-auto px-5 md:px-8 py-20 md:py-28">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            
            <div className="order-2 md:order-1 relative group">
               <div
                className="relative overflow-hidden bg-white p-4 pb-16 shadow-xl hover-scribble"
                style={{
                  transform: 'rotate(-3deg)',
                  transition: 'transform 0.3s',
                }}
              >
                <div className="relative aspect-[4/5] border-2 border-dashed border-gray-400">
                  <Image
                    src="https://raw.githubusercontent.com/bitsphyassoc/bitsphyassoc.github.io/main/assets/images/feature-image.jpg"
                    alt="Physics Association Team"
                    fill
                    className="object-cover sepia-[.3]"
                  />
                </div>
                <p className="absolute bottom-4 left-0 w-full text-center text-black text-2xl">
                  Our amazing team!
                </p>
              </div>
              <div className="absolute -top-4 right-1/4 w-20 h-8 bg-accent/40 backdrop-blur-sm" style={{ transform: 'rotate(12deg)' }} />
            </div>

            <div className="order-1 md:order-2 flex flex-col">
              <h2 className="text-6xl text-accent3 mb-8 hover-scribble" style={{ transform: 'rotate(1deg)' }}>Our Mission</h2>
              
              <div className="space-y-6 text-3xl text-text-dim leading-relaxed">
                <p>
                  We are a bunch of passionate nerds trying to promote the beautiful language of
                  physics in all of its true glory. 
                </p>
                <p>
                  Based at BITS Pilani, we provide quality content through our blog, engaging
                  Instagram posts, and interactive events.
                </p>
                <p>
                  Whether you're interested in quantum computing, cosmology, particle physics,
                  or any other field — <span className="text-accent underline decoration-dashed">we have something for you!</span>
                </p>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ── Values ── */}
      <section style={{ background: 'var(--bg)', borderColor: 'var(--border)' }} className="border-b-4 border-dashed">
        <div className="absolute inset-0 dot-grid" style={{ opacity: 0.3 }} />
        <div className="max-w-7xl mx-auto px-5 md:px-8 py-20 md:py-28 relative z-10">
          
          <h2 className="text-6xl text-center text-accent2 mb-16 hover-scribble" style={{ transform: 'rotate(-1deg)' }}>Our Values</h2>

          <div className="grid md:grid-cols-2 gap-12">
            {values.map((v, i) => (
              <div
                key={v.num}
                className="p-8 border-4 border-dashed rounded-3xl hover-scribble shadow-[8px_8px_0_var(--border)] bg-bg-raised"
                style={{ 
                  borderColor: `var(--accent${i === 0 ? '' : i === 1 ? '2' : i === 2 ? '3' : ''})`,
                  transform: `rotate(${i % 2 === 0 ? 1 : -1}deg)` 
                }}
              >
                <div className="flex items-start gap-4">
                  <span className="text-4xl" style={{ color: `var(--accent${i === 0 ? '' : i === 1 ? '2' : i === 2 ? '3' : ''})` }}>
                    {v.num}
                  </span>
                  <div>
                    <h3 className="text-4xl text-text mb-2">{v.title}</h3>
                    <p className="text-2xl text-text-dim">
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
          
          <h2 className="text-6xl text-text mb-16 hover-scribble" style={{ transform: 'rotate(2deg)' }}>What We Offer</h2>

          <div className="flex flex-wrap justify-center gap-10">
            {offerings.map((item, i) => (
              <div 
                key={i} 
                className="w-full md:w-80 p-8 shadow-xl hover-scribble flex flex-col items-center"
                style={{
                  background: item.color,
                  color: 'var(--bg)',
                  transform: `rotate(${i === 1 ? -3 : 2}deg)`,
                  borderRadius: '2px 15px 4px 20px',
                }}
              >
                <h3 className="text-4xl mb-4 font-bold">{item.title}</h3>
                <p className="text-2xl mb-8 flex-1">{item.text}</p>
                
                {item.external ? (
                  <a
                    href={item.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-2xl underline decoration-wavy font-bold"
                  >
                    {item.linkLabel} ➔
                  </a>
                ) : (
                  <Link
                    href={item.link}
                    className="text-2xl underline decoration-wavy font-bold"
                  >
                    {item.linkLabel} ➔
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
