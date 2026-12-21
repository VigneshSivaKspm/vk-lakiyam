import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { BrandLogo } from '@/components/common/BrandLogo';
import { siteConfig } from '@/config/siteConfig';

const LOADER_SESSION_KEY = 'vk_products_intro_seen';

/**
 * Short branded loading animation featuring the VK Products logo inside a soft
 * ivory crest on a forest-green canvas with antique gold botanical framing.
 * - Never replays on internal route transitions.
 * - Never artificially stalls an already-loaded visit.
 */
export function BrandLoader() {
  const prefersReducedMotion = useReducedMotion();
  const [visible, setVisible] = useState(() => {
    if (typeof window === 'undefined') return false;
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return false;
    try {
      return !window.sessionStorage.getItem(LOADER_SESSION_KEY);
    } catch {
      return true;
    }
  });

  useEffect(() => {
    if (!visible) return;
    let dismissed = false;

    const dismiss = () => {
      if (dismissed) return;
      dismissed = true;
      try {
        window.sessionStorage.setItem(LOADER_SESSION_KEY, '1');
      } catch {
        // Ignore storage restriction
      }
      setVisible(false);
    };

    // Short, purposeful reveal (never drags out page ready state)
    const minTimer = window.setTimeout(() => {
      if (document.readyState === 'complete') {
        dismiss();
      }
    }, 850);

    const handleLoad = () => {
      window.setTimeout(dismiss, 450);
    };

    if (document.readyState === 'complete') {
      const quickTimer = window.setTimeout(dismiss, 850);
      return () => {
        window.clearTimeout(minTimer);
        window.clearTimeout(quickTimer);
      };
    }

    window.addEventListener('load', handleLoad, { once: true });
    // Hard safety cap so slow external fonts never delay entry
    const safetyTimer = window.setTimeout(dismiss, 1450);

    return () => {
      window.removeEventListener('load', handleLoad);
      window.clearTimeout(minTimer);
      window.clearTimeout(safetyTimer);
    };
  }, [visible]);

  if (prefersReducedMotion) return null;

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="vk-brand-loader"
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] },
          }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#082D22] px-6 text-center"
          role="status"
          aria-label="Loading VK Products"
        >
          {/* Decorative antique gold botanical corner rings */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="relative flex flex-col items-center"
          >
            <div className="relative p-1 border border-[#BF9959]/45">
              <div className="border border-[#BF9959]/25 p-5 sm:p-7 bg-[#FAF6ED]">
                <BrandLogo variant="lightSurface" size="loader" />
              </div>
            </div>

            <motion.div
              initial={{ scaleX: 0, opacity: 0 }}
              animate={{ scaleX: 1, opacity: 1 }}
              transition={{ duration: 0.55, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="mt-6 h-px w-36 bg-gradient-to-r from-transparent via-[#BF9959] to-transparent"
            />

            <motion.p
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.25 }}
              className="mt-3 text-[11px] uppercase tracking-[0.3em] text-[#BF9959]"
            >
              {siteConfig.brand.tagline}
            </motion.p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
