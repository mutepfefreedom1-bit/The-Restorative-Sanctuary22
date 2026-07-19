"use client";

import React, { useState } from 'react';
import ArticleSpeechPlayer from '../../../src/components/ArticleSpeechPlayer';

const postsData: Record<string, {
  title: string;
  category: string;
  excerpt: string;
  date: string;
  readTime: string;
  content: string[];
}> = {
  'demystifying-attachment-styles': {
    title: 'Demystifying Attachment Styles: The Pathway to Relational Sanctuary',
    category: 'Understand',
    excerpt: 'Explore how relational safety forms during childhood and learn somatic reparenting steps to rewrite avoidant or anxious cycles into secure self-trust.',
    date: 'June 01, 2026',
    readTime: '6 min read',
    content: [
      'Relational safety is not select magic; it is an active somatic and emotional environment we construct step-by-step. During our early childhood years, we develop unique adaptive strategies to cope with physical and relational distance from caregivers.',
      'Anxious Attachment is a system structured to scan for threat as relational abandonment, moving toward others with intense currents. Dismissive-Avoidant is a system structured to view emotional closeness as a prompt for confinement or threat, moving inward toward hyper-independence.',
      'None of these adaptations are core defects. They represent beautiful, highly creative survival strategies designed by your younger nervous system to preserve connection and safety.',
      'Healing relational wounds begins when we stop treating our body\'s reactions as failures. Somatic reparenting offers a way back. Place one hand over your heart and the other on your tummy, breathing slowly. Affirm to your body: "I am secure in my own skin right now."'
    ]
  },
  'expanding-your-window-of-tolerance': {
    title: 'Expanding Your Window of Tolerance: Somatic Steps for Modern Nervous Systems',
    category: 'Regulate',
    excerpt: 'Deep-dive into the nervous system bands of hyper-arousal and hypo-arousal, featuring practical vagal exercises to anchor yourself in real-time safety.',
    date: 'May 20, 2026',
    readTime: '8 min read',
    content: [
      'Every human being moves through life within a unique autonomic corridor known as the Window of Tolerance. This concept maps our nervous system\'s capacity to receive, hold, and digest stressful stimulation without collapsing into survival loops.',
      'Hyper-arousal (The Acceleration) is marked by racing thoughts, anxiety, and somatic tension. Hypo-arousal (The Freeze/Brakes) is marked by emotional numbness, brain fog, and dorsal vagal collapse.',
      'Expanding your window is not about avoiding stressful currents; it is about widening your emotional container. You can trigger autonomic safety with posture training, vagus nerve breathing (exhaling slower than inhaling), and lateral eye sweeps.',
      '### Collaborative Meditation, Prayer, and Why Lying Down and Silence Work',
      'When looking to integrate deeper restorative patterns, engaging in collaborative meditation or local prayer circles can establish profound relational safety. Combined with physical surrender—such as lying down in silence—these practices trigger powerful healing loops:',
      '- **Deep Diaphragmatic Breathing:** Lying on your back naturally encourages deeper breathing into the belly. This slows your heart rate, lowers blood pressure, and signals the body to relax.',
      '- **Reduced Muscle Tension:** This position allows your neck, shoulders, and back to release tension, alleviating mental strain caused by physical tightness.',
      '- **Grounding:** Feeling the entire surface of your back, hips, and legs supported by the floor is a powerful grounding technique that eases anxiety and overwhelm.',
      '- **Cognitive Recharge:** Silence helps clear "information overload" that builds up daily, especially helpful after intensive teaching or research.',
      '### Integrating Emotional Intelligence and Self-Awareness',
      'To walk safely within your Window of Tolerance, you need two psychological allies: Emotional Intelligence and Self-Awareness. Together, they form a reflective shield, transitioning your system from reactive survival to conscious response:',
      '- **Somatic Self-Awareness:** Developing the ability to read your internal weather before it storms. This is the practice of noting physical cues—like a tightening chest, quickening pulse, or cold extremities—as clear messengers that your nervous system is shifting gears.',
      '- **Emotional Discrimination (EQ):** Recognizing and naming specific feelings rather than feeling generally overwhelmed. Instead of saying "I am bad" or "I am broken," emotional intelligence lets you clarify: "I am experiencing a surge of fear from general overstimulation. This emotion is a visitor, not my absolute identity."',
      '- **The Observation Gap:** Cultivating a micro-pause between a trigger and your reaction. This pause represents your agency. In that gap, self-awareness prompts you to recall that your system is attempting to protect you, but you can choose a slow, restorative vagus breath here.'
    ]
  },
  'building-psychological-self-efficacy': {
    title: 'The Anatomy of Self-Confidence: Reclaiming Your Narrative Power',
    category: 'Empower',
    excerpt: 'Self-trust is not generic self-esteem. Discover the behavioral psychology behind self-confidence and how to implement micro-habit loops for long-term power.',
    date: 'May 10, 2026',
    readTime: '5 min read',
    content: [
      'We frequently hear advice about boosting self-esteem. While feeling good about ourselves is comfortable, healing requires a far more robust, active psychological force: Self-Confidence.',
      'Self-Esteem is an evaluative judgment of worth. Self-Confidence is an active sense of competence and agency. It builds on lived experience and setting secure boundaries.',
      'Reclaiming your narrative agency is an incremental process. It is forged through micro-commitments: committing to brief somatic practices, saying "No" to small requests, and reframing negative self-talk into a story of resilient survival.'
    ]
  },
  'mind-mood-adult-self-regulation': {
    title: 'Mind & Mood: Self-Regulation Strategies for Adults',
    category: 'Regulate',
    excerpt: 'Discover essential strategies for getting a handle on complex adult emotions, nervous system states, and reactive behaviors.',
    date: 'June 08, 2026',
    readTime: '7 min read',
    content: [
      'Our emotional state represents a constant conversation between our neurobiology and our environment. For adults, navigating "Mind & Mood" challenges is not about forcing positive thoughts or aggressively suppressing discomfort. True self-regulation is the capacity to observe, understand, and skillfully steer this internal conversation so that your choices—not your automated childhood filters—dictate your behavior.',
      '### Why Adult Self-Regulation Matters',
      'In childhood, we rely on others to co-regulate our distress. As adults, we are tasked with becoming active authors of our emotional climate. Emotional self-regulation does not mean feeling neutral or perfectly happy all the time. Rather, it means building the biological competency to experience a full range of high-arousal and low-arousal feelings without allowing them to hijack your relationships or personal integrity.',
      '### Actionable Strategies for Getting a Handle on Emotions & Behavior',
      'To transition from automated reaction to safe adult agency, integrate these three behavioral and cognitive anchors into your daily rhythm:',
      '**1. The Five-Second Observation Gap (Cognitive Pause):** When a trigger causes your heart rate to spike or a flood of anger to surge, the reactive mind wants to attack or run immediately. Cultivate a 5-second silence before you speak or act. State inwardly: "My system is experiencing a protective threat response. I am safe here, and I can choose my next step." This gap converts raw impulse into conscious, adult behavior.',
      '**2. Accurate Emotional Discrimination (The Power of Naming):** Nervous systems struggle with generic overwhelm. When you feel a heavy mood, step out of general labels like "I feel horrible" or "I am broken." Get granular: "I am experiencing a rise in disappointment because my boundary was crossed, combined with physical tiredness." Naming your feelings with precise emotional vocabulary down-regulates the amygdala\'s alarm response, allowing your executive brain to come back online.',
      '**3. Mind & Mood Grounding Protocols:** Our physical state strongly influences our psychological tolerance. When dealing with extreme stress, use the body to settle the mind:',
      '- **Lying Down & Surrender:** Recline on a flat surface in total silence for ten minutes. This physically releases neck and lumbar tension, letting the pelvic muscles soften.',
      '- **Deep Diaphragmatic Sighing:** Lengthen your exhales to be double the length of your inhales. This directly activates the vagal brake to slow rapid heart rates and calm the feeling of immediate panic.',
      '- **Sensory Decluttering:** Intentionally step away from screens and incoming information when your nervous system feels full. Silence and sensory simplicity are basic biological food for cognitive recovery.'
    ]
  },
  'the-hidden-impact-of-trauma-on-self-esteem': {
    title: 'The Hidden Impact of Trauma on Self-Esteem: Understanding the Connection',
    category: 'Understand',
    excerpt: 'Trace the deep, neurological, and emotional intersection where trauma wounds fracture our sense of self-worth, and learn somatic keys to reclaim your innate dignity.',
    date: 'June 08, 2026',
    readTime: '6 min read',
    content: [
      'Unresolved trauma does not merely live in our memories; it rewires the very lens through which we view our worth, capabilities, and belonging. While traditional psychology often addresses low self-esteem as a failure of positive thinking or cognitive framing, a deeper somatic understanding reveals that negative self-worth is frequently a biological byproduct of an overloaded nervous system.',
      '### How Trauma Distorts Self-Worth',
      'When a system endures chronic stress, emotional neglect, or acute trauma without sufficient co-regulation and space to process, it adapts by remaining in a heightened state of defense. This protective stance alters our self-evaluation in three profound ways:',
      '**1. The Overactive Inner Critic (Cognitive Defense):** In childhood, if safety or affection is conditional or unpredictable, the young mind makes an unconscious, adaptive bargain: "If I criticize myself first, I can prevent others from criticizing me or abandoning me." This turns self-deprecation into a creative protection shield. Over time, this defense hardens into a voice of severe internal critical judgment, falsely labeled as "low self-esteem."',
      '**2. Somatic Shame and Posture Collapse:** Shame is not just an emotion; it is a full-body physical posture. During moments of threat or severe judgment, the dorsal vagal pathway triggers a submissive response. The shoulders roll forward, the head drops, chest collapses, and we feel a sick, heavy pit in the solar plexus. If this state is triggered repeatedly, our nervous system remembers this posture of defeat, encoding the feeling of unworthiness directly in our physical tissues.',
      '**3. Fractured Agency and Hypervigilance:** Trauma robs us of our sense of power and control. An anxious brain mistranslates this structural lack of agency as personal incompetence. Consequently, we scan our performance, appearance, and relationships with extreme severity, mistaking autonomic threat indicators (such as tight chest, quickened breathing) as proof that we are fundamentally flawed.',
      '### Healing the Trauma-Self-Esteem Connection: Somatic Gateways',
      'Restoring a clean, unshakeable sense of self-worth requires moving beyond purely mental arguments. Because shame and low self-esteem are physically held, the remedies must also speak the physical language of your body:',
      `- **Ditch the Fight with the Critic:** Instead of yelling back at your inner critic, acknowledge its original job. When a wave of self-doubt rises, try saying: "Thank you for trying to keep me safe and invisible so I wouldn't get hurt. But I am a safe adult now; you can step down." This shifts you from self-condemnation to self-compassion.`,
      '- **Dignity Posture Grounding:** Since shame collapses our carriage, intentionally practice physical alignment. Sit or stand with a lengthened spine, roll your shoulders up, back, and gently down, and place your hands on your thighs. Let your chest broaden. Take slow, even diaphragmatic breaths, feeling the floor securely beneath your feet. Allow your nervous system to experience the physical shape of dignity.',
      '- **Somatic Warmth Contact:** When core unworthiness flares up, the body feels cold and isolated. Place a warm hand over your heart or on your cheek, letting the physical warmth seep through. Gently tell yourself: "I am allowed to make mistakes. My worth is an absolute constant, not a performance metric."',
      'By shifting your attention from cognitive perfection to somatic safety, you steadily repair the baseline architecture of self-trust, allowing your authentic dignity to naturally expand.'
    ]
  }
};

interface BlogPostPageProps {
  params: {
    slug: string;
  };
}

export default function BlogPostPage({ params }: BlogPostPageProps) {
  const [fontSize, setFontSize] = useState<'small' | 'medium' | 'large'>('medium');
  // Gracefully resolve the slug parameter safely in general React
  const slug = params?.slug || 'demystifying-attachment-styles';
  const post = postsData[slug];
  
  if (!post) {
    return (
      <div className="bg-[#F4F1EA] text-[#4A4E59] min-h-screen px-6 py-16 font-sans text-center">
        <p>This healing guide could not be fetched. Return to the Sanctuary list.</p>
        <a href="/blog" className="text-sm font-bold text-[#9DB29B] hover:underline mt-4 block">Return to listing page</a>
      </div>
    );
  }

  return (
    <div className="bg-[#F4F1EA] text-[#4A4E59] min-h-screen px-6 py-16 font-sans">
      {/* Schema.org Article Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BlogPosting",
            "headline": post.title,
            "description": post.excerpt,
            "datePublished": "2026-05-15T08:00:00+00:00",
            "author": {
              "@type": "Person",
              "name": "Freedom Mutepfe"
            }
          })
        }}
      />

      <article className="max-w-3xl mx-auto space-y-8">
        {/* Navigation indicator with Font Toggles */}
        <div className="flex flex-wrap justify-between items-center gap-4">
          <a href="/blog" className="text-xs font-bold uppercase tracking-wider text-[#9DB29B] hover:text-[#7B8F79] inline-flex items-center gap-1">
            ← Return to Chronical Listing
          </a>

          {/* Font Size Toggle */}
          <div className="flex items-center bg-white border border-[#9DB29B]/20 rounded-full p-1 shadow-xs font-mono text-[10px] select-none" id="font-size-toggle-container">
            <span className="text-[#4A4E59]/50 px-2 font-bold uppercase">Text Size</span>
            <div className="flex gap-0.5">
              {(['small', 'medium', 'large'] as const).map((size) => (
                <button
                  key={size}
                  type="button"
                  onClick={() => setFontSize(size)}
                  className={`px-2.5 py-1 rounded-full uppercase transition-all duration-200 cursor-pointer font-bold ${
                    fontSize === size 
                      ? 'bg-[#9DB29B] text-white shadow-xs' 
                      : 'text-[#4A4E59]/75 hover:bg-[#9DB29B]/10 hover:text-[#9DB29B]'
                  }`}
                  title={`Set text size to ${size}`}
                  id={`font-toggle-${size}`}
                >
                  {size === 'small' ? 'A-' : size === 'medium' ? 'A' : 'A+'}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Header headings */}
        <header className="space-y-4">
          <div className="flex items-center gap-2 text-xs font-mono text-[#4A4E59]/60">
            <span>{post.date}</span>
            <span>•</span>
            <span>{post.readTime}</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-bold leading-tight" style={{ fontFamily: "'Playfair Display', 'Georgia', serif" }}>
            {post.title}
          </h1>
          <p className="text-lg font-light italic border-l-4 border-[#9DB29B] pl-4 text-[#4A4E59]/80">
            {post.excerpt}
          </p>
        </header>

        {/* Audio companion Text-to-Speech toggle */}
        <ArticleSpeechPlayer 
          title={post.title} 
          content={post.content.join('\n\n')} 
          id="slug-view-speech-player"
        />

        {/* Body prose column */}
        <section className={`text-[#4A4E59]/90 leading-relaxed font-light space-y-6 ${
          fontSize === 'small' ? 'text-sm sm:text-base leading-relaxed' :
          fontSize === 'large' ? 'text-lg sm:text-xl md:text-2xl leading-loose' :
          'text-base sm:text-lg leading-relaxed'
        }`}>
          {post.content.map((para, i) => (
            <p key={i}>{para}</p>
          ))}
        </section>

        {/* Related Articles Section */}
        <section className="pt-12 border-t border-[#4A4E59]/10 space-y-6" id="related-articles-section">
          <div className="space-y-1">
            <h3 className="text-2xl font-bold text-[#4A4E59]" style={{ fontFamily: "'Playfair Display', 'Georgia', serif" }}>
              Related Articles
            </h3>
            <p className="text-xs font-light text-[#4A4E59]/60">
              Deepen your somatic practice with other recommended articles in the <span className="font-semibold text-[#9DB29B]">{post.category}</span> pathway.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {(() => {
              const otherPosts = Object.entries(postsData)
                .filter(([itemSlug]) => itemSlug !== slug)
                .map(([itemSlug, itemPost]) => ({ slug: itemSlug, ...itemPost }));
              
              const related = otherPosts
                .sort((a, b) => {
                  if (a.category === post.category && b.category !== post.category) return -1;
                  if (a.category !== post.category && b.category === post.category) return 1;
                  return 0;
                })
                .slice(0, 3);

              return related.map((item) => (
                <div 
                  key={item.slug} 
                  className="bg-white/50 hover:bg-white/80 border border-[#9DB29B]/20 rounded-2xl p-5 flex flex-col justify-between space-y-4 hover:shadow-md transition-all duration-300 group"
                  id={`related-post-card-${item.slug}`}
                >
                  <div className="space-y-1.5">
                    <div className="flex justify-between items-center text-[10px] font-mono text-[#4A4E59]/50">
                      <span className="bg-[#9DB29B]/10 text-[#7B8F79] px-2 py-0.5 rounded-full font-semibold">{item.category}</span>
                      <span>{item.date.split(',')[0]}</span>
                    </div>
                    <h4 className="text-sm font-bold text-[#4A4E59] group-hover:text-[#7B8F79] transition-colors leading-snug" style={{ fontFamily: "'Playfair Display', 'Georgia', serif" }}>
                      {item.title}
                    </h4>
                    <p className="text-[11px] leading-relaxed font-light text-[#4A4E59]/70 line-clamp-3">
                      {item.excerpt}
                    </p>
                  </div>
                  <a 
                    href={`/blog/${item.slug}`}
                    className="text-xs font-bold text-[#9DB29B] hover:text-[#7B8F79] inline-flex items-center gap-1 mt-auto group-hover:underline"
                  >
                    Read Guide →
                  </a>
                </div>
              ));
            })()}
          </div>
        </section>

        {/* Footer info panel */}
        <footer className="pt-8 border-t border-[#4A4E59]/10 flex flex-wrap justify-between items-center text-xs">
          <span>By Author: <strong>Freedom Mutepfe</strong></span>
          <a href="/blog" className="font-bold text-[#9DB29B] hover:underline uppercase tracking-wider">
            Clear all articles →
          </a>
        </footer>
      </article>
    </div>
  );
}
