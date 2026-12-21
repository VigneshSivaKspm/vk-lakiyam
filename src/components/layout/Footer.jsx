import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, Clock, MessageSquare } from 'lucide-react';
import {
  siteConfig,
  hasConfiguredContactDetails,
  getActiveSocialLinks,
} from '@/config/siteConfig';
import { BrandLogo } from '@/components/common/BrandLogo';

export function Footer() {
  const currentYear = new Date().getFullYear();
  const hasContact = hasConfiguredContactDetails();
  const socialLinks = getActiveSocialLinks();

  return (
    <footer className="bg-[#082D22] text-[#FAF6ED] border-t border-[#BF9959]/25">
      <div className="vk-container pt-16 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 pb-14 border-b border-[#BF9959]/20">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-6">
            <Link to="/" aria-label="VK Products Home" className="inline-block">
              <BrandLogo variant="ivoryPlinth" size="md" />
            </Link>
            <p className="text-sm leading-relaxed text-[#FAF6ED]/75 max-w-sm">
              {siteConfig.brand.description}
            </p>
            <p className="eyebrow-gold">{siteConfig.brand.tagline}</p>
          </div>

          {/* Quick Navigation */}
          <div className="lg:col-span-3 space-y-4">
            <h2 className="font-display text-xl text-[#D8BA82] tracking-wide">
              Navigation
            </h2>
            <ul className="space-y-2.5 text-sm">
              {siteConfig.navigation.map((item) => (
                <li key={item.path}>
                  <Link
                    to={item.path}
                    className="text-[#FAF6ED]/75 hover:text-[#D8BA82] transition-colors inline-block py-0.5"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Product Information Links */}
          <div className="lg:col-span-2 space-y-4">
            <h2 className="font-display text-xl text-[#D8BA82] tracking-wide">
              Navjeevan
            </h2>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link
                  to="/navjeevan"
                  className="text-[#FAF6ED]/75 hover:text-[#D8BA82] transition-colors inline-block py-0.5"
                >
                  Product Showcase
                </Link>
              </li>
              <li>
                <Link
                  to="/product-packs#starter-250g"
                  className="text-[#FAF6ED]/75 hover:text-[#D8BA82] transition-colors inline-block py-0.5"
                >
                  250 g — Starter Pack
                </Link>
              </li>
              <li>
                <Link
                  to="/product-packs#standard-750g"
                  className="text-[#FAF6ED]/75 hover:text-[#D8BA82] transition-colors inline-block py-0.5"
                >
                  750 g — Standard Pack
                </Link>
              </li>
              <li>
                <Link
                  to="/product-packs#extended-1kg"
                  className="text-[#FAF6ED]/75 hover:text-[#D8BA82] transition-colors inline-block py-0.5"
                >
                  1 kg — Extended Pack
                </Link>
              </li>
              <li>
                <Link
                  to="/herbal-heritage"
                  className="text-[#FAF6ED]/75 hover:text-[#D8BA82] transition-colors inline-block py-0.5"
                >
                  Traditional Lehyam Format
                </Link>
              </li>
            </ul>
          </div>

          {/* Verified Contact Details (dynamically shown only when configured) */}
          <div className="lg:col-span-3 space-y-4">
            <h2 className="font-display text-xl text-[#D8BA82] tracking-wide">
              Corporate Enquiries
            </h2>
            {hasContact ? (
              <ul className="space-y-3 text-sm text-[#FAF6ED]/80">
                {siteConfig.contact.officeAddress && (
                  <li className="flex items-start gap-2.5">
                    <MapPin className="h-4 w-4 shrink-0 mt-1 text-[#BF9959]" />
                    <span>{siteConfig.contact.officeAddress}</span>
                  </li>
                )}
                {siteConfig.contact.phone && (
                  <li className="flex items-center gap-2.5">
                    <Phone className="h-4 w-4 shrink-0 text-[#BF9959]" />
                    <a
                      href={`tel:${siteConfig.contact.phone}`}
                      className="hover:text-[#D8BA82] transition-colors"
                    >
                      {siteConfig.contact.phone}
                    </a>
                  </li>
                )}
                {siteConfig.contact.whatsappNumber && (
                  <li className="flex items-center gap-2.5">
                    <MessageSquare className="h-4 w-4 shrink-0 text-[#BF9959]" />
                    <a
                      href={`https://wa.me/${siteConfig.contact.whatsappNumber.replace(/\D/g, '')}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-[#D8BA82] transition-colors"
                    >
                      WhatsApp Enquiries
                    </a>
                  </li>
                )}
                {siteConfig.contact.email && (
                  <li className="flex items-center gap-2.5">
                    <Mail className="h-4 w-4 shrink-0 text-[#BF9959]" />
                    <a
                      href={`mailto:${siteConfig.contact.email}`}
                      className="hover:text-[#D8BA82] transition-colors break-all"
                    >
                      {siteConfig.contact.email}
                    </a>
                  </li>
                )}
                {siteConfig.contact.businessHours && (
                  <li className="flex items-center gap-2.5">
                    <Clock className="h-4 w-4 shrink-0 text-[#BF9959]" />
                    <span>{siteConfig.contact.businessHours}</span>
                  </li>
                )}
              </ul>
            ) : (
              <p className="text-sm text-[#FAF6ED]/70 leading-relaxed">
                For brand and product information enquiries regarding{' '}
                <span className="text-[#D8BA82] font-medium">NAVJEEVAN</span>, please visit
                our dedicated enquiry page.
              </p>
            )}

            <Link
              to="/contact"
              className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-[#BF9959] hover:text-[#D8BA82] transition-colors pt-1"
            >
              <span>Send an Enquiry</span>
              <span aria-hidden="true">→</span>
            </Link>

            {socialLinks.length > 0 && (
              <div className="flex flex-wrap gap-4 pt-3 border-t border-[#BF9959]/15">
                {socialLinks.map((social) => (
                  <a
                    key={social.platform}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs uppercase tracking-[0.16em] text-[#FAF6ED]/75 hover:text-[#D8BA82] transition-colors"
                  >
                    {social.label}
                  </a>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Informational Notice */}
        <div className="py-6 border-b border-[#BF9959]/15">
          <p className="text-xs leading-relaxed text-[#FAF6ED]/60 max-w-5xl">
            <strong className="text-[#BF9959] font-medium uppercase tracking-wider mr-2">
              Informational Notice:
            </strong>
            {siteConfig.disclaimers.informationalNotice}
          </p>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="pt-7 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#FAF6ED]/60">
          <p>
            © {currentYear} {siteConfig.brand.name}. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            {siteConfig.legalLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className="hover:text-[#D8BA82] transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
