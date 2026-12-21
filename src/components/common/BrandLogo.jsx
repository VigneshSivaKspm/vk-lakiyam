import React from 'react';
import { siteConfig } from '@/config/siteConfig';

/**
 * Renders the authentic VK Products logo with strict proportional integrity.
 * Never stretches, crops, or alters brand logo colors.
 * - On light/ivory surfaces: transparent-background full-color logo renders directly.
 * - On dark emerald/forest surfaces: sits inside an editorial Soft Ivory crest
 *   framed by a fine Antique Gold hairline so original green & gold hues remain exact.
 */
export function BrandLogo({ variant = 'lightSurface', size = 'md', className = '' }) {
  const sizeClasses = {
    xs: 'h-8 w-auto',
    sm: 'h-10 w-auto',
    md: 'h-12 w-auto',
    lg: 'h-16 md:h-20 w-auto',
    loader: 'h-24 sm:h-28 w-auto',
  };

  const imageEl = (
    <picture>
      <source srcSet={siteConfig.brand.logo.src} type="image/webp" />
      <img
        src={siteConfig.brand.logo.fallbackSrc}
        alt={siteConfig.brand.logo.alt}
        width={siteConfig.brand.logo.width}
        height={siteConfig.brand.logo.height}
        className={`${sizeClasses[size] || sizeClasses.md} object-contain select-none block`}
        draggable={false}
      />
    </picture>
  );

  if (variant === 'ivoryPlinth') {
    return (
      <span
        className={`inline-flex items-center justify-center bg-[#FAF6ED] px-3.5 py-2 border border-[#BF9959]/45 shadow-sm transition-colors duration-300 ${className}`}
      >
        {imageEl}
      </span>
    );
  }

  return <span className={`inline-flex items-center ${className}`}>{imageEl}</span>;
}
