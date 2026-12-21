import React from 'react';
import { ArrowLeft, Compass } from 'lucide-react';
import { Link } from 'react-router-dom';
import { SeoHead } from '@/components/common/SeoHead';
import {
  BotanicalAtmosphere,
  GoldHairline,
} from '@/components/animations/MotionPrimitives';
import { MagneticButton } from '@/components/common/MagneticButton';

export default function NotFound() {
  return (
    <>
      <SeoHead
        title="Page Not Found"
        description="The requested page on the VK Products website could not be found."
        canonicalPath="/404"
        noIndex
      />

      <section className="relative min-h-[82vh] flex items-center justify-center bg-[#082D22] text-[#FAF6ED] py-32 overflow-hidden">
        <BotanicalAtmosphere density="subtle" />

        <div className="vk-container relative z-10 text-center max-w-2xl">
          <Compass className="h-9 w-9 text-[#BF9959] mx-auto mb-5" aria-hidden="true" />
          <p className="eyebrow-gold">
            Error <span className="font-numeric">404</span>
          </p>
          <h1 className="mt-3 heading-hero text-[#FAF6ED]">Page Not Found</h1>
          <GoldHairline className="mx-auto my-8 w-36" />
          <p className="text-base sm:text-lg leading-relaxed text-[#FAF6ED]/80">
            The address you followed does not correspond to an active page on the VK
            Products showcase. Return home or explore NAVJEEVAN directly below.
          </p>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <MagneticButton to="/" variant="gold">
              <ArrowLeft className="h-4 w-4" />
              <span>Return Home</span>
            </MagneticButton>
            <MagneticButton to="/navjeevan" variant="outlineGold">
              <span>Explore Navjeevan</span>
            </MagneticButton>
          </div>

          <div className="mt-10 flex flex-wrap justify-center gap-6 text-xs uppercase tracking-[0.2em] text-[#D8BA82]">
            <Link to="/product-packs" className="hover:text-[#FAF6ED] transition-colors">
              Product Packs
            </Link>
            <Link to="/gallery" className="hover:text-[#FAF6ED] transition-colors">
              Gallery
            </Link>
            <Link to="/contact" className="hover:text-[#FAF6ED] transition-colors">
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
