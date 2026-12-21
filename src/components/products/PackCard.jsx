import React from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { LUXURY_EASE } from '@/components/animations/MotionPrimitives';

/**
 * Luxury informational product pack card with hover zoom, gold border accent,
 * zero pricing, and differentiated visual presentation.
 */
export function PackCard({ pack, onSelectDetails, detailsHref, index = 0 }) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.article
      initial={prefersReducedMotion ? false : { opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.06 }}
      transition={{ duration: 0.7, delay: index * 0.1, ease: LUXURY_EASE }}
      className="group relative flex flex-col bg-[#FAF6ED] border border-[#123E32]/15 transition-all duration-500 hover:border-[#BF9959] hover:shadow-[0_24px_54px_-18px_rgba(8,45,34,0.22)]"
    >
      {/* Animated corner border highlight */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-0 h-[2px] w-0 bg-[#BF9959] transition-all duration-500 group-hover:w-full"
      />

      {/* Image Showcase */}
      <div className="relative aspect-[4/5] overflow-hidden bg-[#082D22]/5">
        <img
          src={pack.image}
          alt={pack.imageAlt}
          width={pack.imageWidth || 864}
          height={pack.imageHeight || 1152}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.045]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#082D22]/45 via-transparent to-transparent opacity-60 group-hover:opacity-45 transition-opacity duration-500"
        />

        {/* Net Weight Corner Caption */}
        <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between text-[#FAF6ED]">
          <span className="text-[11px] uppercase tracking-[0.22em] text-[#D8BA82]">
            Net Weight
          </span>
          <span className="font-display text-2xl sm:text-3xl tracking-wide text-[#FAF6ED]">
            {pack.weight}
          </span>
        </div>
      </div>

      {/* Text & Informational Details */}
      <div className="flex flex-1 flex-col justify-between p-7 sm:p-8">
        <div>
          <p className="text-[11px] uppercase tracking-[0.22em] text-[#BF9959] font-semibold">
            NAVJEEVAN • {pack.weight}
          </p>
          <h3 className="mt-2 font-display text-3xl text-[#123E32]">
            {pack.name}
          </h3>
          <p className="mt-3 text-sm leading-relaxed text-[#122820]/75">
            {pack.shortDescription}
          </p>
        </div>

        <div className="mt-7 pt-5 border-t border-[#123E32]/15 flex items-center justify-between">
          <span className="text-[11px] uppercase tracking-[0.18em] text-[#123E32]/65">
            Informational Spec
          </span>
          {onSelectDetails ? (
            <button
              type="button"
              onClick={() => onSelectDetails(pack)}
              className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#123E32] group-hover:text-[#BF9959] transition-colors py-1"
            >
              <span>View Details</span>
              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>
          ) : (
            <Link
              to={detailsHref || `/product-packs#${pack.id}`}
              className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#123E32] group-hover:text-[#BF9959] transition-colors py-1"
            >
              <span>View Details</span>
              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          )}
        </div>
      </div>
    </motion.article>
  );
}
