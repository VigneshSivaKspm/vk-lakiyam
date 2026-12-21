import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  BotanicalAtmosphere,
  GoldHairline,
  LUXURY_EASE,
} from '@/components/animations/MotionPrimitives';

/**
 * Reusable editorial hero banner for internal pages (About, Herbal Heritage,
 * Product Packs, Gallery, FAQ, Contact, Legal).
 * Guarantees one clean H1 per page.
 */
export function PageHeroBanner({
  eyebrow,
  title,
  subtitle,
  description,
  backgroundImage,
  tone = 'emerald',
  children,
}) {
  const prefersReducedMotion = useReducedMotion();

  const bgClasses =
    tone === 'earth'
      ? 'bg-[#493021] text-[#FAF6ED]'
      : 'bg-[#082D22] text-[#FAF6ED]';

  return (
    <section
      className={`relative overflow-hidden pt-32 pb-20 md:pt-40 md:pb-28 ${bgClasses}`}
    >
      {backgroundImage && (
        <div aria-hidden="true" className="absolute inset-0">
          <img
            src={backgroundImage}
            alt=""
            width={1344}
            height={756}
            className="h-full w-full object-cover opacity-30"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                tone === 'earth'
                  ? 'linear-gradient(180deg, rgba(73,48,33,0.72) 0%, rgba(73,48,33,0.92) 100%)'
                  : 'linear-gradient(180deg, rgba(8,45,34,0.74) 0%, rgba(8,45,34,0.94) 100%)',
            }}
          />
        </div>
      )}

      <BotanicalAtmosphere density="subtle" />

      <div className="vk-container relative z-10">
        <div className="max-w-3xl">
          {eyebrow && (
            <motion.p
              initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: LUXURY_EASE }}
              className="eyebrow-gold mb-4"
            >
              {eyebrow}
            </motion.p>
          )}

          <motion.h1
            initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.08, ease: LUXURY_EASE }}
            className="heading-section text-[#FAF6ED]"
          >
            {title}
          </motion.h1>

          {subtitle && (
            <motion.p
              initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.16, ease: LUXURY_EASE }}
              className="mt-3 font-display italic text-xl sm:text-2xl text-[#D8BA82]"
            >
              {subtitle}
            </motion.p>
          )}

          <GoldHairline leftAligned delay={0.22} className="mt-7 mb-7 w-40" />

          {description && (
            <motion.p
              initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.25, ease: LUXURY_EASE }}
              className="text-base sm:text-lg leading-relaxed text-[#FAF6ED]/80 max-w-2xl"
            >
              {description}
            </motion.p>
          )}

          {children}
        </div>
      </div>
    </section>
  );
}
