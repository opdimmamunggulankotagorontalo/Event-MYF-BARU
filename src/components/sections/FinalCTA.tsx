import React from 'react';
import { SITE_CONFIG } from '../../config/site';
import { AnimatedSection } from '../shared/AnimatedSection';
import { RegisterAction } from '../ui/RegisterAction';

export function FinalCTA() {
  return (
    <section className="relative overflow-hidden bg-[#170C3B] py-16 sm:py-32 border-t border-white/10">
      {/* Controlled Violet & Subtle Gold Radial Glow */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[420px] w-[780px] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(107,63,160,0.45)_0%,rgba(201,168,76,0.1)_48%,transparent_72%)] blur-2xl" />
      </div>

      <div className="relative z-10 mx-auto max-w-[1000px] px-4 sm:px-6 lg:px-8 text-center">
        <AnimatedSection>
          <p className="text-xs sm:text-sm font-medium tracking-wide text-[#E2C675] mb-4 sm:mb-5">
            {SITE_CONFIG.eventName} {SITE_CONFIG.year} · {SITE_CONFIG.eventDateDisplay} ·{' '}
            {SITE_CONFIG.eventHoursDisplay}
          </p>

          <h2 className="text-[clamp(1.75rem,6vw,3.75rem)] font-extrabold tracking-tight text-white leading-[1.08]">
            DAFTARKAN KONTINGEN MADRASAH ANDA.
          </h2>

          <p className="mt-5 sm:mt-6 text-sm sm:text-lg lg:text-xl text-[#D7C7F0] leading-relaxed max-w-2xl mx-auto">
            Wujudkan semangat ukhuwah, sportivitas, dan prestasi bersama pelajar MTs/SMP
            Muhammadiyah Sederajat di {SITE_CONFIG.eventLocationShort}.
          </p>

          <div className="mt-8 sm:mt-10 flex flex-col items-center gap-4">
            <RegisterAction
              label="Daftar Sekarang"
              variant="gold"
              className="w-full sm:w-auto px-8 py-4 text-sm sm:text-base tracking-wide"
            />
            <p className="text-xs sm:text-sm text-[#B99AE1]">
              12 Peserta (6 Putra · 6 Putri) · PBB, Tari &amp; Yel-Yel · Rp250.000 per Madrasah ·
              Formulir Resmi Tally
            </p>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}
