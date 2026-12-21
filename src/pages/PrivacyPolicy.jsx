import React from 'react';
import { Link } from 'react-router-dom';
import { SeoHead } from '@/components/common/SeoHead';
import { PageHeroBanner } from '@/components/common/PageHeroBanner';
import { siteConfig } from '@/config/siteConfig';

export default function PrivacyPolicy() {
  return (
    <>
      <SeoHead
        title="Privacy Policy"
        description="Read the Privacy Policy for the VK Products informational showcase website."
        canonicalPath="/privacy-policy"
      />

      <PageHeroBanner
        eyebrow="Legal & Privacy"
        title="Privacy Policy"
        subtitle="Informational Website Data Practices"
        description="Transparency regarding how this static corporate showcase handles enquiry preparations and browser sessions."
      />

      <section className="bg-[#FAF6ED] text-[#122820] py-16 md:py-24">
        <div className="vk-container max-w-4xl space-y-10 text-sm sm:text-base leading-relaxed text-[#122820]/85">
          <div className="space-y-3">
            <h2 className="font-display text-3xl text-[#123E32]">
              1. Informational Nature of This Website
            </h2>
            <p>
              This website is operated as a static corporate informational and product
              showcase for <strong>{siteConfig.brand.name}</strong> and its featured
              preparation, <strong>{siteConfig.brand.featuredProductName}</strong>. We do
              not operate online checkout, user accounts, customer logins, payment
              processing, or database storage of visitor submissions on this site.
            </p>
          </div>

          <div className="space-y-3">
            <h2 className="font-display text-3xl text-[#123E32]">
              2. Enquiry Form Handling
            </h2>
            <p>
              Information you enter into the Contact Us enquiry form (such as your name,
              phone number, email address, pack interest, and enquiry message) is
              validated locally inside your browser to compose an email draft, WhatsApp
              message, or clipboard text on your own device. No background server or
              database retains form entries.
            </p>
            <p>
              Please refrain from submitting confidential medical histories or sensitive
              personal health information through general product enquiry messages.
            </p>
          </div>

          <div className="space-y-3">
            <h2 className="font-display text-3xl text-[#123E32]">
              3. Session Preferences &amp; Cookies
            </h2>
            <p>
              This site uses minimal browser session storage solely to prevent the initial
              branded loading sequence from repeating during internal navigation within
              the same browser session. No advertising trackers or third-party behavioral
              analytics cookies are deployed by default.
            </p>
          </div>

          <div className="space-y-3">
            <h2 className="font-display text-3xl text-[#123E32]">
              4. External Links
            </h2>
            <p>
              If official external communication links (such as email clients, WhatsApp,
              Google Maps, or verified social pages) are configured and opened by you,
              interactions on those third-party services are governed by their respective
              privacy policies.
            </p>
          </div>

          <div className="space-y-3 border-t border-[#123E32]/15 pt-8">
            <h2 className="font-display text-3xl text-[#123E32]">
              5. Privacy Enquiries
            </h2>
            <p>
              Questions concerning this Privacy Policy may be directed through our{' '}
              <Link to="/contact" className="underline text-[#123E32] hover:text-[#BF9959]">
                Contact Us
              </Link>{' '}
              page{siteConfig.contact.email ? ` or via ${siteConfig.contact.email}` : ''}.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
