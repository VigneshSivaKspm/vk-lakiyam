import React, { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, ArrowUpRight, ChevronDown, Expand } from 'lucide-react';
import { Link } from 'react-router-dom';
import { SeoHead } from '@/components/common/SeoHead';
import {
  BotanicalAtmosphere,
  EditorialReveal,
  GoldHairline,
  LUXURY_EASE,
  MaskedImageReveal,
} from '@/components/animations/MotionPrimitives';
import { MagneticButton } from '@/components/common/MagneticButton';
import { DisclaimerNotice } from '@/components/common/DisclaimerNotice';
import { PackCard } from '@/components/products/PackCard';
import { PackDetailModal } from '@/components/products/PackDetailModal';
import { FaqAccordion } from '@/components/sections/FaqAccordion';
import { GalleryLightbox } from '@/components/sections/GalleryLightbox';
import { ContactCtaSection } from '@/components/sections/ContactCtaSection';
import { featuredProduct } from '@/data/products';
import { faqItems } from '@/data/faq';
import { galleryItems } from '@/data/gallery';
import { siteConfig } from '@/config/siteConfig';
import { useMediaQuery } from '@/hooks/useMediaQuery';

gsap.registerPlugin(ScrollTrigger);

export default function Home() {
  const heroRef = useRef(null);
  const heroBgRef = useRef(null);
  const spotlightImgRef = useRef(null);
  const prefersReducedMotion = useReducedMotion();
  const isDesktop = useMediaQuery('(min-width: 1024px)');

  const [selectedPack, setSelectedPack] = useState(null);
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const galleryPreview = galleryItems.slice(0, 6);
  const faqPreview = faqItems.slice(0, 5);

  useEffect(() => {
    if (prefersReducedMotion || !isDesktop) return undefined;

    const ctx = gsap.context(() => {
      if (heroBgRef.current && heroRef.current) {
        gsap.to(heroBgRef.current, {
          yPercent: 12,
          scale: 1.06,
          ease: 'none',
          scrollTrigger: {
            trigger: heroRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });
      }

      if (spotlightImgRef.current) {
        gsap.fromTo(
          spotlightImgRef.current,
          { y: 30, scale: 1.05 },
          {
            y: -22,
            scale: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: spotlightImgRef.current,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          }
        );
      }
    });

    const refreshTimer = window.setTimeout(() => {
      ScrollTrigger.refresh();
    }, 520);

    return () => {
      window.clearTimeout(refreshTimer);
      ctx.revert();
    };
  }, [prefersReducedMotion, isDesktop]);

  return (
    <>
      <SeoHead
        canonicalPath="/"
        includeOrganizationSchema
        includeProductSchema
      />

      {/* =================================================================== */}
      {/* SECTION 01 – HERO                                                   */}
      {/* =================================================================== */}
      <section
        ref={heroRef}
        className="relative min-h-[100svh] flex items-center overflow-hidden bg-[#082D22] text-[#FAF6ED] pt-28 pb-20"
      >
        {/* Parallax Featured Product Photography */}
        <div
          ref={heroBgRef}
          aria-hidden="true"
          className="absolute inset-0 will-change-transform"
        >
          <img
            src={featuredProduct.heroImage}
            alt="NAVJEEVAN traditional Ayurvedic herbal lehyam presented in a handcrafted hammered brass bowl surrounded by botanical leaves"
            width={1344}
            height={756}
            className="h-full w-full object-cover object-center lg:object-right opacity-95"
          />
          {/* Deep emerald directional gradient keeping product bright on right & readable copy on left */}
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(95deg, rgba(8,45,34,0.96) 0%, rgba(8,45,34,0.88) 38%, rgba(8,45,34,0.38) 70%, rgba(8,45,34,0.18) 100%)',
            }}
          />
          <div
            className="absolute inset-0 lg:hidden"
            style={{
              background:
                'linear-gradient(180deg, rgba(8,45,34,0.72) 0%, rgba(8,45,34,0.48) 45%, rgba(8,45,34,0.9) 100%)',
            }}
          />
        </div>

        {/* Ornamental Corner Borders & Floating Gold Atmosphere */}
        <BotanicalAtmosphere density="hero" />
        <div
          aria-hidden="true"
          className="pointer-events-none hidden md:block absolute inset-6 border border-[#BF9959]/20"
        />

        <div className="vk-container relative z-10 w-full">
          <div className="max-w-2xl">
            <motion.p
              initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, ease: LUXURY_EASE }}
              className="eyebrow-gold"
            >
              {siteConfig.brand.displayName} Presents
            </motion.p>

            <motion.h1
              initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1, ease: LUXURY_EASE }}
              className="mt-4 heading-hero text-[#FAF6ED]"
            >
              NAVJEEVAN
            </motion.h1>

            <motion.p
              initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.2, ease: LUXURY_EASE }}
              className="mt-3 font-display italic text-2xl sm:text-3xl md:text-4xl text-[#D8BA82]"
            >
              Traditional Ayurvedic Herbal Lehyam
            </motion.p>

            <motion.div
              initial={prefersReducedMotion ? false : { scaleX: 0, opacity: 0 }}
              animate={{ scaleX: 1, opacity: 1 }}
              transition={{ duration: 0.85, delay: 0.28, ease: LUXURY_EASE }}
              style={{ transformOrigin: 'left center' }}
              className="my-7 gold-rule-left w-48"
            />

            <motion.p
              initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.34, ease: LUXURY_EASE }}
              className="text-base sm:text-lg leading-relaxed text-[#FAF6ED]/85 max-w-xl"
            >
              Discover a traditional herbal preparation inspired by India&apos;s rich
              Ayurvedic heritage.
            </motion.p>

            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.44, ease: LUXURY_EASE }}
              className="mt-10 flex flex-wrap items-center gap-4 sm:gap-5"
            >
              <MagneticButton to="/navjeevan" variant="gold">
                <span>Discover Navjeevan</span>
                <ArrowRight className="h-4 w-4" />
              </MagneticButton>
              <MagneticButton to="/product-packs" variant="outlineGold">
                <span>Explore Our Product</span>
              </MagneticButton>
            </motion.div>

            {/* Quick Informational Pack Summary Pill (non-clickable spec, zero prices) */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.7, delay: 0.6 }}
              className="mt-12 flex flex-wrap items-center gap-x-6 gap-y-2 text-[11px] uppercase tracking-[0.22em] text-[#FAF6ED]/65"
            >
              <span>Available Pack Formats:</span>
              <span className="text-[#D8BA82]">250 g Starter</span>
              <span aria-hidden="true" className="text-[#BF9959]/40">
                •
              </span>
              <span className="text-[#D8BA82]">750 g Standard</span>
              <span aria-hidden="true" className="text-[#BF9959]/40">
                •
              </span>
              <span className="text-[#D8BA82]">1 kg Extended</span>
            </motion.div>
          </div>
        </div>

        {/* Animated Scroll Indicator */}
        <a
          href="#brand-introduction"
          aria-label="Scroll to brand introduction"
          className="hidden sm:flex flex-col items-center gap-2 absolute bottom-7 left-1/2 -translate-x-1/2 z-10 text-[10px] uppercase tracking-[0.26em] text-[#D8BA82]/80 hover:text-[#FAF6ED] transition-colors"
        >
          <span>Scroll</span>
          <motion.span
            animate={prefersReducedMotion ? undefined : { y: [0, 6, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          >
            <ChevronDown className="h-4 w-4" />
          </motion.span>
        </a>
      </section>

      {/* =================================================================== */}
      {/* SECTION 02 – BRAND INTRODUCTION                                     */}
      {/* =================================================================== */}
      <section
        id="brand-introduction"
        className="relative bg-[#FAF6ED] text-[#122820] py-24 md:py-32 overflow-hidden"
      >
        <div className="vk-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            {/* Editorial Copy */}
            <div className="lg:col-span-6 lg:pr-6">
              <EditorialReveal>
                <p className="eyebrow-gold">VK Products — Brand Philosophy</p>
                <h2 className="mt-4 heading-section text-[#123E32]">
                  Rooted in Tradition. Inspired by Nature.
                </h2>
                <GoldHairline leftAligned className="my-7 w-40" />

                <div className="space-y-5 text-base sm:text-[17px] leading-relaxed text-[#122820]/80">
                  <p>
                    <strong className="font-semibold text-[#123E32]">VK Products</strong>{' '}
                    is dedicated to presenting traditional Indian herbal preparations
                    with clarity, restraint, and deep respect for Ayurvedic heritage.
                  </p>
                  <p>
                    Through our featured preparation,{' '}
                    <span className="font-display italic text-xl text-[#123E32] font-medium">
                      NAVJEEVAN
                    </span>
                    , we focus on preserving the authentic character of the classical
                    herbal lehyam format — communicated honestly without exaggerated
                    claims or unnecessary complexity.
                  </p>
                </div>

                <div className="mt-9 flex flex-wrap items-center gap-6">
                  <MagneticButton to="/about" variant="forest">
                    <span>About VK Products</span>
                    <ArrowRight className="h-4 w-4" />
                  </MagneticButton>
                  <Link
                    to="/herbal-heritage"
                    className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#123E32] hover:text-[#BF9959] transition-colors py-2 border-b border-[#123E32]/25 hover:border-[#BF9959]"
                  >
                    <span>Explore Heritage</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </EditorialReveal>
            </div>

            {/* Editorial Botanical Composition */}
            <div className="lg:col-span-6">
              <MaskedImageReveal>
                <div className="relative p-3 sm:p-4 border border-[#BF9959]/35 bg-[#F3ECDC]">
                  <div className="aspect-[4/5] overflow-hidden">
                    <img
                      src="/images/gallery/brand-intro-botanical.webp"
                      alt="Carved granite mortar and pestle beside botanical leaves and brass dish on warm sunlit travertine stone"
                      width={864}
                      height={1152}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-700 hover:scale-[1.03]"
                    />
                  </div>
                  <div className="mt-4 flex items-center justify-between px-1 text-[11px] uppercase tracking-[0.2em] text-[#123E32]/70">
                    <span>Traditional Preparation Inspiration</span>
                    <span className="text-[#BF9959]">VK Products</span>
                  </div>
                </div>
              </MaskedImageReveal>
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================== */}
      {/* SECTION 03 – PRODUCT SPOTLIGHT                                      */}
      {/* =================================================================== */}
      <section className="relative bg-[#123E32] text-[#FAF6ED] py-24 md:py-32 overflow-hidden">
        <BotanicalAtmosphere density="subtle" />

        <div className="vk-container relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            {/* Macro Texture Study */}
            <div className="lg:col-span-6 order-2 lg:order-1">
              <div className="relative border border-[#BF9959]/35 p-3 sm:p-4 bg-[#082D22]">
                <div className="aspect-[4/5] overflow-hidden">
                  <img
                    ref={spotlightImgRef}
                    src={featuredProduct.closeupImage}
                    alt="Macro study of rich glossy dark-brown herbal lehyam held on an ornate antique brass spoon over terracotta"
                    width={864}
                    height={1152}
                    loading="lazy"
                    className="h-full w-full object-cover will-change-transform"
                  />
                </div>
              </div>
            </div>

            {/* Product Storytelling */}
            <div className="lg:col-span-6 order-1 lg:order-2">
              <EditorialReveal>
                <p className="eyebrow-gold">Featured Product Spotlight</p>
                <h2 className="mt-4 heading-section text-[#FAF6ED]">
                  NAVJEEVAN
                </h2>
                <p className="mt-2 font-display italic text-2xl text-[#D8BA82]">
                  {featuredProduct.category}
                </p>
                <GoldHairline leftAligned className="my-7 w-44" />

                <p className="text-base sm:text-lg leading-relaxed text-[#FAF6ED]/85">
                  {featuredProduct.editorialIntro}
                </p>

                <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-6 border-t border-[#BF9959]/25 pt-8">
                  <div>
                    <h3 className="font-display text-xl text-[#D8BA82]">
                      Traditional Lehyam Format
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#FAF6ED]/75">
                      Crafted as a semi-solid herbal preserve following classical
                      Indian botanical preparation conventions.
                    </p>
                  </div>
                  <div>
                    <h3 className="font-display text-xl text-[#D8BA82]">
                      Texture &amp; Presentation
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#FAF6ED]/75">
                      Smooth, cohesive, dark-amber consistency presented across three
                      dedicated net weight formats: 250 g, 750 g, and 1 kg.
                    </p>
                  </div>
                </div>

                <div className="mt-10">
                  <MagneticButton to="/navjeevan" variant="gold">
                    <span>Discover More</span>
                    <ArrowRight className="h-4 w-4" />
                  </MagneticButton>
                </div>
              </EditorialReveal>
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================== */}
      {/* SECTION 04 – AYURVEDIC HERITAGE                                     */}
      {/* =================================================================== */}
      <section className="relative bg-[#F3ECDC] text-[#122820] py-24 md:py-32 overflow-hidden">
        <div className="vk-container">
          <EditorialReveal className="max-w-3xl">
            <p className="eyebrow-gold">Cultural &amp; Botanical Roots</p>
            <h2 className="mt-4 heading-section text-[#123E32]">
              The Enduring Craft of Traditional Lehyam
            </h2>
            <GoldHairline leftAligned className="my-7 w-40" />
            <p className="text-base sm:text-lg leading-relaxed text-[#122820]/80">
              Across generations of Indian household and classical wellness literature,
              lehyam preparations have occupied a revered place for their deliberate
              preparation rhythm, harmonious texture, and connection to natural
              botanical traditions.
            </p>
          </EditorialReveal>

          <div className="mt-14 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-8">
              <MaskedImageReveal>
                <div className="border border-[#BF9959]/40 p-3 bg-[#FAF6ED]">
                  <div className="aspect-[16/9] overflow-hidden">
                    <img
                      src="/images/gallery/heritage-vessels.webp"
                      alt="Antique hammered brass uruli vessel and unbranded terracotta bowls on carved teakwood lit by morning sunlight"
                      width={1344}
                      height={756}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-700 hover:scale-[1.02]"
                    />
                  </div>
                </div>
              </MaskedImageReveal>
            </div>

            <div className="lg:col-span-4 space-y-6">
              <EditorialReveal delay={0.12}>
                <div className="border-l-2 border-[#BF9959] pl-6 space-y-4">
                  <p className="text-[11px] uppercase tracking-[0.22em] text-[#64834F] font-semibold">
                    Neutral &amp; Responsible Communication
                  </p>
                  <p className="text-sm sm:text-base leading-relaxed text-[#122820]/80">
                    VK Products honours this heritage through transparent, grounded
                    communication. Our presentation celebrates cultural craftsmanship
                    and traditional form without making unverified clinical or medical
                    claims.
                  </p>
                </div>

                <div className="pt-4">
                  <DisclaimerNotice compact />
                </div>

                <div className="pt-2">
                  <MagneticButton to="/herbal-heritage" variant="outlineForest">
                    <span>Read Heritage Story</span>
                    <ArrowRight className="h-4 w-4" />
                  </MagneticButton>
                </div>
              </EditorialReveal>
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================== */}
      {/* SECTION 05 – PRODUCT PACKS                                          */}
      {/* =================================================================== */}
      <section className="relative bg-[#FAF6ED] text-[#122820] py-24 md:py-32 border-t border-[#123E32]/10">
        <div className="vk-container">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <EditorialReveal>
              <p className="eyebrow-gold">Available Pack Formats</p>
              <h2 className="mt-3 heading-section text-[#123E32]">
                NAVJEEVAN Pack Presentations
              </h2>
            </EditorialReveal>
            <EditorialReveal delay={0.1} className="max-w-md">
              <p className="text-sm sm:text-base leading-relaxed text-[#122820]/75">
                Explore the three factual net weight options offered for NAVJEEVAN.
                Select any format to inspect full informational specifications.
              </p>
            </EditorialReveal>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {featuredProduct.packs.map((pack, idx) => (
              <PackCard
                key={pack.id}
                pack={pack}
                index={idx}
                onSelectDetails={setSelectedPack}
              />
            ))}
          </div>

          <div className="mt-12 text-center">
            <Link
              to="/product-packs"
              className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-[#123E32] hover:text-[#BF9959] transition-colors border-b border-[#123E32]/30 hover:border-[#BF9959] pb-1.5"
            >
              <span>Compare All Pack Formats</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </section>

      {/* =================================================================== */}
      {/* SECTION 06 – VISUAL GALLERY                                         */}
      {/* =================================================================== */}
      <section className="relative bg-[#082D22] text-[#FAF6ED] py-24 md:py-32">
        <div className="vk-container">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <EditorialReveal>
              <p className="eyebrow-gold">Editorial Visual Archive</p>
              <h2 className="mt-3 heading-section text-[#FAF6ED]">
                Craft, Vessels &amp; Texture
              </h2>
            </EditorialReveal>
            <EditorialReveal delay={0.1}>
              <Link
                to="/gallery"
                className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-[#D8BA82] hover:text-[#FAF6ED] transition-colors border-b border-[#BF9959]/45 pb-1.5"
              >
                <span>Open Full Gallery</span>
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </EditorialReveal>
          </div>

          {/* Responsive Editorial Masonry Grid */}
          <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
            {galleryPreview.map((item, idx) => (
              <motion.figure
                key={item.id}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.06 }}
                transition={{ duration: 0.65, delay: idx * 0.06, ease: LUXURY_EASE }}
                className="break-inside-avoid group relative overflow-hidden border border-[#BF9959]/25 bg-[#123E32]/40"
              >
                <button
                  type="button"
                  onClick={() => setLightboxIndex(idx)}
                  className="block w-full text-left focus-visible:outline-[#BF9959]"
                  aria-label={`View larger photograph: ${item.title}`}
                >
                  <div className="relative overflow-hidden">
                    <img
                      src={item.src}
                      alt={item.alt}
                      width={item.width}
                      height={item.height}
                      loading="lazy"
                      className="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                    />
                    <div className="absolute inset-0 bg-[#082D22]/0 group-hover:bg-[#082D22]/35 transition-colors duration-300 flex items-center justify-center">
                      <span className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex h-11 w-11 items-center justify-center bg-[#FAF6ED]/90 text-[#082D22]">
                        <Expand className="h-4 w-4" />
                      </span>
                    </div>
                  </div>
                  <figcaption className="p-4 flex items-center justify-between gap-3">
                    <span className="font-display text-lg text-[#FAF6ED]">
                      {item.title}
                    </span>
                    <span className="text-[10px] uppercase tracking-[0.2em] text-[#BF9959]">
                      Inspect
                    </span>
                  </figcaption>
                </button>
              </motion.figure>
            ))}
          </div>
        </div>
      </section>

      {/* =================================================================== */}
      {/* SECTION 07 – FAQ PREVIEW                                            */}
      {/* =================================================================== */}
      <section className="relative bg-[#FAF6ED] text-[#122820] py-24 md:py-32">
        <div className="vk-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            <div className="lg:col-span-4">
              <EditorialReveal>
                <p className="eyebrow-gold">Clarity &amp; Guidance</p>
                <h2 className="mt-3 heading-section text-[#123E32]">
                  Frequently Asked Questions
                </h2>
                <GoldHairline leftAligned className="my-6 w-32" />
                <p className="text-sm sm:text-base leading-relaxed text-[#122820]/75">
                  Essential informational answers regarding VK Products, the traditional
                  lehyam format, pack designations, and enquiry pathways.
                </p>
                <div className="mt-8">
                  <MagneticButton to="/faq" variant="outlineForest">
                    <span>View All FAQs</span>
                    <ArrowRight className="h-4 w-4" />
                  </MagneticButton>
                </div>
              </EditorialReveal>
            </div>

            <div className="lg:col-span-8">
              <FaqAccordion items={faqPreview} defaultOpenIndex={0} />
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================== */}
      {/* SECTION 08 – CONTACT CTA                                            */}
      {/* =================================================================== */}
      <ContactCtaSection />

      {/* Modals / Lightbox */}
      <PackDetailModal pack={selectedPack} onClose={() => setSelectedPack(null)} />
      <GalleryLightbox
        items={galleryPreview}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onChangeIndex={setLightboxIndex}
      />
    </>
  );
}
