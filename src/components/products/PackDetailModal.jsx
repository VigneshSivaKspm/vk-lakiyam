import React, { useEffect } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { X, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { LUXURY_EASE } from '@/components/animations/MotionPrimitives';
import { DisclaimerNotice } from '@/components/common/DisclaimerNotice';

/**
 * Accessible informational modal showing factual specifications for a selected
 * NAVJEEVAN pack format (zero pricing or purchasing mechanics).
 */
export function PackDetailModal({ pack, onClose }) {
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (!pack) return undefined;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [pack, onClose]);

  return (
    <AnimatePresence>
      {pack && (
        <motion.div
          key="pack-modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: prefersReducedMotion ? 0.1 : 0.25 }}
          className="fixed inset-0 z-[80] flex items-center justify-center bg-[#082D22]/85 backdrop-blur-md p-4 sm:p-6 overflow-y-auto"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="pack-modal-title"
        >
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 16 }}
            transition={{ duration: 0.35, ease: LUXURY_EASE }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-4xl max-h-[88vh] overflow-y-auto bg-[#FAF6ED] text-[#122820] border border-[#BF9959]/45 shadow-2xl my-auto"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close pack details"
              className="absolute top-4 right-4 z-10 flex h-11 w-11 items-center justify-center bg-[#FAF6ED]/90 border border-[#123E32]/20 text-[#123E32] hover:bg-[#123E32] hover:text-[#FAF6ED] transition-colors"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="grid grid-cols-1 md:grid-cols-12">
              {/* Visual Column */}
              <div className="md:col-span-5 bg-[#082D22] relative min-h-[260px] md:max-h-[560px]">
                <img
                  src={pack.image}
                  alt={pack.imageAlt}
                  width={pack.imageWidth || 864}
                  height={pack.imageHeight || 1152}
                  className="h-full w-full object-cover"
                />
                <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-[#082D22]/90 via-[#082D22]/45 to-transparent p-5">
                  <p className="text-[11px] uppercase tracking-[0.22em] text-[#D8BA82]">
                    {pack.palette.label}
                  </p>
                  <p className="font-numeric text-3xl text-[#FAF6ED] mt-1">
                    {pack.weight}
                  </p>
                </div>
              </div>

              {/* Specification Column */}
              <div className="md:col-span-7 p-6 sm:p-8 space-y-4">
                <div>
                  <p className="eyebrow-gold">VK Products — Pack Specification</p>
                  <h2
                    id="pack-modal-title"
                    className="mt-2 font-display text-3xl sm:text-4xl text-[#123E32]"
                  >
                    NAVJEEVAN — {pack.name}{' '}
                    <span className="font-numeric">({pack.weight})</span>
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-[#122820]/80">
                    {pack.factualSummary}
                  </p>
                </div>

                {/* Spec Table */}
                <dl className="divide-y divide-[#123E32]/15 border-y border-[#123E32]/15">
                  {pack.specifications.map((spec) => (
                    <div
                      key={spec.label}
                      className="flex items-center justify-between py-2.5 text-sm"
                    >
                      <dt className="text-[#122820]/65">{spec.label}</dt>
                      <dd className="font-medium text-[#123E32]">{spec.value}</dd>
                    </div>
                  ))}
                </dl>

                {/* Factual Notes */}
                <ul className="space-y-2 text-xs leading-relaxed text-[#122820]/75">
                  {pack.notes.map((note, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 bg-[#BF9959]" />
                      <span>{note}</span>
                    </li>
                  ))}
                </ul>

                <DisclaimerNotice compact />

                <div className="flex flex-wrap items-center gap-4 pt-2">
                  <Link
                    to={`/contact?pack=${encodeURIComponent(`${pack.name} (${pack.weight})`)}`}
                    onClick={onClose}
                    className="inline-flex items-center gap-2 bg-[#123E32] text-[#FAF6ED] px-6 py-3 text-xs font-semibold uppercase tracking-[0.2em] hover:bg-[#082D22] transition-colors"
                  >
                    <span>Enquire About This Pack</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                  <Link
                    to="/navjeevan"
                    onClick={onClose}
                    className="text-xs font-semibold uppercase tracking-[0.2em] text-[#123E32] hover:text-[#BF9959] transition-colors py-2"
                  >
                    Explore Product Page →
                  </Link>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
