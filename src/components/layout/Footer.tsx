import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { SITE_CONFIG } from '../../config/site';
import { BrandEmblem } from '../ui/BrandEmblem';

export function Footer() {
  const location = useLocation();
  const isHome = location.pathname === '/';
  const resolveHref = (hash: string) => (isHome ? hash : `/${hash}`);

  return (
    <footer className="bg-[#12092E] text-[#CFC0E8] border-t border-white/10">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          {/* Brand & Identity */}
          <div className="md:col-span-5 space-y-4">
            <Link
              to="/"
              className="inline-flex items-center gap-3 text-lg font-extrabold tracking-tight text-white"
            >
              <BrandEmblem className="w-9 h-9 shrink-0" />
              <span>
                {SITE_CONFIG.eventName} {SITE_CONFIG.year}
              </span>
            </Link>

            <p className="font-serif italic text-base text-[#E2C675]">
              &ldquo;{SITE_CONFIG.theme}&rdquo;
            </p>

            <p className="text-sm text-[#B99AE1] leading-relaxed max-w-sm">
              Diselenggarakan oleh {SITE_CONFIG.organizer.organization} (
              {SITE_CONFIG.organizer.period}), {SITE_CONFIG.organizer.institution}.
            </p>
          </div>

          {/* Navigation Mirror */}
          <div className="md:col-span-3">
            <h3 className="text-xs font-semibold tracking-wider text-[#E2C675] mb-4">
              Navigasi
            </h3>
            <ul className="space-y-2.5 text-sm">
              {SITE_CONFIG.navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={resolveHref(link.href)}
                    className="text-[#CFC0E8] hover:text-white transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              <li>
                <Link
                  to="/thank-you"
                  className="text-[#CFC0E8] hover:text-white transition-colors"
                >
                  Halaman Konfirmasi
                </Link>
              </li>
            </ul>
          </div>

          {/* Official Contact & Social */}
          <div className="md:col-span-4">
            <h3 className="text-xs font-semibold tracking-wider text-[#E2C675] mb-4">
              Kontak & Kanal Resmi
            </h3>
            <ul className="space-y-2.5 text-sm text-[#CFC0E8]">
              <li>{SITE_CONFIG.contact.contactPersonName}</li>
              <li className="font-mono tabular-nums text-xs sm:text-sm text-[#E2C675]">
                {SITE_CONFIG.contact.whatsappDisplay}
              </li>
              <li>{SITE_CONFIG.contact.secretariatAddress}</li>
              <li>
                {SITE_CONFIG.contact.instagramUrl ? (
                  <a
                    href={SITE_CONFIG.contact.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-white hover:text-[#E2C675] transition-colors"
                  >
                    <span>Instagram Resmi</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                ) : (
                  <span className="text-[#B99AE1]">{SITE_CONFIG.contact.instagramHandle}</span>
                )}
              </li>
            </ul>
          </div>
        </div>

        {/* Quiet Copyright Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#9D85C9]">
          <p>
            &copy; 2027 {SITE_CONFIG.eventName} · {SITE_CONFIG.organizer.period}. All rights
            reserved.
          </p>
          <p>
            Official Portal:{' '}
            <span className="text-[#CFC0E8] font-mono">myf.my.id</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
