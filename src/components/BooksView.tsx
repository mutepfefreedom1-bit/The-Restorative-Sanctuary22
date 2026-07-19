import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ShoppingBag, ArrowLeft, ArrowUpRight, HelpCircle, Check, BookOpen, Coffee, Library } from 'lucide-react';
import { Book } from '../types';
import SEOHead from './SEOHead';
import { booksData, bookCategories } from '../data/booksData';

export default function BooksView() {
  const [purchaseSuccess, setPurchaseSuccess] = useState<string | null>(null);
  const [selectedBook, setSelectedBook] = useState<Book | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<string>("All Themes");

  const filteredBooks = selectedCategory === "All Themes"
    ? booksData
    : booksData.filter(b => b.category === selectedCategory);


  // Simulation loading of LemonSqueezy overlay overlays
  useEffect(() => {
    // Inject or reference the LemonSqueezy global script
    const script = document.createElement('script');
    script.src = "https://lmsqueezy.com/media/eggs.js";
    script.async = true;
    document.body.appendChild(script);

    return () => {
      document.body.removeChild(script);
    };
  }, []);

  const handleCheckoutClick = (book: Book) => {
    setSelectedBook(book);
    
    // Triggering LemonSqueezy elegant Overlay
    // In a real codebase logic, we rely on window.LemonSqueezy.Url.Open() or standard overlays.
    // Let's implement an elegant simulator popup to demonstrate LemonSqueezy user email details capturing.
    console.log(`Attached LemonSqueezy embed overlays triggering for: ${book.title}. URL: ${book.lemonSqueezyUrl}`);
  };

  const executeCheckoutSimulation = (email: string) => {
    // Perform simulated buy event capture
    setPurchaseSuccess(selectedBook?.title || '');
    setSelectedBook(null);

    setTimeout(() => {
      setPurchaseSuccess(null);
    }, 4500);
  };

  return (
    <div className="font-sans max-w-7xl mx-auto px-6 py-16 space-y-20 min-h-screen" id="digital-store-container">
      <SEOHead 
        title="Restorative Books & Digital Guides | Freedom Mutepfe"
        description="Browse the digital store for attachment style journals, window of tolerance worksheets, and self-awareness books by author Freedom Mutepfe. Secure download after checkouts."
        keywords={['The Road Map to Self-Awareness', 'Restorative Sanctuary Journal', 'somatic workbooks', 'buy therapy worksheets', 'trauma journals', 'reparenting guide']}
        schemaType="Book"
      />
      
      {/* Page Header */}
      <div className="text-center max-w-2xl mx-auto space-y-4">
        <span className="text-xs font-mono font-bold tracking-widest text-sage-dark uppercase block">Restorative Library</span>
        <h1 className="serif-title text-3xl sm:text-5xl font-bold tracking-tight text-slate-warm">The Digital Workspace Store</h1>
        <p className="text-sm font-light text-slate-warm/85 leading-relaxed">
          Trauma-informed literature and guides meant to be held close. Each publication is constructed to provide clear, actionable coordinates for emotional consciousness and self-awareness.
        </p>
      </div>

      {/* Success Notification Banner */}
      <AnimatePresence>
        {purchaseSuccess && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="p-5 bg-white border border-warm rounded-2xl max-w-md mx-auto card-shadow flex items-center space-x-4"
            id="purchase-success-notification"
          >
            <div className="h-10 w-10 rounded-full bg-sage flex items-center justify-center text-parchment shrink-0">
              <Check className="h-5 w-5" />
            </div>
            <div>
              <h4 className="serif-title text-sm font-bold text-slate-warm">Purchase Completed Seamlessly</h4>
              <p className="text-xs text-slate-warm/75">
                Thank you for claim <span className="font-medium text-sage-dark">{purchaseSuccess}</span>. Check your inbox for checkout receipt & download links.
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Dynamic Thematic Category Filters */}
      <div className="flex flex-wrap items-center justify-center gap-2 max-w-5xl mx-auto py-4 border-y border-warm/40" id="theme-filters-nav">
        {bookCategories.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`px-4 py-2 rounded-full text-xs font-medium tracking-wide transition-all duration-300 border cursor-pointer ${
              selectedCategory === cat
                ? "bg-sage text-parchment border-sage shadow-md scale-102 font-semibold"
                : "bg-white/40 text-slate-warm border-warm/60 hover:bg-white hover:text-sage-dark hover:border-sage/40"
            }`}
          >
            {cat === "neurobiology-identity" ? "Neurobiology & Identity" : cat}
          </button>
        ))}
      </div>

      {/* Books Product List Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-4 gap-8" id="books-grid">
        {filteredBooks.map((book) => (
          <div 
            key={book.id} 
            className="bg-white border border-warm rounded-3xl p-6 card-shadow hover:scale-[1.01] transition-all duration-300 flex flex-col justify-between space-y-8 relative group"
            id={`book-card-${book.id}`}
          >
            {/* Visual 3D Hardcover Book mockup presentation */}
            <div className="flex justify-center py-6 h-64 bg-[#F4F1EA]/50 rounded-2xl border border-warm relative overflow-hidden">
              {/* Spine texture shadows */}
              <div className="absolute top-0 bottom-0 left-[20%] w-4 bg-black/10 z-10 blur-[1px]" />
              
              {/* Physical Cover Representation */}
              <motion.div 
                whileHover={{ rotateY: -15, scale: 1.02 }}
                style={{ perspective: 1000 }}
                className={`relative w-36 h-48 rounded-r-xl ${book.accentColor} shadow-2xl flex flex-col justify-between p-3.5 text-parchment overflow-hidden border-y border-r border-white/20 select-none`}
              >
                {/* Book cover visual graphics */}
                <div className="absolute top-0 right-0 w-20 h-20 bg-white/5 rounded-full blur-xl" />
                <div className="absolute bottom-0 left-0 w-20 h-20 bg-black/10 rounded-full blur-xl animate-pulse" />
 
                {/* Cover Texts */}
                <div className="space-y-1 z-10 text-center">
                  <Library className="h-4 w-4 mx-auto text-parchment/70 opacity-80" />
                  <div className="h-[1px] w-6 bg-parchment/40 mx-auto my-1" />
                </div>
 
                <div className="space-y-1.5 text-center z-10">
                  <h3 className="serif-title text-xs font-bold leading-tight tracking-wide">{book.title}</h3>
                  <div className="h-[1px] w-8 bg-parchment/20 mx-auto" />
                  <p className="text-[7px] uppercase tracking-widest text-parchment/60 font-mono">Self-Awareness Blueprint</p>
                </div>
 
                <div className="text-center z-10">
                  <span className="italic font-serif text-[9px] text-parchment/80">F. Mutepfe</span>
                </div>
              </motion.div>
            </div>
 
            {/* Book descriptions and lists */}
            <div className="space-y-4">
              <div className="space-y-1">
                <span className="text-[10px] font-mono tracking-wider uppercase text-sage-dark font-bold">
                  {book.category === "neurobiology-identity" ? "Neurobiology & Identity" : book.category}
                </span>
                <h3 className="serif-title text-xl font-bold text-slate-warm group-hover:text-sage transition-colors">{book.title}</h3>
                <p className="text-xs italic text-slate-warm/70">{book.subtitle}</p>
              </div>

              <p className="text-[13px] font-light leading-relaxed text-slate-warm/80 text-justify-custom h-20 overflow-hidden text-ellipsis">
                {book.description}
              </p>

              {/* Publication features list */}
              <ul className="space-y-1.5 text-[12px] font-light text-slate-warm/80">
                {book.features.map((feat, idx) => (
                  <li key={idx} className="flex items-center space-x-2">
                    <Check className="h-3.5 w-3.5 text-sage shrink-0" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Price section and triggers */}
            <div className="pt-4 border-t border-warm flex items-center justify-between">
              <span className="serif-title text-2xl font-bold text-slate-warm">${book.price}</span>
              <button 
                onClick={() => handleCheckoutClick(book)}
                className="flex items-center space-x-2 px-5 py-3 rounded-xl bg-sage hover:bg-sage-dark text-parchment text-xs font-semibold uppercase tracking-wider transition-all duration-300 shadow cursor-pointer active:scale-95"
              >
                <ShoppingBag className="h-4 w-4" />
                <span>Buy Now</span>
              </button>
            </div>

          </div>
        ))}
      </div>

      {/* Trust factors badge display */}
      <div className="border border-warm rounded-2xl p-6 bg-white/40 text-center space-y-4 max-w-4xl mx-auto card-shadow" id="checkout-guarantee">
        <h4 className="serif-title text-base font-semibold text-slate-warm">Restorative Secure Transaction Shield</h4>
        <p className="text-xs font-light text-slate-warm/75 max-w-2xl mx-auto">
          Downloads are immediately dispatched to your verified client address. Secured and processed seamlessly via the LemonSqueezy API engine. For supporting requests, connect with circles inside the Sanctuary chatbot.
        </p>
      </div>

      {/* LemonSqueezy Simulation Checkout Modal Overlay */}
      <AnimatePresence>
        {selectedBook && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-y-auto" id="lemonsqueezy-simulation-panel">
            {/* Backdrop */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedBook(null)}
              className="fixed inset-0 bg-slate-warm/50 backdrop-blur-sm"
            />

            {/* Modal Body */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              className="relative max-w-md w-full bg-white border border-warm rounded-2xl p-6 card-shadow z-10"
            >
              <button 
                onClick={() => setSelectedBook(null)}
                className="absolute top-4 right-4 p-1.5 rounded-full hover:bg-slate-warm/10 text-slate-warm transition-colors"
              >
                <ArrowLeft className="h-5 w-5" />
              </button>

              <div className="space-y-6">
                <div>
                  <span className="text-[10px] font-mono uppercase tracking-wider text-sage-dark">LemonSqueezy Checkout Embed</span>
                  <h3 className="serif-title text-2xl font-bold text-slate-warm">{selectedBook.title}</h3>
                  <p className="text-xs text-slate-warm/70">{selectedBook.subtitle}</p>
                </div>

                <div className="bg-[#F4F1EA] p-4 rounded-xl space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="font-medium text-slate-warm/90">{selectedBook.title}</span>
                    <span className="font-serif font-bold">${selectedBook.price}</span>
                  </div>
                  <div className="flex justify-between text-xs text-slate-warm/60">
                    <span>Processing Fees</span>
                    <span>$0.00</span>
                  </div>
                  <div className="h-[1px] bg-slate-warm/30 my-2" />
                  <div className="flex justify-between text-sm font-bold text-slate-warm">
                    <span>Total Amount due</span>
                    <span className="font-serif">${selectedBook.price}</span>
                  </div>
                </div>

                {/* Form capturing User Details */}
                <form 
                  onSubmit={(e) => {
                    e.preventDefault();
                    const formData = new FormData(e.currentTarget);
                    executeCheckoutSimulation(formData.get('email') as string);
                  }}
                  className="space-y-3"
                >
                  <label className="block space-y-1.5">
                    <span className="text-xs font-medium text-slate-warm/80">Your Email Address</span>
                    <input 
                      type="email" 
                      name="email"
                      required 
                      placeholder="address@domain.com"
                      className="w-full bg-[#F4F1EA]/30 border border-warm rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-1 focus:ring-sage"
                    />
                  </label>
                  
                  <button 
                    type="submit"
                    className="w-full py-4 bg-sage hover:bg-sage-dark text-parchment rounded-xl text-xs font-semibold uppercase tracking-wider transition-all duration-300 flex items-center justify-center space-x-2 cursor-pointer shadow-md"
                  >
                    <span>Secure Checkout</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </button>

                  <p className="text-[9px] text-[#8A8E99] text-center font-mono">
                    YOUR ACCOUNT IS ANONYMIZED VIA SSL & CONFIGURED WITH MAILERLITE AUTOMATION
                  </p>
                </form>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
