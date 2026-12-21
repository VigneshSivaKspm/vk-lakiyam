import React, { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Expand } from 'lucide-react';
import { SeoHead } from '@/components/common/SeoHead';
import { PageHeroBanner } from '@/components/common/PageHeroBanner';
import { LUXURY_EASE } from '@/components/animations/MotionPrimitives';
import { GalleryLightbox } from '@/components/sections/GalleryLightbox';
import { ContactCtaSection } from '@/components/sections/ContactCtaSection';
import { DisclaimerNotice } from '@/components/common/DisclaimerNotice';
import { galleryCategories, galleryItems } from '@/data/gallery';

export default function Gallery() {
  const [activeCategory, setActiveCategory] = useState('all');
  const [lightboxIndex, setLightboxIndex] = useState(null);
  const prefersReducedMotion = useReducedMotion();

  const filteredItems =
    activeCategory === 'all'
      ? galleryItems
      : galleryItems.filter((item) => item.category === activeCategory);

  return (
    <>
      <SeoHead
        title="Visual Gallery — NAVJEEVAN & Heritage Craft"
        description="Explore the curated photography gallery of VK Products and NAVJEEVAN: herbal lehyam textures, traditional hammered brass vessels, pack compositions, and botanical studies."
        canonicalPath="/gallery"
      />

      <PageHeroBanner
        eyebrow="Photographic Study"
        title="Visual Gallery"
        subtitle="Textures, Traditional Vessels & Botanical Light"
        description="A curated archive of editorial photography capturing traditional herbal lehyam texture, antique brass and terracotta craft, and pack presentations."
        backgroundImage="/images/products/hero-navjeevan.webp"
      />

      <section className="bg-[#FAF6ED] text-[#122820] py-16 md:py-24">
        <div className="vk-container">
          {/* Category Filter Tabs */}
          <div
            role="tablist"
            aria-label="Gallery category filter"
            className="flex flex-wrap items-center gap-2 sm:gap-3 border-b border-[#123E32]/15 pb-6 mb-12"
          >
            {galleryCategories.map((cat) => {
              const isSelected = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => {
                    setActiveCategory(cat.id);
                    setLightboxIndex(null);
                  }}
                  className={`relative px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.18em] transition-colors min-h-[44px] ${
                    isSelected
                      ? 'bg-[#123E32] text-[#FAF6ED]'
                      : 'bg-[#F3ECDC] text-[#123E32]/75 hover:text-[#123E32] hover:bg-[#BF9959]/20'
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>

          {/* Responsive Masonry Grid */}
          <div className="columns-1 sm:columns-2 lg:columns-3 gap-7 space-y-7">
            {filteredItems.map((item, idx) => (
              <motion.figure
                key={item.id}
                layout={!prefersReducedMotion}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.55,
                  delay: prefersReducedMotion ? 0 : idx * 0.05,
                  ease: LUXURY_EASE,
                }}
                className="break-inside-avoid group border border-[#123E32]/15 bg-[#F3ECDC]/65 overflow-hidden transition-colors duration-300 hover:border-[#BF9959]"
              >
                <button
                  type="button"
                  onClick={() => setLightboxIndex(idx)}
                  className="block w-full text-left"
                  aria-label={`Open full-screen preview: ${item.title}`}
                >
                  <div className="relative overflow-hidden bg-[#082D22]/10">
                    <img
                      src={item.src}
                      alt={item.alt}
                      width={item.width}
                      height={item.height}
                      loading="lazy"
                      className="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                    />
                    <div className="absolute inset-0 bg-[#082D22]/0 group-hover:bg-[#082D22]/30 transition-colors duration-300 flex items-center justify-center">
                      <span className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex h-12 w-12 items-center justify-center bg-[#FAF6ED] text-[#082D22] shadow-lg">
                        <Expand className="h-4 w-4" />
                      </span>
                    </div>
                  </div>

                  <figcaption className="p-5 sm:p-6">
                    <p className="text-[10px] uppercase tracking-[0.22em] text-[#BF9959] font-semibold">
                      {galleryCategories.find((c) => c.id === item.category)?.label}
                    </p>
                    <h2 className="mt-1 font-display text-2xl text-[#123E32]">
                      {item.title}
                    </h2>
                    <p className="mt-2 text-xs leading-relaxed text-[#122820]/75">
                      {item.caption}
                    </p>
                  </figcaption>
                </button>
              </motion.figure>
            ))}
          </div>

          <div className="mt-14 max-w-4xl mx-auto">
            <DisclaimerNotice />
          </div>
        </div>
      </section>

      <ContactCtaSection />

      <GalleryLightbox
        items={filteredItems}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onChangeIndex={setLightboxIndex}
      />
    </>
  );
}
