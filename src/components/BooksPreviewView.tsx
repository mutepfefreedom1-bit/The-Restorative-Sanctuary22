import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  BookOpen, 
  Sparkles, 
  ArrowRight, 
  Eye, 
  BookMarked, 
  Award, 
  Compass, 
  ShoppingBag, 
  ArrowLeft, 
  Clock, 
  ChevronRight,
  Library,
  Star,
  Quote
} from 'lucide-react';
import SEOHead from './SEOHead';
import { booksData } from '../data/booksData';
import { Book } from '../types';

interface BooksPreviewViewProps {
  onNavigate: (path: string) => void;
}

// Rich, high-fidelity sample chapter contents written specifically to match Freedom's trauma-informed, elegant somatic tone.
const bookPreviews: Record<string, {
  chapterTitle: string;
  chapterNumber: string;
  readingTime: string;
  summary: string;
  quote: string;
  paragraphs: string[];
}> = {
  "invisible-tides": {
    chapterNumber: "Chapter 1",
    chapterTitle: "The Geography of Scarcity",
    readingTime: "5 min read",
    summary: "An exploration of how early childhood scarcity, developmental gaps, and unconscious defense programs manifest within our adult neural wiring.",
    quote: "We do not experience scarcity merely in our minds; we hold it in our muscles, our breath patterns, and the perpetual scanning of our eyes.",
    paragraphs: [
      "To understand the invisible cords that bind adult choices, we must first learn to read the biological landscape of our early beginnings. Scarcity is not simply a metric of resources or wallets; it is a pervasive neurological baseline. When a child matures in an environment characterized by erratic emotional availability or material lack, the nervous system constructs an exquisite, high-volume survival script.",
      "This script relies heavily on anticipation. The amygdala becomes hyper-vigilant, scanning the horizons of interpersonal connection for the first sign of retreat. We learn to space out, to split off from the physical sensations in our limbs, and to reside entirely in the hyper-active realms of strategic planning.",
      "We believe that if we can anticipate every failure, we can prevent every wound. But this anticipatory overdrive carries a profound metabolic cost. It binds our life-force into defense armor. We spend so much energy surviving the future that we become entirely absent in the only space where transformation can occur—the present moment.",
      "Healing begins when we bring the light of conscious presence to these protective reflexes. By gently slowing down our respiratory rhythm and noticing the somatic weight of scarcity in our jaw, chest, and lower abdominal tissue, we signal safety to the deep brainstem. We realize, cell by cell, that the tide has turned. The scarcity of the past is no longer the absolute ruler of our immediate reality."
    ]
  },
  "the-restorative-sanctuary-book": {
    chapterNumber: "Chapter 1",
    chapterTitle: "Neurobiology & Vagal Calibration",
    readingTime: "6 min read",
    summary: "A practical somatic breakthrough guide explaining how our nervous system maps safety, boundaries, and tolerance levels before our intellect can intervene.",
    quote: "Long before your intellect decides you are safe, your brainstem has already made its choice through the vagus nerve.",
    paragraphs: [
      "The language of safe connection is pre-verbal. When we encounter chronic stress or historic developmental wounds, our neural circuitry bypasses the high-level prefrontal cortex. The autonomic nervous system acts as a biological silent watcher, constantly querying the environment: Am I safe? Am I welcome? Should I fight, flee, or go completely quiet?",
      "For many survivors of attachment trauma, the default answer is a persistent, low-grade freeze state. We exist in a state of 'functional freeze'—we work, we converse, we check items off our lists, yet we feel strangely insulated, as if observing life through a thick bell jar.",
      "This insulation is the vagal defense mechanism. To dismantle it, we cannot simply think ourselves into feeling calm. We must speak to the nervous system in its own tongue: the vocabulary of breath, gravity, posture, and resonance.",
      "Vagal calibration is the active practice of sending slow, grounding, expiratory cues to the vagus nerve. By extending our out-breathes—making the exhale twice as long as the inhale—and humming softly to stimulate the laryngeal branches of the vagal system, we literally trigger the parasympathetic brake. We expand our Window of Tolerance, reclaiming our biological capacity to feel safe, connected, and authentically alive."
    ]
  },
  "e9f2": {
    chapterNumber: "Chapter 1",
    chapterTitle: "The Limits of Control",
    readingTime: "6 min read",
    summary: "Dismantling learned helplessness, understanding patterns of survival born from structural hardship, and defining margins of sovereignty.",
    quote: "Sovereignty does not demand an absence of limits; it is born from the conscious awareness of our boundaries and how we choose within them.",
    paragraphs: [
      "Learned helplessness is not merely a mental fatigue; it is a neurological shutting down of possibility. When we operate under systemic pressure or recurring failure, our nervous system attempts to save calorie expenditure by deciding that action is futile. This is an adaptive survival tactic, yet it quietly erodes our sense of agency.",
      "To break this loop, we must understand that reclaim begins in micro-increments. We do not need a vast territory of absolute control to experience agency. We only need a margin—a thin, clear space of deliberate presence where we choose how to breathe, how to stand, and how to define our immediate response.",
      "By identifying the repetitive pathways of childhood survival, we begin to map the invisible grids of our adult limitations. This map becomes our guide. Where the childhood self shut down defensively, the adult self can now take a slow breath, scan the horizon for alternative pathways, and step forward into conscious self-trust."
    ]
  },
  "echoes-in-the-marrow": {
    chapterNumber: "Chapter 1",
    chapterTitle: "Ancestral Shadows & Fascial Holding",
    readingTime: "7 min read",
    summary: "Tracing epigenetics, maternal limbic imprinting, and ancestral patterns of armor stored within our physical tissues.",
    quote: "The bones of our ancestors do not lay silent; their unfinished struggles and somatic armor echo within the marrow of our own limbs.",
    paragraphs: [
      "Generational trauma is not a cognitive memory, but an organic inheritance. Long before we have language to name our hurts, our developing bodies absorb the autonomic baseline of our primary caregivers. This early maternal limbic imprinting programs our heart rate variability, our stress response patterns, and the physical density of our fascia.",
      "We carry the unresolved vigilance of those who came before us. This is why shadow patterns of hyper-independence or absolute emotional containment can feel so instinctual—they were forged over generations to ensure survival. Our muscles and tissues become the living archive of our ancestral shields and scars.",
      "The path of somatic rebirth requires us to travel inward, entering the deep silence of our bodily tissues. As we bring calm awareness to areas of chronic tension, we begin to decouple historic generational struggles from our immediate physiological reality. We release the heavy armor from our fascia, step into autonomic safety, and claim the absolute right of our True Self to exist in peace."
    ]
  },
  "c8b4": {
    chapterNumber: "Chapter 1",
    chapterTitle: "The Armor We Call Identity",
    readingTime: "7 min read",
    summary: "Dismantling the automated emotional defenses we celebrate as our 'natural personality traits' in order to reclaim direct self-ownership.",
    quote: "The very behaviors we celebrate as our 'personality' are often the calcified shields of our childhood survival loops.",
    paragraphs: [
      "We often grow up believing that our anxious giving, our perfectionism, or our fierce, uncompromising independence are simply our natural traits. We declare, 'This is just who I am.' However, when we trace these traits back into the crucible of early childhood boundary dissolution, we discover a different truth: they are characters in a survival play.",
      "Character-bound traumas are defense armor that has hardened over time into postural habit, speaking styles, and relational blueprints. We wore the shield of relentless competence to survive parental instability. We wore the mask of the hyper-agreeable pleaser to avoid the terrifying weight of isolation. Over decades, the shield and the mask fused with our skin.",
      "When we begin to recover from developmental wounds, we must stand in front of a mirror and ask a radical question: Who is beneath the armor? This question is initially disorienting. When you begin to peel away the shields, you will meet a quiet draft of emptiness, a profound stillness where your coping mechanisms used to be.",
      "Do not rush to fill this emptiness. This space of non-doing is the fertile ground of somatic re-routing. It is the margin of your authentic sovereignty. In this stillness, you are no longer a reactive machine responding to early programming. You are a conscious soul choosing, for the first time, who you wish to become."
    ]
  },
  "the-devil-is-a-psychologist": {
    chapterNumber: "Chapter 1",
    chapterTitle: "The Anatomy of Ignorance",
    readingTime: "8 min read",
    summary: "Dismantling the silent mechanics of spiritual warfare, and learning how absolute somatic self-awareness and divine wisdom under God breaks automated triggers.",
    quote: "True manipulation is quiet, patient, and clinical. The adversary does not fight your strengths; he exploits your ignorance of your wounds and brain chemistry to trigger your self-destruction.",
    paragraphs: [
      "To understand the mechanics of spiritual and psychological warfare, we must abandon sensational and theatrical depictions of power. True warfare is exceptionally clinical, quiet, and deeply patient. The adversary does not battle your active will; he studies human behavior over generations. He operates like an expert psychologist who has mapped our bodily vulnerabilities, our childhood wounds, and our neural chemistry. Instead of forcing you into action, he simply exploits your ignorance of your true self.",
      "This silent blueprint operates through a predictable, seven-stage loop of conditioning that governs the human machine: \n\n1. Generational Circle: You are born into a family system shaped by generational traumas, inherited dysfunctions, genetics, and hereditary traits—most of which are unchosen, including the unique ways our brain and neurotransmitters work differently, which might even influence how we behave. \n2. Early Environment: Parenting styles and early environments shape your internal world, setting the concrete foundation for your beliefs, emotional responses, and coping mechanisms. \n3. Internalization: These experiences and inherited influences become internalized, dictating your sub-conscious sense of self, worldview, and emotional baseline. \n4. Trauma Accumulation: Unresolved childhood wounds build up over time, embedding themselves in your psyche, muscles, and tissues. \n5. Relationship Dynamics: These internalized patterns dictate how you relate to others, programming specific attachment styles and toxic dynamics. \n6. Mental Health & Cognition: The cumulative effect of unhealed wounds alters brain development and chemistry, feeding conditions like chronic anxiety, depression, and ADHD-like symptoms. \n7. Daily Life & Productivity: Finally, these factors dictate your day-to-day decisions, career blocks, and overall quality of life.",
      "Because the adversary understands this hidden machinery with absolute precision, he does not have to struggle to manipulate you. He simply waits for the perfect trigger. When an external pressure lands on an unhealed childhood wound, it fires a predictable neurochemical reflex. Your chest tightens, your heart rate spikes, your amygdala hijacks your rational mind, and you are pulled into a frantic loop of reactivity, anger, or deep despair. You repeat the unchosen cycles of your family, mistakenly believing you are acting of your own free will, while walking straight into self-destruction.",
      "The only way to disarm this subtle snare is through absolute self-awareness and divine wisdom. It is the courageous practice of knowing who you are, understanding your bodily mechanics, and standing firmly in the truth of who the Lord says you are. When we bring somatic consciousness to our triggers, we shine a light on the hidden gears of the trap. Even if the adversary uses spiritual power, it collapses when met with clean self-awareness. We stay grounded, watch the biological storm rise without letting it steer our actions, and realize our true sovereign identity. By knowing our wounds, we disarm the tricks, break the generational circle, and walk in absolute freedom."
    ]
  }
};

export default function BooksPreviewView({ onNavigate }: BooksPreviewViewProps) {
  const [activePreviewId, setActivePreviewId] = useState<string | null>(null);

  React.useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const idParam = params.get('id');
    if (idParam) {
      const isValid = booksData.some(b => b.id === idParam);
      if (isValid) {
        const validPreviewId = bookPreviews[idParam] ? idParam : "invisible-tides";
        setActivePreviewId(validPreviewId);
        
        // Auto-scroll after render completes
        setTimeout(() => {
          const el = document.getElementById(`new-book-card-${idParam}`) || 
                     document.getElementById(`standard-book-row-${idParam}`) ||
                     document.getElementById('preview-welcome-hero');
          if (el) {
            el.scrollIntoView({ behavior: 'smooth', block: 'center' });
          }
        }, 400);
      }
    }
  }, []);

  // Group books for elegant visual display
  // Featured books
  const featuredBook = booksData.find(b => b.id === "the-restorative-sanctuary-book") || booksData[0];
  
  // New books
  const newBooks = booksData.filter(b => b.id === "c8b4" || b.id === "e9f2" || b.id === "echoes-in-the-marrow" || b.id === "the-devil-is-a-psychologist");

  // Other essential works
  const standardBooks = booksData.filter(b => b.id !== featuredBook.id && !newBooks.some(nb => nb.id === b.id));

  const handleOpenPreview = (bookId: string) => {
    // If we have a preview written for it, open it. Otherwise fallback to invisible-tides.
    const validPreviewId = bookPreviews[bookId] ? bookId : "invisible-tides";
    setActivePreviewId(validPreviewId);
  };

  const selectedPreview = activePreviewId ? bookPreviews[activePreviewId] : null;
  const previewedBook = activePreviewId ? booksData.find(b => b.id === activePreviewId) : null;

  return (
    <div className="font-sans min-h-screen bg-parchment pb-24" id="books-preview-view">
      <SEOHead 
        title="Interactive Books Shelf & Somatic Previews | Freedom Mutepfe"
        description="Explore inside Freedom Mutepfe's literature. Read exclusive sample chapters from bestseller works and new trauma recovery releases."
        keywords={['book previews', 'look inside', 'somatic chapters', 'Freedom Mutepfe books', 'trauma recovery chapters']}
        schemaType="Book"
      />

      {/* Hero Welcome banner */}
      <div className="relative py-20 px-6 overflow-hidden border-b border-warm bg-white/40" id="preview-welcome-hero">
        <div className="absolute inset-0 pointer-events-none opacity-20">
          <div className="absolute top-[-10%] left-[5%] w-72 h-72 rounded-full bg-sage blur-3xl" />
          <div className="absolute bottom-[-10%] right-[5%] w-96 h-96 rounded-full bg-sage-light blur-3xl" />
        </div>

        <div className="max-w-4xl mx-auto text-center space-y-6 relative z-10">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-mono font-bold tracking-widest bg-sage/10 text-sage-dark uppercase">
            <Library className="h-3 w-3" />
            Interactive Reading Library
          </span>
          <h1 className="serif-title text-4xl sm:text-6xl font-extrabold tracking-tight text-slate-warm max-w-2xl mx-auto leading-[1.12]">
            Explore the Sanctuary Literature
          </h1>
          <p className="text-sm sm:text-base font-light text-slate-warm/85 leading-relaxed max-w-2xl mx-auto">
            Before diving into the full interactive guides, take a slow breath and step inside. Here, you can preview key chapters, explore developmental trauma blueprints, and read excerpt pages.
          </p>
          
          <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              onClick={() => onNavigate('/store')}
              className="w-full sm:w-auto px-6 py-3 bg-sage hover:bg-sage-dark text-parchment text-xs font-semibold uppercase tracking-wider rounded-xl transition-all duration-300 shadow flex items-center justify-center space-x-2 cursor-pointer active:scale-95"
            >
              <ShoppingBag className="h-4 w-4" />
              <span>Go directly to Digital Store</span>
            </button>
            <a
              href="#featured-spotlight"
              className="w-full sm:w-auto px-6 py-3 border border-warm bg-white/50 text-slate-warm hover:bg-white text-xs font-semibold uppercase tracking-wider rounded-xl transition-all duration-300 flex items-center justify-center space-x-2"
            >
              <Compass className="h-4 w-4 text-sage" />
              <span>Browse Chapter Excerpts</span>
            </a>
          </div>
        </div>
      </div>

      {/* SPOTLIGHT SECTION: Featured Masterpiece */}
      <section className="max-w-7xl mx-auto px-6 py-16 scroll-mt-24" id="featured-spotlight">
        <div className="flex items-center space-x-3 mb-10">
          <div className="h-[1px] bg-warm flex-grow" />
          <div className="flex items-center space-x-2 shrink-0">
            <Award className="h-5 w-5 text-sage-dark" />
            <h2 className="serif-title text-xl font-bold tracking-tight text-slate-warm/90 uppercase">Featured Masterwork</h2>
          </div>
          <div className="h-[1px] bg-warm flex-grow" />
        </div>

        <div className="bg-white border border-warm rounded-3xl p-6 sm:p-12 card-shadow grid grid-cols-1 lg:grid-cols-12 gap-12 items-center" id="featured-work-card">
          {/* Cover book visualization column (L: 5 cols) */}
          <div className="lg:col-span-5 flex justify-center py-10 bg-[#FAF9F6] rounded-2xl border border-warm relative overflow-hidden group">
            <div className="absolute top-0 bottom-0 left-[22%] w-4 bg-black/10 z-10 blur-[1px]" />
            <div className="absolute inset-0 bg-radial-gradient from-white/10 to-transparent pointer-events-none" />

            {/* Simulated physical layout */}
            <motion.div 
              whileHover={{ rotateY: -10, scale: 1.04, rotateZ: -1 }}
              transition={{ type: "spring", stiffness: 120, damping: 14 }}
              style={{ perspective: 1200 }}
              className={`relative w-48 h-64 rounded-r-2xl ${featuredBook.accentColor} shadow-[15px_25px_35px_-5px_rgba(0,0,0,0.4)] flex flex-col justify-between p-6 text-parchment select-none`}
            >
              <div className="absolute top-0 right-0 w-24 h-24 bg-white/5 rounded-full blur-2xl" />
              
              <div className="space-y-1 text-center">
                <Star className="h-5 w-5 mx-auto text-yellow-400 fill-yellow-400 animate-pulse" />
                <div className="h-[1px] w-8 bg-parchment/30 mx-auto my-1" />
              </div>

              <div className="space-y-2 text-center">
                <h3 className="serif-title text-base font-extrabold tracking-wide leading-tight">{featuredBook.title}</h3>
                <div className="h-[1px] w-12 bg-parchment/30 mx-auto" />
                <p className="text-[8px] uppercase tracking-widest text-[#B4D3C2]/80 font-mono">Autonomic Stabilization</p>
              </div>

              <div className="text-center font-serif text-[10px] text-parchment/70 italic">
                Freedom Mutepfe
              </div>
            </motion.div>
          </div>

          {/* Details column (R: 7 cols) */}
          <div className="lg:col-span-7 space-y-6">
            <div className="space-y-2">
              <span className="text-[10px] font-mono uppercase tracking-widest text-sage-dark font-bold bg-sage/15 px-3 py-1 rounded-full">
                Somatic Essential Bestseller
              </span>
              <h3 className="serif-title text-3xl sm:text-4xl font-extrabold text-slate-warm">{featuredBook.title}</h3>
              <p className="text-sm italic font-light text-slate-warm/75 leading-relaxed">{featuredBook.subtitle}</p>
            </div>

            <p className="text-sm font-light leading-relaxed text-slate-warm/85 text-justify-custom">
              {featuredBook.description}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pb-4">
              {featuredBook.features.map((feat, idx) => (
                <div key={idx} className="flex items-start space-x-2 text-xs text-slate-warm/80 font-light">
                  <div className="h-4 w-4 rounded-full bg-sage-light/20 flex items-center justify-center shrink-0 mt-0.5 text-sage">
                    <ChevronRight className="h-3 w-3" />
                  </div>
                  <span>{feat}</span>
                </div>
              ))}
            </div>

            {/* Core interaction layout */}
            <div className="pt-6 border-t border-warm flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
              <button
                onClick={() => handleOpenPreview(featuredBook.id)}
                className="flex-1 py-3.5 bg-white border border-sage/40 hover:border-sage hover:bg-slate-warm/5 text-slate-warm text-xs font-semibold uppercase tracking-wider rounded-xl transition-all duration-300 flex items-center justify-center space-x-2 shadow-sm cursor-pointer"
              >
                <BookOpen className="h-4 w-4 text-sage" />
                <span>Look Inside (Read Sample)</span>
              </button>
              
              <button
                onClick={() => onNavigate('/store')}
                className="flex-1 py-3.5 bg-sage hover:bg-sage-dark text-parchment text-xs font-semibold uppercase tracking-wider rounded-xl transition-all duration-300 flex items-center justify-center space-x-2 shadow cursor-pointer active:scale-95"
              >
                <ShoppingBag className="h-4 w-4" />
                <span>Acquire Full Version (${featuredBook.price})</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* NEW RELEASES SECTION */}
      <section className="bg-white/40 border-y border-warm/60 py-16 px-6" id="new-releases">
        <div className="max-w-7xl mx-auto space-y-12">
          
          <div className="text-center max-w-xl mx-auto space-y-3">
            <span className="text-xs font-mono tracking-widest text-sage uppercase font-bold">Freshly Formulated Blueprints</span>
            <h2 className="serif-title text-2xl sm:text-4xl font-bold tracking-tight text-slate-warm">New Release Spotlights</h2>
            <p className="text-xs sm:text-sm font-light text-slate-warm/80">
              The latest trauma recovery publications addressing character armoring, learned helplessness, and developmental behavioral strategies.
            </p>
          </div>

          {/* New books grid display */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {newBooks.map((book) => (
              <div 
                key={book.id} 
                className="bg-white border border-warm rounded-3xl p-6 card-shadow flex flex-col justify-between space-y-6 relative group"
                id={`new-book-card-${book.id}`}
              >
                <div className="absolute top-4 right-4 z-10">
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[9px] font-mono font-bold tracking-widest bg-sage text-parchment uppercase shadow-sm animate-pulse">
                    <Sparkles className="h-2.5 w-2.5" />
                    New Arrival
                  </span>
                </div>

                {/* 3D representation */}
                <div className="flex justify-center py-6 h-48 bg-[#F4F1EA]/40 rounded-2xl border border-warm relative overflow-hidden">
                  <div className="absolute top-0 bottom-0 left-[22%] w-3 bg-black/5 z-10 blur-[1px]" />
                  
                  <motion.div 
                    whileHover={{ scale: 1.05, rotateY: -10 }}
                    style={{ perspective: 800 }}
                    className={`relative w-28 h-36 rounded-r-xl ${book.accentColor} shadow-xl flex flex-col justify-between p-3.5 text-parchment select-none`}
                  >
                    <div className="text-center">
                      <Star className="h-3 w-3 mx-auto text-parchment/60 opacity-80" />
                    </div>
                    <div className="space-y-1 text-center">
                      <h4 className="serif-title text-[9px] font-bold leading-tight uppercase">{book.title}</h4>
                      <p className="text-[5px] text-parchment/60 uppercase tracking-widest">Somatic Code</p>
                    </div>
                    <div className="text-center text-[7px] italic text-parchment/50">
                      F. Mutepfe
                    </div>
                  </motion.div>
                </div>

                <div className="space-y-3 flex-grow">
                  <div className="space-y-1">
                    <span className="text-[9px] font-mono uppercase tracking-wider text-sage-dark font-bold block">
                      {book.category === "neurobiology-identity" ? "Neurobiology & Identity" : "Behavioral Strategy"}
                    </span>
                    <h3 className="serif-title text-base sm:text-lg font-bold text-slate-warm leading-snug group-hover:text-sage transition-colors">{book.title}</h3>
                  </div>

                  <p className="text-xs font-light leading-relaxed text-slate-warm/80 line-clamp-3">
                    {book.description}
                  </p>
                </div>

                {/* Previews access & store jump */}
                <div className="pt-4 border-t border-warm/60 flex items-center justify-between gap-3">
                  <button
                    onClick={() => handleOpenPreview(book.id)}
                    className="flex-1 py-2 rounded-lg text-[10px] font-semibold uppercase tracking-wider bg-white border border-warm/80 hover:border-sage text-slate-warm transition-all duration-300 flex items-center justify-center space-x-1 cursor-pointer"
                  >
                    <Eye className="h-3 w-3 text-sage" />
                    <span>Read Preview</span>
                  </button>
                  <button
                    onClick={() => onNavigate('/store')}
                    className="flex-1 py-2 rounded-lg text-[10px] font-semibold uppercase tracking-wider bg-slate-warm text-parchment hover:bg-sage/90 transition-all duration-300 flex items-center justify-center space-x-1 cursor-pointer"
                  >
                    <span>Store</span>
                    <ArrowRight className="h-3 w-3" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ADDITIONAL ESSENTIAL LIBRARY CATALOG */}
      <section className="max-w-7xl mx-auto px-6 py-16" id="standard-catalog">
        <div className="flex items-center space-x-3 mb-12">
          <div className="h-[1px] bg-warm flex-grow" />
          <div className="flex items-center space-x-2 shrink-0">
            <BookMarked className="h-5 w-5 text-sage-dark" />
            <h2 className="serif-title text-xl font-bold tracking-tight text-slate-warm/90 uppercase">The Restorative Catalog</h2>
          </div>
          <div className="h-[1px] bg-warm flex-grow" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 gap-8">
          {standardBooks.map((book) => (
            <div 
              key={book.id} 
              className="bg-white border border-warm rounded-2xl p-6 card-shadow flex flex-col justify-between space-y-5 transition-all duration-300 hover:scale-[1.005] group"
              id={`standard-book-row-${book.id}`}
            >
              <div className="flex items-start space-x-4">
                {/* Micro Cover presentation inside catalog */}
                <div className={`h-24 w-16 rounded-r-lg ${book.accentColor} shrink-0 shadow-md flex flex-col justify-between p-2 text-parchment select-none text-center relative overflow-hidden`}>
                  <div className="absolute inset-0 bg-white/5 rounded-full blur-md" />
                  <span className="text-[6px] font-serif opacity-40">FM</span>
                  <span className="serif-title font-bold text-[8px] leading-tight block uppercase truncate px-0.5">{book.title}</span>
                  <span className="text-[5px] font-mono opacity-50 uppercase">Catalog</span>
                </div>

                <div className="space-y-1.5 flex-1 min-w-0">
                  <span className="text-[9px] font-mono uppercase tracking-wider text-sage-dark font-medium block">
                    {book.category.length > 30 ? book.category.substring(0, 27) + "..." : book.category}
                  </span>
                  <h4 className="serif-title text-base font-bold text-slate-warm truncate leading-tight">{book.title}</h4>
                  <p className="text-xs font-light text-slate-warm/80 leading-relaxed line-clamp-2">
                    {book.description}
                  </p>
                </div>
              </div>

              {/* Lower button panel */}
              <div className="pt-3 border-t border-warm flex items-center justify-between text-xs">
                <button
                  onClick={() => handleOpenPreview(book.id)}
                  className="text-sage-dark hover:text-sage font-semibold uppercase tracking-wider text-[10px] flex items-center space-x-1 cursor-pointer bg-transparent border-none"
                >
                  <span>Quick Look Inside</span>
                  <ChevronRight className="h-3 w-3" />
                </button>
                <button
                  onClick={() => onNavigate('/store')}
                  className="px-3.5 py-1.5 rounded-lg bg-sage/5 hover:bg-sage text-slate-warm hover:text-parchment font-medium transition-all duration-300 cursor-pointer"
                >
                  Browse Store
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* SOLEMN TRUST EMBED FOOTER BANNER */}
      <div className="max-w-4xl mx-auto px-6" id="preview-closing-lead">
        <div className="border border-warm bg-[#FAF9F6] rounded-2xl p-8 text-center space-y-6 card-shadow">
          <Star className="h-6 w-6 text-yellow-500 mx-auto fill-yellow-500 animate-pulse" />
          <h3 className="serif-title text-xl font-bold text-slate-warm">Sovereignty of Choice & Learning Guarantee</h3>
          <p className="text-xs font-light text-slate-warm/75 max-w-2xl mx-auto leading-relaxed">
            All publications are crafted with trauma-informed coordinates and clinical psychological research. Reading a preview helps alignment, while procuring a full book funds the free educational Sanctuary templates distributed to community outreach centers globally.
          </p>
          <div>
            <button
              onClick={() => onNavigate('/store')}
              className="px-6 py-3 bg-slate-warm hover:bg-slate-warm/95 text-parchment hover:text-sage text-xs font-bold uppercase tracking-wider rounded-xl transition-all duration-300 shadow cursor-pointer uppercase font-semibold"
            >
              Enter the Full Digital Store
            </button>
          </div>
        </div>
      </div>

      {/* READING DRAWER / OVERLAY MODAL */}
      <AnimatePresence>
        {activePreviewId && selectedPreview && previewedBook && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-y-auto" id="reading-preview-modal-panel">
            {/* Dark blur backdrop */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setActivePreviewId(null)}
              className="fixed inset-0 bg-slate-warm/65 backdrop-blur-md"
            />

            {/* Modal Container */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 30 }}
              transition={{ type: "spring", stiffness: 100, damping: 16 }}
              className="relative max-w-2xl w-full bg-[#FCFAF5] border border-warm rounded-3xl z-10 p-6 sm:p-10 card-shadow flex flex-col max-h-[90vh]"
            >
              {/* Floating Exit header */}
              <div className="flex items-center justify-between pb-4 border-b border-warm mb-6">
                <button
                  onClick={() => setActivePreviewId(null)}
                  className="group py-1 px-3.5 rounded-full border border-warm text-slate-warm hover:bg-slate-warm/5 flex items-center space-x-1.5 text-xs transition-colors duration-200 cursor-pointer"
                >
                  <ArrowLeft className="h-3.5 w-3.5 text-sage-dark group-hover:-translate-x-0.5 transition-transform" />
                  <span>Return to Bookshelf</span>
                </button>
                <div className="flex items-center space-x-1.5 text-[10px] font-mono uppercase text-[#8A8E99]">
                  <Clock className="h-3 w-3 text-sage" />
                  <span>{selectedPreview.readingTime}</span>
                </div>
              </div>

              {/* Scrollable Reading Frame */}
              <div className="flex-1 overflow-y-auto pr-2 space-y-6 beauty-scrollbar">
                
                {/* Book Source Tag */}
                <div className="text-center space-y-2 select-none">
                  <span className="text-[10px] uppercase font-mono tracking-widest text-[#8A8E99] block">
                    Inside Book: {previewedBook.title}
                  </span>
                  <div className="h-[1px] w-12 bg-sage-light/40 mx-auto" />
                  <span className="text-xs font-mono tracking-wider font-semibold text-sage-dark block uppercase">
                    {selectedPreview.chapterNumber}
                  </span>
                  <h3 className="serif-title text-2xl sm:text-3xl font-extrabold text-slate-warm">
                    {selectedPreview.chapterTitle}
                  </h3>
                  <p className="text-xs font-light text-slate-warm/60 max-w-sm mx-auto">
                    {selectedPreview.summary}
                  </p>
                </div>

                {/* Pull Quote box */}
                <div className="relative p-6 sm:p-8 rounded-2xl bg-white border border-warm text-center select-none" id="reading-pull-quote">
                  <Quote className="absolute top-3 left-4 h-6 w-6 text-sage/20 scale-x-[-1]" />
                  <p className="font-serif italic text-[#334155]/90 text-sm sm:text-base leading-relaxed relative z-10">
                    "{selectedPreview.quote}"
                  </p>
                </div>

                {/* Paragraph segments formatted elegantly */}
                <div className="space-y-4 text-justify-custom text-slate-warm/90 leading-relaxed text-xs sm:text-sm font-light font-sans antialiased">
                  {selectedPreview.paragraphs.map((p, idx) => (
                    <p key={idx} className="first-letter:font-serif first-letter:text-lg first-letter:font-bold first-letter:mr-0.5">
                      {p}
                    </p>
                  ))}
                </div>

              </div>

              {/* Acquire Call-to-action bar */}
              <div className="pt-6 border-t border-warm mt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="text-center sm:text-left">
                  <span className="text-[10px] font-mono uppercase text-[#8A8E99] block">Available in Digital Shop</span>
                  <span className="serif-title font-bold text-lg text-slate-warm">${previewedBook.price} includes life workbooks</span>
                </div>
                <div className="flex items-center space-x-3 w-full sm:w-auto">
                  <button
                    onClick={() => setActivePreviewId(null)}
                    className="flex-1 sm:flex-none px-5 py-2.5 rounded-lg border border-warm hover:bg-slate-warm/5 font-medium text-xs text-slate-warm transition-colors duration-200 cursor-pointer text-center"
                  >
                    Close Preview
                  </button>
                  <button
                    onClick={() => {
                      setActivePreviewId(null);
                      onNavigate('/store');
                    }}
                    className="flex-1 sm:flex-none px-6 py-2.5 bg-sage hover:bg-sage-dark text-parchment rounded-lg text-xs font-semibold uppercase tracking-wider transition-all duration-300 shadow cursor-pointer text-center"
                  >
                    Acquire Full Book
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
