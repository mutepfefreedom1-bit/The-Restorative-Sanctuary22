import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Shield, Lock, Zap, Heart, RotateCcw, Check, Info, ArrowRight, HelpCircle, ChevronRight, BookOpen, AlertCircle } from 'lucide-react';

interface Question {
  id: number;
  text: string;
  category: 'fight' | 'flight' | 'freeze' | 'fawn';
}

interface ScoreBreakdown {
  fight: number;
  flight: number;
  freeze: number;
  fawn: number;
}

const QUESTIONS: Question[] = [
  // FIGHT
  {
    id: 1,
    text: "When I feel misunderstood or criticized, I get a sudden surge of anger or feel a strong urge to argue and defend myself.",
    category: 'fight',
  },
  {
    id: 2,
    text: "I often feel an urge to control schedules, plans, or how other people act, just to keep everything organized and feel safe.",
    category: 'fight',
  },
  {
    id: 3,
    text: "I get impatient easily, notice minor mistakes quickly, and feel like things or people are constantly letting me down.",
    category: 'fight',
  },
  // FLIGHT
  {
    id: 4,
    text: "When stress builds up, I immediately busy myself with work, chores, or tasks to avoid feeling my worries or sadness.",
    category: 'flight',
  },
  {
    id: 5,
    text: "My mind feels like it's constantly racing, and I feel a continuous sense of pressure, like I'm running out of time.",
    category: 'flight',
  },
  {
    id: 6,
    text: "When an argument or tension happens, my first instinct is to walk away, quickly change the subject, or keep myself busy elsewhere.",
    category: 'flight',
  },
  // FREEZE
  {
    id: 7,
    text: "When pressure is too high, my mind feels like it goes completely blank or shuts down, leaving me feeling empty, numb, or exhausted.",
    category: 'freeze',
  },
  {
    id: 8,
    text: "I find comfort in isolating myself and staying silent, losing myself in screens, daydreams, or books for hours.",
    category: 'freeze',
  },
  {
    id: 9,
    text: "When people ask me what I need or think during tense moments, I feel a thick mental fog and can't figure out my own feelings.",
    category: 'freeze',
  },
  // FAWN
  {
    id: 10,
    text: "I constantly look at other people's faces for any sign of disappointment or anger, and I quickly change my behavior to keep them happy.",
    category: 'fawn',
  },
  {
    id: 11,
    text: "Saying 'no' to somebody feels terrifying or unsafe. I would rather wear myself out than risk disappointing anyone.",
    category: 'fawn',
  },
  {
    id: 12,
    text: "I feel deeply responsible for other people's happiness, and I get very anxious if anyone around me seems sad, angry, or upset.",
    category: 'fawn',
  },
];

const CATEGORY_META = {
  fight: {
    title: 'The Fight Response (Self-Protection)',
    subtitle: 'Meeting stress with control, strong boundaries, and active rules',
    description: 'When the world feels unsafe, your system acts like a shield. It gives you immediate energy to command plans, speak up firmly, or stand your ground to make sure your space is respected. This is a natural, smart way your body tries to regain safety.',
    somaticKey: 'Gently relax your jaw, drop your shoulders down, and let your eyes slowly look around the room to feel that you are safe in this physical space. Try a physical release, like pressing both hands flat against a wall.',
    icon: Zap,
    color: 'emerald',
    badgeStyle: 'bg-emerald-500/10 text-emerald-600 border border-emerald-500/20 dark:text-emerald-400',
    pillarRecommendation: 'Regulate (Calming Your System)',
    pillarId: 'pillar-regulate',
    bookRecommendation: 'Autonomic Stabilization PDF Blueprint (Gentle Balance Guide)',
    bookId: 'the-restorative-sanctuary-book',
    blogTitle: 'Expanding Your Window of Tolerance',
    blogSlug: 'expanding-your-window-of-tolerance',
    blogWhy: 'Discover simple physical actions to drain intense surges of physical heat and quieten arguments.',
  },
  flight: {
    title: 'The Flight Response (Staying Active)',
    subtitle: 'Meeting stress by staying busy, working hard, and moving fast',
    description: 'This pattern is all about energy. When stress or worries get high, your body gets an automated urge to clean, overwork, study, or plan. Staying busy is how your system attempts to escape heavy thoughts and stay safe.',
    somaticKey: 'Try a "physiological sigh": take two quick deep breaths in through your nose, then let out one long, slow, relaxed sigh through your mouth. Repeat this three times.',
    icon: Shield,
    color: 'blue',
    badgeStyle: 'bg-blue-500/10 text-blue-600 border border-blue-500/20 dark:text-blue-400',
    pillarRecommendation: 'Understand & Regulate (Learning to Pause)',
    pillarId: 'pillar-regulate',
    bookRecommendation: 'Morning Nervous System Grounding Sequence Guide (Daily Ease)',
    bookId: 'the-default-mind',
    blogTitle: 'Expanding Your Window of Tolerance',
    blogSlug: 'expanding-your-window-of-tolerance',
    blogWhy: 'Understand why your mind feels like it is constantly running and how to trigger instant physical safety.',
  },
  freeze: {
    title: 'The Freeze Response (Slowing Down)',
    subtitle: 'Meeting stress by spacing out, shutting down, or feeling numb',
    description: 'When stressful moments feel impossible to escape, your body pulls the power plug to protect you. You might space out, feel deeply blank, numb, or empty. This is standard biological armor to insulate you from severe temporary overwhelm.',
    somaticKey: 'Gently look around and name three things you can see, hear or touch in the room. Or gently squeeze your own arms to feel present in this exact moment.',
    icon: Lock,
    color: 'amber',
    badgeStyle: 'bg-amber-500/10 text-amber-600 border border-amber-500/20 dark:text-amber-400',
    pillarRecommendation: 'Understand (Gentle Reconnection)',
    pillarId: 'pillar-understand',
    bookRecommendation: 'Family Pattern Tracing & Attachment Blueprint (Tracing Your Path)',
    bookId: 'echoes-in-the-marrow',
    blogTitle: 'You Are Not Broken: Working Against Your Will',
    blogSlug: 'working-against-your-will',
    blogWhy: 'Learn why your brain experiencing task paralysis is a physical response of your nervous system, not a character flaw.',
  },
  fawn: {
    title: 'The Fawn Response (The Peacekeeper)',
    subtitle: 'Meeting stress by pleasing others and avoiding conflict at all costs',
    description: 'This pattern teaches us that managing other people\'s feelings is the only way to be. You learn to put your own needs last, say "yes" when you want to say "no", and worry constantly about whether other people are comfortable or upset with you.',
    somaticKey: 'Bring your warm focus back to yourself. Place both hands gently flat over your heart, take a soft breath, and say to yourself: "It is safe to have my own boundaries and say no."',
    icon: Heart,
    color: 'rose',
    badgeStyle: 'bg-rose-500/10 text-rose-600 border border-rose-500/20 dark:text-rose-400',
    pillarRecommendation: 'Empower & Boundary Setting (Finding Yourself)',
    pillarId: 'pillar-empower',
    bookRecommendation: 'Guided Self-Agency Tool & Boundary Checklist (Healthy Limits Guide)',
    bookId: 'the-shield-and-the-scar',
    blogTitle: 'The Anatomy of Self-Awareness',
    blogSlug: 'building-psychological-self-awareness',
    blogWhy: 'Learn the life-changing difference between self-esteem and self-awareness and practice setting micro-boundaries.',
  }
};

const RATING_MAPPED = [
  { value: 0, label: "Almost Never" },
  { value: 1, label: "Once in a While" },
  { value: 2, label: "Quite Often" },
  { value: 3, label: "Almost Always" }
];

const JARGON_BUSTER = [
  {
    term: "Nervous System",
    simple: "Your body's safety computer—it controls whether you feel relaxed and safe or alarmed and hyper-active."
  },
  {
    term: "Trauma Response",
    simple: "Survival habits you learned long ago when growing up under stress, which kept you safe during challenging times."
  },
  {
    term: "Somatic Practices",
    simple: "Simple bodily tasks (like slow deep sighs or stretching) to let your system know you are safe in this physical moment."
  },
  {
    term: "Self-Agency",
    simple: "Understanding that you have choices, power, and the absolute right to set boundaries and take care of yourself."
  },
  {
    term: "Grounding",
    simple: "Quick and easy exercises to slow down a speeding mind and help you feel calm and solid on your feet."
  }
];

interface TraumaResponseProps {
  onLearnMore?: (section: string) => void;
  onNavigate?: (path: string) => void;
}

export default function TraumaResponseAssessment({ onLearnMore, onNavigate }: TraumaResponseProps) {
  const [currentStep, setCurrentStep] = useState<'intro' | 'quiz' | 'results'>('intro');
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [selectedResponse, setSelectedResponse] = useState<number | null>(null);
  const [showJargonBuster, setShowJargonBuster] = useState(false);

  const startQuiz = () => {
    setAnswers({});
    setCurrentQuestionIndex(0);
    setSelectedResponse(null);
    setCurrentStep('quiz');
  };

  const handleRate = (value: number) => {
    const qId = QUESTIONS[currentQuestionIndex].id;
    setAnswers(prev => ({ ...prev, [qId]: value }));
    setSelectedResponse(value);

    // Transition smoothly after interaction
    setTimeout(() => {
      if (currentQuestionIndex < QUESTIONS.length - 1) {
        setCurrentQuestionIndex(prev => prev + 1);
        setSelectedResponse(null);
      } else {
        setCurrentStep('results');
      }
    }, 300);
  };

  const handlePrev = () => {
    if (currentQuestionIndex > 0) {
      const prevIndex = currentQuestionIndex - 1;
      setCurrentQuestionIndex(prevIndex);
      setSelectedResponse(answers[QUESTIONS[prevIndex].id] ?? null);
    }
  };

  const calculateScores = (): ScoreBreakdown => {
    const scores: ScoreBreakdown = { fight: 0, flight: 0, freeze: 0, fawn: 0 };
    QUESTIONS.forEach(q => {
      const val = answers[q.id] || 0;
      scores[q.category] += val;
    });
    return scores;
  };

  const scores = calculateScores();
  const maxCategoryPoints = 9; // 3 questions per category, max 3 points per question

  const getPrimaryCategory = (): 'fight' | 'flight' | 'freeze' | 'fawn' => {
    let maxCat: 'fight' | 'flight' | 'freeze' | 'fawn' = 'freeze';
    let maxVal = -1;
    (Object.keys(scores) as Array<'fight' | 'flight' | 'freeze' | 'fawn'>).forEach(cat => {
      if (scores[cat] > maxVal) {
        maxVal = scores[cat];
        maxCat = cat;
      }
    });
    return maxCat;
  };

  const primaryCategory = getPrimaryCategory();
  const primaryMeta = CATEGORY_META[primaryCategory];

  const getPercentageString = (score: number) => {
    const percent = Math.round((score / maxCategoryPoints) * 100);
    return `${percent}%`;
  };

  return (
    <div className="bg-[#FCFAF5] dark:bg-[#1C1E24] border border-warm/40 dark:border-white/10 rounded-3xl p-6 sm:p-10 card-shadow transition-all duration-300 max-w-4xl mx-auto" id="trauma-guided-quiz">
      <AnimatePresence mode="wait">
        
        {/* State A: Intro */}
        {currentStep === 'intro' && (
          <motion.div
            key="intro"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            className="space-y-8"
          >
            <div className="space-y-4 text-center max-w-2xl mx-auto">
              <span className="text-[10px] sm:text-xs font-mono font-bold tracking-widest text-sage border border-sage/20 px-3 py-1 rounded-full uppercase bg-sage/5 inline-block">
                Simple & Gentle Assessment
              </span>
              <h3 className="serif-title text-2xl sm:text-3xl font-extrabold text-slate-warm dark:text-white leading-tight">
                Discover Your Natural Protection Patterns
              </h3>
              <p className="text-sm font-light leading-relaxed text-slate-warm/80 dark:text-slate-warm/70">
                When we experience difficult times or stressful environments, our bodies learn wise ways to survive. By recognizing if your system automatically leans into <strong>Fight, Flight, Freeze, or Fawn</strong>, you can discover simple physical actions to bring yourself back to feeling calm and safe.
              </p>
            </div>

            {/* Quick summary of patterns with simple titles */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-2">
              {(Object.keys(CATEGORY_META) as Array<'fight' | 'flight' | 'freeze' | 'fawn'>).map(catKey => {
                const meta = CATEGORY_META[catKey];
                const Icon = meta.icon;
                return (
                  <div 
                    key={catKey} 
                    className="bg-white/50 dark:bg-white/5 p-4 rounded-xl border border-warm/40 dark:border-white/5 flex flex-col items-center text-center space-y-2 group transition-colors duration-200 shadow-sm"
                  >
                    <div className="p-2.5 rounded-xl bg-sage-light/20 text-sage dark:bg-sage/10 dark:text-sage-light">
                      <Icon className="h-4.5 w-4.5" />
                    </div>
                    <span className="font-serif text-sm font-bold text-slate-warm dark:text-white block">
                      {catKey.charAt(0).toUpperCase() + catKey.slice(1)}
                    </span>
                    <span className="text-[10px] font-sans text-slate-warm/75 dark:text-slate-warm/60 leading-normal line-clamp-2">
                      {meta.subtitle}
                    </span>
                  </div>
                );
              })}
            </div>

            {/* Interactive Jargon Buster Dictionary Widget */}
            <div className="bg-[#F4F1EA]/50 dark:bg-white/5 border border-warm/50 dark:border-white/10 rounded-2xl p-5 space-y-3">
              <button
                onClick={() => setShowJargonBuster(!showJargonBuster)}
                className="flex items-center justify-between w-full text-left text-xs font-serif font-bold text-slate-warm dark:text-white hover:text-sage focus:outline-none cursor-pointer"
              >
                <span className="flex items-center gap-1.5">
                  <BookOpen className="h-4 w-4 text-sage" />
                  No confusing medical terms here! View our Plain English Dictionary
                </span>
                <span className="text-[10px] uppercase tracking-wider text-sage font-mono">
                  {showJargonBuster ? "Hide [x]" : "Show [+]"}
                </span>
              </button>
              
              <AnimatePresence>
                {showJargonBuster && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.2 }}
                    className="overflow-hidden space-y-3 pt-2 border-t border-warm/40 dark:border-white/5"
                  >
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                      {JARGON_BUSTER.map((item, idx) => (
                        <div key={idx} className="bg-white/70 dark:bg-[#20232B] p-3 rounded-lg border border-warm/20 dark:border-white/5 space-y-1">
                          <span className="font-bold text-sage-dark dark:text-sage-light">{item.term}</span>
                          <p className="text-slate-warm/80 dark:text-slate-warm/70 font-light leading-normal">{item.simple}</p>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <div className="pt-4 border-t border-warm/40 dark:border-white/5 flex flex-col items-center space-y-3">
              <button
                onClick={startQuiz}
                className="group py-3.5 px-8 bg-sage hover:bg-sage-dark text-parchment text-xs font-semibold uppercase tracking-wider rounded-xl transition-all duration-300 flex items-center space-x-2 shadow cursor-pointer active:scale-95 text-center focus:outline-none"
              >
                <span>Take the Gentle Assessment</span>
                <ChevronRight className="h-4 w-4 group-hover:translate-x-0.5 transition-transform" />
              </button>
              <div className="flex items-center space-x-1.5 text-[9px] font-mono text-slate-warm/50 dark:text-slate-warm/40 uppercase">
                <Info className="h-3.5 w-3.5 text-sage" />
                <span>12 Gentle Questions • Takes 2 Mins • Secure & Private (No Data Leaves Your Device)</span>
              </div>
            </div>
          </motion.div>
        )}

        {/* State B: Quiz Questions */}
        {currentStep === 'quiz' && (
          <motion.div
            key="quiz"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            className="space-y-8"
          >
            {/* Progress Header */}
            <div className="flex items-center justify-between border-b border-warm/40 dark:border-white/5 pb-4">
              <div className="space-y-1">
                <span className="text-[9px] font-mono text-sage uppercase tracking-wider font-bold">
                  Autonomic Response Self-Reflection
                </span>
                <h4 className="serif-title text-base font-bold text-slate-warm dark:text-white">
                  Statement {currentQuestionIndex + 1} of {QUESTIONS.length}
                </h4>
              </div>
              <div className="text-right">
                <span className="text-xs font-mono font-medium text-slate-warm/60 dark:text-slate-warm/50">
                  {Math.round(((currentQuestionIndex + 1) / QUESTIONS.length) * 100)}% Complete
                </span>
                <div className="w-24 h-1 bg-warm/40 dark:bg-white/10 rounded-full mt-1.5 overflow-hidden">
                  <div 
                    className="h-full bg-sage transition-all duration-300 rounded-full" 
                    style={{ width: `${((currentQuestionIndex + 1) / QUESTIONS.length) * 100}%` }}
                  />
                </div>
              </div>
            </div>

            {/* The Question Card */}
            <div className="bg-white/80 dark:bg-white/5 p-6 sm:p-10 rounded-2xl border border-warm/40 dark:border-white/5 shadow-sm space-y-6">
              <div className="flex items-start space-x-3">
                <HelpCircle className="h-5 w-5 text-sage mt-0.5 shrink-0" />
                <p className="font-serif text-base sm:text-lg font-medium leading-relaxed text-slate-warm dark:text-white antialiased">
                  "{QUESTIONS[currentQuestionIndex].text}"
                </p>
              </div>

              {/* Interaction Scale */}
              <div className="space-y-3 pt-4">
                <span className="block text-[10px] font-mono text-slate-warm/50 dark:text-slate-warm/40 uppercase text-center">
                  Select the level that feels closest to you:
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
                  {RATING_MAPPED.map(r => {
                    const isSelected = selectedResponse === r.value;
                    return (
                      <button
                        key={r.value}
                        onClick={() => handleRate(r.value)}
                        className={`py-3.5 px-4 rounded-xl border text-xs font-semibold tracking-wide transition-all text-center cursor-pointer select-none focus:outline-none flex flex-col items-center justify-center space-y-1 ${
                          isSelected
                            ? 'bg-sage border-sage text-parchment scale-98 shadow-sm font-bold'
                            : 'bg-[#F4F1EA]/40 dark:bg-[#20232B] hover:bg-white dark:hover:bg-white/5 border-warm/60 dark:border-white/5 text-slate-warm dark:text-slate-warm/80'
                        }`}
                      >
                        <span className="block leading-tight">{r.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Bottom Actions */}
            <div className="flex items-center justify-between pt-2">
              <button
                onClick={handlePrev}
                disabled={currentQuestionIndex === 0}
                className="py-2 px-5 text-xs font-mono font-semibold hover:text-sage-dark text-slate-warm dark:text-slate-warm-light border border-warm/50 dark:border-white/5 rounded-lg disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer"
              >
                ← Back
              </button>
              <div className="text-[10px] font-mono text-slate-warm/40 dark:text-slate-warm/30 italic">
                Answers are kept matching purely locally. Unsaved on exit.
              </div>
            </div>
          </motion.div>
        )}

        {/* State C: Profile Results */}
        {currentStep === 'results' && (
          <motion.div
            key="results"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            className="space-y-8"
          >
            {/* Header of results */}
            <div className="text-center space-y-3">
              <span className="text-[10px] font-mono font-bold tracking-widest text-[#8A8E99] uppercase block">
                Local Assessment Analysis
              </span>
              <h3 className="serif-title text-2xl sm:text-3xl font-extrabold text-slate-warm dark:text-white leading-tight">
                Your Balanced Protection Profile
              </h3>
              <p className="text-xs font-light text-slate-warm/75 dark:text-slate-warm/60 max-w-xl mx-auto">
                No single pattern completely defines you. We are all beautifully dynamic. Review your scores below to see which protection styles your system chooses most often under pressure.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-stretch pt-4">
              
              {/* Left Column: Visual Breakdown / Bar Graph */}
              <div className="md:col-span-5 bg-white/50 dark:bg-white/5 p-6 rounded-2xl border border-warm/40 dark:border-white/5 flex flex-col justify-between space-y-6">
                <div>
                  <h4 className="font-serif text-sm font-bold text-slate-warm dark:text-white mb-4 flex items-center gap-1.5 border-b border-warm/40 dark:border-white/5 pb-2">
                    <HelpCircle className="h-4.5 w-4.5 text-sage" /> Your Core Tendencies
                  </h4>
                  <div className="space-y-4">
                    {(Object.keys(CATEGORY_META) as Array<'fight' | 'flight' | 'freeze' | 'fawn'>).map(catKey => {
                      const meta = CATEGORY_META[catKey];
                      const scoreValue = scores[catKey];
                      const isPrimary = catKey === primaryCategory;
                      const barPercent = Math.max(8, Math.round((scoreValue / maxCategoryPoints) * 100));

                      return (
                        <div key={catKey} className="space-y-1.5">
                          <div className="flex items-center justify-between text-xs">
                            <span className={`font-semibold ${isPrimary ? 'text-sage font-bold dark:text-sage-light' : 'text-slate-warm dark:text-slate-warm-light'}`}>
                              {catKey.charAt(0).toUpperCase() + catKey.slice(1)} {isPrimary ? ' (Primary)' : ''}
                            </span>
                            <span className="font-mono text-slate-warm/60 dark:text-slate-warm/50 font-bold">
                              {getPercentageString(scoreValue)} Score
                            </span>
                          </div>
                          <div className="h-3 bg-[#F4F1EA]/60 dark:bg-[#1C1E24] border border-warm/30 dark:border-white/5 rounded-full relative overflow-hidden">
                            <motion.div
                              initial={{ width: 0 }}
                              animate={{ width: `${barPercent}%` }}
                              transition={{ duration: 0.8, ease: 'easeOut' }}
                              className={`h-full rounded-full ${
                                catKey === 'fight' ? 'bg-emerald-500' :
                                catKey === 'flight' ? 'bg-blue-500' :
                                catKey === 'freeze' ? 'bg-amber-500' : 'bg-rose-500'
                              } ${isPrimary ? 'shadow-[0_0_5px_rgba(157,178,155,0.5)]' : ''}`}
                            />
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                <div className="p-4 bg-sage/5 dark:bg-sage/10 rounded-xl border border-sage/20 space-y-1">
                  <span className="text-[10px] font-mono text-sage-dark dark:text-sage-light uppercase font-bold block">
                    What if my scores are very close?
                  </span>
                  <p className="text-[10px] leading-relaxed font-light text-slate-warm/80 dark:text-slate-warm/70">
                    If multiple patterns have similar high scores, it simply means your system has many versatile ways to keep you safe depending on the situation!
                  </p>
                </div>
              </div>

              {/* Right Column: In-Depth Exploration of Primary Adaptation */}
              <div className="md:col-span-7 bg-white/85 dark:bg-white/5 p-6 rounded-2xl border border-warm/45 dark:border-white/5 flex flex-col justify-between space-y-6">
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className={`text-[10px] font-mono px-3 py-1 bg-sage-light/20 rounded-full ${primaryMeta.badgeStyle}`}>
                      Your Main Tendency: {primaryCategory.toUpperCase()}
                    </span>
                  </div>

                  <h4 className="serif-title text-xl font-bold text-slate-warm dark:text-white">
                    {primaryMeta.title}
                  </h4>
                  <p className="text-xs text-slate-warm/80 dark:text-slate-warm/70 leading-relaxed font-light">
                    {primaryMeta.description}
                  </p>

                  <div className="bg-[#FAF9F6] dark:bg-[#20232B] border border-warm/45 dark:border-white/10 p-4 rounded-xl space-y-2">
                    <span className="text-[10px] font-mono text-sage font-bold uppercase tracking-wider block">
                      Gentle physical practice to try right now:
                    </span>
                    <p className="text-xs leading-relaxed text-slate-warm dark:text-slate-warm-light italic">
                      "{primaryMeta.somaticKey}"
                    </p>
                  </div>
                </div>

                {/* Recommendations and path forwards */}
                <div className="pt-4 border-t border-warm/40 dark:border-white/5 space-y-4">
                  <div className="space-y-1">
                    <span className="text-[10px] font-mono uppercase text-[#8A8E99] font-bold block">
                      Recommended Next Steps (Interactive)
                    </span>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                      <button
                        onClick={() => {
                          const pillarId = (primaryMeta as any).pillarId;
                          if (pillarId) {
                            const el = document.getElementById(pillarId);
                            if (el) {
                              el.scrollIntoView({ behavior: 'smooth', block: 'center' });
                              el.classList.add('ring-4', 'ring-sage', 'ring-offset-2', 'transition-all', 'duration-500');
                              setTimeout(() => {
                                el.classList.remove('ring-4', 'ring-sage', 'ring-offset-2');
                              }, 2500);
                            } else if (onLearnMore) {
                              onLearnMore('resources');
                            }
                          }
                        }}
                        title={`Go directly to the ${primaryMeta.pillarRecommendation} section on this page`}
                        className="p-3 bg-[#FCFAF5]/50 dark:bg-[#1E2128] hover:bg-white dark:hover:bg-[#252a33] border border-warm/40 hover:border-sage/40 dark:border-white/5 rounded-xl space-y-1 text-left transition-all duration-300 cursor-pointer group hover:shadow-sm focus:outline-none focus:ring-2 focus:ring-sage"
                      >
                        <span className="text-[8px] font-mono text-[#8A8E99] font-bold uppercase tracking-wider block group-hover:text-sage transition-colors">
                          Recommended Website Area
                        </span>
                        <span className="text-xs font-serif font-bold text-slate-warm dark:text-white block group-hover:text-sage-dark dark:group-hover:text-sage-light transition-colors flex items-center justify-between">
                          <span>Pillar: {primaryMeta.pillarRecommendation}</span>
                          <ArrowRight className="h-3.5 w-3.5 opacity-0 group-hover:opacity-100 transform translate-x-[-4px] group-hover:translate-x-0 transition-all text-sage" />
                        </span>
                      </button>

                      <button
                        onClick={() => {
                          const bookId = (primaryMeta as any).bookId;
                          if (onNavigate && bookId) {
                            onNavigate(`/books?id=${bookId}`);
                          } else if (onNavigate) {
                            onNavigate('/books');
                          }
                        }}
                        title={`Navigate directly to examine the "${primaryMeta.bookRecommendation}" companion handbook`}
                        className="p-3 bg-[#FCFAF5]/50 dark:bg-[#1E2128] hover:bg-white dark:hover:bg-[#252a33] border border-warm/40 hover:border-sage/40 dark:border-white/5 rounded-xl space-y-1 text-left transition-all duration-300 cursor-pointer group hover:shadow-sm focus:outline-none focus:ring-2 focus:ring-sage"
                      >
                        <span className="text-[8px] font-mono text-[#8A8E99] font-bold uppercase tracking-wider block group-hover:text-sage transition-colors">
                          Helpful PDF Guide
                        </span>
                        <span className="text-xs font-serif font-bold text-slate-warm dark:text-white block group-hover:text-sage-dark dark:group-hover:text-sage-light transition-colors flex items-center justify-between">
                          <span className="truncate pr-2">{primaryMeta.bookRecommendation}</span>
                          <ArrowRight className="h-3.5 w-3.5 opacity-0 group-hover:opacity-100 transform translate-x-[-4px] group-hover:translate-x-0 transition-all text-sage shrink-0" />
                        </span>
                      </button>
                    </div>

                    {/* Related Sanctuary Insight Article */}
                    <div 
                      onClick={() => {
                        if (onNavigate && primaryMeta.blogSlug) {
                          onNavigate(`/blog/${primaryMeta.blogSlug}`);
                        }
                      }}
                      className="mt-3 p-3 bg-[#FCFAF5]/50 dark:bg-[#1E2128] hover:bg-white dark:hover:bg-[#252a33]/60 border border-warm/40 hover:border-sage/40 dark:border-white/5 rounded-xl transition-all duration-300 cursor-pointer group hover:shadow-sm"
                    >
                      <div className="flex items-start space-x-3">
                        <div className="p-2 bg-sage/10 text-sage dark:text-sage-light rounded-lg shrink-0 mt-0.5 group-hover:bg-sage/20 transition-all">
                          <BookOpen className="h-4 w-4" />
                        </div>
                        <div className="flex-1 space-y-1">
                          <span className="text-[8.5px] font-mono text-[#8A8E99] font-bold uppercase tracking-widest block group-hover:text-sage transition-colors">
                            Recommended Companion Read
                          </span>
                          <h5 className="text-xs font-serif font-bold text-slate-warm dark:text-white group-hover:text-sage-dark dark:group-hover:text-sage-light transition-colors flex items-center justify-between">
                            <span>{primaryMeta.blogTitle}</span>
                            <ArrowRight className="h-3.5 w-3.5 opacity-0 group-hover:opacity-100 transform translate-x-[-4px] group-hover:translate-x-0 transition-all text-sage shrink-0" />
                          </h5>
                          <p className="text-[11px] text-slate-warm/70 dark:text-slate-warm/65 leading-relaxed font-light">
                            {primaryMeta.blogWhy}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-3 pt-2">
                    <button
                      onClick={startQuiz}
                      className="py-2.5 px-4 shadow border border-warm/80 dark:border-white/10 hover:bg-slate-warm/5 rounded-xl text-xs font-semibold text-slate-warm dark:text-white uppercase tracking-wider transition-all cursor-pointer flex items-center justify-center space-x-1"
                    >
                      <RotateCcw className="h-3 w-3" />
                      <span>Take test again</span>
                    </button>
                    {onLearnMore && (
                      <button
                        onClick={() => onLearnMore('resources')}
                        className="flex-1 py-2.5 bg-sage hover:bg-sage-dark text-parchment rounded-xl text-xs font-semibold uppercase tracking-wider transition-all cursor-pointer flex items-center justify-center space-x-1"
                      >
                        <span>Examine Resource Pillars</span>
                        <ArrowRight className="h-3 w-3" />
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
