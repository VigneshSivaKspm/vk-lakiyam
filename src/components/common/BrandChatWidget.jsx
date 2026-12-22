import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { MessageSquare, RotateCcw, Send, Sparkles, X } from 'lucide-react';
import { LUXURY_EASE } from '@/components/animations/MotionPrimitives';
import { siteConfig } from '@/config/siteConfig';

const INITIAL_ASSISTANT_MESSAGE = {
  id: 'welcome',
  role: 'assistant',
  content:
    'Welcome to VK Products. I can share verified information about NAVJEEVAN (Traditional Ayurvedic Herbal Lehyam), available pack formats (250 g, 750 g, and 1 kg), or how to send a corporate enquiry.',
};

const QUICK_PROMPTS = [
  'What is NAVJEEVAN?',
  'Which pack sizes are available?',
  'What is a traditional lehyam?',
  'How can I send an enquiry?',
];

function getLocalFallbackResponse(question = '') {
  const q = question.toLowerCase();
  if (/\b(price|cost|mrp|buy|order|cart|checkout|discount)\b/.test(q)) {
    return 'This website is strictly an informational showcase for VK Products and NAVJEEVAN — no pricing or online ordering is provided. Please use our Contact Us page for general enquiries.';
  }
  if (/\b(pack|size|weight|250|750|1\s?kg|starter|standard|extended)\b/.test(q)) {
    return 'NAVJEEVAN is offered across three factual net weight formats: 250 g Starter Pack, 750 g Standard Pack, and 1 kg Extended Pack.';
  }
  if (/\b(cure|treat|prevent|heal|dose|dosage|medical|health)\b/.test(q)) {
    return 'We provide general product information only and do not offer medical advice, treatment claims, or dosage instructions. Please consult a qualified healthcare professional.';
  }
  return 'Please visit the Navjeevan, Product Packs, or Contact Us pages for verified details regarding VK Products and NAVJEEVAN.';
}

export function BrandChatWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([INITIAL_ASSISTANT_MESSAGE]);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  const toggleBtnRef = useRef(null);
  const inputRef = useRef(null);
  const scrollEndRef = useRef(null);

  useEffect(() => {
    if (!isOpen) return undefined;
    const focusTimer = window.setTimeout(() => {
      inputRef.current?.focus();
    }, 120);

    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setIsOpen(false);
        toggleBtnRef.current?.focus();
      }
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      window.clearTimeout(focusTimer);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen]);

  useEffect(() => {
    if (isOpen) {
      scrollEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isLoading, isOpen]);

  const sendMessage = async (text) => {
    const trimmed = text.trim();
    if (!trimmed || isLoading) return;

    const userMsg = {
      id: `user-${Date.now()}`,
      role: 'user',
      content: trimmed,
    };

    const nextHistory = [...messages, userMsg];
    setMessages(nextHistory);
    setInputValue('');
    setIsLoading(true);

    try {
      const apiMessages = nextHistory
        .filter((m) => m.id !== 'welcome')
        .map((m) => ({ role: m.role, content: m.content }));

      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: apiMessages }),
      });

      const contentType = res.headers.get('content-type') || '';
      if (!res.ok || !contentType.includes('application/json')) {
        throw new Error('Unavailable endpoint');
      }

      const data = await res.json();
      const replyText = data?.reply?.trim() || getLocalFallbackResponse(trimmed);

      setMessages((prev) => [
        ...prev,
        {
          id: `assistant-${Date.now()}`,
          role: 'assistant',
          content: replyText,
        },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          id: `assistant-${Date.now()}`,
          role: 'assistant',
          content: getLocalFallbackResponse(trimmed),
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    sendMessage(inputValue);
  };

  const handleReset = () => {
    if (isLoading) return;
    setMessages([INITIAL_ASSISTANT_MESSAGE]);
    setInputValue('');
    inputRef.current?.focus();
  };

  return (
    <div className="fixed bottom-4 right-4 sm:bottom-7 sm:right-7 z-[55] flex flex-col items-end">
      <AnimatePresence>
        {isOpen && (
          <motion.section
            key="vk-chat-drawer"
            role="dialog"
            aria-label="VK Products Informational Concierge"
            initial={
              prefersReducedMotion
                ? { opacity: 1 }
                : { opacity: 0, y: 16, scale: 0.97 }
            }
            animate={
              prefersReducedMotion
                ? { opacity: 1 }
                : { opacity: 1, y: 0, scale: 1 }
            }
            exit={
              prefersReducedMotion
                ? { opacity: 0 }
                : { opacity: 0, y: 12, scale: 0.97 }
            }
            transition={{ duration: 0.28, ease: LUXURY_EASE }}
            className="mb-3 w-[calc(100vw-2rem)] sm:w-[390px] max-h-[75svh] flex flex-col bg-[#FAF6ED] text-[#122820] border border-[#BF9959]/60 shadow-[0_28px_64px_-16px_rgba(8,45,34,0.45)] overflow-hidden"
          >
            {/* Header */}
            <div className="bg-[#082D22] text-[#FAF6ED] px-5 py-4 border-b border-[#BF9959]/35 flex items-center justify-between gap-3">
              <div className="min-w-0">
                <p className="text-[10px] uppercase tracking-[0.24em] text-[#BF9959] font-semibold">
                  {siteConfig.brand.displayName}
                </p>
                <h2 className="font-display text-xl text-[#FAF6ED] leading-tight truncate">
                  Navjeevan Guide
                </h2>
              </div>

              <div className="flex items-center gap-1.5 shrink-0">
                <button
                  type="button"
                  onClick={handleReset}
                  title="Reset conversation"
                  aria-label="Reset conversation"
                  className="flex h-9 w-9 items-center justify-center border border-[#BF9959]/30 text-[#D8BA82] hover:bg-[#BF9959]/15 transition-colors"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setIsOpen(false);
                    toggleBtnRef.current?.focus();
                  }}
                  aria-label="Close chat assistant"
                  className="flex h-9 w-9 items-center justify-center border border-[#BF9959]/30 text-[#FAF6ED] hover:bg-[#BF9959] hover:text-[#082D22] transition-colors"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Messages Thread */}
            <div className="flex-1 overflow-y-auto px-4 py-4 space-y-3.5 min-h-[240px]">
              {messages.map((msg) => {
                const isUser = msg.role === 'user';
                return (
                  <div
                    key={msg.id}
                    className={`flex ${isUser ? 'justify-end' : 'justify-start'}`}
                  >
                    <div
                      className={`max-w-[86%] px-4 py-3 text-[13px] leading-relaxed ${
                        isUser
                          ? 'bg-[#123E32] text-[#FAF6ED] border border-[#123E32]'
                          : 'bg-[#FFFFFF] text-[#122820] border border-[#BF9959]/35 shadow-sm'
                      }`}
                    >
                      <p className="whitespace-pre-line">{msg.content}</p>
                    </div>
                  </div>
                );
              })}

              {/* Quick Prompts on initial view */}
              {messages.length === 1 && !isLoading && (
                <div className="pt-1 flex flex-wrap gap-2">
                  {QUICK_PROMPTS.map((prompt) => (
                    <button
                      key={prompt}
                      type="button"
                      onClick={() => sendMessage(prompt)}
                      className="text-left text-[11px] px-3 py-1.5 bg-[#F3ECDC] border border-[#BF9959]/40 text-[#123E32] hover:bg-[#123E32] hover:text-[#FAF6ED] transition-colors"
                    >
                      {prompt}
                    </button>
                  ))}
                </div>
              )}

              {isLoading && (
                <div className="flex justify-start">
                  <div className="bg-[#FFFFFF] border border-[#BF9959]/35 px-4 py-2.5 text-xs text-[#123E32]/70 tracking-wide">
                    Composing reply...
                  </div>
                </div>
              )}

              <div ref={scrollEndRef} />
            </div>

            {/* Helpful Navigation Strip */}
            <div className="px-4 py-2 bg-[#F3ECDC]/80 border-t border-[#123E32]/10 flex items-center justify-between text-[10px] uppercase tracking-[0.16em] text-[#123E32]/75">
              <div className="flex items-center gap-3">
                <Link
                  to="/navjeevan"
                  onClick={() => setIsOpen(false)}
                  className="hover:text-[#BF9959] transition-colors"
                >
                  Navjeevan
                </Link>
                <Link
                  to="/product-packs"
                  onClick={() => setIsOpen(false)}
                  className="hover:text-[#BF9959] transition-colors"
                >
                  Packs
                </Link>
                <Link
                  to="/contact"
                  onClick={() => setIsOpen(false)}
                  className="hover:text-[#BF9959] transition-colors"
                >
                  Contact
                </Link>
              </div>
              <span className="text-[#9D7B43]">Informational</span>
            </div>

            {/* Input Form */}
            <form
              onSubmit={handleSubmit}
              className="bg-[#FFFFFF] border-t border-[#123E32]/15 p-3 flex items-center gap-2"
            >
              <label htmlFor="vk-chat-input" className="sr-only">
                Ask a question about VK Products or NAVJEEVAN
              </label>
              <input
                ref={inputRef}
                id="vk-chat-input"
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                placeholder="Ask about NAVJEEVAN or pack sizes..."
                maxLength={600}
                disabled={isLoading}
                className="flex-1 bg-[#FAF6ED]/60 border border-[#123E32]/20 px-3.5 py-2.5 text-xs sm:text-[13px] text-[#122820] placeholder:text-[#122820]/45 focus:border-[#BF9959] focus:bg-[#FFFFFF]"
              />
              <button
                type="submit"
                disabled={isLoading || !inputValue.trim()}
                aria-label="Send message"
                className="flex h-10 w-10 shrink-0 items-center justify-center bg-[#123E32] text-[#FAF6ED] hover:bg-[#082D22] disabled:opacity-45 transition-colors"
              >
                <Send className="h-4 w-4" />
              </button>
            </form>

            {/* Micro-Disclaimer */}
            <p className="bg-[#082D22] text-[#FAF6ED]/65 px-4 py-1.5 text-[10px] leading-snug text-center">
              Informational only — not medical advice. No pricing or online orders.
            </p>
          </motion.section>
        )}
      </AnimatePresence>

      {/* Floating Toggle Button */}
      <motion.button
        ref={toggleBtnRef}
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-expanded={isOpen}
        aria-label={isOpen ? 'Close Navjeevan Guide chat' : 'Open Navjeevan Guide chat'}
        whileHover={prefersReducedMotion ? undefined : { y: -2 }}
        whileTap={prefersReducedMotion ? undefined : { scale: 0.98 }}
        className="group flex items-center gap-2.5 bg-[#082D22] text-[#FAF6ED] border border-[#BF9959]/75 px-4 py-3 sm:px-5 sm:py-3.5 shadow-[0_18px_38px_-10px_rgba(8,45,34,0.55)] hover:border-[#D8BA82] transition-colors min-h-[48px]"
      >
        {isOpen ? (
          <X className="h-4 w-4 text-[#D8BA82]" aria-hidden="true" />
        ) : (
          <MessageSquare className="h-4 w-4 text-[#D8BA82]" aria-hidden="true" />
        )}
        <span className="hidden sm:inline text-[11px] font-medium uppercase tracking-[0.2em]">
          {isOpen ? 'Close Guide' : 'Ask Navjeevan'}
        </span>
        {!isOpen && (
          <Sparkles className="hidden sm:inline h-3 w-3 text-[#BF9959]" aria-hidden="true" />
        )}
      </motion.button>
    </div>
  );
}
