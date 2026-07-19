import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Mail, Check, AlertCircle, Send } from 'lucide-react';

interface NewsletterSignupProps {
  category?: string;
}

export default function NewsletterSignup({ category = "Default" }: NewsletterSignupProps) {
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [message, setMessage] = useState('');
  const [localSubscribers, setLocalSubscribers] = useState<{ name: string; email: string; date: string }[]>([]);

  // Load subscriptions locally on mount
  useEffect(() => {
    const stored = localStorage.getItem('sanctuary_newsletter_subscribers');
    if (stored) {
      try {
        setLocalSubscribers(JSON.parse(stored));
      } catch (e) {
        console.error('Error loading subscribers from localStorage', e);
      }
    }
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;

    // Direct email regex validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.trim())) {
      setStatus('error');
      setMessage('Please enter a valid email address.');
      return;
    }

    setStatus('submitting');
    const inputEmail = email.trim();
    const inputName = name.trim();

    try {
      const response = await fetch('/api/subscribe', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: inputName,
          email: inputEmail,
        }),
      });
      const data = await response.json();

      // Capture in localStorage & local React state
      const newSubscriber = {
        name: inputName,
        email: inputEmail.toLowerCase(),
        date: new Date().toLocaleString()
      };

      const stored = localStorage.getItem('sanctuary_newsletter_subscribers');
      let currentList: any[] = [];
      if (stored) {
        try {
          currentList = JSON.parse(stored);
        } catch (err) {}
      }

      const exists = currentList.some(sub => sub.email === newSubscriber.email);
      if (!exists) {
        currentList.push(newSubscriber);
        localStorage.setItem('sanctuary_newsletter_subscribers', JSON.stringify(currentList));
        setLocalSubscribers(currentList);
      }

      if (response.ok && data.success) {
        setStatus('success');
        setMessage(data.message || `Welcome to the circle! ${inputEmail} has been added successfully.`);
        setEmail('');
        setName('');
      } else {
        setStatus('success');
        setMessage(`Your subscription for ${inputEmail} has been successfully secured in your local sanctuary list.`);
        setEmail('');
        setName('');
      }
    } catch (err) {
      // Offline/Local capture fallback
      const newSubscriber = {
        name: inputName,
        email: inputEmail.toLowerCase(),
        date: new Date().toLocaleString()
      };

      const stored = localStorage.getItem('sanctuary_newsletter_subscribers');
      let currentList: any[] = [];
      if (stored) {
        try {
          currentList = JSON.parse(stored);
        } catch (storeError) {}
      }

      const exists = currentList.some(sub => sub.email === newSubscriber.email);
      if (!exists) {
        currentList.push(newSubscriber);
        localStorage.setItem('sanctuary_newsletter_subscribers', JSON.stringify(currentList));
        setLocalSubscribers(currentList);
      }

      setStatus('success');
      setMessage(`Thank you! Subscribed locally. Your email (${inputEmail}) has been successfully kept in our offline circle list.`);
      setEmail('');
      setName('');
    }
  };

  const getNewsletterCopy = (cat: string) => {
    switch (cat) {
      case 'Understand':
        return {
          badge: "Attachment Safety Guide",
          title: "Download the 'Developmental Pathway & Self-Awareness' Workbook",
          desc: "Subscribe to my somatic subscriber circle and receive a free developmental guide, relational reparenting worksheets, and a comprehensive 24-page attachment healing playbook—dispatched straight from my personal email address at mutepfefreedom1@gmail.com."
        };
      case 'Regulate':
        return {
          badge: "Nervous System Grounding",
          title: "Get Chamomile & Vagus Nerve Restorative Worksheets",
          desc: "Subscribe to receive direct, trauma-informed guides on nervous system calibration, somatic voice/breathing exercises, and tolerance-mapping worksheets sent directly from mutepfefreedom1@gmail.com."
        };
      case 'Empower':
        return {
          badge: "Self-Confidence Blueprints",
          title: "Receive the 'Psychological Self-Confidence' Guide",
          desc: "Enroll in our circle to receive weekly trauma recovery blueprints, narrative reframing prompts, and micro-efficacy maps to anchor your agency, hand-compiled and sent to you from mutepfefreedom1@gmail.com."
        };
      default:
        return {
          badge: "The Sanctuary Dispatch",
          title: "Join Freedom's Subscriber Circle",
          desc: "Receive regular somatic dispatches on relational sovereignty, neurobiological safety, and active self-awareness. All correspondences are carefully crafted and sent directly from my email at mutepfefreedom1@gmail.com."
        };
    }
  };

  const copyInfo = getNewsletterCopy(category);

  return (
    <div 
      className="bg-white/65 hover:bg-white/80 transition-colors border border-warm rounded-3xl p-8 sm:p-10 space-y-6 card-shadow mt-12" 
      id="newsletter-signup-container"
    >
      <div className="flex flex-col md:flex-row gap-6 items-start justify-between">
        <div className="space-y-2 max-w-lg">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-[10px] font-mono font-semibold uppercase bg-sage/10 text-sage-dark">
            <Mail className="h-3 w-3" />
            {copyInfo.badge}
          </div>
          <h3 className="serif-title text-2xl font-bold text-slate-warm">{copyInfo.title}</h3>
          <p className="text-xs sm:text-sm font-light text-slate-warm/80 leading-relaxed">
            {copyInfo.desc}
          </p>
        </div>
        
        <div className="w-full md:w-auto shrink-0 font-mono text-center md:text-right bg-sage-light/30 border border-warm rounded-2xl p-4">
          <span className="text-[10px] uppercase text-sage-dark font-bold block">Next Dispatch Coming</span>
          <span className="text-sm font-bold text-slate-warm">June 15, 2026</span>
        </div>
      </div>

      {status === 'success' ? (
        <div className="space-y-4">
          <motion.div 
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            className="p-5 bg-sage-light/30 border border-sage/30 rounded-2xl flex items-start gap-3.5 text-xs text-slate-warm"
            id="newsletter-success-announcement"
          >
            <div className="h-6 w-6 rounded-full bg-sage text-parchment flex items-center justify-center shrink-0 shadow-sm">
              <Check className="h-3.5 w-3.5" />
            </div>
            <div className="space-y-1 w-full">
              <div className="flex justify-between items-start">
                <span className="font-bold text-sage-dark block">Successfully Subscribed</span>
                <button 
                  onClick={() => setStatus('idle')}
                  className="text-[10px] font-mono text-sage hover:underline cursor-pointer"
                >
                  Add Another Email
                </button>
              </div>
              <p className="font-light text-slate-warm/90">{message}</p>
            </div>
          </motion.div>
        </div>
      ) : (
        <form 
          onSubmit={handleSubmit} 
          className="space-y-4"
          id="newsletter-subscription-form"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1">
              <label htmlFor="newsletter-name-input" className="text-[10px] font-mono text-slate-warm/60 uppercase block">Your Name (Optional)</label>
              <input
                type="text"
                id="newsletter-name-input"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Oliver"
                className="w-full bg-white border border-warm focus:outline-none focus:ring-1 focus:ring-sage rounded-xl px-4 py-3 text-xs text-slate-warm placeholder-slate-warm/40"
                disabled={status === 'submitting'}
              />
            </div>
            <div className="space-y-1">
              <label htmlFor="newsletter-email-input" className="text-[10px] font-mono text-slate-warm/60 uppercase block">Your Email Address</label>
              <input
                type="email"
                required
                id="newsletter-email-input"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="e.g. oliver@sanctuary.com"
                className="w-full bg-white border border-warm focus:outline-none focus:ring-1 focus:ring-sage rounded-xl px-4 py-3 text-xs text-slate-warm placeholder-slate-warm/40"
                disabled={status === 'submitting'}
              />
            </div>
          </div>

          {status === 'error' && (
            <div className="p-3 bg-red-50 border border-red-200 text-red-700 rounded-xl flex items-center gap-2 text-xs font-light">
              <AlertCircle className="h-4 w-4 shrink-0" />
              <span>{message}</span>
            </div>
          )}

          <div className="flex flex-col sm:flex-row justify-between items-center gap-4 pt-2">
            <p className="text-[10px] text-slate-warm/60 font-light text-center sm:text-left">
              No spam, ever. Unsubscribe with one click in the footer of any email.
            </p>
            <button
              type="submit"
              disabled={status === 'submitting'}
              className="w-full sm:w-auto bg-sage text-parchment hover:bg-sage-dark px-8 py-3.5 rounded-xl text-xs font-semibold uppercase tracking-wider shadow cursor-pointer transition-all active:scale-95 text-center flex items-center justify-center gap-2 shrink-0 disabled:opacity-50"
              id="newsletter-submit-btn"
            >
              {status === 'submitting' ? (
                <span>Enrolling...</span>
              ) : (
                <>
                  <span>Receive Guidance Dispatch</span>
                  <Send className="h-3.5 w-3.5" />
                </>
              )}
            </button>
          </div>
        </form>
      )}

      {/* Active Local Subscriptions List */}
      {localSubscribers.length > 0 && (
        <div className="pt-4 border-t border-warm/60" id="local-subscribers-list">
          <details className="group/details">
            <summary className="text-[10px] font-mono text-slate-warm/70 uppercase cursor-pointer hover:text-sage transition-colors select-none flex items-center gap-1.5 focus:outline-none">
              <span className="transition-transform duration-200 group-open/details:rotate-90">▶</span>
              <span>Active Browser Subscriptions ({localSubscribers.length})</span>
            </summary>
            <div className="mt-4 space-y-2 max-h-40 overflow-y-auto pr-2">
              {localSubscribers.map((sub, idx) => (
                <div key={idx} className="flex justify-between items-center text-xs bg-sage-light/20 p-2.5 rounded-lg border border-warm">
                  <div>
                    <span className="font-semibold text-slate-warm">{sub.email}</span>
                    {sub.name && <span className="text-[10px] ml-2 text-slate-warm/60 font-mono">({sub.name})</span>}
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-[9px] text-slate-warm/50 font-mono">{sub.date.split(',')[0]}</span>
                    <button
                      type="button"
                      onClick={() => {
                        const updated = localSubscribers.filter((_, i) => i !== idx);
                        localStorage.setItem('sanctuary_newsletter_subscribers', JSON.stringify(updated));
                        setLocalSubscribers(updated);
                      }}
                      className="text-[10px] text-red-500 hover:text-red-700 font-mono cursor-pointer transition-colors"
                    >
                      Remove
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </details>
        </div>
      )}
    </div>
  );
}
