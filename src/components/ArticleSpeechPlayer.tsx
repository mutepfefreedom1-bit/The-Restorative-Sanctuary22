import React, { useState, useEffect, useRef } from 'react';
import { Play, Pause, Square, Volume2, VolumeX, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface ArticleSpeechPlayerProps {
  title: string;
  content: string;
  id?: string;
}

export default function ArticleSpeechPlayer({ title, content, id = "article-speech-player" }: ArticleSpeechPlayerProps) {
  const [isSupported, setIsSupported] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [rate, setRate] = useState(1); // Playback speed (1x, 1.25x, 1.5x, 1.75x)
  const [selectedVoiceName, setSelectedVoiceName] = useState<string>('');
  const [voices, setVoices] = useState<SpeechSynthesisVoice[]>([]);
  const [showVoiceSelector, setShowVoiceSelector] = useState(false);
  
  const synthRef = useRef<SpeechSynthesis | null>(null);
  const utteranceRef = useRef<SpeechSynthesisUtterance | null>(null);

  // Initialize Speech Synthesis and check support
  useEffect(() => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      setIsSupported(true);
      synthRef.current = window.speechSynthesis;

      const loadVoices = () => {
        if (!synthRef.current) return;
        const availableVoices = synthRef.current.getVoices();
        // Filter for English/common voices for clean reading
        const englishVoices = availableVoices.filter(v => v.lang.startsWith('en') || v.lang.startsWith('en-'));
        const finalVoices = englishVoices.length > 0 ? englishVoices : availableVoices;
        setVoices(finalVoices);
        
        // Select a default soothing female or clean natural voice if available
        const defaultVoice = finalVoices.find(v => 
          v.name.toLowerCase().includes('natural') || 
          v.name.toLowerCase().includes('google') || 
          v.name.toLowerCase().includes('samantha')
        ) || finalVoices[0];
        
        if (defaultVoice) {
          setSelectedVoiceName(defaultVoice.name);
        }
      };

      loadVoices();
      if (window.speechSynthesis.onvoiceschanged !== undefined) {
        window.speechSynthesis.onvoiceschanged = loadVoices;
      }
    }

    // Stop speaking when component unmounts
    return () => {
      if (synthRef.current) {
        synthRef.current.cancel();
      }
    };
  }, []);

  // Sync state if speech ends or is interrupted externally
  useEffect(() => {
    const interval = setInterval(() => {
      if (synthRef.current) {
        if (!synthRef.current.speaking && isPlaying) {
          setIsPlaying(false);
          setIsPaused(false);
        }
      }
    }, 500);
    return () => clearInterval(interval);
  }, [isPlaying]);

  // Clean the text from headings prefix (###) and markdown items
  const cleanContentForSpeech = (text: string) => {
    return text
      .split('\n')
      .map(line => {
        let clean = line.trim();
        if (clean.startsWith('###')) {
          clean = clean.replace('###', '').trim();
        }
        if (clean.startsWith('-') || clean.startsWith('*')) {
          clean = clean.substring(1).trim();
        }
        return clean;
      })
      .filter(line => line.length > 0)
      .join('. ');
  };

  const handlePlay = () => {
    if (!isSupported || !synthRef.current) return;

    if (isPaused) {
      synthRef.current.resume();
      setIsPaused(false);
      setIsPlaying(true);
      return;
    }

    // Cancel any ongoing speech first
    synthRef.current.cancel();

    const textToSpeak = `Somatic Guide: ${title}. ${cleanContentForSpeech(content)}`;
    const utterance = new SpeechSynthesisUtterance(textToSpeak);
    utteranceRef.current = utterance;

    // Set voice if selected
    if (selectedVoiceName) {
      const selectedVoice = voices.find(v => v.name === selectedVoiceName);
      if (selectedVoice) {
        utterance.voice = selectedVoice;
      }
    }

    utterance.rate = rate;
    
    utterance.onend = () => {
      setIsPlaying(false);
      setIsPaused(false);
    };

    utterance.onerror = () => {
      setIsPlaying(false);
      setIsPaused(false);
    };

    synthRef.current.speak(utterance);
    setIsPlaying(true);
    setIsPaused(false);
  };

  const handlePause = () => {
    if (!isSupported || !synthRef.current) return;
    synthRef.current.pause();
    setIsPaused(true);
    setIsPlaying(false);
  };

  const handleStop = () => {
    if (!isSupported || !synthRef.current) return;
    synthRef.current.cancel();
    setIsPlaying(false);
    setIsPaused(false);
  };

  // Dynamically change rate during playback
  const handleRateChange = (newRate: number) => {
    setRate(newRate);
    if (isPlaying && synthRef.current && utteranceRef.current) {
      // Need to restart speaking to apply rate smoothly in many speech synthesis runtimes
      const wasPaused = isPaused;
      synthRef.current.cancel();
      
      const textToSpeak = `Somatic Guide: ${title}. ${cleanContentForSpeech(content)}`;
      const utterance = new SpeechSynthesisUtterance(textToSpeak);
      utteranceRef.current = utterance;
      
      if (selectedVoiceName) {
        const selectedVoice = voices.find(v => v.name === selectedVoiceName);
        if (selectedVoice) {
          utterance.voice = selectedVoice;
        }
      }
      utterance.rate = newRate;
      utterance.onend = () => {
        setIsPlaying(false);
        setIsPaused(false);
      };
      utterance.onerror = () => {
        setIsPlaying(false);
        setIsPaused(false);
      };

      synthRef.current.speak(utterance);
      if (wasPaused) {
        synthRef.current.pause();
      }
    }
  };

  if (!isSupported) {
    return null; // Gracefully hide if speech synthesis isn't supported by browser environment
  }

  return (
    <div 
      className="bg-sage/5 hover:bg-sage/10 border border-sage/20 rounded-2xl p-4 flex flex-col md:flex-row items-center justify-between gap-4 transition-all duration-300"
      id={id}
    >
      <div className="flex items-center space-x-3 text-left w-full md:w-auto">
        <div className={`h-10 w-10 rounded-xl flex items-center justify-center shrink-0 transition-all ${isPlaying ? 'bg-sage text-white animate-pulse' : 'bg-sage/10 text-sage'}`}>
          {isPlaying ? <Volume2 className="h-5 w-5" /> : <VolumeX className="h-5 w-5 text-sage/70" />}
        </div>
        <div className="space-y-0.5">
          <div className="flex items-center gap-1.5">
            <span className="text-[9px] font-mono font-bold uppercase bg-sage/15 text-sage-dark px-1.5 py-0.5 rounded-md">Audio Companion</span>
            {isPlaying && (
              <span className="flex gap-0.5 items-end h-2 pb-0.5">
                <span className="w-0.5 bg-sage animate-[bounce_1s_infinite_100ms]" style={{ height: '6px' }} />
                <span className="w-0.5 bg-sage animate-[bounce_1s_infinite_300ms]" style={{ height: '10px' }} />
                <span className="w-0.5 bg-sage animate-[bounce_1s_infinite_500ms]" style={{ height: '4px' }} />
              </span>
            )}
          </div>
          <h4 className="font-serif text-sm font-bold text-slate-warm leading-snug">
            {isPlaying ? "Reading somatic dispatch..." : "Listen to article version"}
          </h4>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-2.5 w-full md:w-auto justify-end">
        {/* Controls */}
        <div className="flex items-center bg-white border border-warm rounded-full p-1 shadow-xs" id={`${id}-controls-panel`}>
          {!isPlaying || isPaused ? (
            <button
              onClick={handlePlay}
              className="p-2 rounded-full bg-sage hover:bg-sage-dark text-white cursor-pointer transition-all duration-200"
              title="Listen to Guide"
              id={`${id}-play-btn`}
            >
              <Play className="h-3.5 w-3.5 fill-current" />
            </button>
          ) : (
            <button
              onClick={handlePause}
              className="p-2 rounded-full bg-amber-500 hover:bg-amber-600 text-white cursor-pointer transition-all duration-200"
              title="Pause reading"
              id={`${id}-pause-btn`}
            >
              <Pause className="h-3.5 w-3.5 fill-current" />
            </button>
          )}

          {(isPlaying || isPaused) && (
            <button
              onClick={handleStop}
              className="p-2 ml-1 rounded-full hover:bg-red-50 text-red-500 cursor-pointer transition-all duration-200"
              title="Stop playing"
              id={`${id}-stop-btn`}
            >
              <Square className="h-3.5 w-3.5 fill-current" />
            </button>
          )}
        </div>

        {/* Speed Adjustment Controls */}
        <div className="flex items-center bg-white border border-warm rounded-full p-1 shadow-xs text-[10px] font-mono select-none">
          {([1, 1.25, 1.5, 1.75] as const).map((r) => (
            <button
              key={r}
              onClick={() => handleRateChange(r)}
              className={`px-2.5 py-1 rounded-full transition-all duration-200 font-bold cursor-pointer ${
                rate === r 
                  ? 'bg-sage text-white' 
                  : 'text-slate-warm/75 hover:bg-sage/10 hover:text-sage'
              }`}
              id={`${id}-speed-${r}`}
            >
              {r}x
            </button>
          ))}
        </div>

        {/* Voice Selector Toggle */}
        {voices.length > 1 && (
          <div className="relative">
            <button
              onClick={() => setShowVoiceSelector(!showVoiceSelector)}
              className="px-3 py-1.5 bg-white hover:bg-sage/5 border border-warm text-slate-warm rounded-full text-[10px] font-mono font-bold tracking-tight shadow-xs cursor-pointer flex items-center gap-1"
              id={`${id}-voice-selector-btn`}
            >
              <Sparkles className="h-3 w-3 text-sage" />
              <span>Voice</span>
            </button>
            <AnimatePresence>
              {showVoiceSelector && (
                <>
                  <div className="fixed inset-0 z-10" onClick={() => setShowVoiceSelector(false)} />
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    className="absolute right-0 bottom-8 md:bottom-auto md:top-8 mt-1 w-64 bg-white border border-warm rounded-2xl p-2.5 shadow-xl z-20 max-h-48 overflow-y-auto"
                    id={`${id}-voice-dropdown`}
                  >
                    <div className="text-[9px] font-mono text-slate-warm/50 font-bold px-2 py-1 uppercase border-b border-warm mb-1.5">
                      Select Natural Voice
                    </div>
                    {voices.map((voice) => (
                      <button
                        key={voice.name}
                        onClick={() => {
                          setSelectedVoiceName(voice.name);
                          setShowVoiceSelector(false);
                          if (isPlaying) {
                            // If playing, restart with new voice
                            handlePlay();
                          }
                        }}
                        className={`w-full text-left px-2.5 py-1.5 rounded-xl text-xs flex flex-col transition-colors cursor-pointer ${
                          selectedVoiceName === voice.name 
                            ? 'bg-sage/10 text-sage-dark font-semibold' 
                            : 'hover:bg-slate-50 text-slate-warm/80'
                        }`}
                      >
                        <span className="truncate">{voice.name}</span>
                        <span className="text-[9px] text-slate-warm/40 font-mono font-normal">{voice.lang}</span>
                      </button>
                    ))}
                  </motion.div>
                </>
              )}
            </AnimatePresence>
          </div>
        )}
      </div>
    </div>
  );
}
