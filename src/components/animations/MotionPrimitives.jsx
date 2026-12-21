import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

export const LUXURY_EASE = [0.22, 1, 0.36, 1];

/**
 * Scroll-triggered editorial reveal using GPU-friendly transform + opacity.
 */
export function EditorialReveal({
  children,
  delay = 0,
  duration = 0.75,
  y = 28,
  className = '',
}) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.06 }}
      transition={{ duration, delay, ease: LUXURY_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/**
 * Mask-based architectural image reveal.
 */
export function MaskedImageReveal({
  children,
  delay = 0.1,
  className = '',
}) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <div className={`overflow-hidden ${className}`}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, clipPath: 'inset(8% 0% 8% 0%)' }}
      whileInView={{ opacity: 1, clipPath: 'inset(0% 0% 0% 0%)' }}
      viewport={{ once: true, amount: 0.06 }}
      transition={{ duration: 0.95, delay, ease: LUXURY_EASE }}
      className={`overflow-hidden ${className}`}
    >
      {children}
    </motion.div>
  );
}

/**
 * Expanding antique gold hairline rule.
 */
export function GoldHairline({ delay = 0.15, className = '', leftAligned = false }) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <div className={`${leftAligned ? 'gold-rule-left' : 'gold-rule'} ${className}`} />;
  }

  return (
    <motion.div
      initial={{ scaleX: 0, opacity: 0 }}
      whileInView={{ scaleX: 1, opacity: 1 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.85, delay, ease: LUXURY_EASE }}
      style={{ transformOrigin: leftAligned ? 'left center' : 'center' }}
      className={`${leftAligned ? 'gold-rule-left' : 'gold-rule'} ${className}`}
    />
  );
}

/**
 * Ambient golden botanical particles & leaf-shadow overlay.
 * Automatically simplified for reduced motion and smaller touch devices.
 */
export function BotanicalAtmosphere({ density = 'subtle', className = '' }) {
  const prefersReducedMotion = useReducedMotion();
  const particles =
    density === 'hero'
      ? [
          { top: '18%', left: '12%', size: 4, delay: '0s', duration: '9s' },
          { top: '34%', left: '44%', size: 3, delay: '1.8s', duration: '11s' },
          { top: '66%', left: '24%', size: 5, delay: '0.9s', duration: '8.5s' },
          { top: '24%', left: '78%', size: 3, delay: '2.5s', duration: '10.5s' },
          { top: '76%', left: '62%', size: 4, delay: '1.2s', duration: '9.5s' },
        ]
      : [
          { top: '22%', left: '16%', size: 3, delay: '0s', duration: '10s' },
          { top: '68%', left: '82%', size: 4, delay: '2.2s', duration: '11s' },
        ];

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
    >
      {/* Subtle drifting dappled shadow SVG */}
      <svg
        className={`hidden md:block absolute -top-16 -right-12 w-[540px] h-[540px] opacity-[0.07] text-[#BF9959] ${
          prefersReducedMotion ? '' : 'animate-leaf-sway'
        }`}
        viewBox="0 0 400 400"
        fill="none"
      >
        <path
          d="M360 30C260 65 190 145 155 265C245 230 325 140 360 30Z"
          fill="currentColor"
        />
        <path
          d="M300 10C215 80 120 175 75 305C165 265 250 160 300 10Z"
          fill="currentColor"
          opacity="0.55"
        />
        <path
          d="M380 140C305 180 230 250 190 360C275 325 345 245 380 140Z"
          fill="currentColor"
          opacity="0.45"
        />
      </svg>

      {/* Soft floating gold motes (hidden on small screens & reduced motion) */}
      {!prefersReducedMotion &&
        particles.map((p, idx) => (
          <span
            key={idx}
            className="hidden md:block absolute rounded-full bg-[#BF9959] animate-gold-particle"
            style={{
              top: p.top,
              left: p.left,
              width: `${p.size}px`,
              height: `${p.size}px`,
              animationDelay: p.delay,
              animationDuration: p.duration,
              boxShadow: '0 0 12px rgba(191, 153, 89, 0.55)',
            }}
          />
        ))}
    </div>
  );
}
