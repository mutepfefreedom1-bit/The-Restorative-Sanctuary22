import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { blogPosts, BlogPost } from '../data/blogPosts';
import { ArrowLeft, Clock, Calendar, User, BookOpen, Compass, Shield, ArrowRight, Sparkles, AlertCircle, Check, Mail, Send, Share2, Copy, Twitter, Printer, Bookmark, ArrowUp, Search, X } from 'lucide-react';
import SEOHead from './SEOHead';
import NewsletterSignup from './NewsletterSignup';
import ArticleSpeechPlayer from './ArticleSpeechPlayer';

interface BlogViewProps {
  initialSlug?: string;
  onNavigate: (path: string) => void;
}

export default function BlogView({ initialSlug, onNavigate }: BlogViewProps) {
  const [selectedPost, setSelectedPost] = useState<BlogPost | null>(null);
  const [isCopied, setIsCopied] = useState(false);
  const [isSaved, setIsSaved] = useState(false);

  useEffect(() => {
    if (selectedPost) {
      try {
        const saved = JSON.parse(localStorage.getItem('saved_articles') || '[]') as string[];
        setIsSaved(saved.includes(selectedPost.slug));
      } catch (err) {
        console.error('Error reading saved articles', err);
      }
    }
  }, [selectedPost]);

  const handleToggleSave = () => {
    if (!selectedPost) return;
    try {
      const saved = JSON.parse(localStorage.getItem('saved_articles') || '[]') as string[];
      let updated: string[];
      if (saved.includes(selectedPost.slug)) {
        updated = saved.filter(name => name !== selectedPost.slug);
        setIsSaved(false);
      } else {
        updated = [...saved, selectedPost.slug];
        setIsSaved(true);
      }
      localStorage.setItem('saved_articles', JSON.stringify(updated));
      window.dispatchEvent(new Event('storage'));
    } catch (err) {
      console.error('Error updating saved articles', err);
    }
  };

  const handleCopyLink = () => {
    navigator.clipboard.writeText(window.location.href).then(() => {
      setIsCopied(true);
      setTimeout(() => setIsCopied(false), 2000);
    }).catch(err => {
      console.error('Failed to copy link: ', err);
    });
  };

  const getTweetUrl = () => {
    if (!selectedPost) return '#';
    const text = `Read "${selectedPost.title}" on The Restorative Sanctuary`;
    const url = window.location.href;
    return `https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}&url=${encodeURIComponent(url)}`;
  };
  const [activeTab, setActiveTab] = useState<'All' | 'Understand' | 'Regulate' | 'Empower'>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [fontSize, setFontSize] = useState<'small' | 'medium' | 'large'>('medium');



  // Handle routing slug mapping on mount or when initialSlug changes
  useEffect(() => {
    // Parse category filter from URL on mount or location change
    const params = new URLSearchParams(window.location.search);
    const catParam = params.get('category');
    if (catParam) {
      const sanitized = catParam.charAt(0).toUpperCase() + catParam.slice(1).toLowerCase();
      if (sanitized === 'Understand' || sanitized === 'Regulate' || sanitized === 'Empower') {
        setActiveTab(sanitized as 'Understand' | 'Regulate' | 'Empower');
      }
    }

    if (initialSlug) {
      const matched = blogPosts.find(p => p.slug === initialSlug);
      if (matched) {
        setSelectedPost(matched);
        window.scrollTo({ top: 0, behavior: 'instant' });
      } else {
        setSelectedPost(null);
      }
    } else {
      setSelectedPost(null);
    }
  }, [initialSlug]);

  const handlePostClick = (post: BlogPost) => {
    onNavigate(`/blog/${post.slug}`);
    setSelectedPost(post);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBackToList = () => {
    onNavigate('/blog');
    setSelectedPost(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const [scrollProgress, setScrollProgress] = useState(0);
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    if (!selectedPost) {
      setScrollProgress(0);
      setShowBackToTop(false);
      return;
    }

    const handleScroll = () => {
      const scrollHeight = document.documentElement.scrollHeight;
      const clientHeight = document.documentElement.clientHeight;
      const totalScroll = scrollHeight - clientHeight;
      if (totalScroll > 0) {
        setScrollProgress((window.scrollY / totalScroll) * 105); // slight overshoot safe limit
      } else {
        setScrollProgress(0);
      }

      // Show Back to Top button when scrolled past the hero section (e.g. 400px)
      if (window.scrollY > 400) {
        setShowBackToTop(true);
      } else {
        setShowBackToTop(false);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, [selectedPost]);

  // Filter posts based on the tab selection and search query
  const filteredPosts = blogPosts.filter(post => {
    const matchesTab = activeTab === 'All' || post.category === activeTab;
    const query = searchQuery.toLowerCase().trim();
    if (!query) return matchesTab;
    const matchesSearch = 
      post.title.toLowerCase().includes(query) ||
      post.excerpt.toLowerCase().includes(query) ||
      post.content.toLowerCase().includes(query) ||
      (post.seo.keywords && post.seo.keywords.some(k => k.toLowerCase().includes(query)));
    return matchesTab && matchesSearch;
  });

  // Helper inside component to parse simple markdown formatting rules (*italic*, **bold**) as JSX elements safely
  const renderFormattedText = (text: string) => {
    const parts = text.split(/(\*\*.*?\*\*|\*.*?\*|__.*?__|_.*?_)/g);
    return parts.map((part, i) => {
      if (part.startsWith('**') && part.endsWith('**')) {
        return <strong key={i} className="font-bold text-slate-warm">{part.slice(2, -2)}</strong>;
      }
      if (part.startsWith('__') && part.endsWith('__')) {
        return <strong key={i} className="font-[#1E293B] font-bold">{part.slice(2, -2)}</strong>;
      }
      if (part.startsWith('*') && part.endsWith('*')) {
        return <em key={i} className="italic text-slate-warm/90">{part.slice(1, -1)}</em>;
      }
      if (part.startsWith('_') && part.endsWith('_')) {
        return <em key={i} className="italic text-slate-warm/90">{part.slice(1, -1)}</em>;
      }
      return part;
    });
  };

  // Helper icons for categories
  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'Understand':
        return <BookOpen className="h-4 w-4" />;
      case 'Regulate':
        return <Compass className="h-4 w-4" />;
      case 'Empower':
        return <Shield className="h-4 w-4" />;
      default:
        return <Sparkles className="h-4 w-4" />;
    }
  };



  return (
    <div className="max-w-7xl mx-auto px-6 py-12" id="blog-section-container">
      <AnimatePresence mode="wait">
        {selectedPost ? (
          /* ================== DETAILED SINGLE POST READER VIEW ================== */
          <>
            {/* Subtle top progress bar */}
            <div 
              className="fixed top-0 left-0 right-0 h-[4px] bg-sage/10 z-[9999] pointer-events-none" 
              id="scroll-progress-bar-container"
            >
              <div 
                className="h-full bg-sage transition-all duration-75 ease-out rounded-r-full shadow-[0_0_10px_rgba(157,178,155,0.85)]"
                style={{ width: `${Math.min(scrollProgress, 100)}%` }}
                id="scroll-progress-bar-fill"
              />
            </div>

            <motion.article
              key={`post-${selectedPost.slug}`}
              initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.4 }}
            className="space-y-12 max-w-4xl mx-auto pb-16"
            id={`post-reader-${selectedPost.slug}`}
          >
            {/* Dynamic SEO Injector for the Article */}
            <SEOHead 
              title={selectedPost.seo.title}
              description={selectedPost.seo.description}
              keywords={selectedPost.seo.keywords}
              schemaType="BlogPosting"
              schemaData={selectedPost}
            />

            {/* Print Stylesheet */}
            <style dangerouslySetInnerHTML={{ __html: `
              @media print {
                /* Hide global/layout elements */
                header, footer, nav, aside, 
                #floating-chat-container, 
                #floating-glossary-container,
                #back-to-blog-list-btn,
                #print-article-btn,
                #save-for-later-btn,
                #back-to-top-btn,
                #article-sharing-section,
                #newsletter-signup-container,
                #desktop-glossary-toggle,
                #glossary-invitation-container,
                iframe {
                  display: none !important;
                }
                
                /* Reset margins and backgrounds for print */
                body, html {
                  background: white !important;
                  color: black !important;
                  padding: 0 !important;
                  margin: 0 !important;
                }
                
                /* Ensure article takes full space */
                #blog-section-container {
                  padding: 0 !important;
                  max-width: 100% !important;
                  margin: 0 !important;
                }
                
                .card-shadow, .shadow-2xl, .shadow-md, .shadow-sm {
                  box-shadow: none !important;
                }
                
                /* Keep the printable content clean */
                #editorial-rich-prose, p, h1, h3 {
                  color: black !important;
                }
              }
            `}} />

            {/* Back Navigation Bar */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center border-b border-warm pb-6 gap-4">
              <button
                onClick={handleBackToList}
                className="group flex items-center space-x-2.5 text-slate-warm/80 hover:text-sage transition-all text-sm font-semibold uppercase tracking-wider cursor-pointer"
                id="back-to-blog-list-btn"
              >
                <ArrowLeft className="h-4 w-4 transform group-hover:-translate-x-1.5 transition-transform" />
                <span>Return to Sanctuary Wisdom</span>
              </button>
              
              <div className="flex flex-wrap items-center gap-2.5 sm:gap-3" id="blog-header-controls">
                {/* Font Size Toggle */}
                <div className="flex items-center bg-white border border-warm rounded-full p-1 shadow-xs font-mono text-[10px] select-none" id="font-size-toggle-container">
                  <span className="text-slate-warm/50 px-2 font-bold uppercase hidden md:inline">Text Size</span>
                  <div className="flex gap-0.5">
                    {(['small', 'medium', 'large'] as const).map((size) => (
                      <button
                        key={size}
                        type="button"
                        onClick={() => setFontSize(size)}
                        className={`px-2.5 py-1 rounded-full uppercase transition-all duration-200 cursor-pointer font-bold ${
                          fontSize === size 
                            ? 'bg-sage text-white shadow-xs' 
                            : 'text-slate-warm/75 hover:bg-sage/10 hover:text-sage'
                        }`}
                        title={`Set text size to ${size}`}
                        id={`font-toggle-${size}`}
                      >
                        {size === 'small' ? 'A-' : size === 'medium' ? 'A' : 'A+'}
                      </button>
                    ))}
                  </div>
                </div>

                <button
                  onClick={handleToggleSave}
                  className={`flex items-center gap-1.5 px-3.5 py-1.5 border hover:border-sage text-xs font-semibold uppercase tracking-wider rounded-full transition-all duration-300 shadow-xs cursor-pointer focus:outline-none ${
                    isSaved 
                      ? 'bg-sage text-white border-sage hover:bg-sage-dark animate-pulse' 
                      : 'bg-white hover:bg-sage/5 border-warm text-slate-warm'
                  }`}
                  id="save-for-later-btn"
                  title={isSaved ? "Saved to Reading List" : "Save for Later"}
                >
                  <Bookmark className={`h-3.5 w-3.5 ${isSaved ? 'fill-current text-white' : 'text-sage'}`} />
                  <span className="hidden sm:inline">{isSaved ? 'Saved' : 'Save for Later'}</span>
                  <span className="sm:hidden">{isSaved ? 'Saved' : 'Save'}</span>
                </button>

                <button
                  onClick={() => window.print()}
                  className="flex items-center gap-1.5 px-3.5 py-1.5 bg-white hover:bg-sage/5 border border-warm hover:border-sage text-slate-warm rounded-full text-xs font-semibold uppercase tracking-wider transition-all duration-300 shadow-xs cursor-pointer focus:outline-none"
                  id="print-article-btn"
                  title="Download or Print Guide"
                >
                  <Printer className="h-3.5 w-3.5 text-sage" />
                  <span className="hidden sm:inline">Print / Save Guide</span>
                  <span className="sm:hidden">Print</span>
                </button>

                <span className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium bg-sage-light/50 text-sage-dark`}>
                  {getCategoryIcon(selectedPost.category)}
                  {selectedPost.category}
                </span>
              </div>
            </div>

            {/* Meta Header */}
            <div className="space-y-6 text-center sm:text-left">
              <div className="flex flex-wrap items-center justify-center sm:justify-start gap-4 text-xs font-mono text-slate-warm/70">
                <span className="flex items-center gap-1">
                  <Calendar className="h-3.5 w-3.5 text-sage" />
                  {selectedPost.publishDate}
                </span>
                <span className="h-3 w-[1px] bg-slate-warm/20 hidden sm:inline" />
                <span className="flex items-center gap-1">
                  <Clock className="h-3.5 w-3.5 text-sage" />
                  {selectedPost.readTime}
                </span>
                <span className="h-3 w-[1px] bg-slate-warm/20 hidden sm:inline" />
                <span className="flex items-center gap-1">
                  <User className="h-3.5 w-3.5 text-sage" />
                  By {selectedPost.author.name}
                </span>
              </div>

              <h1 className="serif-title text-3xl sm:text-5xl font-bold leading-[1.15] text-slate-warm tracking-tight">
                {selectedPost.title}
              </h1>
              
              <p className="text-lg font-light text-slate-warm/80 leading-relaxed border-l-4 border-sage pl-4 italic">
                {selectedPost.excerpt}
              </p>
            </div>

            {/* Premium Article Image Mock Block */}
            <div className="relative h-64 sm:h-96 rounded-3xl overflow-hidden bg-[#FAF9F5] border border-warm flex items-center justify-center shadow-inner group">
              <div className="absolute inset-0 bg-radial from-[#9DB29B]/5 to-transparent opacity-60 pointer-events-none" />
              <div className="text-center p-8 space-y-4 max-w-md">
                <div className="h-16 w-16 bg-white/80 rounded-full mx-auto flex items-center justify-center text-sage shadow-md">
                  {getCategoryIcon(selectedPost.category)}
                </div>
                <h3 className="serif-title text-xl font-bold text-slate-warm/90">{selectedPost.title.split(':')[0]}</h3>
                <p className="text-xs font-mono uppercase tracking-widest text-[#8A8E99]">Somatic Visual Pillar • The Restorative Sanctuary</p>
              </div>
            </div>

            {/* Audio companion Text-to-Speech toggle */}
            <ArticleSpeechPlayer 
              title={selectedPost.title} 
              content={selectedPost.content} 
              id="blog-view-speech-player"
            />

            {/* Plain English glossary invitation tip */}
            <div className="bg-sage/5 border border-sage/25 rounded-2xl p-4 sm:p-5 flex flex-col sm:flex-row items-center justify-between gap-4 text-left my-4 shadow-sm" id="glossary-invitation-container">
              <div className="flex items-center space-x-3.5">
                <div className="h-10 w-10 rounded-xl bg-sage/10 text-sage dark:text-sage-light flex items-center justify-center shrink-0">
                  <BookOpen className="h-5 w-5" />
                </div>
                <div className="space-y-0.5">
                  <h4 className="font-serif text-sm sm:text-base font-bold text-slate-warm leading-snug">Simple Terms Glossary Available</h4>
                  <p className="text-xs font-light text-slate-warm/80 leading-relaxed pr-2">
                    Confused by somatic terms like "Window of Tolerance," "Hyper-arousal," or "Vagus Nerve"? Toggle our plain English dictionary.
                  </p>
                </div>
              </div>
              <button
                onClick={() => document.getElementById('floating-glossary-launcher')?.click()}
                className="w-full sm:w-auto px-4 py-2.5 bg-sage hover:bg-sage-dark text-white hover:text-parchment text-xs font-semibold uppercase tracking-wider rounded-xl transition-all duration-300 cursor-pointer shrink-0 font-sans shadow-sm"
              >
                Open Glossary
              </button>
            </div>

            {/* Fully Structured Editorial prose columns style */}
            <div className="font-sans text-base text-slate-warm/90 leading-relaxed space-y-8 text-justify-custom" id="editorial-rich-prose">
              {/* Parse Paragraphs dynamically and inject quotation styles */}
              {selectedPost.content.split('\n\n').map((paragraph, index) => {
                if (paragraph.startsWith('###')) {
                  return (
                    <h3 key={index} className="serif-title text-2xl font-bold tracking-tight text-slate-warm pt-6 pb-2">
                      {paragraph.replace('###', '').trim()}
                    </h3>
                  );
                }
                if (paragraph.startsWith('-') || paragraph.startsWith('1.')) {
                  // Render basic stylized list
                  return (
                    <ul key={index} className="space-y-3.5 pl-6 my-4 list-none">
                      {paragraph.split('\n').map((item, i) => {
                        const cleanItem = item.replace(/^-\s*|^\d+\.\s*/, '').trim();
                        return (
                          <li key={i} className={`flex items-start font-light text-slate-warm/85 ${
                            fontSize === 'small' ? 'text-xs sm:text-sm' :
                            fontSize === 'large' ? 'text-base sm:text-lg' :
                            'text-sm sm:text-base'
                          }`}>
                            <span className="inline-block h-2 w-2 rounded-full bg-sage mt-2.5 mr-3.5 shrink-0" />
                            <span>{renderFormattedText(cleanItem)}</span>
                          </li>
                        );
                      })}
                    </ul>
                  );
                }
                return (
                  <p key={index} className={`font-light text-slate-warm/95 tracking-wide ${
                    fontSize === 'small' ? 'text-sm sm:text-base leading-relaxed' :
                    fontSize === 'large' ? 'text-lg sm:text-xl md:text-2xl leading-loose' :
                    'text-base sm:text-lg leading-relaxed'
                  }`}>
                    {renderFormattedText(paragraph)}
                  </p>
                );
              })}
            </div>

            {/* Social Sharing Section */}
            <div 
              className="bg-[#FAF9F5] border border-warm rounded-3xl p-6 sm:p-8 flex flex-col md:flex-row items-center justify-between my-10 gap-6 card-shadow"
              id="article-sharing-section"
            >
              <div className="flex items-center space-x-4 text-slate-warm/80 mr-auto">
                <div className="p-3.5 rounded-2xl bg-sage/15 text-sage-dark shrink-0 shadow-sm">
                  <Share2 className="h-5 w-5" />
                </div>
                <div className="text-left space-y-1">
                  <h4 className="font-serif text-base font-bold text-slate-warm font-medium">Share this Wisdom Path</h4>
                  <p className="text-xs font-light text-slate-warm/75 leading-relaxed max-w-md">Help expand restorative practices and trauma-informed roadmaps with your network.</p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3.5 w-full md:w-auto">
                {/* Twitter / X Share Button */}
                <a
                  href={getTweetUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 md:flex-none flex items-center justify-center space-x-2.5 px-6 py-3 bg-[#1A1E26] hover:bg-slate-warm text-parchment rounded-xl text-xs font-semibold uppercase tracking-wider transition-all duration-300 shadow-sm hover:shadow hover:scale-[1.02] active:scale-95 cursor-pointer select-none"
                  id="share-twitter-btn"
                >
                  <Twitter className="h-3.5 w-3.5 fill-current shrink-0 text-[#FAF9F6]" />
                  <span>Share on X</span>
                </a>

                {/* Copy to Clipboard Button */}
                <button
                  onClick={handleCopyLink}
                  className="flex-1 md:flex-none flex items-center justify-center space-x-2.5 px-6 py-3 bg-white border border-warm hover:bg-sage/5 hover:border-sage text-slate-warm rounded-xl text-xs font-semibold uppercase tracking-wider transition-all duration-300 shadow-sm hover:scale-[1.02] active:scale-95 cursor-pointer focus:outline-none focus:ring-2 focus:ring-sage"
                  id="copy-link-btn"
                >
                  {isCopied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-sage shrink-0 stroke-[2.5]" />
                      <span className="text-sage font-bold">Copied!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5 text-sage shrink-0" />
                      <span>Copy Link</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Newsletter Subscription Section */}
            <NewsletterSignup category={selectedPost.category} />

            {/* Back Button and Footer actions */}
            <div className="pt-8 border-t border-warm flex flex-col sm:flex-row justify-between items-center gap-6">
              <button
                onClick={handleBackToList}
                className="flex items-center space-x-2 text-xs font-semibold uppercase tracking-wider bg-slate-warm text-parchment hover:bg-slate-warm/90 px-6 py-3.5 rounded-xl cursor-pointer shadow active:scale-95 transition-all"
              >
                <ArrowLeft className="h-4 w-4" />
                <span>Browse All Articles</span>
              </button>

              <div className="flex gap-4 items-center">
                <span className="text-xs font-mono text-slate-warm/60 uppercase">Share Guidance:</span>
                <span className="text-xs uppercase tracking-widest bg-white/70 px-4 py-2 border border-warm rounded-full text-slate-warm font-medium">Substack</span>
                <span className="text-xs uppercase tracking-widest bg-white/70 px-4 py-2 border border-warm rounded-full text-slate-warm font-medium">Spotify</span>
              </div>
            </div>

            {/* Recommended Readings Section */}
            <div className="pt-12 space-y-6" id="recommended-readings-section">
              <div className="space-y-1">
                <h3 className="serif-title text-2xl font-bold text-slate-warm flex items-center gap-2">
                  <BookOpen className="h-5 w-5 text-sage" />
                  Recommended Readings
                </h3>
                <p className="text-xs font-light text-slate-warm/75 leading-relaxed">
                  Explore other related articles from the <span className="font-semibold text-sage-dark">{selectedPost.category}</span> pathway to deepen your practice.
                </p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {(() => {
                  const sameCategory = blogPosts.filter(p => p.id !== selectedPost.id && p.category === selectedPost.category);
                  const otherCategories = blogPosts.filter(p => p.id !== selectedPost.id && p.category !== selectedPost.category);
                  const suggestions = [...sameCategory, ...otherCategories].slice(0, 2);
                  
                  return suggestions.map(post => (
                    <div
                      key={post.id}
                      onClick={() => handlePostClick(post)}
                      className="bg-white border border-warm rounded-3xl p-6 card-shadow hover:scale-[1.01] hover:border-sage/40 transition-all cursor-pointer flex flex-col justify-between group space-y-4"
                      id={`related-read-card-${post.slug}`}
                    >
                      <div className="space-y-2">
                        <div className="flex items-center justify-between">
                          <span className="text-[10px] font-mono uppercase tracking-wider text-sage-dark flex items-center gap-1">
                            {getCategoryIcon(post.category)}
                            {post.category}
                          </span>
                          {post.category === selectedPost.category ? (
                            <span className="text-[9px] font-mono text-sage bg-sage/10 px-2 py-0.5 rounded-full font-semibold">
                              Related Article
                            </span>
                          ) : (
                            <span className="text-[9px] font-mono text-slate-warm/40 bg-slate-warm/5 px-2 py-0.5 rounded-full">
                              Wisdom Circle
                            </span>
                          )}
                        </div>
                        <h4 className="serif-title text-lg font-bold text-slate-warm group-hover:text-sage transition-colors leading-snug">
                          {post.title}
                        </h4>
                      </div>
                      <span className="text-xs font-medium uppercase tracking-wider text-sage flex items-center gap-1 group-hover:translate-x-1.5 transition-transform">
                        Read Guide <ArrowRight className="h-3 w-3" />
                      </span>
                    </div>
                  ));
                })()}
              </div>
            </div>
            
            {/* Elegant Floating Back to Top Button */}
            <AnimatePresence>
              {showBackToTop && (
                <motion.button
                  key="back-to-top"
                  initial={{ opacity: 0, scale: 0.8, y: 10 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.8, y: 10 }}
                  onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                  className="fixed bottom-24 right-6 h-12 w-12 rounded-full bg-white text-sage border border-warm hover:border-sage shadow-lg flex items-center justify-center transition-all duration-300 hover:shadow-xl focus:outline-none hover:-translate-y-1 z-50 cursor-pointer"
                  id="back-to-top-btn"
                  title="Scroll back to top"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <ArrowUp className="h-5 w-5 stroke-[2.5]" />
                </motion.button>
              )}
            </AnimatePresence>
          </motion.article>
        </>
        ) : (
          /* ================== BLOG LISTING VIEW ================== */
          <motion.div
            key="blog-list"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="space-y-12"
          >
            {/* SEO Dynamic Metadata for the Collection of Blog Posts */}
            <SEOHead 
              title="Somatic Wisdom Chronicles & Blog | Freedom Mutepfe"
              description="Read premium, trauma-informed articles and clinical guides by author Freedom Mutepfe on attachment styles, inner nervous system regulation, and mental self-awareness."
              keywords={['mental health blog', 'trauma healing articles', 'somatic guides', 'emotional recovery', 'attachment styles', 'Freedom Mutepfe']}
              schemaType="CollectionPage"
            />

            {/* Headings */}
            <div className="text-center max-w-2xl mx-auto space-y-4">
              <span className="text-xs font-mono font-bold tracking-widest text-[#8A8E99] uppercase block">Wisdom Reservoir</span>
              <h1 className="serif-title text-3xl sm:text-5xl font-bold tracking-tight text-slate-warm">Somatic Wisdom Chronicles</h1>
              <p className="text-sm font-light text-slate-warm/85 leading-relaxed">
                Discover articles on emotional regulation, attachment reparenting, and restorative steps. Each piece compiles actionable strategies to nourish psychological self-reliance.
              </p>
            </div>

            {/* Search Bar */}
            <div className="max-w-md mx-auto relative group" id="blog-search-bar-container">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-sage/70 group-focus-within:text-sage transition-colors duration-200">
                <Search className="h-4 w-4" />
              </div>
              <input
                type="text"
                id="blog-search-input"
                value={searchQuery}
                aria-label="Search articles by title, practice, or keyword"
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search articles by title, practice, or keyword..."
                className="w-full pl-11 pr-10 py-2.5 bg-white hover:bg-[#FAF9F6]/50 border border-warm rounded-full text-xs font-medium text-slate-warm placeholder-slate-warm/45 focus:outline-none focus:ring-2 focus:ring-sage/20 focus:border-sage transition-all duration-300 shadow-xs"
              />
              {searchQuery && (
                <button
                  type="button"
                  id="clear-search-btn"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear search"
                  className="absolute inset-y-0 right-0 pr-4 flex items-center text-slate-warm/40 hover:text-red-500 transition-colors duration-200 focus:outline-none"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>

            {/* Category Filter Tab Bar */}
            <div className="flex flex-wrap items-center justify-center gap-2 pb-2" id="blog-filters">
              {(['All', 'Understand', 'Regulate', 'Empower'] as const).map((tab) => {
                const isActive = activeTab === tab;
                return (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={`px-5 py-2.5 rounded-full text-xs font-semibold uppercase tracking-wider cursor-pointer border transition-all ${
                      isActive
                        ? 'bg-sage border-sage text-parchment shadow-sm'
                        : 'bg-white border-warm text-slate-warm/80 hover:bg-[#F4F1EA]/80 hover:text-slate-warm'
                    }`}
                  >
                    <span className="flex items-center gap-1.5">
                      {tab !== 'All' && getCategoryIcon(tab)}
                      {tab}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Blog Post Grid */}
            {filteredPosts.length === 0 ? (
              <div className="bg-[#FCFAF5]/50 border border-dashed border-warm rounded-3xl p-12 text-center max-w-lg mx-auto space-y-4" id="empty-search-state">
                <div className="h-12 w-12 rounded-full bg-sage-light/20 flex items-center justify-center text-sage mx-auto">
                  <Search className="h-5 w-5" />
                </div>
                <h3 className="serif-title text-lg font-bold text-slate-warm">No Columns Found</h3>
                <p className="text-xs font-light text-slate-warm/75 leading-relaxed">
                  We couldn't find any articles matching "{searchQuery}" in our {activeTab === 'All' ? 'complete library' : `${activeTab} pathway`}. Try checking your spelling or broadening your terms.
                </p>
                <button
                  onClick={() => {
                    setSearchQuery('');
                    setActiveTab('All');
                  }}
                  className="inline-flex items-center gap-1.5 px-4 py-2 bg-sage hover:bg-sage-dark text-parchment text-[11px] font-semibold uppercase tracking-wider rounded-full transition-all duration-300 shadow cursor-pointer focus:outline-none"
                >
                  <span>Reset Filters & Search</span>
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8" id="blog-articles-grid">
                {filteredPosts.map((post) => (
                  <article
                    key={post.id}
                    onClick={() => handlePostClick(post)}
                    className="bg-white border border-warm rounded-3xl p-6 card-shadow hover:scale-[1.01] hover:border-sage/40 transition-all duration-300 flex flex-col justify-between space-y-6 relative group cursor-pointer"
                    id={`article-card-${post.slug}`}
                  >
                    <div className="space-y-4">
                      {/* Meta labels */}
                      <div className="flex justify-between items-center text-[10px] font-mono uppercase tracking-wider text-slate-warm/60">
                        <span className="flex items-center gap-1">
                          <Calendar className="h-3 w-3 text-sage" />
                          {post.publishDate}
                        </span>
                        <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[9px] font-semibold bg-sage-light/40 text-sage-dark`}>
                          {getCategoryIcon(post.category)}
                          {post.category}
                        </span>
                      </div>

                      {/* Content preview */}
                      <div className="space-y-2">
                        <h3 className="serif-title text-xl font-bold leading-tight text-slate-warm group-hover:text-sage transition-colors">
                          {post.title}
                        </h3>
                        <p className="text-xs font-light text-slate-warm/85 leading-relaxed line-clamp-3 text-justify-custom">
                          {post.excerpt}
                        </p>
                      </div>
                    </div>

                    {/* Actions & Read links */}
                    <div className="pt-4 border-t border-warm flex items-center justify-between">
                      <span className="text-[10px] font-mono text-slate-warm/60 flex items-center gap-1">
                        <Clock className="h-3 w-3 text-sage" />
                        {post.readTime}
                      </span>
                      <span className="text-xs font-bold uppercase tracking-widest text-[#9DB29B] flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                        Read Column <ArrowRight className="h-3 w-3" />
                      </span>
                    </div>
                  </article>
                ))}
              </div>
            )}

            {/* Newsletter Subscription Section */}
            <div className="max-w-4xl mx-auto">
              <NewsletterSignup category="Default" />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
