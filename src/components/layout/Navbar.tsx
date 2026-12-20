import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import { Menu, X } from 'lucide-react';
import { SITE_CONFIG } from '../../config/site';
import { BrandEmblem } from '../ui/BrandEmblem';
import { RegisterAction } from '../ui/RegisterAction';

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const isHome = location.pathname === '/';

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname, location.hash]);

  const resolveNavHref = (hash: string) => (isHome ? hash : `/${hash}`);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        scrolled || mobileOpen
          ? 'bg-[#170C3B]/92 backdrop-blur-md border-b border-white/10'
          : 'bg-transparent border-b border-transparent'
      }`}
    >
      <div className="mx-auto flex h-16 sm:h-[72px] max-w-[1200px] items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Single-line Brand Mark */}
        <Link
          to="/"
          className="inline-flex items-center gap-2.5 text-base sm:text-lg font-extrabold tracking-tight text-white whitespace-nowrap shrink-0"
          aria-label="Muhammadiyah Youth Festival 2027 Home"
        >
          <BrandEmblem className="w-8 h-8 shrink-0" />
          <span>{SITE_CONFIG.shortName}</span>
        </Link>

        {/* Zone 2: 5 Concise Single-Line Navigation Links */}
        <nav
          aria-label="Navigasi utama"
          className="hidden lg:flex items-center gap-7 text-sm font-medium text-[#D7C7F0]"
        >
          {SITE_CONFIG.navLinks.map((item) => (
            <a
              key={item.href}
              href={resolveNavHref(item.href)}
              className="relative py-1 text-[#D7C7F0] hover:text-white transition-colors duration-200 whitespace-nowrap shrink-0 after:absolute after:left-0 after:bottom-0 after:h-[1.5px] after:w-0 after:bg-[#C9A84C] after:transition-all after:duration-200 hover:after:w-full"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single Primary Action (Desktop) + Hamburger (Mobile) */}
        <div className="flex items-center gap-3 shrink-0">
          <div className="hidden lg:block">
            <RegisterAction label="Daftar Sekarang" variant="compact" />
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
            className="lg:hidden inline-flex h-11 w-11 items-center justify-center rounded-lg border border-white/15 bg-white/5 text-white hover:bg-white/10 transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            id="mobile-navigation"
            aria-label="Navigasi mobile"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="lg:hidden border-b border-white/10 bg-[#170C3B]/98 backdrop-blur-xl px-4 sm:px-6 pb-6 pt-3"
          >
            <div className="mx-auto max-w-[1200px] flex flex-col divide-y divide-white/10">
              {SITE_CONFIG.navLinks.map((item) => (
                <a
                  key={item.href}
                  href={resolveNavHref(item.href)}
                  onClick={() => setMobileOpen(false)}
                  className="py-3.5 text-base font-medium text-[#E5DAFA] hover:text-[#E2C675] transition-colors"
                >
                  {item.label}
                </a>
              ))}
              <div className="pt-4">
                <RegisterAction
                  label="Daftar Sekarang"
                  variant="gold"
                  className="w-full justify-center"
                />
              </div>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
