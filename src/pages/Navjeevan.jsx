import React, { useState } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Keyboard, A11y } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import { ArrowRight, Info, ChevronLeft, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { SeoHead } from '@/components/common/SeoHead';
import {
  BotanicalAtmosphere,
  EditorialReveal,
  GoldHairline,
} from '@/components/animations/MotionPrimitives';
import { MagneticButton } from '@/components/common/MagneticButton';
import { DisclaimerNotice } from '@/components/common/DisclaimerNotice';
import { FaqAccordion } from '@/components/sections/FaqAccordion';
import { ContactCtaSection } from '@/components/sections/ContactCtaSection';
import { featuredProduct } from '@/data/products';

const gallerySlides = [
  {
    src: '/images/products/hero-navjeevan.webp',
    width: 1344,
    height: 756,
    alt: 'NAVJEEVAN traditional Ayurvedic herbal lehyam in a handcrafted hammered brass katori bowl',
    caption: 'Traditional hammered brass bowl presentation',
  },
  {
    src: '/images/products/lehyam-closeup.webp',
    width: 864,
    height: 1152,
    alt: 'Macro study of rich glossy dark-brown herbal lehyam texture on antique brass spoon',
    caption: 'Close-up study of semi-solid herbal lehyam consistency',
  },
  {
    src: '/images/gallery/gallery-mortar-craft.webp',
    width: 864,
    height: 1152,
    alt: 'Granite mortar, pestle, and hammered brass bowl of herbal lehyam arranged on dark forest stone',
    caption: 'Artisanal vessels and traditional presentation environment',
  },
  {
    src: '/images/products/pack-250g-starter.webp',
    width: 864,
    height: 1152,
    alt: 'Illustrative presentation of the 250 g Starter Pack format',
    caption: '250 g Starter Pack — Illustrative visual composition',
  },
  {
    src: '/images/products/pack-750g-standard.webp',
    width: 864,
    height: 1152,
    alt: 'Illustrative presentation of the 750 g Standard Pack format',
    caption: '750 g Standard Pack — Illustrative visual composition',
  },
  {
    src: '/images/products/pack-1kg-extended.webp',
    width: 864,
    height: 1152,
    alt: 'Illustrative presentation of the 1 kg Extended Pack format',
    caption: '1 kg Extended Pack — Illustrative visual composition',
  },
];

export default function Navjeevan() {
  const [selectedPackId, setSelectedPackId] = useState(featuredProduct.packs[0].id);
  const activePack =
    featuredProduct.packs.find((p) => p.id === selectedPackId) ||
    featuredProduct.packs[0];

  const productAccordions = [
    {
      id: 'format-texture',
      category: 'Product Characteristics',
      question: 'Traditional Format, Texture & Appearance',
      answer:
        'NAVJEEVAN is presented in the classical Indian lehyam format — a dense, smooth, dark-amber semi-solid botanical preserve prepared to maintain a cohesive consistency.',
    },
    {
      id: 'ingredients-disclosure',
      category: 'Confirmed Ingredients',
      question: 'Ingredient Information Status',
      answer: featuredProduct.confirmedDisclosures.ingredientsSummary,
    },
    {
      id: 'storage-usage',
      category: 'Handling & Guidance',
      question: 'Storage & Usage Information',
      answer: `${featuredProduct.confirmedDisclosures.storageSummary} ${featuredProduct.confirmedDisclosures.usageSummary}`,
    },
    {
      id: 'label-info',
      category: 'Product Documentation',
      question: 'Official Product Label Information',
      answer: featuredProduct.confirmedDisclosures.labelSummary,
    },
  ];

  return (
    <>
      <SeoHead
        title="NAVJEEVAN — Traditional Ayurvedic Herbal Lehyam"
        description="Explore NAVJEEVAN by VK Products: traditional Ayurvedic herbal lehyam showcase, texture study, and factual informational pack sizes (250 g, 750 g, 1 kg)."
        canonicalPath="/navjeevan"
        includeProductSchema
      />

      {/* Full-Width Product Hero */}
      <section className="relative overflow-hidden bg-[#082D22] text-[#FAF6ED] pt-32 pb-20 md:pt-40 md:pb-24">
        <div aria-hidden="true" className="absolute inset-0">
          <img
            src={featuredProduct.heroImage}
            alt=""
            className="h-full w-full object-cover opacity-35"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(180deg, rgba(8,45,34,0.82) 0%, rgba(8,45,34,0.96) 100%)',
            }}
          />
        </div>
        <BotanicalAtmosphere density="subtle" />

        <div className="vk-container relative z-10">
          <p className="eyebrow-gold">VK Products — Featured Product Showcase</p>
          <h1 className="mt-3 heading-hero text-[#FAF6ED]">NAVJEEVAN</h1>
          <p className="mt-3 font-display italic text-2xl sm:text-3xl text-[#D8BA82]">
            {featuredProduct.category}
          </p>
          <GoldHairline leftAligned className="my-7 w-44" />
          <p className="max-w-2xl text-base sm:text-lg leading-relaxed text-[#FAF6ED]/85">
            {featuredProduct.editorialIntro}
          </p>
        </div>
      </section>

      {/* Interactive Product Gallery + Informational Pack Selector */}
      <section className="bg-[#FAF6ED] text-[#122820] py-20 md:py-28">
        <div className="vk-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
            {/* Swiper Product Gallery */}
            <div className="lg:col-span-6">
              <div className="relative border border-[#BF9959]/40 bg-[#082D22] p-2.5 sm:p-3">
                <Swiper
                  modules={[Navigation, Pagination, Keyboard, A11y]}
                  spaceBetween={16}
                  slidesPerView={1}
                  keyboard={{ enabled: true }}
                  pagination={{ clickable: true }}
                  navigation={{
                    prevEl: '.navjeevan-swiper-prev',
                    nextEl: '.navjeevan-swiper-next',
                  }}
                  className="vk-swiper"
                >
                  {gallerySlides.map((slide) => (
                    <SwiperSlide key={slide.src}>
                      <div className="aspect-[4/5] sm:aspect-[5/5] overflow-hidden bg-[#082D22]">
                        <img
                          src={slide.src}
                          alt={slide.alt}
                          width={slide.width}
                          height={slide.height}
                          className="h-full w-full object-cover"
                        />
                      </div>
                      <p className="py-3 px-2 text-xs tracking-wide text-[#FAF6ED]/80 text-center bg-[#082D22]">
                        {slide.caption}
                      </p>
                    </SwiperSlide>
                  ))}
                </Swiper>

                {/* Accessible Custom Slider Arrows */}
                <button
                  type="button"
                  aria-label="Previous product photograph"
                  className="navjeevan-swiper-prev absolute left-5 top-1/2 -translate-y-1/2 z-10 flex h-11 w-11 items-center justify-center bg-[#082D22]/80 border border-[#BF9959]/45 text-[#FAF6ED] hover:bg-[#BF9959] hover:text-[#082D22] transition-colors"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  aria-label="Next product photograph"
                  className="navjeevan-swiper-next absolute right-5 top-1/2 -translate-y-1/2 z-10 flex h-11 w-11 items-center justify-center bg-[#082D22]/80 border border-[#BF9959]/45 text-[#FAF6ED] hover:bg-[#BF9959] hover:text-[#082D22] transition-colors"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </div>
              <p className="mt-3 text-xs text-[#122820]/65">
                Note: Photographs above illustrate the herbal lehyam format and visual
                pack presentations; they do not represent confirmed retail packaging labels.
              </p>
            </div>

            {/* Informational Pack Selector & Specs */}
            <div className="lg:col-span-6 space-y-8">
              <EditorialReveal>
                <p className="eyebrow-gold">Informational Pack Selector</p>
                <h2 className="mt-2 heading-sub text-[#123E32]">
                  Select a Net Weight Format to View Details
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#122820]/75">
                  This selector displays factual product information for each available
                  pack format. No online ordering or pricing is conducted on this website.
                </p>

                {/* Interactive Pack Buttons */}
                <div
                  role="tablist"
                  aria-label="Select NAVJEEVAN pack format"
                  className="mt-6 grid grid-cols-3 gap-3"
                >
                  {featuredProduct.packs.map((pack) => {
                    const isSelected = pack.id === activePack.id;
                    return (
                      <button
                        key={pack.id}
                        type="button"
                        role="tab"
                        aria-selected={isSelected}
                        onClick={() => setSelectedPackId(pack.id)}
                        className={`flex flex-col items-start p-4 border text-left transition-all duration-300 min-h-[76px] ${
                          isSelected
                            ? 'bg-[#123E32] text-[#FAF6ED] border-[#BF9959]'
                            : 'bg-[#F3ECDC]/70 text-[#123E32] border-[#123E32]/20 hover:border-[#BF9959]'
                        }`}
                      >
                        <span
                          className={`text-[10px] uppercase tracking-[0.2em] ${
                            isSelected ? 'text-[#D8BA82]' : 'text-[#BF9959]'
                          }`}
                        >
                          {pack.weight}
                        </span>
                        <span className="mt-1 font-display text-lg sm:text-xl leading-tight">
                          {pack.name}
                        </span>
                      </button>
                    );
                  })}
                </div>

                {/* Selected Pack Information Panel */}
                <div
                  role="tabpanel"
                  aria-label={`${activePack.name} specifications`}
                  className="mt-6 border border-[#BF9959]/40 bg-[#F3ECDC]/65 p-6 sm:p-8 space-y-6"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#123E32]/15 pb-5">
                    <div>
                      <p className="text-[11px] uppercase tracking-[0.2em] text-[#BF9959] font-semibold">
                        {activePack.palette.label}
                      </p>
                      <h3 className="mt-1 font-display text-3xl text-[#123E32]">
                        {activePack.name} — <span className="font-numeric">{activePack.weight}</span>
                      </h3>
                    </div>
                    <img
                      src={activePack.image}
                      alt={activePack.imageAlt}
                      width={activePack.imageWidth || 864}
                      height={activePack.imageHeight || 1152}
                      className="h-20 w-20 object-cover border border-[#BF9959]/40 shrink-0"
                    />
                  </div>

                  <p className="text-sm sm:text-base leading-relaxed text-[#122820]/80">
                    {activePack.factualSummary}
                  </p>

                  <dl className="divide-y divide-[#123E32]/15 border-y border-[#123E32]/15 text-sm">
                    {activePack.specifications.map((spec) => (
                      <div
                        key={spec.label}
                        className="flex items-center justify-between py-2.5"
                      >
                        <dt className="text-[#122820]/65">{spec.label}</dt>
                        <dd className="font-medium text-[#123E32]">{spec.value}</dd>
                      </div>
                    ))}
                  </dl>

                  <div className="flex items-start gap-2.5 text-xs leading-relaxed text-[#122820]/75">
                    <Info className="h-4 w-4 text-[#BF9959] shrink-0 mt-0.5" />
                    <span>{activePack.notes[0]}</span>
                  </div>
                </div>

                {/* Enquiry CTA */}
                <div className="mt-8 flex flex-wrap items-center gap-4">
                  <MagneticButton
                    to={`/contact?pack=${encodeURIComponent(`${activePack.name} (${activePack.weight})`)}`}
                    variant="forest"
                  >
                    <span>Enquire About {activePack.weight} Pack</span>
                    <ArrowRight className="h-4 w-4" />
                  </MagneticButton>
                  <Link
                    to="/product-packs"
                    className="text-xs font-semibold uppercase tracking-[0.2em] text-[#123E32] hover:text-[#BF9959] transition-colors py-2"
                  >
                    Side-by-Side Pack Guide →
                  </Link>
                </div>
              </EditorialReveal>
            </div>
          </div>
        </div>
      </section>

      {/* Format Highlights Grid */}
      <section className="bg-[#123E32] text-[#FAF6ED] py-20 md:py-24">
        <div className="vk-container">
          <EditorialReveal className="max-w-2xl mb-12">
            <p className="eyebrow-gold">Product Identity</p>
            <h2 className="mt-3 heading-section text-[#FAF6ED]">
              Texture, Presentation &amp; Overview
            </h2>
          </EditorialReveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredProduct.formatHighlights.map((item, idx) => (
              <EditorialReveal
                key={item.title}
                delay={idx * 0.08}
                className="border border-[#BF9959]/30 bg-[#082D22]/60 p-7"
              >
                <span className="font-numeric text-xs uppercase tracking-[0.22em] text-[#BF9959]">
                  0{idx + 1}
                </span>
                <h3 className="mt-3 font-display text-2xl text-[#D8BA82]">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#FAF6ED]/75">
                  {item.detail}
                </p>
              </EditorialReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Product Information Accordion */}
      <section className="bg-[#FAF6ED] text-[#122820] py-20 md:py-28">
        <div className="vk-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            <div className="lg:col-span-4 space-y-5">
              <EditorialReveal>
                <p className="eyebrow-gold">Verified Disclosures</p>
                <h2 className="mt-3 heading-section text-[#123E32]">
                  Product Information &amp; Documentation
                </h2>
                <GoldHairline leftAligned className="my-6 w-32" />
                <p className="text-sm leading-relaxed text-[#122820]/75">
                  Detailed botanical composition, storage instructions, and label
                  specifications appear strictly once formally confirmed by VK Products.
                </p>
                <DisclaimerNotice className="mt-4" />
              </EditorialReveal>
            </div>

            <div className="lg:col-span-8">
              <FaqAccordion items={productAccordions} defaultOpenIndex={0} />
            </div>
          </div>
        </div>
      </section>

      <ContactCtaSection
        heading="Request Official Product Documentation"
        description="Reach VK Products for formal specification queries regarding NAVJEEVAN and its 250 g, 750 g, or 1 kg pack options."
      />
    </>
  );
}
