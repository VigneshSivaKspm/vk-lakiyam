import React from 'react';
import { ArrowRight } from 'lucide-react';
import { SeoHead } from '@/components/common/SeoHead';
import { PageHeroBanner } from '@/components/common/PageHeroBanner';
import {
  EditorialReveal,
  GoldHairline,
  MaskedImageReveal,
} from '@/components/animations/MotionPrimitives';
import { MagneticButton } from '@/components/common/MagneticButton';
import { DisclaimerNotice } from '@/components/common/DisclaimerNotice';
import { ContactCtaSection } from '@/components/sections/ContactCtaSection';

export default function HerbalHeritage() {
  return (
    <>
      <SeoHead
        title="Herbal Heritage — Understanding Traditional Lehyam"
        description="An educational exploration of traditional Indian herbal lehyam preparations, classic brass and terracotta vessels, and Ayurvedic botanical heritage."
        canonicalPath="/herbal-heritage"
      />

      <PageHeroBanner
        eyebrow="Educational Monograph"
        title="Herbal Heritage"
        subtitle="Understanding Traditional Lehyam Preparations"
        description="An informative look at the cultural background, tactile vessels, and timeless botanical ethos behind classical Indian herbal lehyam traditions."
        backgroundImage="/images/gallery/gallery-botanical-shadows.webp"
      />

      {/* Meaning of Lehyam */}
      <section className="bg-[#FAF6ED] text-[#122820] py-20 md:py-28">
        <div className="vk-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            <div className="lg:col-span-6 space-y-6">
              <EditorialReveal>
                <p className="eyebrow-gold">Classical Format</p>
                <h2 className="mt-3 heading-section text-[#123E32]">
                  What Is a Traditional Lehyam?
                </h2>
                <GoldHairline leftAligned className="my-6 w-36" />

                <div className="space-y-4 text-base leading-relaxed text-[#122820]/80">
                  <p>
                    In classical Indian botanical traditions, the word{' '}
                    <strong className="font-semibold text-[#123E32]">lehyam</strong>{' '}
                    (also referred to as <em>avaleha</em> in Sanskrit texts) denotes a
                    semi-solid herbal preparation designed to be taken cleanly by spoon.
                  </p>
                  <p>
                    Historically cherished across South Asian households and heritage
                    traditions, the lehyam format bridges culinary craftsmanship and
                    botanical study — combining carefully handled herbal materials into
                    a cohesive, rich paste that preserves aroma and texture.
                  </p>
                  <p>
                    Unlike liquid decoctions or loose powders, a well-crafted lehyam is
                    recognized by its deep natural hue, smooth sheen, and dense yet pliable
                    body.
                  </p>
                </div>
              </EditorialReveal>
            </div>

            <div className="lg:col-span-6">
              <MaskedImageReveal>
                <div className="border border-[#BF9959]/40 p-3 bg-[#F3ECDC]">
                  <div className="aspect-[4/5] overflow-hidden">
                    <img
                      src="/images/gallery/gallery-mortar-craft.webp"
                      alt="Carved stone mortar and pestle beside a hammered brass bowl of traditional herbal lehyam"
                      width={864}
                      height={1152}
                      loading="lazy"
                      className="h-full w-full object-cover"
                    />
                  </div>
                </div>
              </MaskedImageReveal>
            </div>
          </div>
        </div>
      </section>

      {/* Traditional Utensils & Materials */}
      <section className="bg-[#123E32] text-[#FAF6ED] py-20 md:py-28">
        <div className="vk-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7">
              <MaskedImageReveal>
                <div className="border border-[#BF9959]/35 p-3 bg-[#082D22]">
                  <div className="aspect-[16/9] overflow-hidden">
                    <img
                      src="/images/gallery/heritage-vessels.webp"
                      alt="Traditional brass uruli and terracotta vessels on aged carved wood in natural sunlight"
                      width={1344}
                      height={756}
                      loading="lazy"
                      className="h-full w-full object-cover"
                    />
                  </div>
                </div>
              </MaskedImageReveal>
            </div>

            <div className="lg:col-span-5 space-y-6">
              <EditorialReveal>
                <p className="eyebrow-gold">Craft &amp; Atmosphere</p>
                <h2 className="mt-3 heading-section text-[#FAF6ED]">
                  Brass, Clay &amp; Natural Light
                </h2>
                <GoldHairline leftAligned className="my-6 w-36" />
                <p className="text-base leading-relaxed text-[#FAF6ED]/80">
                  Across traditional preparation spaces, materials were chosen for warmth,
                  stability, and reverence — heavy granite mortars, wide hammered brass
                  urulis, matte terracotta vessels, and seasoned teakwood worktables lit
                  by gentle morning sun.
                </p>
                <p className="text-base leading-relaxed text-[#FAF6ED]/80">
                  Our visual curation celebrates these timeless Indian craft traditions
                  as cultural inspiration for VK Products and NAVJEEVAN.
                </p>
              </EditorialReveal>
            </div>
          </div>
        </div>
      </section>

      {/* Visual Accuracy & Responsible Botanical Note */}
      <section className="bg-[#F3ECDC] text-[#122820] py-20 md:py-24">
        <div className="vk-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6">
              <MaskedImageReveal>
                <div className="border border-[#BF9959]/40 p-3 bg-[#FAF6ED]">
                  <div className="aspect-[4/3] overflow-hidden">
                    <img
                      src="/images/gallery/gallery-botanical-shadows.webp"
                      alt="Soft morning leaf shadows falling across a lime-plaster wall and small brass tasting spoon"
                      width={1152}
                      height={864}
                      loading="lazy"
                      className="h-full w-full object-cover"
                    />
                  </div>
                </div>
              </MaskedImageReveal>
            </div>

            <div className="lg:col-span-6 space-y-6">
              <EditorialReveal>
                <p className="eyebrow-gold">Accuracy &amp; Clarity</p>
                <h2 className="mt-3 heading-sub text-[#123E32]">
                  Distinguishing Heritage Imagery from Confirmed Ingredients
                </h2>
                <GoldHairline leftAligned className="my-5 w-32" />
                <p className="text-sm sm:text-base leading-relaxed text-[#122820]/80">
                  Botanical foliage, spices, and natural textures shown across our
                  photographic compositions serve solely as atmospheric visual tributes
                  to Indian herbal traditions. Presence of any decorative leaf or herb in
                  editorial photography does not indicate an official ingredient of
                  NAVJEEVAN.
                </p>
                <p className="text-sm sm:text-base leading-relaxed text-[#122820]/80">
                  Confirmed ingredient disclosures are published exclusively once verified
                  by VK Products on official product documentation.
                </p>

                <DisclaimerNotice />

                <div className="pt-2 flex flex-wrap gap-4">
                  <MagneticButton to="/navjeevan" variant="forest">
                    <span>View NAVJEEVAN Showcase</span>
                    <ArrowRight className="h-4 w-4" />
                  </MagneticButton>
                  <MagneticButton to="/gallery" variant="outlineForest">
                    <span>Visit Gallery</span>
                  </MagneticButton>
                </div>
              </EditorialReveal>
            </div>
          </div>
        </div>
      </section>

      <ContactCtaSection />
    </>
  );
}
