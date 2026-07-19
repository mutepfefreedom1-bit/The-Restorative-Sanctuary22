import React from 'react';

// Simulated mock database reference mirroring standard schema
const posts = [
  {
    slug: 'demystifying-attachment-styles',
    title: 'Demystifying Attachment Styles: The Pathway to Relational Sanctuary',
    category: 'Understand',
    excerpt: 'Explore how relational safety forms during childhood and learn somatic reparenting steps to rewrite avoidant or anxious cycles.',
    date: 'June 01, 2026',
    readTime: '6 min read'
  },
  {
    slug: 'expanding-your-window-of-tolerance',
    title: 'Expanding Your Window of Tolerance: Somatic Steps for Modern Nervous Systems',
    category: 'Regulate',
    excerpt: 'Deep-dive into the nervous system bands of hyper-arousal and hypo-arousal, featuring practical vagal exercises to anchor yourself.',
    date: 'May 20, 2026',
    readTime: '8 min read'
  },
  {
    slug: 'building-psychological-self-efficacy',
    title: 'The Anatomy of Self-Confidence: Reclaiming Your Narrative Power',
    category: 'Empower',
    excerpt: 'Self-trust is not generic self-esteem. Discover the behavioral psychology behind self-confidence and how to implement micro-habit loops.',
    date: 'May 10, 2026',
    readTime: '5 min read'
  },
  {
    slug: 'mind-mood-adult-self-regulation',
    title: 'Mind & Mood: Self-Regulation Strategies for Adults',
    category: 'Regulate',
    excerpt: 'Discover essential strategies for getting a handle on complex adult emotions, nervous system states, and reactive behaviors.',
    date: 'June 08, 2026',
    readTime: '7 min read'
  },
  {
    slug: 'the-hidden-impact-of-trauma-on-self-esteem',
    title: 'The Hidden Impact of Trauma on Self-Esteem: Understanding the Connection',
    category: 'Understand',
    excerpt: 'Trace the deep, neurological, and emotional intersection where trauma wounds fracture our sense of self-worth, and learn somatic keys to reclaim your innate dignity.',
    date: 'June 08, 2026',
    readTime: '6 min read'
  }
];

export default function BlogListingPage() {
  return (
    <div className="bg-[#F4F1EA] text-[#4A4E59] min-h-screen px-6 py-16 font-sans">
      <div className="max-w-5xl mx-auto space-y-12">
        {/* Schema Markup for Section */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "CollectionPage",
              "name": "Somatic Wisdom Chronicles Blog",
              "description": "Browse author articles and practical somatic guides from Freedom Mutepfe.",
              "publisher": {
                "@type": "Person",
                "name": "Freedom Mutepfe"
              }
            })
          }}
        />

        {/* Hero Branding */}
        <header className="text-center space-y-4 max-w-2xl mx-auto">
          <p className="text-xs font-semibold text-[#9DB29B] tracking-[0.2em] uppercase">The Restorative Sanctuary</p>
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-[#4A4E59]" style={{ fontFamily: "'Playfair Display', 'Georgia', serif" }}>
            Somatic Wisdom Chronicles
          </h1>
          <p className="text-sm font-light leading-relaxed text-[#4A4E59]/80">
            Trauma-informed literature and guides meant to provide clear, actionable coordinates for emotional consciousness and self-confidence.
          </p>
        </header>

        {/* Grid listing */}
        <main className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {posts.map((post) => (
            <article 
              key={post.slug}
              className="bg-white border border-[#4A4E59]/10 rounded-3xl p-6 transition-all duration-300 flex flex-col justify-between hover:shadow-lg hover:scale-[1.01]"
            >
              <div className="space-y-4">
                <div className="flex justify-between items-center text-[10px] uppercase font-mono tracking-widest text-[#4A4E59]/60">
                  <span>{post.date}</span>
                  <span className="bg-[#9DB29B]/20 text-[#7B8F79] px-2 py-0.5 rounded-full font-bold">{post.category}</span>
                </div>
                <div className="space-y-2">
                  <h2 className="text-xl font-bold text-[#4A4E59]" style={{ fontFamily: "'Playfair Display', 'Georgia', serif" }}>
                    {post.title}
                  </h2>
                  <p className="text-xs font-light text-[#4A4E59]/80 leading-relaxed">
                    {post.excerpt}
                  </p>
                </div>
              </div>
              <div className="pt-4 border-t border-[#4A4E59]/10 mt-6 flex justify-between items-center text-xs">
                <span className="text-[#4A4E59]/50 font-mono">{post.readTime}</span>
                <a 
                  href={`/blog/${post.slug}`} 
                  className="font-bold text-[#9DB29B] hover:text-[#7B8F79] tracking-wider uppercase"
                >
                  Read column
                </a>
              </div>
            </article>
          ))}
        </main>
      </div>
    </div>
  );
}
