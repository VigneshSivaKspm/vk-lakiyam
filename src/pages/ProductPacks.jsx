import React, { useState } from 'react';
import { ArrowRight, Info, Maximize2 } from 'lucide-react';
import { SeoHead } from '@/components/common/SeoHead';
import { PageHeroBanner } from '@/components/common/PageHeroBanner';
import {
  BotanicalAtmosphere,
  EditorialReveal,
  GoldHairline,
  MaskedImageReveal,
} from '@/components/animations/MotionPrimitives';
import { MagneticButton } from '@/components/common/MagneticButton';
import { DisclaimerNotice } from '@/components/common/DisclaimerNotice';
import { PackDetailModal } from '@/components/products/PackDetailModal';
import { ContactCtaSection } from '@/components/sections/ContactCtaSection';
import { featuredProduct } from '@/data/products';

const packThemes = {
  ivory: {
    section: 'bg-[#FAF6ED] text-[#122820]',
    eyebrow: 'text-[#BF9959]',
    heading: 'text-[#123E32]',
    subtext: 'text-[#122820]/80',
    cardBorder: 'border-[#BF9959]/45',
    frameBg: 'bg-[#F3ECDC]',
    specBorder: 'border-[#123E32]/15',
    specLabel: 'text-[#122820]/65',
    specValue: 'text-[#123E32]',
    btnVariant: 'forest',
    secondaryBtn:
      'border-[#123E32]/35 text-[#123E32] hover:bg-[#123E32] hover:text-[#FAF6ED]',
  },
  emerald: {
    section: 'bg-[#082D22] text-[#FAF6ED]',
    eyebrow: 'text-[#D8BA82]',
    heading: 'text-[#FAF6ED]',
    subtext: 'text-[#FAF6ED]/80',
    cardBorder: 'border-[#BF9959]/45',
    frameBg: 'bg-[#123E32]',
    specBorder: 'border-[#BF9959]/25',
    specLabel: 'text-[#FAF6ED]/65',
    specValue: 'text-[#D8BA82]',
    btnVariant: 'gold',
    secondaryBtn:
      'border-[#BF9959]/50 text-[#FAF6ED] hover:bg-[#BF9959] hover:text-[#082D22]',
  },
  earth: {
    section: 'bg-[#493021] text-[#FAF6ED]',
    eyebrow: 'text-[#D8BA82]',
    heading: 'text-[#FAF6ED]',
    subtext: 'text-[#FAF6ED]/85',
    cardBorder: 'border-[#BF9959]/45',
    frameBg: 'bg-[#3B2518]',
    specBorder: 'border-[#BF9959]/25',
    specLabel: 'text-[#FAF6ED]/70',
    specValue: 'text-[#D8BA82]',
    btnVariant: 'ivory',
    secondaryBtn:
      'border-[#BF9959]/55 text-[#FAF6ED] hover:bg-[#FAF6ED] hover:text-[#493021]',
  },
};

export default function ProductPacks() {
  const [modalPack, setModalPack] = useState(null);

  return (
    <>
      <SeoHead
        title="NAVJEEVAN Product Packs — 250 g, 750 g & 1 kg"
        description="Compare the factual pack formats available for NAVJEEVAN Traditional Ayurvedic Herbal Lehyam by VK Products: 250 g Starter Pack, 750 g Standard Pack, and 1 kg Extended Pack."
        canonicalPath="/product-packs"
        includeProductSchema
      />

      <PageHeroBanner
        eyebrow="Informational Pack Guide"
        title="NAVJEEVAN Product Packs"
        subtitle="Three Distinct Net Weight Presentations"
        description="Review factual pack specifications across our 250 g Starter Pack, 750 g Standard Pack, and 1 kg Extended Pack presentations. Net weight choices denote quantity format only."
        backgroundImage="/images/backgrounds/emerald-botanical-bg.webp"
      />

      {/* Quick Anchor Strip */}
      <nav
        aria-label="Jump to product pack section"
        className="bg-[#123E32] border-y border-[#BF9959]/25 py-4"
      >
        <div className="vk-container flex flex-wrap items-center justify-center gap-4 sm:gap-8 text-xs uppercase tracking-[0.2em]">
          {featuredProduct.packs.map((pack) => (
            <a
              key={pack.id}
              href={`#${pack.id}`}
              className="text-[#FAF6ED]/80 hover:text-[#D8BA82] transition-colors py-1.5"
            >
              {pack.weight} — {pack.name}
            </a>
          ))}
        </div>
      </nav>

      {/* Three Differentiated Full-Section Compositions */}
      {featuredProduct.packs.map((pack, idx) => {
        const theme = packThemes[pack.theme] || packThemes.ivory;
        const imageFirst = idx % 2 === 1;

        return (
          <section
            key={pack.id}
            id={pack.id}
            className={`relative overflow-hidden py-20 md:py-28 scroll-mt-24 ${theme.section}`}
          >
            {pack.theme !== 'ivory' && <BotanicalAtmosphere density="subtle" />}

            <div className="vk-container relative z-10">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
                {/* Visual Composition */}
                <div
                  className={`lg:col-span-6 ${
                    imageFirst ? 'lg:order-1' : 'lg:order-2'
                  }`}
                >
                  <MaskedImageReveal>
                    <div
                      className={`relative border p-3 sm:p-4 ${theme.cardBorder} ${theme.frameBg}`}
                    >
                      <div className="aspect-[4/5] overflow-hidden">
                        <img
                          src={pack.image}
                          alt={pack.imageAlt}
                          width={pack.imageWidth || 864}
                          height={pack.imageHeight || 1152}
                          loading="lazy"
                          className="h-full w-full object-cover transition-transform duration-700 hover:scale-[1.03]"
                        />
                      </div>

                      <div className="mt-4 flex items-center justify-between px-1">
                        <span className="text-[11px] uppercase tracking-[0.2em] opacity-75">
                          {pack.palette.label}
                        </span>
                        <button
                          type="button"
                          onClick={() => setModalPack(pack)}
                          className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.2em] text-[#BF9959] hover:opacity-80 transition-opacity py-1"
                        >
                          <Maximize2 className="h-3.5 w-3.5" />
                          <span>Spec Modal</span>
                        </button>
                      </div>
                    </div>
                  </MaskedImageReveal>
                </div>

                {/* Factual Content */}
                <div
                  className={`lg:col-span-6 space-y-6 ${
                    imageFirst ? 'lg:order-2' : 'lg:order-1'
                  }`}
                >
                  <EditorialReveal>
                    <p className={`text-xs font-semibold uppercase tracking-[0.24em] ${theme.eyebrow}`}>
                      Pack Format <span className="font-numeric">0{idx + 1}</span> • Net Weight{' '}
                      <span className="font-numeric lowercase">{pack.weight}</span>
                    </p>
                    <h2 className={`mt-3 heading-section ${theme.heading}`}>
                      {pack.name}
                    </h2>
                    <GoldHairline leftAligned className="my-6 w-36" />
                    <p className={`text-base sm:text-lg leading-relaxed ${theme.subtext}`}>
                      {pack.factualSummary}
                    </p>

                    {/* Specification Grid */}
                    <dl
                      className={`mt-6 divide-y border-y ${theme.specBorder} text-sm`}
                    >
                      {pack.specifications.map((spec) => (
                        <div
                          key={spec.label}
                          className={`flex items-center justify-between py-3 ${theme.specBorder}`}
                        >
                          <dt className={theme.specLabel}>{spec.label}</dt>
                          <dd className={`font-medium ${theme.specValue}`}>
                            {spec.value}
                          </dd>
                        </div>
                      ))}
                    </dl>

                    <div className="mt-6 flex items-start gap-2.5 text-xs leading-relaxed opacity-80">
                      <Info className="h-4 w-4 shrink-0 mt-0.5 text-[#BF9959]" />
                      <span>{pack.notes[0]}</span>
                    </div>

                    <div className="mt-8 flex flex-wrap items-center gap-4">
                      <MagneticButton
                        to={`/contact?pack=${encodeURIComponent(`${pack.name} (${pack.weight})`)}`}
                        variant={theme.btnVariant}
                      >
                        <span>Enquire About {pack.weight}</span>
                        <ArrowRight className="h-4 w-4" />
                      </MagneticButton>

                      <button
                        type="button"
                        onClick={() => setModalPack(pack)}
                        className={`px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.2em] border transition-colors ${theme.secondaryBtn}`}
                      >
                        View Full Details
                      </button>
                    </div>
                  </EditorialReveal>
                </div>
              </div>
            </div>
          </section>
        );
      })}

      {/* Factual Comparison Notice */}
      <section className="bg-[#F3ECDC] text-[#122820] py-16">
        <div className="vk-container max-w-4xl">
          <DisclaimerNotice />
        </div>
      </section>

      <ContactCtaSection />

      <PackDetailModal pack={modalPack} onClose={() => setModalPack(null)} />
    </>
  );
}
