import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Search, BookOpen, Compass, Brain, Shield, Users, HelpCircle, Heart, Copy, Check, MessageSquare, Book } from 'lucide-react';
import { glossaryTerms, DefinedTerm } from '../data/glossaryData';

interface GlossaryDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  highlightedTerm?: string; // Optional term to expand initially
}

export default function GlossaryDrawer({ isOpen, onClose, highlightedTerm }: GlossaryDrawerProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<'All' | 'Somatic' | 'Relational' | 'Cognitive' | 'Behavioral'>('All');
  const [expandedTermId, setExpandedTermId] = useState<string | null>(highlightedTerm || null);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  // Filter glossary terms based on active category and query search
  const filteredTerms = useMemo(() => {
    return glossaryTerms.filter(item => {
      const matchesCategory = activeCategory === 'All' || item.category === activeCategory;
      const matchesSearch = item.term.toLowerCase().includes(searchQuery.toLowerCase()) || 
                            item.definition.toLowerCase().includes(searchQuery.toLowerCase()) ||
                            item.narrative.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, searchQuery]);

  const handleCopy = (item: DefinedTerm, e: React.MouseEvent) => {
    e.stopPropagation(); // Avoid triggering card toggle
    const textToCopy = `"${item.term}" — ${item.definition}\n\nReal-World Impact: ${item.narrative}`;
    navigator.clipboard.writeText(textToCopy).then(() => {
      setCopiedId(item.id);
      setTimeout(() => setCopiedId(null), 2000);
    });
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'Somatic':
        return <Compass className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />;
      case 'Relational':
        return <Users className="h-4 w-4 text-sky-600 dark:text-sky-400" />;
      case 'Cognitive':
        return <Brain className="h-4 w-4 text-indigo-600 dark:text-indigo-400" />;
      case 'Behavioral':
        return <Shield className="h-4 w-4 text-rose-600 dark:text-rose-400" />;
      default:
        return <HelpCircle className="h-4 w-4 text-sage" />;
    }
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'Somatic':
        return 'bg-emerald-50 text-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-300 border-emerald-100 dark:border-emerald-900/30';
      case 'Relational':
        return 'bg-sky-50 text-sky-800 dark:bg-sky-950/40 dark:text-sky-300 border-sky-100 dark:border-sky-900/30';
      case 'Cognitive':
        return 'bg-indigo-50 text-indigo-800 dark:bg-indigo-950/40 dark:text-indigo-300 border-indigo-100 dark:border-indigo-900/30';
      case 'Behavioral':
        return 'bg-rose-50 text-rose-800 dark:bg-rose-950/40 dark:text-rose-300 border-rose-100 dark:border-rose-900/30';
      default:
        return 'bg-neutral-50 text-neutral-800 dark:bg-neutral-800 dark:text-neutral-300 border-neutral-100 dark:border-neutral-700/30';
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 overflow-hidden" id="simple-terms-glossary-container">
          {/* Backdrop blur overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={onClose}
            className="fixed inset-0 bg-slate-warm/45 backdrop-blur-xs dark:bg-black/60"
            aria-hidden="true"
            id="glossary-backdrop"
          />

          {/* Sliding drawer panel */}
          <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 220 }}
              className="w-screen max-w-md md:max-w-lg bg-parchment dark:bg-[#12141C] border-l border-warm/60 dark:border-white/10 flex flex-col shadow-2xl relative"
              id="glossary-drawer"
            >
              {/* Header */}
              <div className="p-6 border-b border-warm/80 dark:border-white/10 flex items-center justify-between bg-primary-gold/5 dark:bg-[#1A1D26]/30">
                <div className="flex items-center space-x-3">
                  <div className="h-10 w-10 rounded-xl bg-sage/10 text-sage dark:text-sage-light flex items-center justify-center">
                    <Book className="h-5 w-5" />
                  </div>
                  <div>
                    <h2 className="font-serif text-lg font-bold tracking-tight text-slate-warm dark:text-white flex items-center gap-1.5">
                      <span>Simple Terms</span>
                      <span className="text-xs font-mono font-medium px-2 py-0.5 rounded-full bg-sage/10 text-sage dark:text-sage-light">Lexicon</span>
                    </h2>
                    <p className="text-xs font-light text-slate-warm/75 dark:text-[#8A8E99] leading-none mt-1">Trauma resolution and nervous system guides dictionary</p>
                  </div>
                </div>

                <button
                  onClick={onClose}
                  className="p-1.5 rounded-full border border-warm hover:bg-slate-warm/5 dark:border-white/10 dark:hover:bg-white/5 text-slate-warm dark:text-[#8A8E99] hover:text-sage transition-all focus:outline-none"
                  aria-label="Close glossary"
                  id="close-glossary-drawer"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              {/* Sticky Search & Multi-tabs Filter */}
              <div className="p-5 border-b border-warm/60 dark:border-white/10 bg-parchment dark:bg-[#12141C] space-y-4">
                {/* Search Bar */}
                <div className="relative">
                  <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-warm/40 dark:text-[#8A8E99]" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search terms, definitions, context..."
                    className="w-full bg-[#FCFAF5] dark:bg-[#181B24] border border-warm/80 dark:border-white/5 rounded-2xl pl-10 pr-4 py-2.5 text-sm focus:outline-none focus:border-sage dark:focus:border-sage-light text-slate-warm dark:text-white placeholder:text-slate-warm/40 dark:placeholder-[#8A8E99]/50 transition-all font-light"
                  />
                  {searchQuery && (
                    <button
                      onClick={() => setSearchQuery('')}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-mono tracking-wider font-bold text-slate-warm/50 hover:text-sage dark:text-[#8A8E99]"
                    >
                      CLEAR
                    </button>
                  )}
                </div>

                {/* Categorization Tabs */}
                <div className="flex gap-1 overflow-x-auto pb-1 scrollbar-hidden">
                  {(['All', 'Somatic', 'Relational', 'Cognitive', 'Behavioral'] as const).map(category => (
                    <button
                      key={category}
                      onClick={() => setActiveCategory(category)}
                      className={`text-xs px-3 py-1.5 rounded-full shrink-0 font-medium transition-all ${
                        activeCategory === category
                          ? 'bg-sage text-parchment shadow-xs'
                          : 'bg-[#FCFAF5]/60 hover:bg-[#F4F1EA] dark:bg-[#181B24] dark:text-[#8A8E99] dark:hover:bg-[#1E212D] text-slate-warm border border-warm/30 dark:border-white/5'
                      }`}
                    >
                      {category}
                    </button>
                  ))}
                </div>
              </div>

              {/* Scrollable Terms List */}
              <div className="flex-1 overflow-y-auto p-5 space-y-4 bg-[#FCFAF5]/40 dark:bg-[#14161E]/40">
                {filteredTerms.length > 0 ? (
                  filteredTerms.map((item) => {
                    const isExpanded = expandedTermId === item.id;
                    return (
                      <div
                        key={item.id}
                        id={`glossary-item-${item.id}`}
                        onClick={() => setExpandedTermId(isExpanded ? null : item.id)}
                        className={`border rounded-2xl p-4 cursor-pointer transition-all duration-300 bg-white dark:bg-[#1A1D26] ${
                          isExpanded
                            ? 'border-sage/60 dark:border-sage-dark shadow-sm ring-1 ring-sage/10'
                            : 'border-warm/70 hover:border-sage/40 dark:border-white/5 dark:hover:border-white/10 hover:shadow-xs'
                        }`}
                      >
                        {/* Term Label row */}
                        <div className="flex items-start justify-between gap-2">
                          <div className="space-y-1.5">
                            <span className={`text-[9px] font-mono uppercase tracking-widest px-2 py-0.5 rounded-md border ${getCategoryColor(item.category)}`}>
                              {item.category}
                            </span>
                            <h3 className="serif-title text-base font-bold text-slate-warm dark:text-white group-hover:text-sage transition-colors leading-tight">
                              {item.term}
                            </h3>
                          </div>
                          
                          <div className="flex items-center space-x-1 shrink-0 bg-[#FCFAF5] dark:bg-[#1F232F] p-1 rounded-lg">
                            {getCategoryIcon(item.category)}
                          </div>
                        </div>

                        {/* Interactive Accordion Body */}
                        <AnimatePresence initial={false}>
                          {isExpanded && (
                            <motion.div
                              initial={{ opacity: 0, height: 0 }}
                              animate={{ opacity: 1, height: 'auto' }}
                              exit={{ opacity: 0, height: 0 }}
                              transition={{ duration: 0.25, ease: 'easeInOut' }}
                              className="overflow-hidden"
                              onClick={(e) => e.stopPropagation()} // Prevent bubble close
                            >
                              <div className="pt-4 mt-3 border-t border-warm/40 dark:border-white/5 space-y-3.5">
                                {/* Easy Definition */}
                                <div className="space-y-1">
                                  <span className="text-[9px] uppercase font-mono tracking-widest text-[#8A8E99]">Plain English Definition</span>
                                  <p className="text-sm font-light text-slate-warm/95 dark:text-slate-200 leading-relaxed">
                                    {item.definition}
                                  </p>
                                </div>

                                {/* Real World Impact / Narrative */}
                                <div className="p-3 bg-[#FCFAF5] dark:bg-[#15171F] border border-warm/40 dark:border-white/5 rounded-xl space-y-1">
                                  <span className="text-[9px] uppercase font-mono tracking-widest text-[#8A8E99] font-bold block">Why It Matters</span>
                                  <p className="text-xs font-light text-slate-warm/85 dark:text-[#A4A8B3] leading-relaxed">
                                    {item.narrative}
                                  </p>
                                </div>

                                {/* Actions row */}
                                <div className="flex items-center justify-between pt-1">
                                  <div className="flex items-center gap-1.5 text-[10px] font-mono text-[#8A8E99]">
                                    <MessageSquare className="h-3.5 w-3.5 text-sage" />
                                    <span>Learn, practice, rewrite narrative</span>
                                  </div>
                                  
                                  <button
                                    onClick={(e) => handleCopy(item, e)}
                                    className="p-1.5 px-3 rounded-lg bg-[#FCFAF5] dark:bg-[#1E212A] hover:bg-sage-light/20 dark:hover:bg-white/5 text-slate-warm dark:text-[#8A8E99] border border-warm/50 dark:border-white/5 transition-all text-[11px] font-mono font-bold flex items-center gap-1 cursor-pointer"
                                    title="Copy term description"
                                  >
                                    {copiedId === item.id ? (
                                      <>
                                        <Check className="h-3 w-3 text-emerald-600 dark:text-emerald-400" />
                                        <span className="text-emerald-600 dark:text-emerald-400">COPIED</span>
                                      </>
                                    ) : (
                                      <>
                                        <Copy className="h-3 w-3" />
                                        <span>COPY</span>
                                      </>
                                    )}
                                  </button>
                                </div>
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>

                        {/* Expand prompt indicator when closed */}
                        {!isExpanded && (
                          <div className="mt-2 text-[10px] font-mono text-[#8A8E99]/70 flex items-center gap-1 transition-colors group-hover:text-sage">
                            <span>Click to expand definition & insight</span>
                            <span>→</span>
                          </div>
                        )}
                      </div>
                    );
                  })
                ) : (
                  <div className="text-center py-12 px-4 space-y-3">
                    <div className="h-12 w-12 rounded-full bg-warm/40 dark:bg-white/5 flex items-center justify-center text-slate-warm/55 dark:text-[#8A8E99] mx-auto">
                      <HelpCircle className="h-6 w-6" />
                    </div>
                    <div>
                      <h4 className="font-serif text-sm font-semibold text-slate-warm dark:text-white">No psychological terms found</h4>
                      <p className="text-xs text-slate-warm/70 dark:text-[#8A8E99] max-w-xs mx-auto mt-1 leading-relaxed">
                        We couldn't locate any matching terms for "{searchQuery}". Try filtering other categories or adjust spelling.
                      </p>
                    </div>
                  </div>
                )}
              </div>

              {/* Bottom Footer Section inside Drawer */}
              <div className="p-4 border-t border-warm/80 dark:border-white/10 bg-primary-gold/5 dark:bg-[#1A1D26]/40 flex items-center justify-between text-[11px] text-slate-warm/70 dark:text-[#8A8E99] font-light">
                <span className="flex items-center gap-1">
                  <Heart className="h-3 w-3 text-rose-500 fill-rose-500" />
                  <span>Restoring Agency</span>
                </span>
                <span>Pillar III: Self-Awareness</span>
              </div>
            </motion.div>
          </div>
        </div>
      )}
    </AnimatePresence>
  );
}
