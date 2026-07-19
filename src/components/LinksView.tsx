import React from 'react';
import { motion } from 'motion/react';
import { BookOpen, Instagram, Youtube, Twitter, Heart, Sparkles, Globe, Play, Compass, ArrowUpRight } from 'lucide-react';
import SEOHead from './SEOHead';

interface LinksViewProps {
  onNavigate: (path: string) => void;
}

export default function LinksView({ onNavigate }: LinksViewProps) {
  
  const links = [
    { 
      label: 'Buy My Books', 
      url: '/store', 
      type: 'primary',
      subtitle: 'Hardcovers, paperbacks & digital stores on self-trust',
      icon: <BookOpen className="h-5 w-5 text-parchment" />,
      action: () => onNavigate('/store'),
      isExternal: false 
    },
    { 
      label: 'Instagram', 
      url: 'https://instagram.com/freedommutepfe', 
      subtitle: '@freedommutepfe • Somatic reflections & daily wisdom',
      icon: <Instagram className="h-5 w-5 text-sage" />,
      action: () => window.open('https://instagram.com/freedommutepfe', '_blank', 'noopener,noreferrer'),
      isExternal: true 
    },
    { 
      label: 'TikTok', 
      url: 'https://tiktok.com/@freedommutepfe', 
      subtitle: '@freedommutepfe • Healing guides & nervous system boundaries',
      icon: <Play className="h-5 w-5 text-sage" />,
      action: () => window.open('https://tiktok.com/@freedommutepfe', '_blank', 'noopener,noreferrer'),
      isExternal: true 
    },
    { 
      label: 'YouTube', 
      url: 'https://youtube.com/@freedommutepfe', 
      subtitle: '@freedommutepfe • Vagus nerve sound meditations & breathwork',
      icon: <Youtube className="h-5 w-5 text-sage" />,
      action: () => window.open('https://youtube.com/@freedommutepfe', '_blank', 'noopener,noreferrer'),
      isExternal: true 
    },
    { 
      label: 'Twitter / X', 
      url: 'https://twitter.com/freedommutepfe', 
      subtitle: '@freedommutepfe • Small daily insights for the wandering mind',
      icon: <Twitter className="h-5 w-5 text-sage" />,
      action: () => window.open('https://twitter.com/freedommutepfe', '_blank', 'noopener,noreferrer'),
      isExternal: true 
    },
    { 
      label: 'Free Self-Confidence Blueprint', 
      url: '/#newsletter', 
      subtitle: 'Download your free 24-page trauma recovery worksheets',
      icon: <Sparkles className="h-5 w-5 text-sage" />,
      action: () => {
        onNavigate('/');
        // Smoothly wait and scroll to lead magnet
        setTimeout(() => {
          const elm = document.getElementById('lead-magnet');
          if (elm) elm.scrollIntoView({ behavior: 'smooth' });
        }, 300);
      },
      isExternal: false 
    },
    { 
      label: 'Support on Ko-fi', 
      url: 'https://ko-fi.com/freedommutepfe', 
      subtitle: 'Support the creation of free guides & somatic columns',
      icon: <Heart className="h-5 w-5 text-[#FF5E5B]" />,
      action: () => window.open('https://ko-fi.com/freedommutepfe', '_blank', 'noopener,noreferrer'),
      isExternal: true 
    },
    { 
      label: 'The Sanctuary', 
      url: '/', 
      subtitle: 'Visit the main hub & interactive healing lexicon',
      icon: <Globe className="h-5 w-5 text-sage-dark" />,
      action: () => onNavigate('/'),
      isExternal: false 
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.08 }
    }
  };

  const itemVariants = {
    hidden: { y: 15, opacity: 0 },
    show: { y: 0, opacity: 1, transition: { type: "spring", stiffness: 100, damping: 15 } }
  };

  return (
    <div className="min-h-screen bg-parchment flex flex-col justify-between py-12 px-6 font-sans select-none relative overflow-hidden" id="links-page-container">
      <SEOHead 
        title="Sanctuary Links & Somatic Resources | Freedom Mutepfe"
        description="Access mental health author and educator Freedom Mutepfe's bestseller books, social guides, Ko-fi donation profile, and the interactive Inner Sanctuary platform."
        keywords={['Freedom Mutepfe links', 'bio link', 'somatic worksheets', 'vagus nerve exercises', 'reparenting guides', 'self-awareness book']}
        schemaType="Person"
      />
      
      {/* Calm Ambient Shapes */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 h-full w-full pointer-events-none overflow-hidden max-w-lg z-0">
        <div className="absolute top-12 left-6 w-36 h-36 bg-sage-light/20 rounded-full blur-2xl animate-pulse" style={{ animationDuration: '8s' }} />
        <div className="absolute bottom-32 right-6 w-40 h-40 bg-sage/10 rounded-full blur-2xl animate-pulse" style={{ animationDuration: '10s' }} />
      </div>

      <div className="relative max-w-md w-full mx-auto space-y-10 flex-grow flex flex-col justify-center z-10">
        
        {/* Profile Block */}
        <div className="text-center space-y-4" id="links-profile-block">
          {/* Avatar frame with fallback */}
          <motion.div 
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="h-24 w-24 mx-auto rounded-full overflow-hidden bg-[#FAF9F6] border-4 border-white shadow-md flex items-center justify-center text-sage-dark font-serif font-bold text-2xl relative group cursor-pointer"
          >
            <img 
              src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=256&h=256&auto=format&fit=crop" 
              alt="Freedom Mutepfe" 
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500 z-10 relative"
              onError={(e) => {
                (e.target as HTMLImageElement).style.opacity = '0';
              }}
            />
            {/* Elegant initials showing if photo fails */}
            <div className="absolute inset-0 flex items-center justify-center bg-sage-light/40 text-sage-dark font-serif text-2xl">
              FM
            </div>
            <span className="absolute bottom-0 right-1 inline-flex h-4.5 w-4.5 rounded-full border-2 border-white bg-sage z-20" />
          </motion.div>

          {/* Profile Text */}
          <div className="space-y-1.5">
            <h1 className="serif-title text-2xl font-bold tracking-tight text-slate-warm">Freedom Mutepfe</h1>
            <p className="text-xs font-mono uppercase tracking-widest text-sage-dark font-semibold">Author · Educator · Healing Guide</p>
            <p className="italic text-xs font-light text-slate-warm/80 max-w-xs mx-auto pt-1">
              "Helping you discover your true potential by going within."
            </p>
          </div>
        </div>

        {/* Link Buttons with Motion stagger */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          animate="show"
          className="space-y-3.5"
          id="links-stack"
        >
          {links.map((link, idx) => (
            <motion.div
              key={idx}
              variants={itemVariants}
            >
              <button
                onClick={link.action}
                className={`w-full text-left rounded-3xl p-4 flex items-center justify-between transition-all duration-300 transform active:scale-[0.98] cursor-pointer group focus:outline-none border ${
                  link.type === 'primary' 
                    ? 'bg-sage border-sage text-parchment shadow-md hover:bg-sage-dark hover:shadow-lg' 
                    : 'bg-white border-warm text-slate-warm hover:bg-[#F4F1EA]/50 hover:shadow-md'
                }`}
                id={`link-item-${idx}`}
              >
                <div className="flex items-center space-x-4">
                  <div className={`h-10 w-10 rounded-2xl flex items-center justify-center shrink-0 transition-colors duration-300 ${
                    link.type === 'primary' 
                      ? 'bg-white/10 group-hover:bg-white/20' 
                      : 'bg-parchment group-hover:bg-white'
                  }`}>
                    {link.icon}
                  </div>
                  <div>
                    <span className={`block text-xs font-semibold tracking-wide uppercase ${
                      link.type === 'primary' ? 'text-parchment' : 'text-slate-warm group-hover:text-sage transition-colors'
                    }`}>{link.label}</span>
                    <span className={`block text-[10px] font-light ${
                      link.type === 'primary' ? 'text-parchment/80' : 'text-slate-warm/70'
                    }`}>{link.subtitle}</span>
                  </div>
                </div>
                
                {link.isExternal ? (
                  <ArrowUpRight className={`h-4 w-4 shrink-0 transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 ${
                    link.type === 'primary' ? 'text-parchment/75' : 'text-[#8A8E99]'
                  }`} />
                ) : (
                  <Compass className={`h-4 w-4 shrink-0 transition-all duration-300 group-hover:rotate-12 ${
                    link.type === 'primary' ? 'text-parchment/75 animate-pulse' : 'text-sage-dark'
                  }`} />
                )}
              </button>
            </motion.div>
          ))}
        </motion.div>

      </div>

      {/* Footer copyright block */}
      <div className="text-center text-[10px] text-[#8A8E99] font-mono tracking-widest pt-10 z-10" id="links-page-footer">
        © 2026 FREEDOM MUTEPFE • THE RESTORATIVE SANCTUARY
      </div>

    </div>
  );
}
