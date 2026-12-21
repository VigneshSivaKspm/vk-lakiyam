import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { LUXURY_EASE } from '@/components/animations/MotionPrimitives';
import { siteConfig } from '@/config/siteConfig';

/**
 * Coordinates smooth route exit & entry transitions with a refined Deep Emerald
 * (#082D22) and Antique Gold (#BF9959) silk curtain below the fixed header (z-45).
 * Pure transform + opacity choreography for 60fps mobile/desktop performance.
 */
export function PageTransition({ children }) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <div>{children}</div>;
  }

  return (
    <div className="relative">
      {/* Page Content Fade + Subtle Vertical Drift */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{
          opacity: 1,
          y: 0,
          transition: { duration: 0.42, delay: 0.08, ease: LUXURY_EASE },
        }}
        exit={{
          opacity: 0,
          y: -12,
          transition: { duration: 0.24, ease: LUXURY_EASE },
        }}
      >
        {children}
      </motion.div>

      {/* Exit Curtain: sweeps up from bottom to cover outgoing page */}
      <motion.div
        aria-hidden="true"
        initial={{ y: '100%' }}
        animate={{ y: '100%' }}
        exit={{
          y: '0%',
          transition: { duration: 0.28, ease: LUXURY_EASE },
        }}
        className="pointer-events-none fixed inset-0 z-[45] bg-[#082D22] flex flex-col items-center justify-center border-t-2 border-[#BF9959]"
      >
        <div className="flex flex-col items-center gap-3 px-6 text-center">
          <div className="h-px w-20 bg-[#BF9959]/60" />
          <span className="text-[11px] font-medium uppercase tracking-[0.32em] text-[#D8BA82]">
            {siteConfig.brand.displayName}
          </span>
          <div className="h-px w-20 bg-[#BF9959]/60" />
        </div>
      </motion.div>

      {/* Entry Curtain: begins covering viewport at midpoint, sweeps cleanly upward */}
      <motion.div
        aria-hidden="true"
        initial={{ y: '0%' }}
        animate={{
          y: '-100%',
          transition: { duration: 0.42, ease: LUXURY_EASE },
        }}
        exit={{ y: '-100%' }}
        className="pointer-events-none fixed inset-0 z-[45] bg-[#082D22] flex flex-col items-center justify-center border-b-2 border-[#BF9959]"
      >
        <div className="flex flex-col items-center gap-3 px-6 text-center">
          <div className="h-px w-20 bg-[#BF9959]/60" />
          <span className="text-[11px] font-medium uppercase tracking-[0.32em] text-[#D8BA82]">
            {siteConfig.brand.displayName}
          </span>
          <div className="h-px w-20 bg-[#BF9959]/60" />
        </div>
      </motion.div>
    </div>
  );
}
