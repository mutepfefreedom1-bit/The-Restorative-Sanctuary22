import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, Send, X, MessageCircle, HelpCircle, User } from 'lucide-react';
import { Message } from '../types';

export default function SanctuaryChat() {
  const [isOpen, setIsOpen] = useState(false);
  const [isAiActive, setIsAiActive] = useState<boolean | null>(null);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'welcome',
      role: 'assistant',
      content: "Welcome to The Restorative Sanctuary. I am your calm companion on this roadmap of self-discovery. How can I support your healing, self-awareness, or emotional regulation today?",
      timestamp: new Date()
    }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const suggestedPills = [
    { label: "Attachment Theory", prompt: "Can you explain Attachment Theory?" },
    { label: "Trauma", prompt: "What is Trauma?" },
    { label: "Emotional Regulation", prompt: "How do I practice Emotional Regulation?" },
    { label: "Window of Tolerance", prompt: "What is the Window of Tolerance?" }
  ];

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    fetch('/api/chat-status')
      .then((res) => res.json())
      .then((data) => {
        setIsAiActive(!!data.aiActive);
      })
      .catch(() => {
        setIsAiActive(false);
      });
  }, []);

  useEffect(() => {
    scrollToBottom();
  }, [messages, isLoading]);

  useEffect(() => {
    const handleOpenChat = (e: Event) => {
      setIsOpen(true);
      const customEvent = e as CustomEvent;
      if (customEvent.detail && customEvent.detail.prompt) {
        setInput(customEvent.detail.prompt);
      }
    };
    window.addEventListener('open-sanctuary-chat', handleOpenChat);
    return () => {
      window.removeEventListener('open-sanctuary-chat', handleOpenChat);
    };
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;
    await sendMessage(input);
  };

  const sendMessage = async (text: string) => {
    const userMessage: Message = {
      id: `user-${Date.now()}`,
      role: 'user',
      content: text,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: [...messages, userMessage].map(m => ({
            role: m.role,
            content: m.content
          }))
        })
      });

      if (!response.ok) {
        throw new Error('Could not establish contact with the Sanctuary brain.');
      }

      const data = await response.json();
      const assistantMessage: Message = {
        id: `assist-${Date.now()}`,
        role: 'assistant',
        content: data.reply || "I am reflecting on this. Please guide me once more.",
        timestamp: new Date()
      };
      setMessages(prev => [...prev, assistantMessage]);
    } catch (error) {
      const errorMessage: Message = {
        id: `error-${Date.now()}`,
        role: 'assistant',
        content: "Please forgive me; my connection to the server is paused. Rest assured, your safe space is still here. Let's try once more inside this sanctuary.",
        timestamp: new Date()
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 font-sans" id="floating-chat-container">
      {/* Floating Action Button */}
      <motion.button
        id="chat-toggle-button"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setIsOpen(!isOpen)}
        className="flex h-14 w-14 items-center justify-center rounded-full bg-sage shadow-lg text-parchment hover:bg-sage-dark transition-colors duration-300 focus:outline-none"
      >
        <AnimatePresence mode="wait">
          {isOpen ? (
            <motion.div
              key="close"
              initial={{ rotate: -90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: 90, opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              <X className="h-6 w-6" />
            </motion.div>
          ) : (
            <motion.div
              key="message"
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.5, opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="relative"
            >
              <MessageCircle className="h-6 w-6" />
              <span className="absolute -top-1 -right-1 flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-sage-light opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-parchment"></span>
              </span>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.button>

      {/* Chat Window Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            id="chat-window-overlay"
            initial={{ opacity: 0, y: 40, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 40, scale: 0.95 }}
            transition={{ type: 'spring', damping: 25, stiffness: 350 }}
            className="absolute bottom-16 right-0 w-[350px] sm:w-[400px] h-[550px] overflow-hidden rounded-2xl border border-warm bg-[#F4F1EA] card-shadow flex flex-col"
          >
            {/* Header */}
            <div className="bg-slate-warm p-4 text-parchment flex items-center justify-between" id="chat-header">
              <div className="flex items-center space-x-3">
                <div className="h-9 w-9 bg-sage rounded-full flex items-center justify-center text-parchment">
                  <Sparkles className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-sm font-semibold serif-title tracking-wide leading-tight">Sanctuary Self-Awareness Companion</h3>
                  <div className="flex items-center gap-1.5 mt-0.5">
                    <span className="text-[10px] text-parchment/70 font-mono tracking-wider uppercase">Grounded Calming AI</span>
                    <span 
                      className={`w-1.5 h-1.5 rounded-full inline-block ${
                        isAiActive === true ? 'bg-emerald-400 animate-pulse' : 
                        isAiActive === false ? 'bg-amber-400' : 'bg-gray-400'
                      }`} 
                    />
                    <span className="text-[8px] font-mono tracking-wider uppercase text-parchment/50">
                      {isAiActive === true ? "secured cloud" : isAiActive === false ? "local safe backup" : "checking"}
                    </span>
                  </div>
                </div>
              </div>
              <button 
                onClick={() => setIsOpen(false)}
                className="p-1 rounded-full hover:bg-parchment/10 text-parchment/80 hover:text-parchment transition-colors"
                aria-label="Close Chat"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Sub-Header Notice */}
            <div className="bg-sage-light/30 border-b border-warm p-2.5 text-center text-xs text-slate-warm/80">
              Guided by the teachings of <span className="font-semibold">Freedom Mutepfe</span>.
            </div>

            {/* Messages body */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4" id="chat-messages-container">
              {messages.map((m) => (
                <div
                  key={m.id}
                  className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div className={`flex items-start space-x-2 max-w-[85%] ${m.role === 'user' ? 'flex-row-reverse space-x-reverse' : ''}`}>
                    {/* Avatar icon */}
                    <div className={`h-8 w-8 rounded-full flex items-center justify-center shrink-0 ${
                      m.role === 'user' ? 'bg-sage-light text-slate-warm' : 'bg-slate-warm text-parchment'
                    }`}>
                      {m.role === 'user' ? <User className="h-4 w-4" /> : <Sparkles className="h-4 w-4 text-sage" />}
                    </div>

                    {/* Speech Bubble */}
                    <div className={`rounded-2xl p-3.5 text-sm leading-relaxed shadow-sm ${
                      m.role === 'user'
                        ? 'bg-sage text-parchment rounded-tr-none shadow-sm'
                        : 'bg-white text-slate-warm border border-warm rounded-tl-none shadow-sm'
                    }`}>
                      {m.content}
                    </div>
                  </div>
                </div>
              ))}

              {/* Loader */}
              {isLoading && (
                <div className="flex justify-start">
                  <div className="flex items-start space-x-2 max-w-[85%]">
                    <div className="h-8 w-8 rounded-full bg-slate-warm text-parchment flex items-center justify-center shrink-0">
                      <Sparkles className="h-4 w-4 text-sage animate-spin" />
                    </div>
                    <div className="bg-white text-slate-warm border border-warm rounded-2xl rounded-tl-none p-3.5 text-sm shadow-sm flex items-center space-x-1.5">
                      <div className="w-1.5 h-1.5 rounded-full bg-sage animate-bounce [animation-delay:-0.3s]"></div>
                      <div className="w-1.5 h-1.5 rounded-full bg-sage animate-bounce [animation-delay:-0.15s]"></div>
                      <div className="w-1.5 h-1.5 rounded-full bg-sage animate-bounce"></div>
                    </div>
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Quick Prompt Pills */}
            {messages.length === 1 && (
              <div className="px-4 py-2 bg-white/60 border-t border-warm" id="suggested-prompts-container">
                <div className="text-[10px] text-slate-warm/60 uppercase font-mono tracking-wider mb-2 flex items-center space-x-1">
                  <HelpCircle className="h-3 w-3 text-sage" />
                  <span>Explore the Guidance Glossary</span>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {suggestedPills.map((p) => (
                    <button
                      key={p.label}
                      onClick={() => sendMessage(p.prompt)}
                      className="text-xs px-2.5 py-1.5 rounded-full border border-warm bg-white hover:bg-[#F4F1EA] text-slate-warm transition-all duration-200 cursor-pointer shadow-sm hover:shadow active:scale-95 text-left"
                    >
                      {p.label}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Input Form */}
            <form onSubmit={handleSubmit} className="p-4 bg-white border-t border-warm flex items-center space-x-2">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about emotional healing & self-belief..."
                className="flex-1 bg-[#F4F1EA]/40 hover:bg-[#F4F1EA]/70 focus:bg-white text-slate-warm text-sm rounded-xl px-4 py-3 border border-warm focus:outline-none focus:ring-1 focus:ring-sage focus:border-sage transition-all duration-300 placeholder:text-slate-warm/45"
                maxLength={400}
                disabled={isLoading}
              />
              <button
                type="submit"
                disabled={!input.trim() || isLoading}
                className="bg-sage text-parchment p-3 rounded-xl hover:bg-sage-dark transition-all duration-300 focus:outline-none disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
                aria-label="Send Message"
              >
                <Send className="h-4 w-4" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
