import React from 'react';
import { SeoHead } from '@/components/common/SeoHead';
import { PageHeroBanner } from '@/components/common/PageHeroBanner';
import { siteConfig } from '@/config/siteConfig';

export default function Terms() {
  return (
    <>
      <SeoHead
        title="Terms of Use"
        description="Read the Terms of Use governing access to the VK Products and NAVJEEVAN informational website."
        canonicalPath="/terms-of-use"
      />

      <PageHeroBanner
        eyebrow="Legal Notice"
        title="Terms of Use"
        subtitle="Governing Conditions for This Informational Showcase"
        description="Please review these general terms governing access to informational product content published by VK Products."
      />

      <section className="bg-[#FAF6ED] text-[#122820] py-16 md:py-24">
        <div className="vk-container max-w-4xl space-y-10 text-sm sm:text-base leading-relaxed text-[#122820]/85">
          <div className="space-y-3">
            <h2 className="font-display text-3xl text-[#123E32]">
              1. Informational Purpose Only
            </h2>
            <p>
              All descriptions, visual compositions, pack designations, and heritage
              articles on this website are published strictly for corporate awareness and
              general product presentation regarding <strong>{siteConfig.brand.name}</strong>{' '}
              and <strong>{siteConfig.brand.featuredProductName}</strong>.
            </p>
          </div>

          <div className="space-y-3">
            <h2 className="font-display text-3xl text-[#123E32]">
              2. No E-Commerce Offer or Pricing
            </h2>
            <p>
              This platform is not an online store. Nothing on this website constitutes a
              commercial price quote, online sale offer, checkout facility, or binding
              supply commitment. Pack sizes (250 g, 750 g, and 1 kg) identify net weight
              formats only.
            </p>
          </div>

          <div className="space-y-3">
            <h2 className="font-display text-3xl text-[#123E32]">
              3. Healthcare &amp; Professional Advice Disclaimer
            </h2>
            <p>{siteConfig.disclaimers.informationalNotice}</p>
          </div>

          <div className="space-y-3">
            <h2 className="font-display text-3xl text-[#123E32]">
              4. Visual Presentation &amp; Brand Marks
            </h2>
            <p>
              The VK Products brand emblem, wordmark, and editorial visuals remain the
              intellectual property of {siteConfig.brand.name}.{' '}
              {siteConfig.disclaimers.visualPresentationNotice}
            </p>
          </div>

          <div className="space-y-3 border-t border-[#123E32]/15 pt-8">
            <h2 className="font-display text-3xl text-[#123E32]">
              5. Updates to These Terms
            </h2>
            <p>
              {siteConfig.brand.name} reserves the right to refine informational product
              documentation, official disclosures, and these Terms of Use as verified
              product updates become available.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
