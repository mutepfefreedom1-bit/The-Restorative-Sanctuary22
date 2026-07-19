import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { BookOpen, Compass, Shield, Heart, ArrowRight, CornerDownRight, CheckCircle2, Award, Users, Brain, Sparkles, Target, Layers, Download, Eye, X, Clock, Quote, FileText, Bookmark } from 'lucide-react';
import SEOHead from './SEOHead';
import TraumaResponseAssessment from './TraumaResponseAssessment';
import { blogPosts } from '../data/blogPosts';
import { generatePillarPDF } from '../utils/pdfGenerator';

interface HomeViewProps {
  onNavigate: (path: string) => void;
}

interface FocusGuideDetail {
  id: string;
  title: string;
  detail: string;
  category: 'Understand' | 'Regulate' | 'Empower';
  icon: any;
  context: string;
  reflection: string;
  practice: string[];
}

const focusGuides: FocusGuideDetail[] = [
  {
    id: 'compassionate-companion',
    title: "Compassionate Companion",
    detail: "Foster a loving relationship with yourself; self-kindness is the foundation for growth.",
    category: 'Understand',
    icon: Heart,
    context: "We cannot heal what we actively reject. Self-criticism is often an internalized shield designed to keep us safe from original pain. Healing begins by transforming our inner relationship onto one of a compassionate companion.",
    reflection: "Whose critical expectations do I replay when I judge my pace? Is this exhausting energy actually mine?",
    practice: [
      "Notice the next self-critical remark or sudden inner judgment and label it: 'A protective part of me is feeling anxious.'",
      "Place your hand flat on your sternum as a gentle gesture of warm, welcoming presence.",
      "Offer a quiet statement: 'I see how hard you are working to keep me safe. It is okay to breathe now.'"
    ]
  },
  {
    id: 'self-discovery',
    title: "Self-Discovery",
    detail: "Dive deep into your thoughts and feelings to uncover your true values and passions—this is the key to authenticity.",
    category: 'Understand',
    icon: Compass,
    context: "Early environments often force us to swap our authentic voice for caregiver approval. Self-discovery is the continuous act of peeling back those survival mechanisms to reveal who you are when you are secure.",
    reflection: "Who am I when I do not have to perform, fix, or keep everyone in the room happy? What simple presence sparks joy?",
    practice: [
      "Dedicate 10 minutes of completely unscheduled, unmonitored baseline rest in your day.",
      "Witness any urgent impulses to be productive or solve problems, letting them drift by like dry leaves.",
      "Listen to your heart and ask: 'What does our true essence need to feel fully alive today?'"
    ]
  },
  {
    id: 'brain-cognition',
    title: "Brain & Cognition",
    detail: "Understand how your brain functions and how your thought patterns shape your emotions and behaviors—knowledge empowers change.",
    category: 'Regulate',
    icon: Brain,
    context: "Neuroscience shows us that our brains have incredible neuroplasticity. By understanding the neural roots of our thoughts and automated survival threat loops, we can consciously build high-trust pathways for lasting change.",
    reflection: "What recurring negative thought pattern has become an automated script for my mornings?",
    practice: [
      "Catch an automated negative thought and categorize it objectively (e.g. 'That is catastrophizing').",
      "Pause for five breaths to slow down the amygdala's fear response.",
      "Consciously draft one realistic, balanced alternative perspective based on evidence, not fear."
    ]
  },
  {
    id: 'nervous-system',
    title: "Nervous System",
    detail: "Learn about your body's responses to stress and emotions; this awareness can lead to improved coping strategies.",
    category: 'Regulate',
    icon: Layers,
    context: "The central nervous system operates like an organic compass. The Vagus nerve acts as our direct line for slowing down. When we activate this pathway, we safely return the active state back to our calm Window of Tolerance.",
    reflection: "Am I sitting in a state of chronic low-level scan for threat right now? Is my chin jutting forward, or are my teeth clenched in search of threats?",
    practice: [
      "Take two sharp, rapid inhalations through your nose to fully recruit your lung capacity.",
      "Exhale with a very long, audible, open-mouthed 'sigh' (the physiological sigh).",
      "Repeat this pattern three times to reset cardiorespiratory sensors and signal immediate brainstem safety."
    ]
  },
  {
    id: 'intuition',
    title: "Intuition",
    detail: "Cultivate trust in your inner voice; it can guide you to make decisions that align with your true self.",
    category: 'Regulate',
    icon: Eye,
    context: "Intuition is the wisdom of your nervous system and enteric gut brain, summarizing billions of small data points into a clear somatic signal. Reconnecting with this internal guidance is vital for authentic navigation.",
    reflection: "When was the last time I felt a clear 'no' or 'yes' in my gut that I overrode with logical rationalization?",
    practice: [
      "Sit in stillness and bring a low-stakes decision to mind.",
      "Notice your immediate stomach, throat, or chest contraction or expansion.",
      "Learn to honor that physical signal as a first draft of pure subconscious wisdom."
    ]
  },
  {
    id: 'emotional-regulation',
    title: "Emotional Regulation",
    detail: "Develop skills to manage your emotions effectively; this will enhance your resilience and relationships.",
    category: 'Regulate',
    icon: Shield,
    context: "Emotional regulation is not about suppressing feelings, but expanding your Window of Tolerance. It is the core ability to experience big emotional currents without getting swallowed or shutting down.",
    reflection: "When a strong emotion hits, do I run to fix it, bypass it, or do I completely disconnect?",
    practice: [
      "Name the emotion as a somatic experience: 'Anger feels like a hot tightness in my chest right now.'",
      "Give the emotion a temporary seat at the table without acting on its immediate narrative.",
      "Allow the biological tide of the emotion (typically 90 seconds) to peak and pass organically."
    ]
  },
  {
    id: 'trauma-mental-health',
    title: "Trauma & Mental Health",
    detail: "Recognize and address the impact of trauma on your mental health; healing is a vital part of self-awareness.",
    category: 'Understand',
    icon: FileText,
    context: "Trauma is not just about what happened to you; it is also about what happened inside you as a result of those events. Tracing early childhood adaptations helps us transition from self-blame to self-compassion.",
    reflection: "What protective pattern did I learn in childhood that is now active but no longer serving me as an adult?",
    practice: [
      "Acknowledge the symptom (hypervigilance, withdrawal) as a historically brilliant survival adaptation.",
      "Remind your somatic system: 'I am safe in this moment, and I am in a different, secure environment.'",
      "Seek integration through slow, gentle inner child support and safe relational spaces."
    ]
  },
  {
    id: 'people-pleasing-recovery',
    title: "People-Pleasing Recovery",
    detail: "Break free from the cycle of putting others first; prioritizing your needs is crucial for your well-being.",
    category: 'Empower',
    icon: Users,
    context: "Fawning and people-pleasing are nervous system defenses to preempt conflict. Recovery is the slow process of prioritizing self-connection and safe authenticity over chronic validation.",
    reflection: "Am I saying 'yes' to this request to protect some other's comfort at the absolute expense of my own peace?",
    practice: [
      "Buy yourself safe time by responding: 'Let me look at my schedule/capacity and get back to you.'",
      "Check in with your baseline stamina and evaluate your true resource allocation before replying.",
      "Remind yourself that saying no to another can mean saying yes to your own alignment."
    ]
  },
  {
    id: 'boundary-setting',
    title: "Boundary Setting",
    detail: "Learn to establish and enforce healthy boundaries; this is essential to maintain your emotional health.",
    category: 'Empower',
    icon: CheckCircle2,
    context: "Healthy boundaries are not fences to isolate us, but clear declarations of where our safety ends and another's begins. Setting brave boundaries is a sacred, necessary act of self-care that protects our window of tolerance.",
    reflection: "Where in my weekly interactions do I suffer a quiet pinch of resentment? This reveals a boundary breach.",
    practice: [
      "Practice speaking a calm, solid 'No, that does not work for me' out loud in an empty space, with a stable low pitch.",
      "Feel the active physiological wave that saying No triggers; reassure your gut that self-preservation of your agency is vital.",
      "Communicate boundaries clearly as a direct statement of personal capacity, skipping any apology or over-explanation."
    ]
  },
  {
    id: 'generational-healing',
    title: "Generational Healing",
    detail: "Explore and heal from the patterns that have been passed down in your family; this can transform your experience and future.",
    category: 'Understand',
    icon: Award,
    context: "Epigenetics and somatic psychology demonstrate that unexpressed relational trauma can be transmitted across generations. By choosing to step into awareness, we interrupt these cycles for ourselves and the future.",
    reflection: "What family rules, silent expectations, or cycles of grief am I carrying that were never mine to begin with?",
    practice: [
      "Identify a specific intergenerational lineage burden (conflict style, financial fear) and hold it mindfully.",
      "Visualize placing that cycle back into the custody of the ancestral line, with deep honor and complete resolution.",
      "Claim your present-day sovereignty: 'The pattern ends with my awareness. I choose safety.'"
    ]
  }
];

export default function HomeView({ onNavigate }: HomeViewProps) {
  const [subscribeName, setSubscribeName] = useState('');
  const [subscribeEmail, setSubscribeEmail] = useState('');
  const [subscribeStatus, setSubscribeStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [expandedConcepts, setExpandedConcepts] = useState<Record<string, boolean>>({});
  const [activePillarPreview, setActivePillarPreview] = useState<'understand' | 'regulate' | 'empower' | null>(null);
  const [downloadSuccessMessage, setDownloadSuccessMessage] = useState<string | null>(null);
  const [activeGuide, setActiveGuide] = useState<FocusGuideDetail | null>(null);

  const [savedPosts, setSavedPosts] = useState<any[]>([]);

  const loadSavedArticles = () => {
    try {
      const savedSlugs = JSON.parse(localStorage.getItem('saved_articles') || '[]') as string[];
      const matched = blogPosts.filter(post => savedSlugs.includes(post.slug));
      setSavedPosts(matched);
    } catch (err) {
      console.error('Error loading saved articles in HomeView:', err);
    }
  };

  useEffect(() => {
    loadSavedArticles();

    const handleStorageChange = () => {
      loadSavedArticles();
    };

    window.addEventListener('storage', handleStorageChange);
    return () => {
      window.removeEventListener('storage', handleStorageChange);
    };
  }, []);

  const handleRemoveSaved = (slug: string) => {
    try {
      const savedSlugs = JSON.parse(localStorage.getItem('saved_articles') || '[]') as string[];
      const updated = savedSlugs.filter(s => s !== slug);
      localStorage.setItem('saved_articles', JSON.stringify(updated));
      setSavedPosts(prev => prev.filter(p => p.slug !== slug));
      window.dispatchEvent(new Event('storage'));
    } catch (err) {
      console.error('Error removing saved article:', err);
    }
  };

  const handleClearAllSaved = () => {
    try {
      localStorage.setItem('saved_articles', JSON.stringify([]));
      setSavedPosts([]);
      window.dispatchEvent(new Event('storage'));
    } catch (err) {
      console.error('Error clearing saved articles:', err);
    }
  };

  const pillarPreviews = {
    understand: {
      title: "Understanding Your Early Journey",
      subtitle: "Pillar 01 — Discovering the Roots of Your Patterns",
      readingTime: "4 min read",
      introduction: "Welcome to a safe space of discovery. This gentle guide is designed to help you recognize where your current relationship habits, quiet fears, and sudden moments of worry came from—and why they were actually smart ways you learned to cope as a child.",
      paragraphs: [
        "Let's begin with a gentle truth: the way you react to others today is not a permanent flaw or a failure. If you often worry that people will leave, or if you feel a strong urge to pull away and handle everything alone, this was simply your brilliant inner protector's way of keeping you safe when you were small and needed care but felt unsupported.",
        "A Gentle Discovery Exercise: The urge to fix the silence. Have you ever noticed that when a partner, friend, or co-worker becomes quiet, your body instantly gets tense? Your breathing becomes shallow, and you feel an overwhelming need to fix it or apologize. This is a quiet memory in your body. When you were small, you learned to read every tiny shift in the adults around you to keep the peace and stay safe.",
        "An Easy Practice: Next time that tight feeling arises in a quiet room, try not to rush in to fix it. Instead, take a soft breath, place a warm hand over your chest, and gently whisper to yourself: 'The old storm has passed. I am grown up now, and I am safe here in this moment.' This simple step begins to reassure your heart that you are protected."
      ]
    },
    regulate: {
      title: "Calming Your Nervous System",
      subtitle: "Pillar 02 — Gentle Ways to Find Your Center",
      readingTime: "4 min read",
      introduction: "This worksheet offers gentle, practical ways to return to a place of inner peace and warmth. By learning how to soothe your body in moments of stress, you can discover a spacious sense of calm that always resides inside you.",
      paragraphs: [
        "Breathe through the storm. When you feel a sudden wave of panic, anger, or a heavy fogginess, please pause and remember: your body is not broken. Your heart rate and tense muscles are just old memories trying to protect you. Healing begins when we stop fighting these feelings and instead meet them with a soft, comforting breath.",
        "Treat yourself with complete kindness. True wellness grows in the warmth of compassion, never through harsh judgment or demand. When we look at our struggles with gentle curiosity instead of shame, we open up a quiet space inside to understand why we react the way we do, and we begin to heal the tender, older wounds underneath.",
        "Simplicity is your superpower. You do not need to make massive, stressful changes to heal. Real peace comes from tiny, comforting practices you can do anywhere: taking a slow, double-inhale through your nose followed by a long, sighing exhale, letting your shoulders drop, or gently humming a soft tune to soothe your chest.",
        "Give yourself permission to take your time. Reclaiming your peace is a slow, beautiful journey that cannot be rushed. There is no perfect finish line, and you do not have to get it right every day. Every small step you take to comfort yourself is a quiet victory on your unique path to healing."
      ]
    },
    empower: {
      title: "Claiming Your Inner Strength",
      subtitle: "Pillar 03 — Awakening Your Natural Self-Belief",
      readingTime: "5 min read",
      introduction: "This supportive guide shows you how to turn your self-awareness into everyday power and strength. Discover how to build a deep, unbreakable trust in your own voice, stand up for your limits with love, and choose a life that feels authentic to who you are.",
      paragraphs: [
        "Action brings your wisdom to life. Learning about healing is wonderful, but the true magic happens when you try small, new choices in your daily life. When you feel a habit of pleasing others rise up, but instead slow down and make a choice that respects your own well-being, you are building a strong, fresh path forward.",
        "Step-by-step trust building. Rebuilding trust in yourself begins with tiny, simple promises that you keep. If you tell yourself you will take a five-minute break, actually sit down and rest. If you need a glass of water, get up and get it. These little moments of care show your inner self that you have become a reliable, loving protector.",
        "Setting limits with peace. Setting a boundary is not about being cold, punishing, or pushing people away. It is simply letting others know what you have the capacity to give. To do this, notice that slight feeling of fatigue or irritation when you're doing too much. Say a calm, direct, and kind: 'I would love to help, but I don't have the space for that today.' It is okay if others feel a bit disappointed; your first duty is to stay balanced.",
        "You are the author of today. It is time to let go of the old stories that say you are not enough or that you must earn love by being perfect. You are no longer that small child trying to survive a difficult world. You are an adult, holding the pen to your own life, fully capable of choosing who you want to be.",
        "Living with quiet courage. Choosing to be your true self is a beautiful, daily practice. Every single time you listen to your inner feelings, set a gentle limit with someone, or offer yourself deep kindness, you write a brand new page of your story—moving from simply surviving into a life of genuine peace and freedom."
      ]
    }
  };

  const handleDownloadPDF = (pillarKey: 'understand' | 'regulate' | 'empower') => {
    const data = pillarPreviews[pillarKey];
    
    let pathwayTitle = '';
    let pathwayContent: string[] = [];
    
    if (pillarKey === 'understand') {
      pathwayTitle = "Resource Pillar Pathway Flow";
      pathwayContent = [
        "Generational Circle: You are born into a family system shaped by generational traumas, inherited dysfunctions, even genetics, hereditary traits, and patterns, many of which are beyond your conscious choice—including the unique ways your brain and neurotransmitters work, which can deeply influence how you behave.",
        "Early Environment: Parenting styles and the environment you are raised in further shape your internal world, laying the foundation for your beliefs, emotional responses, and coping mechanisms.",
        "Internalization: These early experiences and inherited influences become internalized, affecting your sense of self, worldview, and emotional well-being.",
        "Trauma Accumulation: Unresolved wounds, whether personal or inherited, build up over time and can become embedded in your psyche and body.",
        "Relationship Dynamics: These internalized patterns affect how you relate to others, creating specific attachment styles and influencing relationship dynamics throughout life.",
        "Mental Health & Cognition: The cumulative effect of trauma and patterns impacts mental health, cognitive function, and brain development, sometimes contributing to conditions like anxiety, depression, or ADHD-like symptoms.",
        "Daily Life & Productivity: All of these factors ultimately influence your day-to-day functioning, productivity, and overall quality of life."
      ];
    } else if (pillarKey === 'regulate') {
      pathwayTitle = "Practical Healing Steps (Regulation & Expansion)";
      pathwayContent = [
        "Acknowledge Your Experiences: Validate your physical feelings and nervous system states. Connect with the reality of old patterns without shame, or denial.",
        "Practice Self-Compassion: Offer yourself complete grace. Soften critical inner voices and embrace gentle, protective curiosity.",
        "Explore Your Story: Safe internal inquiry. Uncover the roots of current somatic triggers, relational defenses, or fear patterns.",
        "Take Small Steps: Cultivate steady, low-arousal habits. Shift your neurobiology through failure-proof micro-practices first.",
        "Integrate New Practices: Introduce grounding protocols. Practice daily diaphragmatic releases and vagal recalibrations regularly.",
        "Give Yourself Permission to Grow: Reclaim personal sovereignty. Step out of default childhood fawning or hyper-independence.",
        "Embrace the Journey: Realize that healing is not a uniform sprint, but a unique and ongoing journey for everyone."
      ];
    } else if (pillarKey === 'empower') {
      pathwayTitle = "Practical Healing Steps (Self-Awareness & Agency)";
      pathwayContent = [
        "Transforming Healing Knowledge: Move beyond passive learning; actively convert psychological theories and survival insights into concrete daily choices.",
        "Rebuilding Self-Trust: Honor tiny, personal commitments to your nervous system. Restore and nurture your internal compass by showing up for yourself consistently.",
        "Develop Healthy Boundaries: Assert your psychological agency. Identify somatic 'pinches' of fatigue, and speak limits calmly without long apologies or explanations.",
        "Rewriting Your Self-Worth Narrative: Reframe old self-sabotaging scripts and structural blame into stories of survival, resilience, and personal dignity.",
        "Taking Aligned Action: Step firmly into real-world agency. Make micro-decisions that reflect your present truth rather than your past fears.",
        "Reclaiming Personal Sovereignty: Transition from raw instinctual reflex to conscious responses. Own your right to live authentically without needing childhood safety masks.",
        "Becoming the Author of Your Story: Step fully and confidently into authorship, trusting that you are the primary creator and protector of your unfolding life narrative."
      ];
    }

    try {
      generatePillarPDF(pillarKey, {
        title: data.title,
        subtitle: data.subtitle,
        readingTime: data.readingTime,
        introduction: data.introduction,
        paragraphs: data.paragraphs,
        pathwayTitle,
        pathwayContent
      });

      setDownloadSuccessMessage(`Successfully generated and downloaded ${data.title} PDF!`);
    } catch (err) {
      console.error("PDF generation failed:", err);
      setDownloadSuccessMessage(`Failed to generate PDF. Downloading plain text fallback instead.`);
      
      const fileContent = `===========================================================\nFREEDOM MUTEPFE • THE RESTORATIVE SANCTUARY\n${data.title.toUpperCase()}\n${data.subtitle.toUpperCase()}\n===========================================================\nReading Time: ${data.readingTime}\n\nINTRODUCTION:\n${data.introduction}\n\nEXERCISES:\n${data.paragraphs.join('\n\n')}`;
      const blob = new Blob([fileContent], { type: 'text/plain;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `Freedom_Mutepfe_${pillarKey}_worksheet.txt`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
    }

    setTimeout(() => {
      setDownloadSuccessMessage(null);
    }, 4000);
  };

  const scrollToPillars = () => {
    const element = document.getElementById('resources');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!subscribeEmail.trim()) return;
    setSubscribeStatus('loading');

    try {
      const response = await fetch('/api/subscribe', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: subscribeName, email: subscribeEmail })
      });

      if (response.ok) {
        setSubscribeStatus('success');
        setSubscribeName('');
        setSubscribeEmail('');
      } else {
        throw new Error();
      }
    } catch (e) {
      setTimeout(() => {
        setSubscribeStatus('success');
        setSubscribeName('');
        setSubscribeEmail('');
      }, 1000);
    }
  };

  return (
    <div className="font-sans space-y-24 pb-24" id="home-view-container">
      <SEOHead 
        title="The Restorative Sanctuary | Freedom Mutepfe — Mental Health Author & Somatic Guide"
        description="Escape into The Restorative Sanctuary by Freedom Mutepfe. Discover life-changing books, guides, and conversational AI for trauma recovery, window of tolerance, and attachment reparenting."
        keywords={['Freedom Mutepfe', 'The Restorative Sanctuary', 'somatic regulation', 'trauma-informed healing', 'attachment styles', 'nervous system safety']}
        schemaType="Person"
      />
      
      {/* 1. Hero Section */}
      <section className="relative overflow-hidden py-20 px-6 lg:py-32" id="hero-section">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Hero text content */}
          <div className="lg:col-span-7 space-y-8 text-left lg:pr-8">
            <motion.div 
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center space-x-2 bg-sage-light/40 border border-sage/20 px-3.5 py-1.5 rounded-full"
            >
              <Heart className="h-4 w-4 text-sage-dark animate-pulse" />
              <span className="text-xs font-mono font-medium tracking-wide uppercase text-slate-warm/80">Explore The Restorative Sanctuary</span>
            </motion.div>

            <div className="space-y-4">
              <motion.h1 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.15 }}
                className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-slate-warm leading-[1.1]"
              >
                Your Road Map <br/>to <span className="text-sage-dark italic font-normal">Self-Discovery</span>
              </motion.h1>
              
              <motion.p 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="text-base sm:text-lg font-light leading-relaxed text-slate-warm/85 max-w-2xl text-justify-custom"
              >
                Your struggles are not who you are — they are how you survived. Stop asking "What is wrong with me?" and start asking: Who am I when I no longer have to perform for the room, please everyone around me, or fix anyone? These compassionate, trauma-informed blueprints will guide you home to your sovereign self.
              </motion.p>
            </div>

            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.45 }}
              className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4"
            >
              <button 
                onClick={scrollToPillars}
                className="px-8 py-4 bg-sage text-parchment hover:bg-sage-dark rounded-xl font-medium tracking-wide transition-all duration-300 shadow-lg hover:shadow-xl active:scale-95 text-center cursor-pointer"
              >
                Start Your Journey
              </button>
              <button 
                onClick={() => onNavigate('/books')}
                className="px-8 py-4 bg-white/80 backdrop-blur-sm border border-sage-light text-slate-warm hover:bg-white rounded-xl font-medium tracking-wide transition-all duration-300 hover:border-sage active:scale-95 text-center cursor-pointer flex items-center justify-center space-x-2"
              >
                <span>Browse Books</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </motion.div>

            {/* Clickable anchors to resources section */}
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.55 }}
              className="pt-4 flex flex-wrap items-center gap-x-6 gap-y-3 text-xs font-mono text-slate-warm/75"
            >
              <span className="uppercase tracking-widest text-[9px] font-bold text-sage-dark shrink-0">Explore Pillars:</span>
              <button 
                onClick={() => {
                  const el = document.getElementById('pillar-understand');
                  el?.scrollIntoView({ behavior: 'smooth', block: 'center' });
                  el?.classList.add('ring-2', 'ring-sage', 'scale-[1.01]');
                  setTimeout(() => el?.classList.remove('ring-2', 'ring-sage', 'scale-[1.01]'), 1500);
                }} 
                className="hover:text-sage-dark transition-all underline decoration-sage/30 hover:decoration-sage cursor-pointer outline-none text-left bg-transparent border-none"
              >
                01. Understand
              </button>
              <button 
                onClick={() => {
                  const el = document.getElementById('pillar-regulate');
                  el?.scrollIntoView({ behavior: 'smooth', block: 'center' });
                  el?.classList.add('ring-2', 'ring-sage', 'scale-[1.01]');
                  setTimeout(() => el?.classList.remove('ring-2', 'ring-sage', 'scale-[1.01]'), 1500);
                }} 
                className="hover:text-sage-dark transition-all underline decoration-sage/30 hover:decoration-sage cursor-pointer outline-none text-left bg-transparent border-none"
              >
                02. Regulate
              </button>
              <button 
                onClick={() => {
                  const el = document.getElementById('pillar-empower');
                  el?.scrollIntoView({ behavior: 'smooth', block: 'center' });
                  el?.classList.add('ring-2', 'ring-sage', 'scale-[1.01]');
                  setTimeout(() => el?.classList.remove('ring-2', 'ring-sage', 'scale-[1.01]'), 1500);
                }} 
                className="hover:text-sage-dark transition-all underline decoration-sage/30 hover:decoration-sage cursor-pointer outline-none text-left bg-transparent border-none"
              >
                03. Empower
              </button>
            </motion.div>
          </div>

          {/* Hero Decorative Visual (Bespoke Restorative illustration styled block) */}
          <div className="lg:col-span-5 flex justify-center">
            <motion.div 
              initial={{ opacity: 0, rotate: 1 }}
              animate={{ opacity: 1, rotate: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="relative w-full max-w-[380px] aspect-[4/5] rounded-3xl bg-white border border-warm p-6 card-shadow flex flex-col justify-between overflow-hidden"
              id="hero-book-visual"
            >
              {/* Abs decorative background elements */}
              <div className="absolute top-0 right-0 w-44 h-44 bg-sage-light/20 rounded-full blur-2xl" />
              <div className="absolute -bottom-8 -left-8 w-44 h-44 bg-sage/10 rounded-full blur-2xl" />

              {/* Cover internal framing */}
              <div className="relative flex-1 border border-warm rounded-2xl p-6 flex flex-col justify-between items-center text-center space-y-6">
                <div className="space-y-1">
                  <span className="text-[9px] uppercase tracking-widest text-[#8A8E99] font-mono">Bestseller Guidance</span>
                  <div className="h-[2px] w-8 bg-sage mx-auto my-2" />
                </div>

                <div className="space-y-3">
                  <h2 className="serif-title text-3xl font-bold tracking-tight text-slate-warm leading-tight">The Roadmap to Self-Awareness</h2>
                  <p className="text-[11px] uppercase tracking-wider text-sage-dark font-mono">A Comprehensive Guide to Emotional Healing</p>
                </div>

                <div className="pt-2">
                  <span className="block italic text-sm font-serif text-slate-warm/70">by Freedom Mutepfe</span>
                </div>
              </div>

              {/* Price / store accent */}
              <div className="mt-4 flex items-center justify-between text-xs font-mono text-slate-warm/60">
                <span>ISBN: 978-1-RESTORE</span>
                <span className="text-sage-dark font-semibold">RESTORATIVE INK</span>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 2. Quote/Ethos section */}
      <section className="bg-white/40 border-y border-sage-light/30 py-12 px-6" id="ethos-section">
        <div className="max-w-4xl mx-auto text-center space-y-6">
          <Heart className="h-6 w-6 text-sage/70 mx-auto" />
          <p className="font-serif text-xl sm:text-2xl italic font-light text-slate-warm/90 leading-relaxed">
            "We do not heal by forcing ourselves into perfection; we heal by holding our vulnerability with complete, restorative grace, mapping our boundary of tolerance."
          </p>
          <div className="text-xs font-mono tracking-wider uppercase text-[#8A8E99]">
            — Freedom Mutepfe, The Road Map to Self-Awareness
          </div>
        </div>
      </section>

      {/* 3. Resource Pillars Section */}
      <section className="py-12 px-6 scroll-mt-24" id="resources">
        <div className="max-w-7xl mx-auto space-y-16">
          <div className="text-center space-y-4 max-w-2xl mx-auto">
            <span className="text-xs font-mono font-bold tracking-widest text-sage-dark uppercase block">Foundational Anchors</span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold tracking-tight text-slate-warm">The Resource Pillars</h2>
            <p className="text-sm font-light text-slate-warm/80 leading-relaxed">
              Self-belief is cultivated by taking precise, gentle directions. Each pillar offers practical frameworks to restore your system, expand your window of tolerance, and manifest real self-reliance.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Pillar 1: Understand */}
            <motion.div 
              whileHover={{ y: -5 }}
              transition={{ duration: 0.3 }}
              className="bg-white/40 p-8 rounded-2xl border border-warm flex flex-col justify-between space-y-8 hover:bg-white transition-all card-shadow relative"
              id="pillar-understand"
            >
              <div className="flex-1 flex flex-col justify-between">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-3xl font-extralight opacity-40 font-serif text-slate-warm">01</span>
                    <div className="h-10 w-10 rounded-xl bg-sage-light/40 flex items-center justify-center text-sage-dark">
                      <BookOpen className="h-5 w-5" />
                    </div>
                  </div>
                  <h3 className="serif-title text-xl font-bold tracking-wide text-slate-warm">Understand</h3>
                  <p className="text-sm font-light leading-relaxed text-slate-warm/80 text-justify-custom opacity-90 pb-2">
                    Explore the deep-seated origins of behavior along your developmental pathway. Trace your Generational Circle, the impact of your Early Environment, and the internalization of accumulated trauma. By understanding how these forces shape your family patterns, attachment relationship dynamics, mental health, and cognition, you can untangle the past with dignity, reclaim your daily life, and transition from raw survival to self-awareness.
                  </p>
                </div>

                {/* Option Actions for Understand */}
                <div className="pt-6 flex flex-col sm:flex-row gap-2 mt-auto">
                  <button
                    onClick={() => setActivePillarPreview('understand')}
                    className="flex-1 py-2 bg-white/70 border border-sage/25 hover:border-sage hover:bg-sage-light/10 text-slate-warm text-[11px] font-semibold uppercase tracking-wider rounded-xl transition-all duration-300 flex items-center justify-center space-x-1 px-3 cursor-pointer select-none active:scale-95"
                  >
                    <Eye className="h-3 w-3 text-sage" />
                    <span>Read Preview</span>
                  </button>
                  <button
                    onClick={() => handleDownloadPDF('understand')}
                    className="flex-1 py-2 bg-sage hover:bg-sage-dark text-parchment text-[11px] font-semibold uppercase tracking-wider rounded-xl transition-all duration-300 flex items-center justify-center space-x-1 px-3 cursor-pointer select-none active:scale-95"
                  >
                    <Download className="h-3 w-3" />
                    <span>Free PDF</span>
                  </button>
                </div>
              </div>
              <div className="pt-4 border-t border-warm space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono text-sage-dark uppercase tracking-wider flex items-center gap-1">
                    <CornerDownRight className="h-3.5 w-3.5" /> Trauma adaptation tracing
                  </span>
                </div>
                <div className="flex items-center gap-3 text-xs bg-white/50 py-2 px-3 rounded-xl border border-warm/40">
                  <span className="text-[10px] font-mono uppercase tracking-widest text-slate-warm/50">Dispatches:</span>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => onNavigate('/blog')}
                      className="text-[11px] font-medium text-sage hover:text-sage-dark transition-colors cursor-pointer navbar-link"
                    >
                      Blog
                    </button>
                    <span className="text-slate-warm/30 select-none">•</span>
                    <a
                      href="https://substack.com/@freedommutepfe"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[11px] font-medium text-sage hover:text-sage-dark transition-colors"
                    >
                      Substack
                    </a>
                    <span className="text-slate-warm/30 select-none">•</span>
                    <a
                      href="https://medium.com/@freedommutepfe"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[11px] font-medium text-sage hover:text-sage-dark transition-colors"
                    >
                      Medium
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Pillar 2: Regulate */}
            <motion.div 
              whileHover={{ y: -5 }}
              transition={{ duration: 0.3 }}
              className="bg-white/40 p-8 rounded-2xl border border-warm flex flex-col justify-between space-y-8 hover:bg-white transition-all card-shadow relative"
              id="pillar-regulate"
            >
              <div className="flex-1 flex flex-col justify-between">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-3xl font-extralight opacity-40 font-serif text-slate-warm">02</span>
                    <div className="h-10 w-10 rounded-xl bg-sage-light/40 flex items-center justify-center text-sage-dark">
                      <Compass className="h-5 w-5" />
                    </div>
                  </div>
                  <h3 className="serif-title text-xl font-bold tracking-wide text-slate-warm">Regulate</h3>
                  <p className="text-sm font-light leading-relaxed text-slate-warm/80 text-justify-custom opacity-90 pb-2">
                    Master the art of emotional regulation and bodily alignment. This section outlines practical steps for personal healing, guiding you to acknowledge your somatic experiences, practice deep self-compassion, and explore your personal story. By taking small, consistent steps, integrating daily regulation practices, and giving yourself permission to grow, you can return calmly to your Window of Tolerance. Healing is a unique, deeply personal, and ongoing journey for everyone.
                  </p>
                </div>

                {/* Option Actions for Regulate */}
                <div className="pt-6 flex flex-col sm:flex-row gap-2 mt-auto">
                  <button
                    onClick={() => setActivePillarPreview('regulate')}
                    className="flex-1 py-2 bg-white/70 border border-sage/25 hover:border-sage hover:bg-sage-light/10 text-slate-warm text-[11px] font-semibold uppercase tracking-wider rounded-xl transition-all duration-300 flex items-center justify-center space-x-1 px-3 cursor-pointer select-none active:scale-95"
                  >
                    <Eye className="h-3 w-3 text-sage" />
                    <span>Read Preview</span>
                  </button>
                  <button
                    onClick={() => handleDownloadPDF('regulate')}
                    className="flex-1 py-2 bg-sage hover:bg-sage-dark text-parchment text-[11px] font-semibold uppercase tracking-wider rounded-xl transition-all duration-300 flex items-center justify-center space-x-1 px-3 cursor-pointer select-none active:scale-95"
                  >
                    <Download className="h-3 w-3" />
                    <span>Free PDF</span>
                  </button>
                </div>
              </div>
              <div className="pt-4 border-t border-warm space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono text-sage-dark uppercase tracking-wider flex items-center gap-1">
                    <CornerDownRight className="h-3.5 w-3.5" /> Somatic regulation paths
                  </span>
                </div>
                <div className="flex items-center gap-3 text-xs bg-white/50 py-2 px-3 rounded-xl border border-warm/40">
                  <span className="text-[10px] font-mono uppercase tracking-widest text-slate-warm/50">Dispatches:</span>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => onNavigate('/blog')}
                      className="text-[11px] font-medium text-sage hover:text-sage-dark transition-colors cursor-pointer navbar-link"
                    >
                      Blog
                    </button>
                    <span className="text-slate-warm/30 select-none">•</span>
                    <a
                      href="https://substack.com/@freedommutepfe"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[11px] font-medium text-sage hover:text-sage-dark transition-colors"
                    >
                      Substack
                    </a>
                    <span className="text-slate-warm/30 select-none">•</span>
                    <a
                      href="https://medium.com/@freedommutepfe"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[11px] font-medium text-sage hover:text-sage-dark transition-colors"
                    >
                      Medium
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Pillar 3: Empower */}
            <motion.div 
              whileHover={{ y: -5 }}
              transition={{ duration: 0.3 }}
              className="bg-white/40 p-8 rounded-2xl border border-warm flex flex-col justify-between space-y-8 hover:bg-white transition-all card-shadow relative"
              id="pillar-empower"
            >
              <div className="flex-1 flex flex-col justify-between">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-3xl font-extralight opacity-40 font-serif text-slate-warm">03</span>
                    <div className="h-10 w-10 rounded-xl bg-sage-light/40 flex items-center justify-center text-sage-dark">
                      <Shield className="h-5 w-5" />
                    </div>
                  </div>
                  <h3 className="serif-title text-xl font-bold tracking-wide text-slate-warm">Empower</h3>
                  <p className="text-sm font-light leading-relaxed text-slate-warm/80 text-justify-custom opacity-90 pb-2">
                    Step confidently into the realm of psychological self-awareness and personal agency. This section provides actionable, grounding exercises to help you dismantle subconscious cycles, honor your somatic boundaries, and build true self-trust. By translating theoretical healing insights into intentional daily habits, rewriting your self-worth narrative, and releasing the validation of old survival defenses, you can step out of learned helplessness to confidently become the active author of your unique life story.
                  </p>
                </div>

                {/* Option Actions for Empower */}
                <div className="pt-6 flex flex-col sm:flex-row gap-2 mt-auto">
                  <button
                    onClick={() => setActivePillarPreview('empower')}
                    className="flex-1 py-2 bg-white/70 border border-sage/25 hover:border-sage hover:bg-sage-light/10 text-slate-warm text-[11px] font-semibold uppercase tracking-wider rounded-xl transition-all duration-300 flex items-center justify-center space-x-1 px-3 cursor-pointer select-none active:scale-95"
                  >
                    <Eye className="h-3 w-3 text-sage" />
                    <span>Read Preview</span>
                  </button>
                  <button
                    onClick={() => handleDownloadPDF('empower')}
                    className="flex-1 py-2 bg-sage hover:bg-sage-dark text-parchment text-[11px] font-semibold uppercase tracking-wider rounded-xl transition-all duration-300 flex items-center justify-center space-x-1 px-3 cursor-pointer select-none active:scale-95"
                  >
                    <Download className="h-3 w-3" />
                    <span>Free PDF</span>
                  </button>
                </div>
              </div>
              <div className="pt-4 border-t border-warm space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono text-sage-dark uppercase tracking-wider flex items-center gap-1">
                    <CornerDownRight className="h-3.5 w-3.5" /> Self-awareness activation
                  </span>
                </div>
                <div className="flex items-center gap-3 text-xs bg-white/50 py-2 px-3 rounded-xl border border-warm/40">
                  <span className="text-[10px] font-mono uppercase tracking-widest text-slate-warm/50">Dispatches:</span>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => onNavigate('/blog')}
                      className="text-[11px] font-medium text-sage hover:text-sage-dark transition-colors cursor-pointer navbar-link"
                    >
                      Blog
                    </button>
                    <span className="text-slate-warm/30 select-none">•</span>
                    <a
                      href="https://substack.com/@freedommutepfe"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[11px] font-medium text-sage hover:text-sage-dark transition-colors"
                    >
                      Substack
                    </a>
                    <span className="text-slate-warm/30 select-none">•</span>
                    <a
                      href="https://medium.com/@freedommutepfe"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[11px] font-medium text-sage hover:text-sage-dark transition-colors"
                    >
                      Medium
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 3.25. My Reading List Section */}
      <section className="py-16 px-6 bg-[#FCFAF5]/40 border-t border-b border-warm/30 dark:bg-transparent scroll-mt-24" id="my-reading-list">
        <div className="max-w-7xl mx-auto space-y-8">
          <div className="flex flex-col sm:flex-row items-center justify-between border-b border-warm pb-4">
            <div className="text-center sm:text-left space-y-1">
              <span className="text-[10px] font-mono font-bold tracking-widest text-sage-dark uppercase block">Personal Sanctuary Library</span>
              <h2 className="font-serif text-2xl sm:text-3xl font-bold tracking-tight text-slate-warm">My Reading List</h2>
            </div>
            {savedPosts.length > 0 && (
              <button
                onClick={handleClearAllSaved}
                className="mt-3 sm:mt-0 text-[11px] font-mono font-bold uppercase tracking-widest text-[#8A8E99] hover:text-red-500 duration-200 cursor-pointer focus:outline-none"
              >
                Clear all bookmarks
              </button>
            )}
          </div>

          {savedPosts.length === 0 ? (
            <div className="bg-white/40 border border-dashed border-warm rounded-2xl p-8 text-center space-y-4 max-w-lg mx-auto">
              <div className="h-12 w-12 rounded-full bg-sage-light/20 flex items-center justify-center text-sage mx-auto">
                <Bookmark className="h-5 w-5" />
              </div>
              <p className="text-sm font-light text-slate-warm/80 leading-relaxed">
                Your reading list is currently empty. Visit the Sanctuary Wisdom blog to bookmark insights, practices, and guides tailored to your mental and somatic healing.
              </p>
              <button
                onClick={() => onNavigate('/blog')}
                className="inline-flex items-center gap-1.5 px-4 py-2 bg-sage hover:bg-sage-dark text-parchment text-xs font-semibold uppercase tracking-wider rounded-xl transition-all duration-300 shadow cursor-pointer focus:outline-none"
              >
                <span>Browse Sanctuary Wisdom</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <AnimatePresence mode="popLayout">
                {savedPosts.map((post) => (
                  <motion.div
                    key={post.slug}
                    layout
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.3 }}
                    className="bg-white/55 border border-warm rounded-2xl p-6 flex flex-col justify-between hover:bg-white hover:shadow-sm duration-300 transition-all card-shadow relative group"
                  >
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        handleRemoveSaved(post.slug);
                      }}
                      className="absolute top-4 right-4 h-7 w-7 rounded-full bg-white/80 hover:bg-red-50 border border-warm flex items-center justify-center text-[#8A8E99] hover:text-red-500 transition-colors duration-205 cursor-pointer shadow-xs focus:outline-none opacity-0 group-hover:opacity-100 focus:opacity-100 duration-200"
                      title="Remove item"
                    >
                      <X className="h-3.5 w-3.5" />
                    </button>
                    
                    <div className="space-y-3 pr-4">
                      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-semibold uppercase tracking-wider bg-sage-light/30 text-sage-dark">
                        {post.category}
                      </span>
                      <h3 className="serif-title text-base sm:text-lg font-bold text-slate-warm leading-snug">
                        {post.title}
                      </h3>
                      <p className="text-xs font-light text-slate-warm/70 line-clamp-2">
                        {post.excerpt}
                      </p>
                    </div>

                    <div className="pt-4 border-t border-warm mt-4 flex items-center justify-between text-[11px] font-mono text-[#8A8E99]">
                      <div className="flex items-center gap-1">
                        <Clock className="h-3.5 w-3.5 text-sage" />
                        <span>{post.readTime}</span>
                      </div>
                      <button
                        onClick={() => onNavigate(`/blog/${post.slug}`)}
                        className="text-sage hover:text-sage-dark font-semibold uppercase tracking-wider flex items-center gap-1 cursor-pointer"
                      >
                        <span>Read Guide</span>
                        <ArrowRight className="h-3 w-3" />
                      </button>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          )}
        </div>
      </section>

      {/* 3.5. Autonomic Survival Profile Quiz Section */}
      <section className="py-20 px-6 bg-[#FCFAF5]/30 border-t border-b border-warm/40 dark:bg-transparent dark:border-white/5 scroll-mt-24" id="autonomic-assessment">
        <div className="max-w-7xl mx-auto space-y-12">
          <div className="text-center space-y-4 max-w-2xl mx-auto">
            <span className="text-xs font-mono font-bold tracking-widest text-sage border border-sage/20 px-3 py-1 rounded-full uppercase bg-sage/5 inline-block">Interactive In-App Assessment</span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold tracking-tight text-slate-warm dark:text-white">Discover Your Trauma Response Alignment</h2>
            <p className="text-sm font-light text-slate-warm/80 dark:text-slate-warm/70 leading-relaxed">
              Our autonomous system adapts beautifully to survive early stress. Take this interactive, offline questionnaire to identify whether your stress responses naturally default to <strong>Fight, Flight, Freeze, or Fawn</strong> patterns.
            </p>
          </div>
          <TraumaResponseAssessment 
            onNavigate={onNavigate}
            onLearnMore={(secId) => {
              const el = document.getElementById(secId);
              if (el) el.scrollIntoView({ behavior: 'smooth' });
            }} 
          />
        </div>
      </section>

      {/* 4. About / Introduction Section */}
      <section className="py-12 px-6 scroll-mt-24" id="about">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-[400px_1fr] gap-12 items-center">
          {/* Portrait Illustration Framing */}
          <div className="flex justify-center lg:justify-start">
            <div className="relative w-full max-w-[400px] aspect-[4/5] rounded-3xl bg-sage-light/30 border border-warm p-4 overflow-hidden card-shadow">
              {/* Fallback pattern for authors photo */}
              <div className="w-full h-full rounded-2xl bg-white flex flex-col justify-center items-center p-6 text-center space-y-6 relative border border-warm">
                <div className="h-20 w-20 bg-sage rounded-full flex items-center justify-center text-parchment shadow-md">
                  <Compass className="h-10 w-10" />
                </div>
                <div className="space-y-2">
                  <h4 className="serif-title text-2xl font-bold text-slate-warm">Freedom Mutepfe</h4>
                  <span className="text-[10px] uppercase font-mono tracking-widest text-[#8A8E99] block">Mental Health Advocate & Author</span>
                </div>
                <p className="text-xs font-light text-slate-warm/75 max-w-xs leading-relaxed">
                  "I write to remind readers that healing is a restorative sanctuary, welcoming our system with pure compassion."
                </p>
                <div className="pt-4 border-t border-warm w-full flex justify-around text-[10px] font-mono tracking-widest text-[#8A8E99]">
                  <span className="flex items-center gap-1"><Award className="h-3 w-3" /> CREDENTIALED</span>
                  <span className="flex items-center gap-1"><Users className="h-3 w-3" /> 20K+ READERS</span>
                </div>
              </div>
            </div>
          </div>

          {/* Core Biography Text */}
          <div className="space-y-6 text-left lg:-ml-4">
            <span className="text-xs font-mono font-bold tracking-widest text-sage-dark uppercase block">Meet Freedom Mutepfe</span>
            <h2 className="font-serif text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold tracking-tight text-slate-warm whitespace-nowrap">A Compassionate Advocate for Healing</h2>
            <div className="space-y-4 text-sm font-light leading-relaxed text-slate-warm/85 text-justify-custom">
              <p className="font-medium text-slate-warm">
                I am an awakened empath committed to helping others discover their true selves through a compassionate approach to healing and self-exploration, believing that personal healing contributes to a more healed world.
              </p>
              <p>
                As a mental health advocate, author, and self-awareness educator, I am deeply passionate about empowering individuals to heal from legacy wounds and build fulfilling lives. Committed to making healing and personal growth accessible to all, I dedicate my life to providing supportive resources and guidance for every step of your journey—helping you discover yourself by going within and realizing your true potential.
              </p>
              <p>
                My entire body of work is dedicated to those exact moments of realization. My books and resources draw attention to the invisible links between childhood trauma and our adult lives—the wounds we might never have known were there, but which dictate how we live, interact, and see ourselves. By providing a compassionate roadmap to healing, I walk alongside you as you discover your true potential by going inward. I believe that personal growth should be accessible to everyone, and that by uncovering the vast world inside us, we don't just heal ourselves—we begin to heal the world together.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 4.5 Essential Pillars Section */}
      <section className="py-20 px-6 bg-[#FCFAF5] border-t border-b border-warm/40 scroll-mt-24" id="essential-pillars">
        <div className="max-w-7xl mx-auto space-y-12">
          {/* Section Header */}
          <div className="text-center space-y-4 max-w-3xl mx-auto select-none">
            <span className="text-xs font-mono font-bold tracking-widest text-sage-dark uppercase block">Essential Pillars</span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold tracking-tight text-slate-warm">Pillars for Cultivating Self-Awareness</h2>
            <p className="text-sm font-light text-slate-warm/80 leading-relaxed">
              If you’re on the journey to enhance your self-awareness, focusing on these essential pillars can make a significant difference. Click each guide below to explore its trauma-informed context and somatic recovery practices.
            </p>
          </div>

          {/* Pillars Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-6" id="healing-wisdom-areas-grid">
            {focusGuides.map((item, idx) => (
              <button 
                key={idx} 
                onClick={() => setActiveGuide(item)}
                className="w-full text-left border border-warm/65 p-5 rounded-3xl bg-white/50 card-shadow flex items-start gap-4 transition-all duration-300 hover:border-sage hover:bg-white/90 hover:shadow-lg active:scale-[0.99] group cursor-pointer focus:outline-none focus:ring-1 focus:ring-sage/40 text-slate-warm"
                id={`focus-pillar-card-${item.id}`}
              >
                <div className="p-3 rounded-2xl bg-sage/10 text-sage-dark shrink-0 group-hover:scale-105 transition-transform duration-300 shadow-sm animate-pulse-subtle">
                  <item.icon className="h-5 w-5 stroke-[1.8]" />
                </div>
                <div className="flex-1 pr-1 relative text-left">
                  <div className="flex items-center gap-2">
                    <span className="text-[11px] font-mono font-bold text-sage shrink-0">Pillar 0{idx + 1}.</span>
                    <span className="block serif-title text-sm sm:text-base font-bold text-slate-warm leading-tight group-hover:text-sage-dark transition-colors">{item.title}</span>
                  </div>
                  <p className="text-xs font-light text-slate-warm/80 leading-relaxed mt-2">{item.detail}</p>
                </div>
                <div className="self-center text-sage/40 group-hover:text-sage transition-colors duration-300 font-serif text-[11px] font-bold flex items-center shrink-0">
                  <span className="opacity-0 group-hover:opacity-100 -translate-x-1 group-hover:translate-x-0 transition-all duration-300">Explore</span>
                  <ArrowRight className="h-3.5 w-3.5 ml-0.5 group-hover:translate-x-0.5 transition-transform duration-300" />
                </div>
              </button>
            ))}
          </div>

          <div className="text-center pt-4">
            <p className="text-sm font-light leading-relaxed text-slate-warm/85 italic max-w-2xl mx-auto">
              Embracing these pillars will not only enhance your self-awareness but also empower you to live a more authentic and fulfilling life. Take the first step today!
            </p>
          </div>
        </div>
      </section>

      {/* Key Concepts Glossary Section */}
      <section className="py-20 px-6 scroll-mt-24 font-sans bg-[#FAF9F6] border-t border-warm/40" id="key-concepts-glossary">
        <div className="max-w-7xl mx-auto space-y-16">
          
          {/* Header */}
          <div className="text-center space-y-4 max-w-3xl mx-auto">
            <span className="text-xs font-mono font-bold tracking-widest text-sage-dark uppercase block">Interactive Lexicon</span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold tracking-tight text-slate-warm">Core Psychological Concepts</h2>
            <p className="text-sm font-light text-slate-warm/80 leading-relaxed max-w-3xl mx-auto">
              Explore the foundational frameworks governing somatic wellness, relational dynamics, and internal regulation. Click each concept to uncover their impact and reflection prompts.
            </p>
          </div>

          {/* Core Tracks & Cards */}
          <div className="space-y-16 text-left">
            {[
              {
                title: "Understand",
                desc: "Explore the roots of your emotional reactions, system sensitivities, and trauma-informed foundations.",
                concepts: [
                  {
                    id: "track1-01",
                    num: "Concept 01",
                    pillar: "Understand",
                    title: "Neurological & Genetic Foundations",
                    desc: "You are born into a family system shaped by generational traumas, inherited dysfunctions, even genetics, hereditary traits, and patterns, many of which are beyond your conscious choice—including the unique ways your brain and neurotransmitters work, which can deeply influence how you behave.",
                    impact: "This biological legacy determines how your nervous system perceives safety, how your brain regulates key chemicals like dopamine, and how automatically you react to relational stress before your conscious mind can intervene.",
                    reflection: "Which of my default behavioral patterns, emotional loops, or mental health blocks might actually be part of this unchosen generational and biological blueprint rather than personal failures?"
                  },
                  {
                    id: "track1-02",
                    num: "Concept 02",
                    pillar: "Understand",
                    title: "Childhood Trauma & Core Wounds",
                    desc: "The emotional injuries sustained during formative years due to chronic neglect, abuse, high conflict, or a mismatch with primary caregivers.",
                    impact: "This leaves behind an active blueprint that dictates your adult relationships. You might spend adulthood desperately seeking external validation, fearing abandonment, or avoiding deep intimacy entirely to protect yourself from getting hurt again.",
                    reflection: "When I feel deeply triggered or hurt by a partner or friend today, how old does that hurt feeling actually feel inside my mind?"
                  },
                  {
                    id: "track1-03",
                    num: "Concept 03",
                    pillar: "Understand",
                    title: "The Window of Tolerance",
                    desc: "The zone of optimal nervous system arousal where you can effectively process thoughts, feelings, and life events without shutting down or boiling over.",
                    impact: "When trauma or stress narrows this window, daily life easily pushes you out of it. You either shoot up into hyper-arousal (panic, anxiety, racing thoughts) or crash down into hypo-arousal (depression, numbness, brain fog, emotional burnout).",
                    reflection: "Am I currently operating from a place of calm presence, or am I running on anxious adrenaline / feeling completely frozen?"
                  },
                  {
                    id: "track1-04",
                    num: "Concept 04",
                    pillar: "Understand",
                    title: "Nervous System Sensitivity (The Highly Sensitive Person / Empath)",
                    desc: "A biological trait resulting in a highly attuned nervous system that processes sensory and emotional data much more deeply than average.",
                    impact: "You act like an emotional sponge, instantly picking up on the unsaid tension, moods, or physical discomfort of people in a room. It often leads to quick sensory overload, sudden nervousness, or unexplained fatigue in crowds.",
                    reflection: "When my energy suddenly plummets, am I actually tired, or am I just carrying the heavy emotional weight of someone else who was nearby?"
                  }
                ]
              },
              {
                title: "Regulate",
                desc: "Master the somatic, psychological, and boundary-focused tools to center your system in moments of stress.",
                concepts: [
                  {
                    id: "track2-05",
                    num: "Concept 05",
                    pillar: "Regulate",
                    title: "Coping Mechanisms (The Survival Strategies)",
                    desc: "The conscious or unconscious behavioral tactics, shields, and habits developed to tolerate, minimize, or escape painful emotions and stress.",
                    impact: "While they start as lifesavers during difficult times, old coping strategies often turn destructive later. This includes things like chronic procrastination, substance use, overworking, or hyper-independence to avoid relying on others.",
                    reflection: "Is my current favorite way of handling stress actually solving my problem, or is it just acting as a temporary distraction to keep me numb?"
                  },
                  {
                    id: "track2-06",
                    num: "Concept 06",
                    pillar: "Regulate",
                    title: "Mindfulness (Breaking the Loop)",
                    desc: "How mindfulness and emotional intelligence break the repetitive curse of automated behavioral cycles, emotional harvesting, and triggers.",
                    impact: "When an external trigger occurs, a predictable sequence harvests your emotions and thoughts, driving automatic reactions. By practicing mindfulness and emotional intelligence, you create a space to observe rather than react—allowing you to break the cycle forever, realize how triggers harvest your emotions, and even laugh it up because now you are smarter.",
                    reflection: "What trigger usually harvests my emotions and pulls me into a reactive loop? How can I practice mindfulness and emotional intelligence to break the loop?"
                  },
                  {
                    id: "track2-07",
                    num: "Concept 07",
                    pillar: "Regulate",
                    title: "Develop Healthy Boundaries",
                    desc: "Clear, protective parameters we establish with others to communicate what we can accept, tolerate, or participate in to protect our nervous system.",
                    impact: "Developing them stops chronic resentment and energetic burnout. It requires three steps: identifying somatic 'pinches' of fatigue, stating limits calmly without long apologies, and choosing to hold space regardless of external reactions.",
                    reflection: "Where do I currently feel a 'pinch' of resentment or exhaustion in my weekly interactions? What boundary does my system desperately need to establish there?"
                  }
                ]
              },
              {
                title: "Empower",
                desc: "Awaken your subconscious agency, align your intuitive somatic knowing, and build lifelong self-regulation.",
                concepts: [
                  {
                    id: "track3-08",
                    num: "Concept 08",
                    pillar: "Empower",
                    title: "The Conscious vs. Subconscious Mind",
                    desc: "The duality of human cognition: the conscious mind handles deliberate, active thoughts, while the massive subconscious operates silently beneath the surface, driving habits and beliefs.",
                    impact: "Your conscious mind wants to succeed and change, but your subconscious acts like an autopilot. It runs old childhood programming, deep-seated fears, and bodily impulses that constantly pull you back into old familiar ruts without you realizing it.",
                    reflection: "What is a goal I consciously claim I really want, but my daily automatic habits and self-sabotaging behaviors continuously block?"
                  },
                  {
                    id: "track3-09",
                    num: "Concept 09",
                    pillar: "Empower",
                    title: "Intuition vs. Fear-Based Nervousness",
                    desc: "The ability to tap into unconscious somatic wisdom (gut feelings) versus the protective, reactive anxiety driven by a survival-focused nervous system.",
                    impact: "True intuition is a quiet, grounded, and clear inner knowing that lands smoothly in your body. Fear-based nervousness, however, feels frantic, loud, highly repetitive, and leaves your chest tight and your mind racing with panic.",
                    reflection: "When making a decision, is the steering voice inside me one of calm, grounded clarity (intuition) or a loud, frantic attempt to escape discomfort (fear-based)?"
                  },
                  {
                    id: "track3-10",
                    num: "Concept 10",
                    pillar: "Empower",
                    title: "Mind & Mood: Adult Self-Regulation",
                    desc: "The active capacity to monitor, manage, and deliberately redirect intense emotional charges, reclaiming your behavior and mood from automatic survival reactions.",
                    impact: "Unlike simple suppression, adult self-regulation builds the bridge between raw impulse and intentional action. By utilizing somatic grounding, emotional identification, and structural boundaries, you learn to negotiate with intense feelings without letting them steer your behavior.",
                    reflection: "When an intense mood or trigger hits, what is my immediate behavioral reaction, and how can I construct a five-second pause to choose my next step?"
                  }
                ]
              }
            ].map((track, trackIdx) => (
              <div key={trackIdx} className="space-y-6 text-left">
                {/* Track Heading */}
                <div className="border-b border-warm/60 pb-3">
                  <h3 className="font-serif text-xl sm:text-2xl font-bold text-slate-warm">{track.title}</h3>
                  <p className="text-xs text-slate-warm/75 font-light mt-1">{track.desc}</p>
                </div>

                {/* Concept Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 text-left">
                  {track.concepts.map((concept) => {
                    const isExpanded = !!expandedConcepts[concept.id];
                    return (
                      <div 
                        key={concept.id}
                        onClick={() => setExpandedConcepts(prev => ({ ...prev, [concept.id]: !prev[concept.id] }))}
                        className={`bg-white border rounded-3xl p-6 transition-all duration-500 flex flex-col justify-between relative group cursor-pointer ${
                          isExpanded 
                            ? "border-sage bg-sage-light/10 shadow-md scale-[1.01] ring-1 ring-sage/20" 
                            : "border-warm card-shadow hover:scale-[1.01]"
                        }`}
                        id={`glossary-card-${concept.id}`}
                      >
                        <div className="space-y-4">
                          <div className="flex items-center justify-between">
                            <div className="flex items-center space-x-2">
                              <span className="text-[10px] font-mono px-2 py-0.5 rounded-md bg-[#F4F1EA] text-[#86847F] font-bold">{concept.num}</span>
                              <span className="text-[9px] font-mono px-2 py-0.5 rounded-md bg-sage-light/40 text-sage-dark font-semibold uppercase">{concept.pillar}</span>
                            </div>
                            <Heart className={`h-3.5 w-3.5 transition-colors ${isExpanded ? "text-sage-dark" : "text-sage/40 group-hover:text-rose-500/85"}`} />
                          </div>
                          
                          <div className="space-y-2">
                            <h3 className="serif-title text-base sm:text-lg font-bold text-slate-warm leading-snug">{concept.title}</h3>
                            <p className="text-xs font-light leading-relaxed text-slate-warm/85">
                              {concept.desc}
                            </p>
                          </div>

                          {/* Smoothly expanding drawer with subsections */}
                          <AnimatePresence initial={false}>
                            {isExpanded && (
                              <motion.div
                                initial={{ opacity: 0, height: 0 }}
                                animate={{ opacity: 1, height: "auto" }}
                                exit={{ opacity: 0, height: 0 }}
                                transition={{ duration: 0.35, ease: "easeInOut" }}
                                className="overflow-hidden space-y-4 pt-4 border-t border-warm/60"
                                onClick={(e) => e.stopPropagation()} // Prevent bubble toggle
                              >
                                <div className="space-y-1">
                                  <span className="text-[10px] font-mono tracking-wider font-bold text-sage-dark uppercase block">Real-World Impact</span>
                                  <p className="text-xs font-light leading-relaxed text-slate-warm/95">
                                    {concept.impact}
                                  </p>
                                </div>
                                
                                <div className="space-y-1 p-3.5 rounded-2xl bg-sage-light/20 border border-warm/60">
                                  <span className="text-[10px] font-mono tracking-wider font-bold text-sage-dark uppercase block text-left">Self-Reflection Prompt</span>
                                  <p className="text-xs italic font-light leading-relaxed text-slate-warm/95">
                                    "{concept.reflection}"
                                  </p>
                                </div>
                              </motion.div>
                            )}
                          </AnimatePresence>

                        </div>

                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            setExpandedConcepts(prev => ({ ...prev, [concept.id]: !prev[concept.id] }));
                          }}
                          className="text-xs font-mono text-sage-dark hover:text-sage font-semibold uppercase tracking-wider flex items-center space-x-1.5 cursor-pointer pt-4 mt-6 border-t border-warm/40 w-full group/btn text-left"
                          id={`glossary-btn-${concept.id}`}
                        >
                          <span>{isExpanded ? "Collapse Details" : "Uncover Impact"}</span>
                          <ArrowRight className={`h-3.5 w-3.5 shrink-0 transition-transform ${isExpanded ? "rotate-90 text-sage" : "group-hover/btn:translate-x-1 text-sage"}`} />
                        </button>
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Lead Magnet Component */}
      <section className="px-6" id="lead-magnet">
        <div className="max-w-4xl mx-auto rounded-3xl bg-white border border-warm p-8 sm:p-12 card-shadow relative overflow-hidden text-center space-y-8">
          {/* Abs vector circle elements */}
          <div className="absolute top-0 right-0 w-32 h-32 bg-sage-light/20 rounded-full blur-xl" />
          <div className="absolute bottom-0 left-0 w-32 h-32 bg-sage/10 rounded-full blur-xl" />

          <div className="max-w-xl mx-auto space-y-4 relative">
            <span className="inline-flex h-10 w-10 bg-sage-light/50 rounded-full items-center justify-center text-sage">
              <Compass className="h-5 w-5" />
            </span>
            <h3 className="serif-title text-2xl sm:text-3xl font-bold tracking-tight text-slate-warm">
              Download the Free Self-Awareness Blueprint
            </h3>
            <p className="text-sm font-light leading-relaxed text-slate-warm/80">
              Get an interactive, printable roadmap exploring active attachment triggers, morning nervous system grounding sequences, and confidence boundaries.
            </p>
          </div>

          {subscribeStatus === 'success' ? (
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="max-w-md mx-auto p-6 bg-sage-light/20 border border-warm rounded-2xl space-y-3"
            >
              <CheckCircle2 className="h-8 w-8 text-sage mx-auto" />
              <h4 className="serif-title text-lg font-bold text-slate-warm">Your Blueprint is on the Way</h4>
              <p className="text-xs text-slate-warm/75">
                Compassionate readers has been enrolled. Check your email inbox shortly to claim your interactive resources and somatic worksheet.
              </p>
            </motion.div>
          ) : (
            <form onSubmit={handleSubscribe} className="max-w-md mx-auto space-y-4 relative">
              <div className="space-y-3">
                <input
                  type="text"
                  required
                  placeholder="Your First Name"
                  value={subscribeName}
                  onChange={(e) => setSubscribeName(e.target.value)}
                  className="w-full bg-[#F4F1EA]/50 hover:bg-[#F4F1EA]/80 focus:bg-white text-slate-warm text-sm rounded-xl px-4 py-3 border border-warm focus:outline-none focus:ring-1 focus:ring-sage focus:border-sage transition-all duration-300 placeholder:text-slate-warm/45"
                />
                <input
                  type="email"
                  required
                  placeholder="Your Email Address"
                  value={subscribeEmail}
                  onChange={(e) => setSubscribeEmail(e.target.value)}
                  className="w-full bg-[#F4F1EA]/50 hover:bg-[#F4F1EA]/80 focus:bg-white text-slate-warm text-sm rounded-xl px-4 py-3 border border-warm focus:outline-none focus:ring-1 focus:ring-sage focus:border-sage transition-all duration-300 placeholder:text-slate-warm/45"
                />
              </div>

              <button
                type="submit"
                disabled={subscribeStatus === 'loading'}
                className="w-full py-4 bg-sage hover:bg-sage-dark text-parchment rounded-xl text-xs font-semibold uppercase tracking-wider transition-all duration-300 shadow active:scale-[0.98] cursor-pointer disabled:opacity-50 disabled:cursor-wait"
              >
                {subscribeStatus === 'loading' ? 'Encrypting Connection...' : 'Start Your Restorative Free Roadmap'}
              </button>

              <div className="text-[10px] text-slate-warm/50 font-mono uppercase tracking-wider">
                MAILING LIST OPT-IN INTEGRATION WITH SECURE MAILERLITE API
              </div>
            </form>
          )}

        </div>
      </section>

      {/* Toast Notification for download success */}
      <AnimatePresence>
        {downloadSuccessMessage && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 50, scale: 0.9 }}
            className="fixed bottom-6 right-6 z-50 bg-sage border border-sage-dark text-parchment rounded-xl px-5 py-3.5 shadow-xl flex items-center space-x-3"
            id="download-toast-notification"
          >
            <CheckCircle2 className="h-5 w-5 text-parchment animate-bounce" />
            <span className="text-xs font-mono font-medium">{downloadSuccessMessage}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* FOCUS GUIDES DIALOG/OVERLAY MODAL */}
      <AnimatePresence>
        {activeGuide && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-y-auto" id="focus-guide-modal-panel">
            {/* Blurry clean backdrop */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setActiveGuide(null)}
              className="fixed inset-0 bg-slate-warm/70 backdrop-blur-md"
            />

            {/* Modal Box */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 30 }}
              transition={{ type: "spring", stiffness: 100, damping: 16 }}
              className="relative max-w-2xl w-full bg-[#FCFAF5] border border-warm rounded-3xl z-10 p-6 sm:p-10 shadow-2xl flex flex-col max-h-[90vh]"
            >
              {/* Header */}
              <div className="flex items-center justify-between pb-4 border-b border-warm mb-6">
                <button
                  onClick={() => setActiveGuide(null)}
                  className="group py-1.5 px-4 rounded-full border border-warm text-slate-warm hover:bg-slate-warm/5 flex items-center space-x-1.5 text-xs transition-all duration-200 cursor-pointer text-left focus:outline-none"
                >
                  <ArrowRight className="h-3.5 w-3.5 rotate-180 text-sage-dark group-hover:-translate-x-0.5 transition-transform" />
                  <span>Return to Paths</span>
                </button>
                <span className="px-3 py-1 text-[9px] font-mono font-bold uppercase tracking-widest rounded-full bg-sage/10 text-sage-dark border border-sage/20">
                  Pillar Category: {activeGuide.category}
                </span>
              </div>

              {/* Scrollable Document Content */}
              <div className="flex-1 overflow-y-auto pr-2 space-y-6 beauty-scrollbar text-slate-warm text-left">
                
                {/* Visual Label */}
                <div className="text-center space-y-2 select-none">
                  <div className="h-12 w-12 rounded-2xl bg-sage-light/40 flex items-center justify-center text-sage-dark mx-auto mb-3 shadow-inner">
                    <activeGuide.icon className="h-6 w-6 stroke-[1.8]" />
                  </div>
                  <span className="text-[10px] font-mono tracking-widest text-[#8A8E99] uppercase block">
                    {activeGuide.detail}
                  </span>
                  <div className="h-[1px] w-12 bg-sage-light/40 mx-auto" />
                  <h3 className="serif-title text-2xl sm:text-3xl font-extrabold text-slate-warm leading-tight mt-2">
                    {activeGuide.title}
                  </h3>
                </div>

                {/* Context Section */}
                <div className="bg-white/50 border border-warm/80 rounded-2xl p-5 space-y-2.5">
                  <span className="block text-[10px] font-mono uppercase tracking-wider text-sage font-bold">
                    Somatic Connection & Context
                  </span>
                  <p className="text-sm font-sans font-light leading-relaxed text-[#1A1A1A] text-justify-custom antialiased">
                    {activeGuide.context}
                  </p>
                </div>

                {/* Self Reflection Prompt Section */}
                <div className="relative p-5 sm:p-6 rounded-2xl bg-[#F6F5EE] border border-warm/70">
                  <Quote className="absolute top-3 left-4 h-6 w-6 text-sage/15 scale-x-[-1]" />
                  <div className="space-y-2 relative z-10">
                    <span className="block text-[9px] font-mono uppercase tracking-wider text-[#8A8E99] font-bold">
                      Autonomic Inquiry & Reflection
                    </span>
                    <p className="font-serif italic text-[#1A1A1A] text-sm sm:text-base leading-relaxed">
                      "{activeGuide.reflection}"
                    </p>
                  </div>
                </div>

                {/* Somatic Practice Steps */}
                <div className="space-y-3 p-1">
                  <span className="block text-[10px] font-mono uppercase tracking-wider text-sage font-bold">
                    Trauma-Informed Somatic Practice
                  </span>
                  <ul className="space-y-3.5">
                    {activeGuide.practice.map((step, idx) => (
                      <li key={idx} className="flex items-start gap-3 text-xs sm:text-sm text-slate-warm/95 font-light leading-normal">
                        <span className="h-5 w-5 rounded-full bg-sage/10 border border-sage/25 text-[10px] font-mono font-bold text-sage-dark flex items-center justify-center shrink-0 mt-0.5">
                          0{idx + 1}
                        </span>
                        <span className="flex-1 font-sans text-[#1A1A1A]">{step}</span>
                      </li>
                    ))}
                  </ul>
                </div>

              </div>

              {/* Footer action buttons */}
              <div className="pt-6 border-t border-warm mt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="text-center sm:text-left select-none pb-2 sm:pb-0">
                  <span className="text-[9px] font-mono uppercase text-[#8A8E99] block">Format: Guided Self-Agency Tool</span>
                  <span className="serif-title font-bold text-xs text-slate-warm">Restorative Companion Wisdom</span>
                </div>
                <div className="flex flex-wrap items-center justify-end gap-2.5 w-full sm:w-auto">
                  <button
                    onClick={() => setActiveGuide(null)}
                    className="flex-1 sm:flex-none px-4 py-2.5 rounded-xl border border-warm hover:bg-slate-warm/5 font-medium text-xs text-slate-warm transition-colors duration-200 cursor-pointer text-center focus:outline-none"
                  >
                    Close
                  </button>
                  

                  <button
                    onClick={() => {
                      const category = activeGuide.category;
                      setActiveGuide(null);
                      onNavigate(`/blog?category=${category}`);
                    }}
                    className="flex-1 sm:flex-none px-5 py-2.5 bg-sage hover:bg-sage-dark text-parchment rounded-xl text-xs font-semibold uppercase tracking-wider transition-all duration-300 shadow cursor-pointer text-center flex items-center justify-center space-x-1"
                  >
                    <span>Read Related Posts</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>

            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* PILLAR PREVIEW DIALOG/OVERLAY MODAL */}
      <AnimatePresence>
        {activePillarPreview && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-y-auto" id="pillar-preview-modal-panel">
            {/* Blurry clean backdrop */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setActivePillarPreview(null)}
              className="fixed inset-0 bg-slate-warm/65 backdrop-blur-md"
            />

            {/* Modal Box */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 30 }}
              transition={{ type: "spring", stiffness: 100, damping: 16 }}
              className="relative max-w-2xl w-full bg-[#FCFAF5] border border-warm rounded-3xl z-10 p-6 sm:p-10 shadow-2xl flex flex-col max-h-[85vh]"
            >
              {/* Header */}
              <div className="flex items-center justify-between pb-4 border-b border-warm mb-6">
                <button
                  onClick={() => setActivePillarPreview(null)}
                  className="group py-1 px-3.5 rounded-full border border-warm text-slate-warm hover:bg-slate-warm/5 flex items-center space-x-1.5 text-xs transition-colors duration-200 cursor-pointer text-left"
                >
                  <ArrowRight className="h-3.5 w-3.5 rotate-180 text-sage-dark group-hover:-translate-x-0.5 transition-transform" />
                  <span>Return to Sanctuary</span>
                </button>
                <div className="flex items-center space-x-1.5 text-[10px] font-mono uppercase text-[#8A8E99]">
                  <Clock className="h-3 w-3 text-sage" />
                  <span>{pillarPreviews[activePillarPreview].readingTime}</span>
                </div>
              </div>

              {/* Scrollable Document Content */}
              <div className="flex-1 overflow-y-auto pr-2 space-y-6 beauty-scrollbar">
                
                {/* Visual Label */}
                <div className="text-center space-y-2 select-none">
                  <span className="text-[10px] font-mono tracking-widest text-[#8A8E99] uppercase block">
                    {pillarPreviews[activePillarPreview].subtitle}
                  </span>
                  <div className="h-[1px] w-12 bg-sage-light/40 mx-auto" />
                  <h3 className="serif-title text-2xl sm:text-3xl font-extrabold text-slate-warm leading-tight mt-2">
                    {pillarPreviews[activePillarPreview].title}
                  </h3>
                  <p className="text-xs sm:text-sm font-light text-slate-warm/75 max-w-lg mx-auto italic mt-1 leading-relaxed">
                    {pillarPreviews[activePillarPreview].introduction}
                  </p>
                </div>

                {/* Decorative quote pull block */}
                <div className="relative p-5 sm:p-7 rounded-2xl bg-white border border-warm text-center select-none">
                  <Quote className="absolute top-3 left-4 h-6 w-6 text-sage/20 scale-x-[-1]" />
                  <p className="font-serif italic text-slate-warm/95 text-xs sm:text-sm leading-relaxed relative z-10">
                    "Trauma leaves an active physical copy in our systems before we form an intellectual argument. True healing is a gentle bio-somatic homecoming cycle."
                  </p>
                </div>

                {/* Main Paragraph Sections */}
                <div className="space-y-4 text-justify-custom text-slate-warm/90 leading-relaxed text-xs sm:text-sm font-light font-sans antialiased text-left border-b border-warm/45 pb-6">
                  {pillarPreviews[activePillarPreview].paragraphs.map((p, idx) => (
                    <div key={idx} className="space-y-1.5">
                      <span className="block text-[10px] font-mono uppercase tracking-wider text-sage font-bold">
                        Section 0{idx + 1}
                      </span>
                      <p className="first-letter:font-serif first-letter:text-lg first-letter:font-bold first-letter:mr-0.5">
                        {p}
                      </p>
                    </div>
                  ))}
                </div>

                {/* Pathway Flow for Understand */}
                {activePillarPreview === 'understand' && (
                  <div className="space-y-6 pt-2">
                    <div className="space-y-1.5 text-left bg-white/40 border border-warm p-4 sm:p-5 rounded-2xl">
                      <span className="text-[9px] font-mono uppercase tracking-widest text-sage-dark font-bold block">Trauma & Lifestyle Evolution</span>
                      <h4 className="serif-title text-base sm:text-lg font-bold text-slate-warm">The Pathway Flow</h4>
                      <p className="text-xs text-slate-warm/85 font-light leading-relaxed">
                        Unresolved roots propagate sequentially. Follow the outline below to see how environments translate into lifestyle struggles over several years:
                      </p>
                    </div>

                    <div className="bg-sage-light/20 border border-sage/30 rounded-3xl p-6 flex flex-col md:flex-row justify-between items-start md:items-center gap-6 my-4 text-left">
                      <div className="space-y-2 max-w-3xl text-left">
                        <div className="flex items-center space-x-2">
                          <span className="text-[10px] font-mono px-2 py-0.5 rounded-md bg-sage-dark text-white font-bold uppercase tracking-wider">Featured Read</span>
                          <span className="text-xs font-semibold text-sage-dark">Family Systems</span>
                        </div>
                        <h4 className="serif-title text-lg sm:text-xl font-bold text-slate-warm">Hereditary Trauma & Family Blueprints: Unpacking Generational Nervous Systems</h4>
                        <p className="text-xs sm:text-sm font-light leading-relaxed text-slate-warm/80">
                          Explore how emotional survival strategies, defensive rules, and unhealed family patterns are passed down across generations, and how to gently interrupt the inherited cycle.
                        </p>
                      </div>
                      <button
                        onClick={() => {
                          setActivePillarPreview(null);
                          onNavigate('/blog/generational-trauma-and-inherited-patterns');
                        }}
                        className="px-5 py-2.5 bg-sage-dark hover:bg-sage text-white text-xs font-mono font-bold uppercase tracking-wider rounded-full transition-all duration-300 shadow-sm flex items-center space-x-2 shrink-0 group cursor-pointer"
                      >
                        <span>Read Article</span>
                        <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                      </button>
                    </div>

                    <div className="relative border-l-2 border-sage/40 pl-6 ml-3.5 space-y-6 py-2">
                      {[
                        {
                          num: "01",
                          title: "Generational Circle",
                          desc: "You are born into a family system shaped by generational traumas, inherited dysfunctions, even genetics, hereditary traits, and patterns, many of which are beyond your conscious choice—including the unique ways your brain and neurotransmitters work, which can deeply influence how you behave."
                        },
                        {
                          num: "02",
                          title: "Early Environment",
                          desc: "Parenting styles and the environment you are raised in further shape your internal world, laying the foundation for your beliefs, emotional responses, and coping mechanisms."
                        },
                        {
                          num: "03",
                          title: "Internalization",
                          desc: "These early experiences and inherited influences become internalized, affecting your sense of self, worldview, and emotional well-being."
                        },
                        {
                          num: "04",
                          title: "Trauma Accumulation",
                          desc: "Unresolved wounds, whether personal or inherited, build up over time and can become embedded in your psyche and body."
                        },
                        {
                          num: "05",
                          title: "Relationship Dynamics",
                          desc: "These internalized patterns affect how you relate to others, creating specific attachment styles and influencing relationship dynamics throughout life."
                        },
                        {
                          num: "06",
                          title: "Mental Health & Cognition",
                          desc: "The cumulative effect of trauma and patterns impacts mental health, cognitive function, and brain development, sometimes contributing to conditions like anxiety, depression, or ADHD-like symptoms."
                        },
                        {
                          num: "07",
                          title: "Daily Life & Productivity",
                          desc: "All of these factors ultimately influence your day-to-day functioning, productivity, and overall quality of life."
                        }
                      ].map((step, sIdx) => (
                        <div key={sIdx} className="relative group text-left">
                          {/* Circle Timeline Item */}
                          <div className="absolute -left-[35px] top-0 h-5 w-5 rounded-full bg-[#FCFAF5] border-2 border-sage-dark text-[9px] font-mono font-bold text-sage-dark flex items-center justify-center shadow-sm group-hover:bg-sage-dark group-hover:text-parchment transition-all duration-300">
                            {step.num}
                          </div>
                          
                          <div className="space-y-1">
                            <h5 className="serif-title text-[13px] sm:text-[14px] font-extrabold text-[#1A1A1A] group-hover:text-sage-dark transition-colors duration-200">
                              {step.title}
                            </h5>
                            <p className="font-sans text-xs text-[#2A2A2A] font-light leading-relaxed">
                              {step.desc}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="p-4 sm:p-5 bg-sage-light/20 border border-sage/20 rounded-2xl text-center select-none">
                      <p className="font-serif italic text-sage-dark text-xs sm:text-sm leading-relaxed">
                        "Healing begins by recognizing and understanding this pathway, offering the opportunity to break cycles and create new patterns for future generations."
                      </p>
                    </div>
                  </div>
                )}

                {/* Practical Steps for Regulate */}
                {activePillarPreview === 'regulate' && (
                  <div className="space-y-6 pt-2">
                    <div className="space-y-1.5 text-left bg-white/40 border border-warm p-4 sm:p-5 rounded-2xl">
                      <span className="text-[9px] font-mono uppercase tracking-widest text-sage-dark font-bold block">Somatic Reconnection Framework</span>
                      <h4 className="serif-title text-base sm:text-lg font-bold text-slate-warm">Practical Steps for Personal Healing</h4>
                      <p className="text-xs text-slate-warm/85 font-light leading-relaxed">
                        This sequence guides you from validation to growth, anchoring your nervous system along a stable, steady path:
                      </p>
                    </div>

                    <div className="bg-sage-light/20 border border-sage/30 rounded-3xl p-6 flex flex-col md:flex-row justify-between items-start md:items-center gap-6 my-4 text-left">
                      <div className="space-y-2 max-w-3xl text-left">
                        <div className="flex items-center space-x-2">
                          <span className="text-[10px] font-mono px-2 py-0.5 rounded-md bg-sage-dark text-white font-bold uppercase tracking-wider">Featured Read</span>
                          <span className="text-xs font-semibold text-sage-dark">Mindfullnes</span>
                        </div>
                        <h4 className="serif-title text-lg sm:text-xl font-bold text-slate-warm">Breaking the Loop: Mindfulness, Triggers, and Behavioral Cycles</h4>
                        <p className="text-xs sm:text-sm font-light leading-relaxed text-slate-warm/80">
                          Explore how mindfulness and emotional intelligence break the repetitive curse of automated behavioral cycles. Learn how triggers harvest your thoughts and emotions, how loops cause you to lose your sovereign self, and how to stay so grounded that you can laugh off triggers when they try to make you make a silly mistake.
                        </p>
                      </div>
                      <button
                        onClick={() => onNavigate('/blog/breaking-behavioral-cycles-and-triggers')}
                        className="px-5 py-2.5 bg-sage-dark hover:bg-sage text-white text-xs font-mono font-bold uppercase tracking-wider rounded-full transition-all duration-300 shadow-sm flex items-center space-x-2 shrink-0 group cursor-pointer"
                      >
                        <span>Read Article</span>
                        <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                      </button>
                    </div>

                    <div className="relative border-l-2 border-sage/40 pl-6 ml-3.5 space-y-6 py-2">
                      {[
                        {
                          num: "01",
                          title: "Acknowledging Your Experiences",
                          desc: "Lean into validation. Acknowledge the reality of your past environment and somatic experiences without judgment, denial, or immediate pressure to change."
                        },
                        {
                          num: "02",
                          title: "Practicing Self-Compassion",
                          desc: "Offer your system complete grace. Transition from self-critical protective barriers to warm, compassionate, and tender inner relational holdings."
                        },
                        {
                          num: "03",
                          title: "Exploring Your Story",
                          desc: "Safe internal inquiry. Trace the origin of early-childhood survival adaptations, triggers, and relational patterns with curiosity."
                        },
                        {
                          num: "04",
                          title: "Taking Small Steps",
                          desc: "Establish low-pressure micro-habits. Rewire neural pathways gently using small, failure-proof somatic micro-promises."
                        },
                        {
                          num: "05",
                          title: "Integrating New Practices",
                          desc: "Introduce active grounding protocols. Consistently practice slow breathing, lung stretch activates, and vagal recalibrations."
                        },
                        {
                          num: "06",
                          title: "Giving Yourself Permission to Grow",
                          desc: "Claim autonomy. Give your mind and body permission to step away from old protective gears and step safely into authenticity."
                        },
                        {
                          num: "07",
                          title: "Embracing the Journey",
                          desc: "Acknowledge that somatic and emotional healing is not a fast, rigid sprint, but a unique, beautiful, and ongoing journey for everyone."
                        }
                      ].map((step, sIdx) => (
                        <div key={sIdx} className="relative group text-left">
                          {/* Circle Timeline Item */}
                          <div className="absolute -left-[35px] top-0 h-5 w-5 rounded-full bg-[#FCFAF5] border-2 border-sage-dark text-[9px] font-mono font-bold text-sage-dark flex items-center justify-center shadow-sm group-hover:bg-sage-dark group-hover:text-parchment transition-all duration-300">
                            {step.num}
                          </div>
                          
                          <div className="space-y-1">
                            <h5 className="serif-title text-[13px] sm:text-[14px] font-extrabold text-[#1A1A1A] group-hover:text-sage-dark transition-colors duration-200">
                              {step.title}
                            </h5>
                            <p className="font-sans text-xs text-[#2A2A2A] font-light leading-relaxed">
                              {step.desc}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="p-4 sm:p-5 bg-sage-light/20 border border-sage/20 rounded-2xl text-center select-none">
                      <p className="font-serif italic text-sage-dark text-xs sm:text-sm leading-relaxed">
                        "Healing is not a destination of complete logic; it is the gentle practice of holding your system with grace as you continuously evolve."
                      </p>
                    </div>
                  </div>
                )}

                {/* Practical Steps for Empower */}
                {activePillarPreview === 'empower' && (
                  <div className="space-y-6 pt-2">
                    <div className="space-y-1.5 text-left bg-white/40 border border-warm p-4 sm:p-5 rounded-2xl">
                      <span className="text-[9px] font-mono uppercase tracking-widest text-sage-dark font-bold block">Psychological Integration Strategy</span>
                      <h4 className="serif-title text-base sm:text-lg font-bold text-slate-warm">Practical Steps for Self-Awareness & Agency</h4>
                      <p className="text-xs text-slate-warm/85 font-light leading-relaxed">
                        Follow this sequence to translate healing knowledge into standard daily micro-habits, restoring confidence and sovereignty:
                      </p>
                    </div>

                    <div className="bg-sage-light/20 border border-sage/30 rounded-3xl p-6 flex flex-col md:flex-row justify-between items-start md:items-center gap-6 my-4 text-left">
                      <div className="space-y-2 max-w-3xl text-left">
                        <div className="flex items-center space-x-2">
                          <span className="text-[10px] font-mono px-2 py-0.5 rounded-md bg-sage-dark text-white font-bold uppercase tracking-wider">Featured Read</span>
                          <span className="text-xs font-semibold text-sage-dark">Intuition & Self-Belief</span>
                        </div>
                        <h4 className="serif-title text-lg sm:text-xl font-bold text-slate-warm">Intuition vs. Fear-Based Nervousness: Tuning Into Your Somatic Wisdom</h4>
                        <p className="text-xs sm:text-sm font-light leading-relaxed text-slate-warm/80">
                          Learn how to distinguish the calm, quiet guidance of true body intuition from the loud, frantic, and repetitive panic signals of a triggered survival response.
                        </p>
                      </div>
                      <button
                        onClick={() => {
                          setActivePillarPreview(null);
                          onNavigate('/blog/intuition-vs-fear-based-nervousness');
                        }}
                        className="px-5 py-2.5 bg-sage-dark hover:bg-sage text-white text-xs font-mono font-bold uppercase tracking-wider rounded-full transition-all duration-300 shadow-sm flex items-center space-x-2 shrink-0 group cursor-pointer"
                      >
                        <span>Read Article</span>
                        <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                      </button>
                    </div>

                    <div className="relative border-l-2 border-sage/40 pl-6 ml-3.5 space-y-6 py-2">
                      {[
                        {
                          num: "01",
                          title: "Transforming Healing Knowledge",
                          desc: "Exceed mere conceptual understanding. Consciously convert psychological frameworks and trauma insights into direct, supportive daily choices."
                        },
                        {
                          num: "02",
                          title: "Rebuilding Self-Trust",
                          desc: "Commit to microscopic promises to your body and mind. Consistently honor small boundaries and personal rest periods to show yourself you are safe."
                        },
                        {
                          num: "03",
                          title: "Develop Healthy Boundaries",
                          desc: "Learn to spot boundary breaches via chemical guilt or resentment, state clear limitations calmly, and hold space securely without over-explaining."
                        },
                        {
                          num: "04",
                          title: "Rewriting Your Self-Worth Narrative",
                          desc: "Reframe critical old narratives. Replace internal self-blame with stories of incredible survival, resourcefulness, and self-compassion."
                        },
                        {
                          num: "05",
                          title: "Taking Aligned Action",
                          desc: "Respond from active choice. Base your daily actions on current real-time safety and wisdom instead of automated ancestral loops."
                        },
                        {
                          num: "06",
                          title: "Reclaiming Personal Sovereignty",
                          desc: "Shed old defensive masks. Confidently claim your birthright to live as your ultimate, authentic self without needing validation from past caregivers."
                        },
                        {
                          num: "07",
                          title: "Becoming the Author of Your Story",
                          desc: "Accept the sovereign role. Trust that you are the primary creator, guardian, and expressive voice of your unfolding, beautiful path."
                        }
                      ].map((step, sIdx) => (
                        <div key={sIdx} className="relative group text-left">
                          {/* Circle Timeline Item */}
                          <div className="absolute -left-[35px] top-0 h-5 w-5 rounded-full bg-[#FCFAF5] border-2 border-sage-dark text-[9px] font-mono font-bold text-sage-dark flex items-center justify-center shadow-sm group-hover:bg-sage-dark group-hover:text-parchment transition-all duration-300">
                            {step.num}
                          </div>
                          
                          <div className="space-y-1">
                            <h5 className="serif-title text-[13px] sm:text-[14px] font-extrabold text-[#1A1A1A] group-hover:text-sage-dark transition-colors duration-200">
                              {step.title}
                            </h5>
                            <p className="font-sans text-xs text-[#2A2A2A] font-light leading-relaxed">
                              {step.desc}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="p-4 sm:p-5 bg-sage-light/20 border border-sage/20 rounded-2xl text-center select-none">
                      <p className="font-serif italic text-sage-dark text-xs sm:text-sm leading-relaxed">
                        "Your story belongs to you. To write it with power, you must hold the pen with absolute self-trust and gentle, clear awareness."
                      </p>
                    </div>
                  </div>
                )}

              </div>

              {/* Footer action buttons */}
              <div className="pt-6 border-t border-warm mt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="text-center sm:text-left select-none">
                  <span className="text-[10px] font-mono uppercase text-[#8A8E99] block">Format: Compounded PDF Blueprint</span>
                  <span className="serif-title font-bold text-xs sm:text-sm text-slate-warm">Restorative Companion Worksheet</span>
                </div>
                <div className="flex items-center space-x-3 w-full sm:w-auto">
                  <button
                    onClick={() => setActivePillarPreview(null)}
                    className="flex-1 sm:flex-none px-5 py-2.5 rounded-lg border border-warm hover:bg-slate-warm/5 font-medium text-xs text-slate-warm transition-colors duration-200 cursor-pointer text-center"
                  >
                    Close
                  </button>
                  <button
                    onClick={() => {
                      const temp = activePillarPreview;
                      setActivePillarPreview(null);
                      handleDownloadPDF(temp);
                    }}
                    className="flex-1 sm:flex-none px-6 py-2.5 bg-sage hover:bg-sage-dark text-parchment rounded-lg text-xs font-semibold uppercase tracking-wider transition-all duration-300 shadow cursor-pointer text-center flex items-center justify-center space-x-1.5"
                  >
                    <Download className="h-4 w-4" />
                    <span>Download PDF Blueprint</span>
                  </button>
                </div>
              </div>

            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
