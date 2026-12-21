import React, { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Plus, Minus } from 'lucide-react';
import { LUXURY_EASE } from '@/components/animations/MotionPrimitives';

/**
 * Animated accessible accordion for informational FAQ items and product details.
 */
export function FaqAccordion({ items, variant = 'light', defaultOpenIndex = 0 }) {
  const [openId, setOpenId] = useState(
    defaultOpenIndex !== null && items[defaultOpenIndex] ? items[defaultOpenIndex].id : null
  );
  const prefersReducedMotion = useReducedMotion();
  const isDark = variant === 'dark';

  const toggle = (id) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <div className={`divide-y ${isDark ? 'divide-[#BF9959]/20 border-y border-[#BF9959]/20' : 'divide-[#123E32]/15 border-y border-[#123E32]/15'}`}>
      {items.map((item, index) => {
        const isOpen = openId === item.id;
        const panelId = `faq-panel-${item.id}`;
        const buttonId = `faq-btn-${item.id}`;

        return (
          <div key={item.id} className="group">
            <h3>
              <button
                id={buttonId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => toggle(item.id)}
                className={`w-full flex items-center justify-between gap-6 py-6 text-left transition-colors duration-300 min-h-[56px] ${
                  isDark
                    ? 'text-[#FAF6ED] hover:text-[#D8BA82]'
                    : 'text-[#123E32] hover:text-[#082D22]'
                }`}
              >
                <span className="flex items-baseline gap-4 pr-2">
                  <span className="font-numeric text-xs sm:text-sm font-medium tracking-[0.18em] text-[#BF9959]">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <span className="font-display text-xl sm:text-2xl leading-snug">
                    {item.question}
                  </span>
                </span>
                <span
                  aria-hidden="true"
                  className={`shrink-0 flex h-9 w-9 items-center justify-center border transition-colors duration-300 ${
                    isOpen
                      ? 'border-[#BF9959] bg-[#BF9959] text-[#082D22]'
                      : isDark
                      ? 'border-[#BF9959]/35 text-[#BF9959] group-hover:border-[#BF9959]'
                      : 'border-[#123E32]/25 text-[#123E32] group-hover:border-[#BF9959]'
                  }`}
                >
                  {isOpen ? <Minus className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                </span>
              </button>
            </h3>

            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  initial={prefersReducedMotion ? { opacity: 1 } : { height: 0, opacity: 0 }}
                  animate={
                    prefersReducedMotion ? { opacity: 1 } : { height: 'auto', opacity: 1 }
                  }
                  exit={prefersReducedMotion ? { opacity: 0 } : { height: 0, opacity: 0 }}
                  transition={{ duration: 0.38, ease: LUXURY_EASE }}
                  className="overflow-hidden"
                >
                  <div
                    className={`pb-7 pl-8 sm:pl-9 pr-4 text-sm sm:text-[15px] leading-relaxed max-w-3xl ${
                      isDark ? 'text-[#FAF6ED]/80' : 'text-[#122820]/80'
                    }`}
                  >
                    {item.category && (
                      <p className="mb-2 text-[10px] uppercase tracking-[0.22em] text-[#BF9959] font-semibold">
                        {item.category}
                      </p>
                    )}
                    <p>{item.answer}</p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
