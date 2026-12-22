import React, { Suspense, lazy, useEffect } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import { HelmetProvider } from 'react-helmet-async';
import { Layout } from '@/components/layout/Layout';
import { BrandLoader } from '@/components/common/BrandLoader';
import { PageTransition } from '@/components/common/PageTransition';
import { BrandChatWidget } from '@/components/common/BrandChatWidget';
import { InstallAppButton } from '@/components/common/InstallAppButton';

const routeImporters = {
  Home: () => import('@/pages/Home'),
  About: () => import('@/pages/About'),
  Navjeevan: () => import('@/pages/Navjeevan'),
  HerbalHeritage: () => import('@/pages/HerbalHeritage'),
  ProductPacks: () => import('@/pages/ProductPacks'),
  Gallery: () => import('@/pages/Gallery'),
  FAQ: () => import('@/pages/FAQ'),
  Contact: () => import('@/pages/Contact'),
  PrivacyPolicy: () => import('@/pages/PrivacyPolicy'),
  Terms: () => import('@/pages/Terms'),
  NotFound: () => import('@/pages/NotFound'),
};

const Home = lazy(routeImporters.Home);
const About = lazy(routeImporters.About);
const Navjeevan = lazy(routeImporters.Navjeevan);
const HerbalHeritage = lazy(routeImporters.HerbalHeritage);
const ProductPacks = lazy(routeImporters.ProductPacks);
const Gallery = lazy(routeImporters.Gallery);
const FAQ = lazy(routeImporters.FAQ);
const Contact = lazy(routeImporters.Contact);
const PrivacyPolicy = lazy(routeImporters.PrivacyPolicy);
const Terms = lazy(routeImporters.Terms);
const NotFound = lazy(routeImporters.NotFound);

function RouteLoadingFallback() {
  return (
    <div
      className="min-h-[60vh] flex items-center justify-center bg-[#082D22] text-[#D8BA82]"
      aria-live="polite"
    >
      <span className="text-xs uppercase tracking-[0.28em]">Loading...</span>
    </div>
  );
}

function AnimatedRoutes() {
  const location = useLocation();

  // Warm route chunks quietly after initial load so internal page transitions never stall on Suspense
  useEffect(() => {
    const preload = () => {
      Object.values(routeImporters).forEach((load) => {
        load().catch(() => {});
      });
    };

    if (typeof window !== 'undefined' && 'requestIdleCallback' in window) {
      const id = window.requestIdleCallback(preload, { timeout: 1500 });
      return () => window.cancelIdleCallback(id);
    }
    const timer = window.setTimeout(preload, 700);
    return () => window.clearTimeout(timer);
  }, []);

  const handleExitComplete = () => {
    if (!window.location.hash) {
      window.scrollTo({ top: 0, behavior: 'instant' });
    }
  };

  return (
    <AnimatePresence
      mode="wait"
      initial={false}
      onExitComplete={handleExitComplete}
    >
      <PageTransition key={location.pathname}>
        <Suspense fallback={<RouteLoadingFallback />}>
          <Routes location={location}>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/navjeevan" element={<Navjeevan />} />
            <Route path="/herbal-heritage" element={<HerbalHeritage />} />
            <Route path="/product-packs" element={<ProductPacks />} />
            <Route path="/gallery" element={<Gallery />} />
            <Route path="/faq" element={<FAQ />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/privacy-policy" element={<PrivacyPolicy />} />
            <Route path="/terms-of-use" element={<Terms />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
      </PageTransition>
    </AnimatePresence>
  );
}

export default function App() {
  return (
    <HelmetProvider>
      <BrowserRouter>
        <BrandLoader />
        <Layout>
          <AnimatedRoutes />
        </Layout>
        <BrandChatWidget />
        <InstallAppButton />
      </BrowserRouter>
    </HelmetProvider>
  );
}
