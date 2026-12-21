/**
 * Centralized VK Products Brand & Contact Configuration.
 *
 * All external contact channels, social handles, map links, and canonical
 * production URLs are controlled from this single source of truth.
 * Empty values are automatically hidden across Contact and Footer views so
 * unconfirmed details are never displayed.
 */

const rawEnv = typeof import.meta !== 'undefined' && import.meta.env ? import.meta.env : {};

export const siteConfig = {
  brand: {
    name: 'VK Products',
    displayName: 'VK PRODUCTS',
    tagline: 'Rooted in Tradition. Inspired by Nature.',
    featuredProductName: 'NAVJEEVAN',
    featuredProductCategory: 'Traditional Ayurvedic Herbal Lehyam',
    description:
      'VK Products presents NAVJEEVAN — a traditional Ayurvedic herbal lehyam preparation inspired by timeless Indian botanical heritage.',
    logo: {
      src: '/images/branding/vk-products-logo.webp',
      fallbackSrc: '/images/branding/vk-products-logo.png',
      alt: 'VK Products official brand emblem featuring an antique gold and forest green serif VK monogram above the VK PRODUCTS wordmark',
      width: 1167,
      height: 627,
    },
    ogImage: '/images/branding/og-image.png',
    favicon: '/favicon.svg',
  },

  seo: {
    siteUrl: rawEnv.VITE_SITE_URL || 'https://vkproducts.com',
    defaultTitle: 'VK Products | NAVJEEVAN — Traditional Ayurvedic Herbal Lehyam',
    titleTemplate: '%s | VK Products',
    defaultDescription:
      'Explore VK Products and its featured offering, NAVJEEVAN — a traditional Ayurvedic herbal lehyam available in 250 g, 750 g, and 1 kg informational pack formats.',
    locale: 'en_IN',
  },

  contact: {
    companyName: 'VK Products',
    officeAddress: rawEnv.VITE_OFFICE_ADDRESS || '',
    phone: rawEnv.VITE_CONTACT_PHONE || '',
    whatsappNumber: rawEnv.VITE_WHATSAPP_NUMBER || '',
    email: rawEnv.VITE_CONTACT_EMAIL || '',
    businessHours: rawEnv.VITE_BUSINESS_HOURS || '',
    googleMapsUrl: rawEnv.VITE_MAPS_URL || '',
    googleMapsEmbedUrl: rawEnv.VITE_MAPS_EMBED_URL || '',
  },

  social: {
    instagram: rawEnv.VITE_SOCIAL_INSTAGRAM || '',
    facebook: rawEnv.VITE_SOCIAL_FACEBOOK || '',
    youtube: rawEnv.VITE_SOCIAL_YOUTUBE || '',
  },

  navigation: [
    { label: 'Home', path: '/' },
    { label: 'About Us', path: '/about' },
    { label: 'Navjeevan', path: '/navjeevan' },
    { label: 'Herbal Heritage', path: '/herbal-heritage' },
    { label: 'Product Packs', path: '/product-packs' },
    { label: 'Gallery', path: '/gallery' },
    { label: 'FAQ', path: '/faq' },
    { label: 'Contact Us', path: '/contact' },
  ],

  legalLinks: [
    { label: 'Privacy Policy', path: '/privacy-policy' },
    { label: 'Terms of Use', path: '/terms-of-use' },
  ],

  disclaimers: {
    informationalNotice:
      'All content on this website is intended strictly for brand and product information. Nothing presented here constitutes medical advice, diagnosis, treatment, or cure for any condition, nor should it replace consultation with a qualified healthcare professional.',
    visualPresentationNotice:
      'Visual imagery serves editorial presentation purposes and does not represent verified retail packaging artwork or an official ingredient disclosure.',
  },
};

export function hasConfiguredContactDetails(contact = siteConfig.contact) {
  return Boolean(
    contact.officeAddress ||
      contact.phone ||
      contact.whatsappNumber ||
      contact.email ||
      contact.businessHours ||
      contact.googleMapsUrl
  );
}

export function getActiveSocialLinks(social = siteConfig.social) {
  return Object.entries(social)
    .filter(([, url]) => Boolean(url && url.trim()))
    .map(([platform, url]) => ({
      platform,
      label: platform.charAt(0).toUpperCase() + platform.slice(1),
      url: url.trim(),
    }));
}
