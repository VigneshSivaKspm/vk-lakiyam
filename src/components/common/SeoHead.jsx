import React from 'react';
import { Helmet } from 'react-helmet-async';
import { siteConfig } from '@/config/siteConfig';

/**
 * Page-level SEO, Open Graph, Canonical URL, and JSON-LD structured data helper.
 * Emits zero invented offers, pricing, ratings, or medical claims.
 */
export function SeoHead({
  title,
  description,
  canonicalPath = '/',
  ogImage,
  noIndex = false,
  includeOrganizationSchema = false,
  includeProductSchema = false,
}) {
  const fullTitle = title ? `${title} | ${siteConfig.brand.name}` : siteConfig.seo.defaultTitle;
  const metaDescription = description || siteConfig.seo.defaultDescription;
  const origin = siteConfig.seo.siteUrl.replace(/\/$/, '');
  const normalizedPath = canonicalPath.startsWith('/') ? canonicalPath : `/${canonicalPath}`;
  const canonicalUrl = `${origin}${normalizedPath}`;
  const imageUrl = ogImage
    ? ogImage.startsWith('http')
      ? ogImage
      : `${origin}${ogImage}`
    : `${origin}${siteConfig.brand.ogImage}`;

  const orgSchema = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: siteConfig.brand.name,
    url: origin,
    logo: `${origin}${siteConfig.brand.logo.fallbackSrc}`,
    description: siteConfig.brand.description,
    ...(siteConfig.contact.email ? { email: siteConfig.contact.email } : {}),
    ...(siteConfig.contact.phone ? { telephone: siteConfig.contact.phone } : {}),
  };

  const productSchema = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: `${siteConfig.brand.featuredProductName} — ${siteConfig.brand.featuredProductCategory}`,
    brand: {
      '@type': 'Brand',
      name: siteConfig.brand.name,
    },
    category: siteConfig.brand.featuredProductCategory,
    description:
      'A traditional Ayurvedic herbal lehyam preparation presented by VK Products in 250 g Starter Pack, 750 g Standard Pack, and 1 kg Extended Pack formats.',
    image: `${origin}/images/products/hero-navjeevan.webp`,
    url: `${origin}/navjeevan`,
  };

  return (
    <Helmet>
      <html lang="en" />
      <title>{fullTitle}</title>
      <meta name="description" content={metaDescription} />
      <link rel="canonical" href={canonicalUrl} />
      {noIndex && <meta name="robots" content="noindex, nofollow" />}

      {/* Open Graph */}
      <meta property="og:type" content="website" />
      <meta property="og:locale" content={siteConfig.seo.locale} />
      <meta property="og:site_name" content={siteConfig.brand.name} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={metaDescription} />
      <meta property="og:url" content={canonicalUrl} />
      <meta property="og:image" content={imageUrl} />

      {/* Twitter Card */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={metaDescription} />
      <meta name="twitter:image" content={imageUrl} />

      {includeOrganizationSchema && (
        <script type="application/ld+json">{JSON.stringify(orgSchema)}</script>
      )}
      {includeProductSchema && (
        <script type="application/ld+json">{JSON.stringify(productSchema)}</script>
      )}
    </Helmet>
  );
}
