import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, Heart, ExternalLink, Compass, Globe, Check, BookOpen, MessageSquare, Mail, Send, HelpCircle, Calendar, ChevronDown, Clock, Sparkles, Link, Sun, Moon } from 'lucide-react';
import GlossaryDrawer from './GlossaryDrawer';
import { glossaryTerms } from '../data/glossaryData';

interface LayoutProps {
  currentPath: string;
  onNavigate: (path: string, options?: { skipScroll?: boolean }) => void;
  children: React.ReactNode;
}

export default function Layout({ currentPath, onNavigate, children }: LayoutProps) {
  const [theme, setTheme] = useState<'parchment' | 'night'>(() => {
    if (typeof window !== 'undefined') {
      return (localStorage.getItem('sanctuary-theme') as 'parchment' | 'night') || 'parchment';
    }
    return 'parchment';
  });

  useEffect(() => {
    const root = document.documentElement;
    const body = document.body;
    if (theme === 'night') {
      root.classList.add('night-mode');
      body.classList.add('night-mode');
      localStorage.setItem('sanctuary-theme', 'night');
    } else {
      root.classList.remove('night-mode');
      body.classList.remove('night-mode');
      localStorage.setItem('sanctuary-theme', 'parchment');
    }
  }, [theme]);

  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isKofiModalOpen, setIsKofiModalOpen] = useState(false);
  const [isUpcomingModalOpen, setIsUpcomingModalOpen] = useState(false);
  const [isContactModalOpen, setIsContactModalOpen] = useState(false);
  const [isFAQsModalOpen, setIsFAQsModalOpen] = useState(false);
  const [isGlossaryOpen, setIsGlossaryOpen] = useState(false);
  const [activeFaqIdx, setActiveFaqIdx] = useState<number | null>(null);
  
  const [contactName, setContactName] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [contactMsg, setContactMsg] = useState('');
  const [contactSuccess, setContactSuccess] = useState(false);

  const [donationSuccess, setDonationSuccess] = useState(false);
  const [selectedAmount, setSelectedAmount] = useState<number | 'custom'>(15);
  const [customAmount, setCustomAmount] = useState('');

  const navLinks = [
    { label: 'Home', path: '/', isHash: false },
    { label: 'About', path: '#about', isHash: true },
    { label: 'Books', path: '/books', isHash: false },
    { label: 'Blog', path: '/blog', isHash: false },
    { label: 'Resources', path: '#resources', isHash: true },
    { label: 'Store', path: '/store', isHash: false },
  ];

  const [activeHash, setActiveHash] = useState<string>('');

  useEffect(() => {
    if (currentPath !== '/') {
      setActiveHash('');
      return;
    }

    const observerOptions = {
      root: null,
      rootMargin: '-30% 0px -60% 0px',
      threshold: 0
    };

    const handleIntersect = (entries: IntersectionObserverEntry[]) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          setActiveHash('#' + entry.target.id);
        }
      });
    };

    const observer = new IntersectionObserver(handleIntersect, observerOptions);
    
    const sections = ['about', 'resources'];
    sections.forEach(id => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => {
      sections.forEach(id => {
        const el = document.getElementById(id);
        if (el) observer.unobserve(el);
      });
    };
  }, [currentPath]);

  const handleNavClick = (path: string, isHash: boolean) => {
    setIsMobileMenuOpen(false);
    if (isHash) {
      if (currentPath !== '/') {
        onNavigate('/', { skipScroll: true });
        // Wait for render, then scroll
        setTimeout(() => {
          const element = document.querySelector(path);
          if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
          }
        }, 150);
      } else {
        const element = document.querySelector(path);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }
    } else {
      onNavigate(path);
    }
  };

  const executeDonation = () => {
    setDonationSuccess(true);
    setTimeout(() => {
      setDonationSuccess(false);
      setIsKofiModalOpen(false);
    }, 4000);
  };

  return (
    <div className="min-h-screen flex flex-col bg-parchment text-slate-warm selection:bg-sage/30 selection:text-slate-warm" id="root-layout">
      {/* Navigation Header */}
      <header className="sticky top-0 z-40 bg-parchment/80 backdrop-blur-md border-b border-warm transition-all duration-300" id="main-navigation-header">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          {/* Logo Brand */}
          <button 
            onClick={() => handleNavClick('/', false)}
            className="flex items-center gap-3 text-left bg-transparent border-none cursor-pointer group focus:outline-none"
          >
            <div className="w-9 h-9 accent-bg rounded-full flex items-center justify-center text-parchment serif-title font-bold text-sm shadow-sm transition-transform group-hover:scale-105">
              FM
            </div>
            <div>
              <span className="block serif-title text-base sm:text-lg font-bold tracking-tight uppercase text-slate-warm group-hover:text-sage transition-colors">Freedom Mutepfe</span>
              <span className="block text-[9px] uppercase font-mono tracking-widest text-[#8A8E99]">The Restorative Sanctuary</span>
            </div>
          </button>

          {/* Desktop Links */}
          <nav className="hidden md:flex items-center space-x-8" id="desktop-nav">
            {navLinks.map((link, idx) => {
              const isActive = (!link.isHash && (
                currentPath === link.path || 
                (link.path === '/blog' && currentPath.startsWith('/blog'))
              )) || (link.isHash && currentPath === '/' && activeHash === link.path);
              return (
                <button
                  key={idx}
                  onClick={() => handleNavClick(link.path, link.isHash)}
                  className={`text-sm tracking-wide transition-all duration-200 cursor-pointer focus:outline-none relative py-1 ${
                    isActive 
                      ? 'text-sage-dark font-medium' 
                      : 'text-slate-warm/80 hover:text-sage-dark hover:translate-y-[-1px]'
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <motion.div 
                      layoutId="activeNavLine" 
                      className="absolute bottom-0 left-0 right-0 h-[2px] bg-sage" 
                    />
                  )}
                </button>
              );
            })}
            
            {/* Simple Terms Glossary Toggle */}
            <button
              onClick={() => setIsGlossaryOpen(true)}
              className="flex items-center gap-2 px-3 py-2 text-xs font-semibold uppercase tracking-wider text-slate-warm/85 hover:text-sage-dark hover:bg-sage/10 border border-warm rounded-full transition-all duration-300 cursor-pointer focus:outline-none"
              title="Open Plain English Glossary"
              id="desktop-glossary-toggle"
            >
              <BookOpen className="h-3.5 w-3.5 text-sage shrink-0" />
              <span>Simple Terms</span>
            </button>

            {/* CTA Join Supporter Mission button */}
            <button 
              onClick={() => setIsKofiModalOpen(true)}
              className="px-4 py-2 text-xs font-medium uppercase tracking-wider rounded-full bg-sage text-parchment hover:bg-sage-dark transition-all duration-300 shadow-sm hover:shadow active:scale-95 cursor-pointer"
            >
              Support the Mission
            </button>

            {/* Subtle Desktop Theme Toggle */}
            <button
              onClick={() => setTheme(theme === 'parchment' ? 'night' : 'parchment')}
              className="p-2 rounded-full border border-warm hover:bg-sage-light/20 text-slate-warm cursor-pointer transition-all duration-300 focus:outline-none flex items-center justify-center shrink-0"
              title={theme === 'parchment' ? 'Switch to Night Mode' : 'Switch to Parchment Mode'}
              aria-label="Toggle Theme"
              id="desktop-theme-toggle"
            >
              {theme === 'parchment' ? (
                <Moon className="h-4 w-4 text-slate-warm" />
              ) : (
                <Sun className="h-4 w-4 text-amber-400" />
              )}
            </button>
          </nav>

          {/* Mobile Controls */}
          <div className="flex items-center gap-2 md:hidden">
            {/* Subtle Mobile Theme Toggle */}
            <button
              onClick={() => setTheme(theme === 'parchment' ? 'night' : 'parchment')}
              className="p-2 rounded-lg border border-warm hover:bg-sage-light/20 text-slate-warm cursor-pointer transition-all duration-300 focus:outline-none flex items-center justify-center shrink-0"
              title={theme === 'parchment' ? 'Switch to Night Mode' : 'Switch to Parchment Mode'}
              aria-label="Toggle Theme"
              id="mobile-theme-toggle"
            >
              {theme === 'parchment' ? (
                <Moon className="h-4 w-4 text-slate-warm" />
              ) : (
                <Sun className="h-4 w-4 text-amber-400" />
              )}
            </button>

            {/* Mobile hamburger toggle */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2 rounded-lg hover:bg-sage-light/20 text-slate-warm cursor-pointer transition-colors"
              id="mobile-menu-toggle"
              aria-label="Toggle Menu"
            >
              {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu Panel */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            id="mobile-nav-panel"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-parchment border-b border-sage-light/40 overflow-hidden"
          >
            <div className="px-6 py-6 space-y-4 flex flex-col">
              {navLinks.map((link, idx) => (
                <button
                  key={idx}
                  onClick={() => handleNavClick(link.path, link.isHash)}
                  className="text-left text-base tracking-wide py-1 text-slate-warm/90 hover:text-sage-dark"
                >
                  {link.label}
                </button>
              ))}
              <button
                onClick={() => {
                  setIsMobileMenuOpen(false);
                  setIsGlossaryOpen(true);
                }}
                className="text-left text-base font-medium tracking-wide py-1.5 text-slate-warm/95 hover:text-sage-dark flex items-center gap-2 border-t border-sage-light/10 pt-2"
                id="mobile-glossary-toggle"
              >
                <BookOpen className="h-4.5 w-4.5 text-sage shrink-0" />
                <span>Simple Terms Glossary</span>
              </button>
              <div className="pt-4 border-t border-sage-light/30">
                <button 
                  onClick={() => {
                    setIsMobileMenuOpen(false);
                    setIsKofiModalOpen(true);
                  }}
                  className="w-full text-center px-4 py-3 text-xs font-semibold uppercase tracking-wider rounded-xl bg-sage text-parchment hover:bg-sage-dark transition-colors duration-300"
                >
                  Support the Mission
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Client-Side Contents */}
      <main className="flex-1" id="main-content">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-slate-warm text-parchment/90 py-16 px-6 font-sans border-t border-sage-light/10" id="global-footer">
        <div className="max-w-7xl mx-auto space-y-12">
          
          {/* Main 4-Column Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
            {/* Col 1: Writing */}
            <div className="space-y-4">
              <h5 className="font-serif text-sm font-semibold tracking-wider text-parchment uppercase text-[11px] border-b border-parchment/5 pb-2">Writing</h5>
              <ul className="space-y-3 text-xs font-light text-parchment/80">
                <li className="space-y-1">
                  <button
                    onClick={() => handleNavClick('/blog', false)}
                    className="hover:text-sage text-parchment/90 font-semibold transition-colors cursor-pointer text-left focus:outline-none flex items-center gap-1"
                  >
                    <span>Blog</span>
                    <ExternalLink className="h-2.5 w-2.5 opacity-50" />
                  </button>
                  <p className="text-parchment/65 leading-relaxed text-[11px]">
                    Read my latest reflections, somatic insights, and interactive articles directly on my custom-built blog as we walk this path together.
                  </p>
                </li>
                <li className="space-y-1">
                  <a
                    href="https://substack.com/@freedommutepfe"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-sage text-parchment/90 font-semibold transition-colors flex items-center gap-1"
                  >
                    <span>Substack</span>
                    <ExternalLink className="h-2.5 w-2.5 opacity-50" />
                  </a>
                  <p className="text-parchment/65 leading-relaxed text-[11px]">
                    Subscribe to my Substack where I share regular newsletters, detailed essays, and deep-dive weekly guides.
                  </p>
                </li>
                <li className="space-y-1">
                  <a
                    href="https://medium.com/@freedommutepfe"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-sage text-parchment/90 font-semibold transition-colors flex items-center gap-1"
                  >
                    <span>Medium</span>
                    <ExternalLink className="h-2.5 w-2.5 opacity-50" />
                  </a>
                  <p className="text-parchment/65 leading-relaxed text-[11px]">
                    Follow me on Medium to explore my publications, deep somatic theories, and educational articles on recovery.
                  </p>
                </li>
              </ul>
            </div>

            {/* Col 2: Books */}
            <div className="space-y-4">
              <h5 className="font-serif text-sm font-semibold tracking-wider text-parchment uppercase text-[11px] border-b border-parchment/5 pb-2">Books</h5>
              <ul className="space-y-3 text-xs font-light text-parchment/80">
                <li className="space-y-1">
                  <button
                    onClick={() => handleNavClick('/store', false)}
                    className="hover:text-sage text-parchment/90 font-semibold transition-colors cursor-pointer text-left focus:outline-none flex items-center gap-1 w-full"
                  >
                    <span>Published Works</span>
                  </button>
                  <p className="text-parchment/65 leading-relaxed text-[11px]">
                    Browse somatic books, read dynamic synopses, and claim physical, digital, or audio additions.
                  </p>
                </li>
                <li className="space-y-1">
                  <button
                    onClick={() => setIsUpcomingModalOpen(true)}
                    className="hover:text-sage text-parchment/90 font-semibold transition-colors cursor-pointer text-left focus:outline-none flex items-center gap-1 group/item"
                  >
                    <span>Upcoming Releases</span>
                    <Sparkles className="h-3 w-3 text-sage group-hover/item:animate-spin" />
                  </button>
                  <p className="text-parchment/65 leading-relaxed text-[11px]">
                    Sneak peeks and worksheets of upcoming physical titles and workbooks launching late 2026.
                  </p>
                </li>
              </ul>
            </div>

            {/* Col 3: Connect */}
            <div className="space-y-4">
              <h5 className="font-serif text-sm font-semibold tracking-wider text-parchment uppercase text-[11px] border-b border-parchment/5 pb-2">Connect</h5>
              <ul className="space-y-3 text-xs font-light text-parchment/80">
                <li className="space-y-1">
                  <button
                    onClick={() => handleNavClick('#lead-magnet', true)}
                    className="hover:text-sage text-parchment/90 font-semibold transition-colors cursor-pointer text-left focus:outline-none flex items-center gap-1 w-full"
                  >
                    <span>Newsletter</span>
                  </button>
                  <p className="text-parchment/65 leading-relaxed text-[11px]">
                    Subscribe and receive weekly grounding somatic notes and restorative guides straight to your inbox.
                  </p>
                </li>
                <li className="space-y-1">
                  <button
                    onClick={() => setIsContactModalOpen(true)}
                    className="hover:text-sage text-parchment/90 font-semibold transition-colors cursor-pointer text-left focus:outline-none flex items-center gap-1 w-full"
                  >
                    <span>Contact</span>
                  </button>
                  <p className="text-parchment/65 leading-relaxed text-[11px]">
                    Reach out for personal questions, speaker inquiries, workshops, or supportive sanctuary check-ins.
                  </p>
                </li>
                <li className="space-y-2 pt-2">
                  <div className="font-semibold text-parchment/90 flex items-center gap-1 text-[11px] uppercase tracking-wider">
                    <span>Socials & Profiles</span>
                  </div>
                  <ul className="space-y-2.5 pt-1.5">
                    <li>
                      <button
                        onClick={() => handleNavClick('/links', false)}
                        className="flex items-center gap-2 text-xs text-parchment/80 hover:text-sage transition-all duration-350 cursor-pointer focus:outline-none"
                        id="socials-bio-link-tree"
                      >
                        <Link className="h-3.5 w-3.5 text-sage shrink-0" />
                        <span className="font-medium">Bio-LinkTree</span>
                      </button>
                    </li>
                    <li className="space-y-0.5">
                      <a
                        href="https://substack.com/@freedommutepfe"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 text-xs text-parchment/80 hover:text-sage transition-all duration-350"
                      >
                        <Mail className="h-3.5 w-3.5 text-sage shrink-0" />
                        <span className="font-medium">Substack</span>
                      </a>
                      <p className="text-[10px] text-parchment/50 font-mono pl-5.5 leading-none">mutepfefreedom1@gmail.com</p>
                    </li>
                    <li className="space-y-0.5">
                      <a
                        href="https://medium.com/@freedommutepfe"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 text-xs text-parchment/80 hover:text-sage transition-all duration-350"
                      >
                        <BookOpen className="h-3.5 w-3.5 text-sage shrink-0" />
                        <span className="font-medium">Medium</span>
                      </a>
                      <p className="text-[10px] text-parchment/50 font-mono pl-5.5 leading-none">mutepfefreedom1@gmail.com</p>
                    </li>
                  </ul>
                </li>
              </ul>
            </div>

            {/* Col 4: Resources */}
            <div className="space-y-4">
              <h5 className="font-serif text-sm font-semibold tracking-wider text-parchment uppercase text-[11px] border-b border-parchment/5 pb-2">Resources</h5>
              <ul className="space-y-3 text-xs font-light text-parchment/80">
                <li className="space-y-1">
                  <button
                    onClick={() => handleNavClick('/books', false)}
                    className="hover:text-sage text-parchment/90 font-semibold transition-colors cursor-pointer text-left focus:outline-none flex items-center gap-1 w-full"
                  >
                    <span>Reading List</span>
                  </button>
                  <p className="text-parchment/65 leading-relaxed text-[11px]">
                    Detailed somatic book review workspace. Read executive summaries, highlights, and excerpt drafts completely free.
                  </p>
                </li>
                <li className="space-y-1">
                  <button
                    onClick={() => handleNavClick('#key-concepts-glossary', true)}
                    className="hover:text-sage text-parchment/90 font-semibold transition-colors cursor-pointer text-left focus:outline-none flex items-center gap-1 w-full"
                  >
                    <span>Recommendations</span>
                  </button>
                  <p className="text-parchment/65 leading-relaxed text-[11px]">
                    Explore recommended somatic terminology, psychological glossary cards, and attachment recommendations.
                  </p>
                </li>
                <li className="space-y-1">
                  <button
                    onClick={() => setIsFAQsModalOpen(true)}
                    className="hover:text-sage text-parchment/90 font-semibold transition-colors cursor-pointer text-left focus:outline-none flex items-center gap-1 w-full"
                  >
                    <span>FAQs</span>
                  </button>
                  <p className="text-parchment/65 leading-relaxed text-[11px]">
                    Instant access to frequently asked questions about trauma, attachment conditioning, and nervous system mapping.
                  </p>
                </li>
              </ul>
            </div>
          </div>

          {/* Inspirational Quote Section */}
          <div className="pt-4 pb-2 text-center max-w-3xl mx-auto" id="footer-quote-section">
            <div className="relative overflow-hidden bg-[#575C68]/30 border border-parchment/10 rounded-3xl p-7 md:p-9 space-y-4 shadow-sm">
              {/* Subtle Ambient Glow Decoration */}
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-48 h-12 bg-sage/10 blur-xl rounded-full pointer-events-none"></div>
              
              <div className="relative flex justify-center items-center gap-2.5">
                <span className="h-[1px] w-6 bg-sage/20"></span>
                <Sparkles className="h-3.5 w-3.5 text-sage stroke-[1.5]" />
                <span className="text-[9px] font-mono uppercase tracking-[0.25em] text-sage font-medium">Restorative Reflection</span>
                <Sparkles className="h-3.5 w-3.5 text-sage stroke-[1.5]" />
                <span className="h-[1px] w-6 bg-sage/20"></span>
              </div>
              
              <blockquote className="relative serif-title italic text-base md:text-lg text-parchment/85 leading-relaxed font-medium max-w-2xl mx-auto">
                "Healing does not come from forcing perfection, but from embracing vulnerability with gentle, restorative grace—honouring the boundaries of our own tolerance."
              </blockquote>
              
              <div className="flex flex-col items-center gap-1">
                <span className="h-[2px] w-3 bg-sage-dark/40 rounded-full"></span>
                <cite className="block text-[10px] font-mono text-sage-light uppercase tracking-wider not-italic font-medium">
                  — Freedom Mutepfe, The Road Map to Self-Awareness
                </cite>
              </div>
            </div>
          </div>

          {/* Bottom Divider */}
          <div className="h-[1px] bg-parchment/10" />

          {/* Lower Brand & Support Row */}
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-8 pt-4">
            <div className="space-y-2.5 max-w-md text-left">
              <h4 className="font-serif text-lg font-bold tracking-wide text-parchment">Freedom Mutepfe</h4>
              <p className="text-[11px] font-light text-parchment/70 leading-relaxed">
                Awakened empath committed to helping others discover their true selves through self-exploration, believing that personal healing contributes to a more healed world.
              </p>
              <div className="text-[10px] text-parchment/45 font-mono pt-1">
                © 2026 Freedom Mutepfe. All rights reserved.
              </div>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center gap-5 text-left md:text-right">
              <p className="text-xs font-light text-parchment/50 max-w-xs leading-relaxed">
                Every resource built here supports inclusive trauma healing. Your virtual support helps sustain free workbooks for public access.
              </p>
              <button 
                onClick={() => setIsKofiModalOpen(true)}
                className="flex items-center justify-center space-x-2 px-5 py-2.5 bg-sage hover:bg-sage-dark text-parchment rounded-xl text-xs font-semibold uppercase tracking-wider transition-all duration-300 cursor-pointer focus:outline-none group/btn shadow-md hover:shadow-lg text-center shrink-0"
              >
                <span>Support on PayPal</span>
                <ExternalLink className="h-3.5 w-3.5 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform" />
              </button>
            </div>
          </div>

        </div>
      </footer>

      {/* PayPal Support Modal */}
      <AnimatePresence>
        {isKofiModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-y-auto" id="paypal-support-modal">
            {/* Backdrop */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsKofiModalOpen(false)}
              className="fixed inset-0 bg-slate-warm/60 backdrop-blur-sm"
            />

            {/* Modal Box */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative max-w-md w-full rounded-2xl bg-[#F4F1EA] border border-warm p-6 card-shadow z-10"
            >
              <button 
                onClick={() => setIsKofiModalOpen(false)}
                className="absolute top-4 right-4 p-1.5 rounded-full hover:bg-slate-warm/10 text-slate-warm transition-colors"
                aria-label="Close modal"
              >
                <X className="h-5 w-5" />
              </button>

              <div className="text-center space-y-4">
                <div className="mx-auto h-12 w-12 rounded-full bg-sage-light/40 flex items-center justify-center text-sage">
                  <Heart className="h-6 w-6" />
                </div>
                <h3 className="serif-title text-2xl font-bold tracking-tight text-slate-warm">Support The Restorative Sanctuary</h3>
                <p className="text-sm font-light text-slate-warm/85 leading-relaxed">
                  Join Freedom Mutepfe in expanding inclusive trauma-informed guides and emotional consciousness resources for readers worldwide. Your support directly finances free printable workbooks.
                </p>

                {donationSuccess ? (
                  <motion.div 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="p-6 bg-sage-light/30 border border-sage/30 rounded-xl space-y-2"
                  >
                    <div className="h-10 w-10 mx-auto rounded-full bg-sage flex items-center justify-center text-parchment">
                      <Check className="h-5 w-5" />
                    </div>
                    <h4 className="font-serif text-lg font-bold text-slate-warm">A Heartfelt Thank You</h4>
                    <p className="text-xs text-slate-warm/70">
                      Redirecting you safely to PayPal. Your support fuels this restorative roadmap of grace and healing!
                    </p>
                  </motion.div>
                ) : (
                  <form 
                    action="https://www.paypal.com/cgi-bin/webscr" 
                    method="get" 
                    target="_blank" 
                    onSubmit={executeDonation} 
                    className="space-y-4 pt-1"
                  >
                    {/* Hidden PayPal inputs */}
                    <input type="hidden" name="cmd" value="_donations" />
                    <input type="hidden" name="business" value="mutepfefreedom@gmail.com" />
                    <input type="hidden" name="item_name" value="Support The Restorative Sanctuary" />
                    <input type="hidden" name="no_recurring" value="0" />
                    <input type="hidden" name="currency_code" value="USD" />
                    <input type="hidden" name="amount" value={selectedAmount === 'custom' ? customAmount : selectedAmount.toString()} />

                    {/* Presets */}
                    <div className="grid grid-cols-4 gap-2">
                      {[5, 10, 25].map(amount => (
                        <button
                          key={amount}
                          type="button"
                          onClick={() => {
                            setSelectedAmount(amount);
                            setCustomAmount('');
                          }}
                          className={`py-2 rounded-lg text-sm border text-center transition-all ${
                            selectedAmount === amount 
                              ? 'bg-sage border-sage text-parchment font-medium shadow'
                              : 'bg-white border-sage-light text-slate-warm hover:bg-sage-light/20'
                          }`}
                        >
                          ${amount}
                        </button>
                      ))}
                      <button
                        type="button"
                        onClick={() => setSelectedAmount('custom')}
                        className={`py-2 rounded-lg text-xs border text-center font-medium transition-all ${
                          selectedAmount === 'custom' 
                            ? 'bg-sage border-sage text-parchment'
                            : 'bg-white border-sage-light text-slate-warm hover:bg-sage-light/20'
                        }`}
                      >
                        Custom
                      </button>
                    </div>

                    {selectedAmount === 'custom' && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        className="overflow-hidden"
                      >
                        <input
                          type="number"
                          required
                          value={customAmount}
                          onChange={(e) => setCustomAmount(e.target.value)}
                          placeholder="Enter amount ($)"
                          min="1"
                          className="w-full bg-white text-slate-warm border border-sage-light rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-sage"
                        />
                      </motion.div>
                    )}

                    <button
                      type="submit"
                      className="w-full py-3 bg-slate-warm hover:bg-slate-warm/95 text-parchment rounded-xl text-sm font-semibold uppercase tracking-wider transition-all duration-300 flex items-center justify-center space-x-2 shadow cursor-pointer focus:outline-none focus:ring-2 focus:ring-sage"
                    >
                      <Heart className="h-4 w-4 text-sage fill-sage" />
                      <span>Contribute via PayPal (${selectedAmount === 'custom' ? customAmount || '0' : selectedAmount})</span>
                    </button>
                    
                    <p className="text-[10px] text-slate-warm/50 text-center font-mono uppercase tracking-wider">
                      Direct secure checkout via PayPal to <span className="font-semibold text-sage-dark">mutepfefreedom@gmail.com</span>
                    </p>
                  </form>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Upcoming Releases Modal */}
      <AnimatePresence>
        {isUpcomingModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-y-auto" id="upcoming-releases-modal">
            {/* Backdrop */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsUpcomingModalOpen(false)}
              className="fixed inset-0 bg-slate-warm/60 backdrop-blur-sm"
            />

            {/* Modal Box */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative max-w-lg w-full rounded-2xl bg-[#F4F1EA] border border-warm p-6 sm:p-8 card-shadow z-10 text-left animate-fade-in"
            >
              <button 
                onClick={() => setIsUpcomingModalOpen(false)}
                className="absolute top-4 right-4 p-1.5 rounded-full hover:bg-slate-warm/10 text-slate-warm transition-colors"
                aria-label="Close modal"
              >
                <X className="h-5 w-5" />
              </button>

              <div className="space-y-6">
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-xl bg-sage-light/40 flex items-center justify-center text-sage">
                    <Sparkles className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="serif-title text-xl font-bold tracking-tight text-slate-warm">Upcoming Releases</h3>
                    <p className="text-xs uppercase font-mono tracking-widest text-[#8A8E99] mt-0.5">Late 2026 Literary Roadmap</p>
                  </div>
                </div>

                <div className="space-y-4">
                  <p className="text-sm font-light text-slate-warm/85 leading-relaxed">
                    Freedom is currently scripting fundamental new guides and workbooks designed to bridge neurobiology, childhood trauma recovery, and sovereign spiritual grounding.
                  </p>

                  {/* Upcoming Titles */}
                  <div className="space-y-3.5 pt-2">
                    <div className="p-4 bg-white/70 rounded-xl border border-warm/80 space-y-1.5 relative overflow-hidden group">
                      <div className="absolute top-0 right-0 py-1 px-2.5 bg-sage text-parchment text-[9px] font-mono tracking-wider uppercase rounded-bl-lg font-bold">Workbook</div>
                      <h4 className="font-serif text-sm font-bold text-slate-warm pr-16">The Somatic Re-mapping Journal</h4>
                      <p className="text-xs font-light text-slate-warm/75 leading-relaxed">
                        A rigorous step-by-step practical workbook with neurological tracking sheets, trauma timeline logs, and vagus nerve breathing cycles.
                      </p>
                      <div className="text-[10px] text-sage font-mono uppercase tracking-wider pt-1 flex items-center gap-1.5 font-semibold">
                        <Calendar className="h-3 w-3" /> Projected: October 2026
                      </div>
                    </div>

                    <div className="p-4 bg-white/70 rounded-xl border border-warm/80 space-y-1.5 relative overflow-hidden group">
                      <div className="absolute top-0 right-0 py-1 px-2.5 bg-slate-warm text-parchment text-[9px] font-mono tracking-wider uppercase rounded-bl-lg font-bold">Volume II</div>
                      <h4 className="font-serif text-sm font-bold text-slate-warm pr-16">The Sovereign Soul Realignment</h4>
                      <p className="text-xs font-light text-slate-warm/75 leading-relaxed">
                        An empowering guide mapping the journey from victimhood, wilderness burnout, to spiritual sovereign integration and recovery.
                      </p>
                      <div className="text-[10px] text-sage font-mono uppercase tracking-wider pt-1 flex items-center gap-1.5 font-semibold">
                        <Calendar className="h-3 w-3" /> Projected: December 2026
                      </div>
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t border-warm flex flex-col sm:flex-row gap-3">
                  <button
                    onClick={() => {
                      setIsUpcomingModalOpen(false);
                      handleNavClick('#lead-magnet', true);
                    }}
                    className="flex-1 py-3 bg-sage hover:bg-sage-dark text-parchment text-xs font-semibold uppercase tracking-wider rounded-xl transition-all duration-300 text-center cursor-pointer"
                  >
                    Join Queue via Newsletter
                  </button>
                  <button
                    onClick={() => setIsUpcomingModalOpen(false)}
                    className="py-3 px-5 border border-warm hover:bg-slate-warm/5 text-slate-warm text-xs font-semibold uppercase tracking-wider rounded-xl transition-all duration-200 cursor-pointer"
                  >
                    Close
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Contact Modal */}
      <AnimatePresence>
        {isContactModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-y-auto" id="contact-dialog-modal">
            {/* Backdrop */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsContactModalOpen(false)}
              className="fixed inset-0 bg-slate-warm/60 backdrop-blur-sm"
            />

            {/* Modal Box */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative max-w-md w-full rounded-2xl bg-[#F4F1EA] border border-warm p-6 sm:p-8 card-shadow z-10 text-left"
            >
              <button 
                onClick={() => {
                  setIsContactModalOpen(false);
                  setContactSuccess(false);
                }}
                className="absolute top-4 right-4 p-1.5 rounded-full hover:bg-slate-warm/10 text-slate-warm transition-colors"
                aria-label="Close modal"
              >
                <X className="h-5 w-5" />
              </button>

              <div className="space-y-5">
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-xl bg-sage-light/40 flex items-center justify-center text-sage">
                    <Mail className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="serif-title text-xl font-bold tracking-tight text-slate-warm">Correspond to Freedom</h3>
                    <p className="text-xs uppercase font-mono tracking-widest text-[#8A8E99] mt-0.5">Send a message within</p>
                  </div>
                </div>

                {contactSuccess ? (
                  <motion.div 
                    initial={{ opacity: 0, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="p-5 bg-[#FCFAF5] border border-warm rounded-xl space-y-3 text-center"
                  >
                    <div className="h-12 w-12 rounded-full bg-sage text-parchment mx-auto flex items-center justify-center">
                      <Check className="h-6 w-6" />
                    </div>
                    <h4 className="font-serif text-base font-bold text-slate-warm">Message Received</h4>
                    <p className="text-xs text-slate-warm/80 leading-relaxed">
                      Thank you for connecting with the sanctuary. Freedom or a supporting member of our team will correspond to your query shortly.
                    </p>
                    <button
                      onClick={() => {
                        setIsContactModalOpen(false);
                        setContactSuccess(false);
                      }}
                      className="mt-2 w-full py-2 bg-slate-warm hover:bg-slate-warm/95 text-parchment text-xs font-semibold uppercase tracking-wider rounded-lg transition-all cursor-pointer"
                    >
                      Return to sanctuary
                    </button>
                  </motion.div>
                ) : (
                  <form 
                    onSubmit={(e) => {
                      e.preventDefault();
                      setContactSuccess(true);
                      setContactName('');
                      setContactEmail('');
                      setContactMsg('');
                    }}
                    className="space-y-3"
                  >
                    <div className="space-y-1">
                      <label className="text-[10px] font-mono uppercase tracking-wider text-[#8A8E99]">Name</label>
                      <input 
                        type="text" 
                        required
                        value={contactName}
                        onChange={(e) => setContactName(e.target.value)}
                        placeholder="Your First & Last Name"
                        className="w-full bg-white border border-warm/80 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-1 focus:ring-sage placeholder:text-slate-warm/40"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[10px] font-mono uppercase tracking-wider text-[#8A8E99]">Email Address</label>
                      <input 
                        type="email" 
                        required
                        value={contactEmail}
                        onChange={(e) => setContactEmail(e.target.value)}
                        placeholder="Your Direct Inbox"
                        className="w-full bg-white border border-warm/80 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-1 focus:ring-sage placeholder:text-slate-warm/40"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[10px] font-mono uppercase tracking-wider text-[#8A8E99]">Message</label>
                      <textarea
                        required
                        rows={4}
                        value={contactMsg}
                        onChange={(e) => setContactMsg(e.target.value)}
                        placeholder="Pose your query, check-in, or trauma somatic integration thoughts..."
                        className="w-full bg-white border border-warm/80 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-1 focus:ring-sage placeholder:text-slate-warm/40 resize-none leading-relaxed"
                      />
                    </div>
                    <button
                      type="submit"
                      className="w-full py-3 bg-sage hover:bg-sage-dark text-parchment rounded-xl text-xs font-semibold uppercase tracking-wider transition-all duration-300 flex items-center justify-center space-x-2 shadow cursor-pointer mt-4"
                    >
                      <Send className="h-3.5 w-3.5" />
                      <span>Transmit Message</span>
                    </button>
                  </form>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Accordion FAQs Modal */}
      <AnimatePresence>
        {isFAQsModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-y-auto" id="somatic-faqs-modal">
            {/* Backdrop */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsFAQsModalOpen(false)}
              className="fixed inset-0 bg-slate-warm/65 backdrop-blur-sm"
            />

            {/* Modal Box */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative max-w-xl w-full rounded-2xl bg-[#FCFAF5] border border-warm p-6 sm:p-8 card-shadow z-10 text-left flex flex-col max-h-[85vh] animate-fade-in"
            >
              <button 
                onClick={() => setIsFAQsModalOpen(false)}
                className="absolute top-4 right-4 p-1.5 rounded-full hover:bg-slate-warm/10 text-slate-warm transition-colors"
                aria-label="Close modal"
              >
                <X className="h-5 w-5" />
              </button>

              <div className="flex items-center gap-3 pb-4 border-b border-warm">
                <div className="h-10 w-10 rounded-xl bg-sage-light/40 flex items-center justify-center text-sage">
                  <HelpCircle className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="serif-title text-xl font-bold tracking-tight text-slate-warm">Somatic & Trauma FAQs</h3>
                  <p className="text-xs uppercase font-mono tracking-widest text-[#8A8E99] mt-0.5">Compassionate Core Concepts</p>
                </div>
              </div>

              {/* Scrollable Questions List */}
              <div className="flex-1 overflow-y-auto py-5 pr-1 space-y-3 beauty-scrollbar">
                {[
                  {
                    q: "What is somatic emotional regulation, and why is it preferred over mere logic?",
                    a: "The body stores the physiological imprint of trauma and defense patterns before our cognitive brain can formulate an intellectual response. Somatic regulation bypasses the rationalizing thoughts, directly calming the amygdala and re-patterning the vagus nerve's active states of threat or shutdown. Real trauma healing is a gentle bio-somatic homecoming cycle, not an argument."
                  },
                  {
                    q: "What is the 'Window of Tolerance'?",
                    a: "Coined by Dr. Dan Siegel, the Window of Tolerance describes the optimal zone of nervous system arousal where we feel safe, steady, and capable of integrating life experiences without hyper-arousal (panic, anxiety, flight/fight) or hypo-arousal (depression, numbness, shutdown, freeze). Practicing somatic boundaries expands this window."
                  },
                  {
                    q: "How does childhood attachment styles impact adult intimacy?",
                    a: "Our early relationship with primary caretakers forms a developmental blueprint of security or threat. If safety was volatile or absent, the child adapts through anxious hyper-vigilance or avoidant walls of self-isolation. Recognizing adult relational loops—like trauma bonding or running away from connection—enables us to reparent the inner self and establish true sovereign safety."
                  },
                  {
                    q: "How can I start calming my nervous system during intense trigger loops?",
                    a: "Start simple. Exhale longer than you inhale; a physiological sigh (two rapid inhales through the nose followed by a protracted, audible mouth exhale) triggers cardiac deceleration. Plant your feet on the floor and scan your ocular boundary to verify external somatic safety. Notice your adaptive responses without clinical judgment."
                  }
                ].map((faq, idx) => (
                  <div key={idx} className="border border-warm bg-[#F4F1EA]/40 rounded-xl overflow-hidden transition-all duration-300">
                    <button
                      onClick={() => setActiveFaqIdx(activeFaqIdx === idx ? null : idx)}
                      className="w-full px-5 py-4 flex items-center justify-between text-left focus:outline-none hover:bg-white/40 cursor-pointer text-slate-warm select-none"
                    >
                      <span className="font-serif text-xs sm:text-sm font-bold leading-relaxed max-w-[90%]">{faq.q}</span>
                      <ChevronDown className={`h-4 w-4 shrink-0 transition-transform duration-300 text-sage ${activeFaqIdx === idx ? 'rotate-180' : ''}`} />
                    </button>

                    <AnimatePresence initial={false}>
                      {activeFaqIdx === idx && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.25, ease: "easeInOut" }}
                          className="overflow-hidden"
                        >
                          <div className="px-5 pb-5 pt-1 text-xs text-justify-custom text-slate-warm/80 leading-relaxed font-light font-sans border-t border-warm/40">
                            {faq.a}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                ))}
              </div>

              {/* FAQ dialog modal footer */}
              <div className="pt-4 border-t border-warm flex items-center justify-between gap-4">
                <span className="text-[10px] font-mono text-[#8A8E99] leading-tight max-w-[65%]">Need deeper guidance? Engage our integrated Sanctuary Chat!</span>
                <button
                  onClick={() => setIsFAQsModalOpen(false)}
                  className="px-5 py-2 rounded-xl bg-sage hover:bg-sage-dark text-parchment text-xs font-semibold uppercase tracking-wider transition-all cursor-pointer"
                >
                  Understood
                </button>
              </div>

            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Floating Glossary Pill Button (Bottom Left) */}
      <div className="fixed bottom-6 left-6 md:left-8 z-40 font-sans shadow-sm" id="floating-glossary-container">
        <button
          onClick={() => setIsGlossaryOpen(true)}
          className="flex items-center gap-2 px-4 py-3 bg-white dark:bg-[#1A1D26] border border-warm/80 dark:border-white/5 rounded-full shadow-md hover:shadow-lg hover:scale-[1.03] active:scale-[0.97] transition-all duration-300 cursor-pointer text-slate-warm dark:text-white text-xs font-semibold uppercase tracking-wider group focus:outline-none focus:ring-2 focus:ring-sage"
          title="Open Plain English Glossary"
          id="floating-glossary-launcher"
        >
          <BookOpen className="h-4 w-4 text-sage group-hover:rotate-6 transition-transform duration-300" />
          <span className="hidden xs:inline">Simple Terms</span>
          <span className="inline xs:hidden">Glossary</span>
          <span className="bg-sage/10 dark:bg-sage/20 text-sage dark:text-[#A4E0B3] text-[9.5px] font-mono px-1.5 py-0.5 rounded-full font-bold">{glossaryTerms.length}</span>
        </button>
      </div>

      {/* Interactive Plain English Glossary drawer */}
      <GlossaryDrawer isOpen={isGlossaryOpen} onClose={() => setIsGlossaryOpen(false)} />
    </div>
  );
}
