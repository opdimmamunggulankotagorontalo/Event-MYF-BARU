import React from 'react';
import { BookOpen, CheckCircle2, Sparkles } from 'lucide-react';
import { SITE_CONFIG } from '../../config/site';
import { ABOUT_CONTENT } from '../../data/requirements';
import { AnimatedSection } from '../shared/AnimatedSection';
import { OfficialBrandLockup } from '../ui/BrandEmblem';
import { SectionHeading } from '../ui/SectionHeading';

export function About() {
  const leadObjective = ABOUT_CONTENT.objectives[0];
  const remainingObjectives = ABOUT_CONTENT.objectives.slice(1);

  return (
    <section id="about" className="bg-[#F5F0FC] text-[#1E1148] py-16 sm:py-28 lg:py-32">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        {/* Editorial Asymmetric Intro */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <AnimatedSection className="lg:col-span-7">
            <SectionHeading
              index="01"
              eyebrow="Latar Belakang & Tujuan"
              title={ABOUT_CONTENT.title}
              subtitle={ABOUT_CONTENT.leadDescription}
              theme="light"
            />
          </AnimatedSection>

          <AnimatedSection delay={0.1} className="lg:col-span-5 lg:pt-8">
            <blockquote className="border-y border-[#2D1B69]/18 py-7 sm:py-8">
              <p className="font-serif italic text-xl sm:text-2xl lg:text-[1.75rem] text-[#2D1B69] leading-[1.35]">
                &ldquo;{ABOUT_CONTENT.pullStatement}&rdquo;
              </p>
              <footer className="mt-5 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs sm:text-sm font-medium text-[#6B3FA0]">
                <span>Tema MYF: &ldquo;{SITE_CONFIG.theme}&rdquo;</span>
              </footer>
            </blockquote>
          </AnimatedSection>
        </div>

        {/* Educational Context & QS. Al-Maidah: 2 Foundation */}
        <AnimatedSection delay={0.08} className="mt-14 grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Islamic Foundation Card */}
          <div className="lg:col-span-5 rounded-xl bg-[#2D1B69] text-[#F5F0FC] p-7 sm:p-8 flex flex-col justify-between">
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-wider text-[#E2C675] uppercase">
                <BookOpen className="w-4 h-4 shrink-0" />
                <span>Landasan Nilai Islami</span>
              </div>
              <h3 className="mt-3 font-serif text-2xl sm:text-3xl font-bold text-white">
                {ABOUT_CONTENT.islamicFoundation.reference}
              </h3>
              <p className="mt-1 text-xs font-medium text-[#B99AE1]">
                {ABOUT_CONTENT.islamicFoundation.arabicNote}
              </p>
              <p className="mt-4 text-sm sm:text-base text-[#E0D4F5] leading-[1.7]">
                {ABOUT_CONTENT.islamicFoundation.explanation}
              </p>
            </div>

            <div className="mt-6 pt-5 border-t border-white/12 grid grid-cols-1 gap-3">
              {ABOUT_CONTENT.platformRoles.map((role) => (
                <div key={role.label} className="flex items-start gap-2.5">
                  <Sparkles className="w-4 h-4 text-[#E2C675] shrink-0 mt-0.5" />
                  <p className="text-xs sm:text-sm text-[#D7C7F0] leading-relaxed">
                    <span className="font-semibold text-white">{role.label}:</span> {role.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Character & Educational Value Pillars */}
          <div className="lg:col-span-7 rounded-xl border border-[#2D1B69]/15 bg-[#FAF7FE] p-7 sm:p-8 flex flex-col justify-between">
            <div>
              <p className="text-xs font-semibold tracking-wider text-[#6B3FA0] uppercase">
                Nilai Pembinaan Karakter Pelajar
              </p>
              <h3 className="mt-2 text-xl sm:text-2xl font-extrabold text-[#1E1148]">
                Bukan Sekadar Menentukan Pemenang, Melainkan Ruang Bertumbuh Bersama
              </h3>
              <p className="mt-3 text-sm sm:text-base text-[#4A3870] leading-[1.7]">
                MYF 2027 dirancang untuk menciptakan lingkungan yang konstruktif, kreatif, edukatif,
                dan berorientasi ukhuwah bagi pelajar MTs/SMP Muhammadiyah Sederajat.
              </p>
            </div>

            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {ABOUT_CONTENT.purposePillars.map((item) => (
                <div
                  key={item}
                  className="rounded-lg border border-[#2D1B69]/12 bg-white/80 p-4 flex items-start gap-3"
                >
                  <CheckCircle2 className="w-4 h-4 text-[#6B3FA0] shrink-0 mt-0.5" />
                  <span className="text-xs sm:text-sm font-medium text-[#2D1B69] leading-relaxed">
                    {item}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </AnimatedSection>

        {/* Seven Official Objectives — Editorial Feature + Asymmetric Numbered Grid */}
        <div className="mt-14 sm:mt-20">
          <AnimatedSection className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-5 sm:pb-6 border-b border-[#2D1B69]/16">
            <div>
              <p className="text-xs font-semibold tracking-wider text-[#6B3FA0] uppercase">
                Tujuh Tujuan Resmi Kegiatan
              </p>
              <h3 className="mt-1.5 text-2xl sm:text-3xl font-extrabold tracking-tight text-[#1E1148]">
                Arah &amp; Tujuan Muhammadiyah Youth Festival 2027
              </h3>
            </div>
            <p className="text-xs sm:text-sm text-[#5B4785] max-w-md">
              Seluruh tujuh tujuan utama kegiatan sesuai Proposal Resmi MYF 2027 oleh OPDIM VISTARA
              2026/2027.
            </p>
          </AnimatedSection>

          {/* Objective 01 — Featured Editorial Banner */}
          <AnimatedSection
            delay={0.05}
            className="mt-6 sm:mt-8 rounded-xl border border-[#2D1B69]/15 bg-white/85 p-5 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-5 items-center"
          >
            <div className="lg:col-span-5 flex items-baseline gap-3.5 sm:gap-4">
              <span className="font-mono tabular-nums text-2xl sm:text-4xl font-bold text-[#8A6B1E]">
                {leadObjective.index}
              </span>
              <div>
                <p className="text-[11px] sm:text-xs font-semibold tracking-wide text-[#6B3FA0] uppercase">
                  {leadObjective.focusTag}
                </p>
                <h4 className="mt-1 text-base sm:text-xl font-extrabold text-[#1E1148]">
                  {leadObjective.title}
                </h4>
              </div>
            </div>
            <div className="lg:col-span-7 lg:border-l lg:border-[#2D1B69]/12 lg:pl-7">
              <p className="text-sm sm:text-base text-[#4A3870] leading-[1.68]">
                {leadObjective.description}
              </p>
            </div>
          </AnimatedSection>

          {/* Objectives 02–07 — Asymmetric Editorial Rows */}
          <div className="mt-3 sm:mt-4 divide-y divide-[#2D1B69]/12 border-b border-[#2D1B69]/15">
            {remainingObjectives.map((obj, idx) => (
              <AnimatedSection
                key={obj.index}
                delay={0.03 * (idx + 1)}
                className="py-5 sm:py-7 grid grid-cols-1 md:grid-cols-12 gap-2.5 md:gap-8 items-baseline"
              >
                <div className="md:col-span-5 flex items-baseline gap-3.5 sm:gap-4">
                  <span className="font-mono tabular-nums text-xs sm:text-sm font-bold text-[#8A6B1E] shrink-0">
                    {obj.index}.
                  </span>
                  <div>
                    <span className="block text-[11px] font-semibold tracking-wider text-[#6B3FA0] uppercase">
                      {obj.focusTag}
                    </span>
                    <h4 className="mt-0.5 text-base sm:text-lg font-bold text-[#1E1148]">
                      {obj.title}
                    </h4>
                  </div>
                </div>
                <div className="md:col-span-7 pl-7 md:pl-0">
                  <p className="text-sm sm:text-base text-[#4A3870] leading-[1.68] max-w-[65ch]">
                    {obj.description}
                  </p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>

        {/* Organizer Identity Anchor Strip — Clear Distinction Between Event Theme & OPDIM Slogan */}
        <AnimatedSection
          delay={0.12}
          className="mt-12 rounded-xl bg-[#2D1B69] px-6 py-7 sm:px-9 sm:py-8 text-[#F5F0FC] flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6"
        >
          <div className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-6">
            <OfficialBrandLockup theme="dark" size="lg" className="shrink-0" />
            <div>
              <p className="text-xs font-medium text-[#E2C675] tracking-wide">
                Penyelenggara Resmi
              </p>
              <p className="mt-1 text-lg sm:text-xl font-bold text-white">
                {SITE_CONFIG.organizer.organization} — {SITE_CONFIG.organizer.period}
              </p>
              <p className="mt-0.5 text-sm text-[#CFC0E8]">
                {SITE_CONFIG.organizer.institution}
              </p>
            </div>
          </div>
          <div className="lg:text-right border-t lg:border-t-0 pt-4 lg:pt-0 border-white/12 shrink-0">
            <p className="text-xs text-[#B99AE1]">Slogan OPDIM</p>
            <p className="mt-1 font-serif italic text-lg sm:text-xl text-[#E2C675]">
              &ldquo;{SITE_CONFIG.organizer.slogan}&rdquo;
            </p>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}
