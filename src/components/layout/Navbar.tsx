import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import { Menu, X } from 'lucide-react';
import { SITE_CONFIG } from '../../config/site';
import { OpdimLogo, VistaraCrest } from '../ui/BrandEmblem';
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

  useEffect(() => {
    if (!mobileOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [mobileOpen]);

  const resolveNavHref = (hash: string) => (isHome ? hash : `/${hash}`);

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:rounded-lg focus:bg-[#C9A84C] focus:px-4 focus:py-2.5 focus:text-sm focus:font-bold focus:text-[#170C38] focus:shadow-lg"
      >
        Lewati ke konten utama
      </a>

      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-colors duration-300 ${
          scrolled || mobileOpen
            ? 'bg-[#170C3B]/95 backdrop-blur-md border-b border-white/10'
            : 'bg-transparent border-b border-transparent'
        }`}
      >
        <div className="mx-auto flex h-16 sm:h-[72px] max-w-[1200px] items-center justify-between gap-4 sm:gap-8 px-4 sm:px-6 lg:px-8">
          {/* Zone 1: Single-line Brand Mark with Official Transparent Emblems */}
          <Link
            to="/"
            className="inline-flex min-h-[44px] items-center gap-2 sm:gap-2.5 text-base sm:text-lg font-extrabold tracking-tight text-white whitespace-nowrap shrink-0"
            aria-label="Muhammadiyah Youth Festival 2027 Beranda"
          >
            <span className="inline-flex items-center gap-1.5 shrink-0">
              <OpdimLogo className="h-7 w-auto sm:h-8 shrink-0" priority />
              <VistaraCrest className="h-6 w-auto sm:h-7 shrink-0" onDark priority />
            </span>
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
                className="relative py-2 text-[#D7C7F0] hover:text-white transition-colors duration-200 whitespace-nowrap shrink-0 after:absolute after:left-0 after:bottom-1 after:h-[1.5px] after:w-0 after:bg-[#C9A84C] after:transition-all after:duration-200 hover:after:w-full"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Zone 3: Single Primary Action (Desktop) + Hamburger (Mobile) */}
          <div className="flex items-center gap-2.5 shrink-0">
            <div className="hidden lg:block">
              <RegisterAction label="Daftar Sekarang" variant="compact" />
            </div>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation"
              aria-label={mobileOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
              className="lg:hidden inline-flex h-11 w-11 items-center justify-center rounded-lg border border-white/15 bg-white/5 text-white hover:bg-white/10 active:scale-95 transition-all cursor-pointer"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Backdrop & Drawer */}
        <AnimatePresence>
          {mobileOpen && (
            <>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.18 }}
                onClick={() => setMobileOpen(false)}
                aria-hidden="true"
                className="lg:hidden fixed inset-x-0 top-16 bottom-0 bg-[#0D0624]/70 backdrop-blur-xs"
              />
              <motion.nav
                id="mobile-navigation"
                aria-label="Navigasi mobile"
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                className="lg:hidden relative z-10 max-h-[calc(100dvh-4rem)] overflow-y-auto overscroll-contain border-b border-white/12 bg-[#170C3B] px-4 sm:px-6 pb-6 pt-2 shadow-2xl"
              >
                <div className="mx-auto max-w-[1200px] flex flex-col divide-y divide-white/10">
                  {SITE_CONFIG.navLinks.map((item) => (
                    <a
                      key={item.href}
                      href={resolveNavHref(item.href)}
                      onClick={() => setMobileOpen(false)}
                      className="min-h-[48px] flex items-center justify-between py-3 text-base font-semibold text-[#E5DAFA] hover:text-[#E2C675] active:text-[#E2C675] transition-colors"
                    >
                      <span>{item.label}</span>
                    </a>
                  ))}
                  <a
                    href={resolveNavHref('#awards')}
                    onClick={() => setMobileOpen(false)}
                    className="min-h-[48px] flex items-center justify-between py-3 text-base font-semibold text-[#E5DAFA] hover:text-[#E2C675] active:text-[#E2C675] transition-colors"
                  >
                    <span>Penghargaan</span>
                  </a>
                  <a
                    href={resolveNavHref('#contact')}
                    onClick={() => setMobileOpen(false)}
                    className="min-h-[48px] flex items-center justify-between py-3 text-base font-semibold text-[#E5DAFA] hover:text-[#E2C675] active:text-[#E2C675] transition-colors"
                  >
                    <span>Kontak Panitia</span>
                  </a>
                  <div className="pt-4">
                    <RegisterAction
                      label="Daftar Sekarang"
                      variant="gold"
                      className="w-full justify-center min-h-[48px]"
                    />
                  </div>
                </div>
              </motion.nav>
            </>
          )}
        </AnimatePresence>
      </header>
    </>
  );
}
