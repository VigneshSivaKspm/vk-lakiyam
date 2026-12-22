# VK Products — NAVJEEVAN Showcase Website

Official corporate informational and product showcase website for **VK Products**, presenting its featured product **NAVJEEVAN** (*Traditional Ayurvedic Herbal Lehyam*).

> **Strictly Informational**: This website contains zero pricing, zero checkout, zero shopping cart, and zero medical or unverified product claims.

## Tech Stack

- **React 18 + Vite** (ES6+)
- **Tailwind CSS** + CSS custom properties (`src/styles/tokens.css`)
- **React Router DOM** with route-level `React.lazy` code splitting
- **Framer Motion** (`AnimatePresence` page transitions, accessible scroll reveals, `prefers-reduced-motion` support)
- **GSAP + ScrollTrigger** (subtle desktop hero & spotlight scroll parallax)
- **Swiper.js** (interactive NAVJEEVAN gallery carousel)
- **Lucide React** (minimal vector iconography)
- **React Helmet Async** (per-route `<title>`, Open Graph, canonical links, JSON-LD Organization & Product schemas)

## Available Routes

- `/` — Home (Hero, Brand Intro, Product Spotlight, Ayurvedic Heritage, Pack Showcase, Gallery Preview, FAQ Preview, Contact CTA, Footer)
- `/about` — About VK Products
- `/navjeevan` — NAVJEEVAN Product Showcase & Informational Pack Selector
- `/herbal-heritage` — Educational Guide to Traditional Lehyam Heritage
- `/product-packs` — 250 g Starter, 750 g Standard & 1 kg Extended Pack Comparisons
- `/gallery` — Masonry Gallery with Category Filtering & Lightbox (Keyboard & Swipe)
- `/faq` — Categorized Informational FAQs
- `/contact` — Validated Enquiry Builder & Configurable Contact Details
- `/privacy-policy` — Privacy Policy
- `/terms-of-use` — Terms of Use
- `/*` — Custom 404 Page

## Configuration

1. Copy `.env.example` to `.env` for local development and set your server-side Groq API key (`GROQ_API_KEY`) for the informational Navjeevan Guide chatbot (`/api/chat`). **Never commit `.env` or expose `GROQ_API_KEY` with a `VITE_` prefix.**
2. In your Vercel project dashboard (**Settings → Environment Variables**), add `GROQ_API_KEY` for Production and Preview environments.
3. Update `src/config/siteConfig.js` or set optional `VITE_*` variables (`VITE_SITE_URL`, `VITE_OFFICE_ADDRESS`, `VITE_CONTACT_PHONE`, `VITE_WHATSAPP_NUMBER`, `VITE_CONTACT_EMAIL`, `VITE_BUSINESS_HOURS`, `VITE_MAPS_URL`, `VITE_MAPS_EMBED_URL`, `VITE_SOCIAL_INSTAGRAM`, `VITE_SOCIAL_FACEBOOK`, `VITE_SOCIAL_YOUTUBE`) once official details are finalized. Empty fields are automatically hidden across the site.
4. Update `public/sitemap.xml` and `public/robots.txt` with your production domain before deployment.

## Local Development & Build

```bash
npm install
npm run dev
npm run build
npm run preview
```

## Vercel Deployment

`vercel.json` is configured at the project root for Vite SPA routing so direct route loads and page refreshes resolve seamlessly to `/index.html`.
"# vk-lakiyam" 
