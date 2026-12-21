import React, { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { siteConfig } from '@/config/siteConfig';
import { BrandLogo } from '@/components/common/BrandLogo';
import { LUXURY_EASE } from '@/components/animations/MotionPrimitives';

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { pathname } = useLocation();
  const prefersReducedMotion = useReducedMotion();

  // Pages that start with a full-bleed dark emerald hero
  const hasDarkHero = ['/', '/navjeevan', '/about', '/herbal-heritage', '/product-packs'].includes(
    pathname
  );

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!mobileOpen) return undefined;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [mobileOpen]);

  const useDarkNav = hasDarkHero && !scrolled;

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-[background-color,border-color,box-shadow] duration-200 ${
          useDarkNav
            ? 'bg-[#082D22]/85 backdrop-blur-md border-b border-[#BF9959]/20'
            : 'bg-[#FAF6ED] border-b border-[#123E32]/15 shadow-[0_8px_30px_-16px_rgba(8,45,34,0.16)]'
        }`}
      >
        <div className="vk-container flex h-[78px] md:h-[86px] items-center justify-between gap-4">
          {/* Brand Logo — persistent Soft Ivory plinth prevents contrast flash during header scroll transition */}
          <Link
            to="/"
            className="relative z-10 flex items-center focus-visible:outline-[#BF9959]"
            aria-label={`${siteConfig.brand.name} Home`}
          >
            <span
              className={`inline-flex items-center justify-center transition-[background-color,border-color,padding] duration-300 ${
                useDarkNav
                  ? 'bg-[#FAF6ED] px-2.5 py-1.5 border border-[#BF9959]/45 shadow-sm'
                  : 'bg-[#FAF6ED] px-1.5 py-1 border border-transparent'
              }`}
            >
              <BrandLogo variant="lightSurface" size="sm" />
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav
            aria-label="Primary navigation"
            className="hidden xl:flex items-center gap-7"
          >
            {siteConfig.navigation.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.path === '/'}
                className="relative py-2 text-[12px] font-medium uppercase tracking-[0.18em] transition-colors duration-300"
              >
                {({ isActive }) => (
                  <>
                    <span
                      className={
                        isActive
                          ? useDarkNav
                            ? 'text-[#D8BA82]'
                            : 'text-[#123E32] font-semibold'
                          : useDarkNav
                          ? 'text-[#FAF6ED]/85 hover:text-[#D8BA82]'
                          : 'text-[#123E32]/75 hover:text-[#123E32]'
                      }
                    >
                      {item.label}
                    </span>
                    {isActive && (
                      <motion.span
                        layoutId="vk-nav-underline"
                        transition={{ duration: 0.35, ease: LUXURY_EASE }}
                        className="absolute left-0 right-0 -bottom-0.5 h-[1.5px] bg-[#BF9959]"
                      />
                    )}
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          {/* Desktop Secondary CTA (Informational Enquiry Only) */}
          <div className="hidden lg:flex items-center gap-4">
            <Link
              to="/navjeevan"
              className={`inline-flex items-center gap-2 px-5 py-2.5 text-[11px] font-semibold uppercase tracking-[0.2em] border transition-all duration-300 ${
                useDarkNav
                  ? 'border-[#BF9959]/75 text-[#FAF6ED] hover:bg-[#BF9959] hover:text-[#082D22]'
                  : 'border-[#123E32] bg-[#123E32] text-[#FAF6ED] hover:bg-[#082D22]'
              }`}
            >
              <span>Discover Navjeevan</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>

            {/* Tablet/Laptop compact menu toggle between lg and xl */}
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              className={`xl:hidden inline-flex items-center justify-center p-2.5 border transition-colors ${
                useDarkNav
                  ? 'border-[#BF9959]/40 text-[#FAF6ED] hover:border-[#BF9959]'
                  : 'border-[#123E32]/25 text-[#123E32] hover:border-[#123E32]'
              }`}
              aria-label="Open navigation menu"
              aria-expanded={mobileOpen}
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>

          {/* Mobile Menu Trigger */}
          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            className={`lg:hidden inline-flex items-center justify-center p-2.5 min-h-[44px] min-w-[44px] border transition-colors ${
              useDarkNav
                ? 'border-[#BF9959]/45 text-[#FAF6ED] hover:border-[#BF9959]'
                : 'border-[#123E32]/25 text-[#123E32] hover:border-[#123E32]'
            }`}
            aria-label="Open mobile menu"
            aria-expanded={mobileOpen}
          >
            <Menu className="h-5 w-5" />
          </button>
        </div>
      </header>

      {/* Mobile & Drawer Navigation */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            key="vk-mobile-drawer"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: prefersReducedMotion ? 0.1 : 0.3 }}
            className="fixed inset-0 z-[70] bg-[#082D22] flex flex-col justify-between px-6 py-6 overflow-y-auto"
            role="dialog"
            aria-modal="true"
            aria-label="Site navigation"
          >
            <div className="flex items-center justify-between border-b border-[#BF9959]/25 pb-5">
              <Link to="/" onClick={() => setMobileOpen(false)}>
                <BrandLogo variant="ivoryPlinth" size="sm" />
              </Link>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                className="inline-flex items-center justify-center min-h-[44px] min-w-[44px] border border-[#BF9959]/45 text-[#FAF6ED] hover:bg-[#BF9959]/15 transition-colors"
                aria-label="Close navigation menu"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <nav aria-label="Mobile navigation" className="my-8 flex flex-col gap-1">
              {siteConfig.navigation.map((item, idx) => (
                <motion.div
                  key={item.path}
                  initial={prefersReducedMotion ? false : { opacity: 0, x: -18 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{
                    duration: 0.35,
                    delay: prefersReducedMotion ? 0 : idx * 0.04,
                    ease: LUXURY_EASE,
                  }}
                >
                  <NavLink
                    to={item.path}
                    end={item.path === '/'}
                    onClick={() => setMobileOpen(false)}
                    className={({ isActive }) =>
                      `flex items-center justify-between py-3.5 border-b border-[#BF9959]/15 font-display text-2xl sm:text-3xl tracking-wide transition-colors ${
                        isActive
                          ? 'text-[#D8BA82]'
                          : 'text-[#FAF6ED]/90 hover:text-[#D8BA82]'
                      }`
                    }
                  >
                    <span>{item.label}</span>
                    <ArrowUpRight className="h-4 w-4 opacity-60" aria-hidden="true" />
                  </NavLink>
                </motion.div>
              ))}
            </nav>

            <div className="border-t border-[#BF9959]/25 pt-5 space-y-3 text-[#FAF6ED]/75">
              <p className="eyebrow-gold">{siteConfig.brand.tagline}</p>
              <div className="flex flex-wrap gap-6 text-xs tracking-wider uppercase">
                {siteConfig.legalLinks.map((link) => (
                  <Link
                    key={link.path}
                    to={link.path}
                    onClick={() => setMobileOpen(false)}
                    className="hover:text-[#D8BA82] transition-colors"
                  >
                    {link.label}
                  </Link>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
