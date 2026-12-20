import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { OFFICIAL_CONTACTS, SITE_CONFIG, getWhatsAppUrl } from '../../config/site';
import { BrandEmblem, OfficialBrandLockup } from '../ui/BrandEmblem';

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

            <p className="text-xs text-[#CFC0E8]">
              {SITE_CONFIG.eventDateDisplay} · {SITE_CONFIG.eventHoursDisplay}
            </p>

            <div className="pt-2">
              <OfficialBrandLockup theme="dark" size="md" />
            </div>
          </div>

          {/* Navigation Mirror */}
          <div className="md:col-span-3">
            <h3 className="text-xs font-semibold tracking-wider text-[#E2C675] mb-3.5">
              Navigasi
            </h3>
            <ul className="space-y-1 text-sm">
              {SITE_CONFIG.navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={resolveHref(link.href)}
                    className="inline-flex min-h-[40px] items-center text-[#CFC0E8] hover:text-white transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href={resolveHref('#awards')}
                  className="inline-flex min-h-[40px] items-center text-[#CFC0E8] hover:text-white transition-colors"
                >
                  Penghargaan
                </a>
              </li>
              <li>
                <Link
                  to="/thank-you"
                  className="inline-flex min-h-[40px] items-center text-[#CFC0E8] hover:text-white transition-colors"
                >
                  Halaman Konfirmasi
                </Link>
              </li>
            </ul>
          </div>

          {/* Official Contacts & Location */}
          <div className="md:col-span-4">
            <h3 className="text-xs font-semibold tracking-wider text-[#E2C675] mb-3.5">
              Narahubung Resmi &amp; Lokasi
            </h3>
            <ul className="space-y-2.5 text-sm text-[#CFC0E8]">
              {OFFICIAL_CONTACTS.map((contact) => (
                <li key={contact.id}>
                  <a
                    href={getWhatsAppUrl(undefined, contact.whatsappNumber)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex min-h-[44px] flex-col justify-center hover:text-white transition-colors"
                  >
                    <span className="font-medium text-white group-hover:text-[#E2C675] transition-colors">
                      {contact.name}
                    </span>
                    <span className="font-mono tabular-nums text-xs text-[#E2C675]">
                      {contact.phoneDisplay}
                    </span>
                  </a>
                </li>
              ))}
              <li className="pt-1 text-xs text-[#B99AE1]">
                {SITE_CONFIG.contact.secretariatAddress}
              </li>
              {SITE_CONFIG.contact.instagramUrl && (
                <li>
                  <a
                    href={SITE_CONFIG.contact.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center gap-1 text-white hover:text-[#E2C675] transition-colors"
                  >
                    <span>Instagram Resmi</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </li>
              )}
            </ul>
          </div>
        </div>

        {/* Quiet Copyright Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#9D85C9]">
          <p>
            &copy; 2027 {SITE_CONFIG.eventName} · {SITE_CONFIG.organizer.fullPeriodLabel}.
          </p>
          <p>
            Portal Resmi:{' '}
            <span className="text-[#CFC0E8] font-mono">myf.my.id</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
