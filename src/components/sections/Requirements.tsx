import React from 'react';
import { Check } from 'lucide-react';
import { REQUIREMENT_CATEGORIES } from '../../data/requirements';
import { SITE_CONFIG } from '../../config/site';
import { AnimatedSection } from '../shared/AnimatedSection';
import { SectionHeading } from '../ui/SectionHeading';
import { RegisterAction } from '../ui/RegisterAction';

export function Requirements() {
  return (
    <section
      id="requirements"
      className="bg-[#1A0F42] text-[#F5F0FC] py-20 sm:py-28 lg:py-32 border-y border-white/10"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <AnimatedSection>
          <SectionHeading
            index="04"
            eyebrow="Ketentuan & Persyaratan"
            title="Your Journey Starts Here."
            subtitle="Pastikan seluruh persyaratan kontingen, identitas peserta, dan ketentuan administrasi telah disiapkan sebelum mengisi formulir Tally resmi MYF 2027."
            theme="dark"
          />
        </AnimatedSection>

        {/* Monumental Typographic Metric Composition: 12 / 1 / 3 */}
        <AnimatedSection delay={0.08} className="mt-14">
          <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-white/12 rounded-xl border border-white/14 bg-[#24145A]/80">
            <div className="p-7 sm:p-9">
              <p className="font-mono tabular-nums text-5xl sm:text-6xl font-bold text-[#E2C675] tracking-tight">
                {SITE_CONFIG.contingentMetrics.participants}
              </p>
              <p className="mt-3 text-sm font-bold tracking-[0.12em] text-white">
                PARTICIPANTS
              </p>
              <p className="mt-2 text-xs sm:text-sm text-[#CFC0E8] leading-relaxed">
                Jumlah peserta resmi dalam satu kesatuan kontingen pelajar.
              </p>
            </div>

            <div className="p-7 sm:p-9">
              <p className="font-mono tabular-nums text-5xl sm:text-6xl font-bold text-white tracking-tight">
                {String(SITE_CONFIG.contingentMetrics.contingents).padStart(2, '0')}
              </p>
              <p className="mt-3 text-sm font-bold tracking-[0.12em] text-white">
                CONTINGENT
              </p>
              <p className="mt-2 text-xs sm:text-sm text-[#CFC0E8] leading-relaxed">
                Satu delegasi resmi dari sekolah atau madrasah yang terverifikasi.
              </p>
            </div>

            <div className="p-7 sm:p-9">
              <p className="font-mono tabular-nums text-5xl sm:text-6xl font-bold text-white tracking-tight">
                {String(SITE_CONFIG.contingentMetrics.branches).padStart(2, '0')}
              </p>
              <p className="mt-3 text-sm font-bold tracking-[0.12em] text-white">
                COMPETITION BRANCHES
              </p>
              <p className="mt-2 text-xs sm:text-sm text-[#CFC0E8] leading-relaxed">
                Tiga cabang perlombaan resmi sesuai pedoman proposal MYF 2027.
              </p>
            </div>
          </div>
        </AnimatedSection>

        {/* Visual Contingent Composition Diagram */}
        <AnimatedSection delay={0.12} className="mt-6">
          <div className="rounded-xl border border-white/10 bg-[#150B36] p-6 sm:p-8">
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
              <div className="lg:max-w-xs">
                <p className="text-xs font-semibold text-[#C9A84C] tracking-wide">
                  Struktur Kontingen Resmi
                </p>
                <p className="mt-1.5 text-base font-bold text-white">
                  1 Kontingen = 12 Peserta × 3 Cabang
                </p>
                <p className="mt-1 text-xs sm:text-sm text-[#B99AE1]">
                  Pembagian detail peserta per cabang mengikuti ketentuan Proposal Resmi MYF 2027.
                </p>
              </div>

              <div className="flex-1 grid grid-cols-1 sm:grid-cols-3 gap-3">
                {['Cabang Perlombaan I', 'Cabang Perlombaan II', 'Cabang Perlombaan III'].map(
                  (label, idx) => (
                    <div
                      key={label}
                      className="rounded-lg border border-white/12 bg-[#231456]/60 px-4 py-3.5 flex items-center justify-between gap-3"
                    >
                      <div>
                        <span className="font-mono tabular-nums text-xs text-[#E2C675]">
                          0{idx + 1}
                        </span>
                        <p className="text-sm font-semibold text-white mt-0.5">{label}</p>
                      </div>
                      <span className="text-xs text-[#B99AE1] font-mono tabular-nums">
                        Proposal
                      </span>
                    </div>
                  )
                )}
              </div>
            </div>
          </div>
        </AnimatedSection>

        {/* 5 Detailed Requirement Categories */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6">
          {REQUIREMENT_CATEGORIES.map((category, idx) => {
            const isFullWidth = idx === REQUIREMENT_CATEGORIES.length - 1;
            return (
              <AnimatedSection
                key={category.id}
                delay={0.05 * idx}
                className={isFullWidth ? 'md:col-span-2' : ''}
              >
                <div className="h-full rounded-xl border border-white/12 bg-[#231356]/60 p-6 sm:p-8">
                  <div className="flex items-baseline gap-3 mb-2">
                    <span className="font-mono tabular-nums text-xs font-semibold text-[#E2C675]">
                      {category.index}.
                    </span>
                    <h3 className="text-lg sm:text-xl font-bold text-white">{category.title}</h3>
                  </div>
                  <p className="text-xs sm:text-sm text-[#B99AE1] mb-5">{category.summary}</p>

                  <ul
                    className={`space-y-3 ${
                      isFullWidth ? 'grid grid-cols-1 md:grid-cols-3 gap-4 space-y-0' : ''
                    }`}
                  >
                    {category.items.map((item, itemIdx) => (
                      <li
                        key={itemIdx}
                        className="flex items-start gap-2.5 text-sm text-[#E0D4F5] leading-relaxed"
                      >
                        <Check className="w-4 h-4 text-[#C9A84C] shrink-0 mt-1" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </AnimatedSection>
            );
          })}
        </div>

        {/* Direct Tally Registration Bar */}
        <AnimatedSection
          delay={0.14}
          className="mt-12 rounded-xl border border-[#C9A84C]/35 bg-gradient-to-r from-[#2D1B69] to-[#3B2186] p-7 sm:p-9 flex flex-col md:flex-row md:items-center md:justify-between gap-6"
        >
          <div className="max-w-xl">
            <h3 className="text-xl sm:text-2xl font-bold text-white">
              Siap Mendaftarkan Kontingen Sekolah atau Madrasah Anda?
            </h3>
            <p className="mt-2 text-sm sm:text-base text-[#D7C7F0]">
              Seluruh pengisian data kontingen dilakukan melalui formulir eksternal resmi Tally.
              Pastikan data 12 peserta sudah lengkap sebelum memulai.
            </p>
          </div>
          <RegisterAction label="Daftar Sekarang" variant="gold" />
        </AnimatedSection>
      </div>
    </section>
  );
}
