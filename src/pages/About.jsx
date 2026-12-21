import React from 'react';
import { ArrowRight, Compass, Eye, Leaf, ShieldCheck } from 'lucide-react';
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
import { featuredProduct } from '@/data/products';
import { siteConfig } from '@/config/siteConfig';

const brandValues = [
  {
    icon: Leaf,
    title: 'Respect for Heritage',
    description:
      'Inspiration drawn thoughtfully from classical Indian herbal lehyam traditions and natural botanical craft.',
  },
  {
    icon: ShieldCheck,
    title: 'Transparent Communication',
    description:
      'Product details are shared clearly and factually without exaggerated promises, fabricated claims, or unverified assertions.',
  },
  {
    icon: Eye,
    title: 'Dignified Presentation',
    description:
      'Every touchpoint reflects quiet botanical refinement, balanced proportions, and respect for the informed reader.',
  },
  {
    icon: Compass,
    title: 'Enduring Focus',
    description:
      'Dedicated to cultivating a clear, informative presence for VK Products and its featured formulation, NAVJEEVAN.',
  },
];

export default function About() {
  return (
    <>
      <SeoHead
        title="About VK Products"
        description="Learn about VK Products, our brand philosophy rooted in traditional Indian herbal heritage, and our commitment to transparent product presentation."
        canonicalPath="/about"
        includeOrganizationSchema
      />

      <PageHeroBanner
        eyebrow="Corporate Identity"
        title="About VK Products"
        subtitle={siteConfig.brand.tagline}
        description="VK Products is a herbal wellness brand established to present traditional Ayurvedic-inspired preparations with elegance, integrity, and factual clarity."
        backgroundImage="/images/gallery/heritage-vessels.webp"
      />

      {/* Brand Philosophy Split */}
      <section className="bg-[#FAF6ED] text-[#122820] py-20 md:py-28">
        <div className="vk-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            <div className="lg:col-span-6">
              <MaskedImageReveal>
                <div className="border border-[#BF9959]/35 p-3 bg-[#F3ECDC]">
                  <div className="aspect-[4/5] overflow-hidden">
                    <img
                      src="/images/gallery/brand-intro-botanical.webp"
                      alt="Traditional stone mortar and sunlit tropical botanical leaves on travertine surface"
                      width={864}
                      height={1152}
                      loading="lazy"
                      className="h-full w-full object-cover"
                    />
                  </div>
                </div>
              </MaskedImageReveal>
            </div>

            <div className="lg:col-span-6 space-y-6">
              <EditorialReveal>
                <p className="eyebrow-gold">Our Philosophy</p>
                <h2 className="mt-3 heading-section text-[#123E32]">
                  Measured Stewardship of Traditional Form
                </h2>
                <GoldHairline leftAligned className="my-6 w-36" />

                <div className="space-y-4 text-base leading-relaxed text-[#122820]/80">
                  <p>
                    India&apos;s traditional herbal heritage holds deep cultural regard for
                    preparations crafted with patience and respect for classical format.
                    <strong className="font-semibold text-[#123E32]"> VK Products</strong>{' '}
                    draws inspiration from this quiet discipline.
                  </p>
                  <p>
                    Rather than relying on commercial urgency or unsubstantiated language,
                    our philosophy centers on informative product presentation — enabling
                    readers and prospective partners to understand what a preparation is,
                    the formats in which it is offered, and how to connect with our team
                    for verified details.
                  </p>
                  <p>
                    As the parent brand, VK Products anchors all visual, editorial, and
                    product standards across its portfolio, beginning with its featured
                    preparation, <span className="font-semibold text-[#123E32]">NAVJEEVAN</span>.
                  </p>
                </div>
              </EditorialReveal>
            </div>
          </div>
        </div>
      </section>

      {/* Vision & Values */}
      <section className="bg-[#123E32] text-[#FAF6ED] py-20 md:py-28">
        <div className="vk-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-5">
              <EditorialReveal>
                <p className="eyebrow-gold">Vision &amp; Principles</p>
                <h2 className="mt-3 heading-section text-[#FAF6ED]">
                  Guided by Restraint &amp; Clarity
                </h2>
                <GoldHairline leftAligned className="my-6 w-36" />
                <p className="text-base leading-relaxed text-[#FAF6ED]/80">
                  Our vision is to build enduring recognition for VK Products as a
                  thoughtful guardian of traditional herbal presentations — communicating
                  only verified facts and supporting every enquiry with respectful
                  corporate professionalism.
                </p>
              </EditorialReveal>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
              {brandValues.map((value, idx) => {
                const Icon = value.icon;
                return (
                  <EditorialReveal
                    key={value.title}
                    delay={idx * 0.08}
                    className="border border-[#BF9959]/30 bg-[#082D22]/65 p-7"
                  >
                    <Icon className="h-6 w-6 text-[#BF9959]" aria-hidden="true" />
                    <h3 className="mt-4 font-display text-2xl text-[#FAF6ED]">
                      {value.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#FAF6ED]/75">
                      {value.description}
                    </p>
                  </EditorialReveal>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Featured Navjeevan Introduction */}
      <section className="bg-[#F3ECDC] text-[#122820] py-20 md:py-28">
        <div className="vk-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 space-y-6">
              <EditorialReveal>
                <p className="eyebrow-gold">Featured Offering</p>
                <h2 className="mt-3 heading-section text-[#123E32]">
                  Introducing NAVJEEVAN
                </h2>
                <p className="mt-2 font-display italic text-2xl text-[#493021]">
                  {featuredProduct.category}
                </p>
                <GoldHairline leftAligned className="my-6 w-36" />
                <p className="text-base leading-relaxed text-[#122820]/80">
                  {featuredProduct.editorialIntro}
                </p>
                <p className="text-base leading-relaxed text-[#122820]/80">
                  Presented across three net weights — 250 g Starter Pack, 750 g Standard
                  Pack, and 1 kg Extended Pack — NAVJEEVAN exemplifies VK Products&apos;
                  focus on traditional form and responsible documentation.
                </p>

                <div className="pt-2">
                  <DisclaimerNotice compact />
                </div>

                <div className="pt-4 flex flex-wrap gap-4">
                  <MagneticButton to="/navjeevan" variant="forest">
                    <span>Explore Navjeevan</span>
                    <ArrowRight className="h-4 w-4" />
                  </MagneticButton>
                  <MagneticButton to="/product-packs" variant="outlineForest">
                    <span>View Pack Formats</span>
                  </MagneticButton>
                </div>
              </EditorialReveal>
            </div>

            <div className="lg:col-span-6">
              <MaskedImageReveal>
                <div className="border border-[#BF9959]/40 p-3 bg-[#FAF6ED]">
                  <div className="aspect-[4/5] overflow-hidden">
                    <img
                      src={featuredProduct.closeupImage}
                      alt="NAVJEEVAN traditional herbal lehyam held on antique brass spoon over terracotta bowl"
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

      <ContactCtaSection />
    </>
  );
}
