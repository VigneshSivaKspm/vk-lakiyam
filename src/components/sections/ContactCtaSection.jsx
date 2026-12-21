import React from 'react';
import { ArrowRight } from 'lucide-react';
import {
  BotanicalAtmosphere,
  EditorialReveal,
  GoldHairline,
} from '@/components/animations/MotionPrimitives';
import { MagneticButton } from '@/components/common/MagneticButton';

export function ContactCtaSection({
  heading = 'Discover More About Navjeevan',
  description = 'Connect with VK Products for product information and general enquiries.',
}) {
  return (
    <section className="relative overflow-hidden bg-[#082D22] text-[#FAF6ED] py-24 md:py-32 border-t border-[#BF9959]/25">
      <div aria-hidden="true" className="absolute inset-0">
        <img
          src="/images/backgrounds/emerald-botanical-bg.webp"
          alt=""
          width={1344}
          height={756}
          loading="lazy"
          className="h-full w-full object-cover opacity-35"
        />
        <div className="absolute inset-0 bg-[#082D22]/75" />
      </div>

      <BotanicalAtmosphere density="subtle" />

      <div className="vk-container relative z-10 text-center">
        <EditorialReveal>
          <p className="eyebrow-gold">VK Products Enquiries</p>
          <h2 className="mt-4 heading-section text-[#FAF6ED] max-w-3xl mx-auto">
            {heading}
          </h2>
          <GoldHairline className="mx-auto my-8 w-44" />
          <p className="mx-auto max-w-xl text-base sm:text-lg leading-relaxed text-[#FAF6ED]/80">
            {description}
          </p>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-4 sm:gap-6">
            <MagneticButton to="/contact" variant="gold">
              <span>Contact Us</span>
              <ArrowRight className="h-4 w-4" />
            </MagneticButton>
            <MagneticButton to="/contact#enquiry-form" variant="outlineGold">
              <span>Send an Enquiry</span>
            </MagneticButton>
          </div>
        </EditorialReveal>
      </div>
    </section>
  );
}
