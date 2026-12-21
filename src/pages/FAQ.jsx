import React, { useState } from 'react';
import { SeoHead } from '@/components/common/SeoHead';
import { PageHeroBanner } from '@/components/common/PageHeroBanner';
import { FaqAccordion } from '@/components/sections/FaqAccordion';
import { DisclaimerNotice } from '@/components/common/DisclaimerNotice';
import { ContactCtaSection } from '@/components/sections/ContactCtaSection';
import { faqCategories, faqItems } from '@/data/faq';

export default function FAQ() {
  const [selectedCategory, setSelectedCategory] = useState('All');

  const visibleFaqs =
    selectedCategory === 'All'
      ? faqItems
      : faqItems.filter((item) => item.category === selectedCategory);

  return (
    <>
      <SeoHead
        title="Frequently Asked Questions"
        description="Read factual informational answers regarding VK Products, NAVJEEVAN Traditional Ayurvedic Herbal Lehyam, pack sizes, and general corporate enquiries."
        canonicalPath="/faq"
      />

      <PageHeroBanner
        eyebrow="Informational Guide"
        title="Frequently Asked Questions"
        subtitle="Clear Answers Regarding VK Products & NAVJEEVAN"
        description="Review straightforward, non-commercial answers covering product format, net weight pack designations, documentation status, and enquiry channels."
        backgroundImage="/images/backgrounds/emerald-botanical-bg.webp"
      />

      <section className="bg-[#FAF6ED] text-[#122820] py-16 md:py-24">
        <div className="vk-container max-w-5xl">
          {/* Category Filter Pills */}
          <div
            role="tablist"
            aria-label="FAQ topic categories"
            className="flex flex-wrap gap-2.5 mb-10"
          >
            {faqCategories.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-4 py-2 text-xs font-semibold uppercase tracking-[0.16em] border transition-colors min-h-[42px] ${
                    active
                      ? 'bg-[#123E32] text-[#FAF6ED] border-[#123E32]'
                      : 'bg-[#F3ECDC] text-[#123E32]/75 border-[#123E32]/15 hover:border-[#BF9959]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          <FaqAccordion items={visibleFaqs} defaultOpenIndex={0} />

          <div className="mt-14">
            <DisclaimerNotice />
          </div>
        </div>
      </section>

      <ContactCtaSection
        heading="Still Have a Product Question?"
        description="Our team is available to address general product information enquiries through our Contact Us page."
      />
    </>
  );
}
