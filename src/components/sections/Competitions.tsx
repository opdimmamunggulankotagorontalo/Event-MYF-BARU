import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, CheckCircle2, Info, Users, X } from 'lucide-react';
import {
  COMPETITIONS,
  COMPETITIONS_META,
  CompetitionBranch,
} from '../../data/competitions';
import { AnimatedSection } from '../shared/AnimatedSection';
import { SectionHeading } from '../ui/SectionHeading';
import { RegisterAction } from '../ui/RegisterAction';

export function Competitions() {
  const [selectedBranch, setSelectedBranch] = useState<CompetitionBranch | null>(null);

  useEffect(() => {
    if (!selectedBranch) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedBranch(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedBranch]);

  const featuredBranch = COMPETITIONS[0];
  const secondaryBranches = COMPETITIONS.slice(1);

  return (
    <section
      id="competitions"
      className="relative bg-[#1F114C] text-[#F5F0FC] py-20 sm:py-28 lg:py-32 border-y border-white/10"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
          <AnimatedSection>
            <SectionHeading
              index="02"
              eyebrow="Tiga Cabang Resmi"
              title={COMPETITIONS_META.sectionTitle}
              subtitle={COMPETITIONS_META.sectionSubtitle}
              theme="dark"
            />
          </AnimatedSection>

          <AnimatedSection delay={0.1} className="lg:max-w-sm">
            <p className="text-xs sm:text-sm text-[#B99AE1] leading-relaxed">
              {COMPETITIONS_META.proposalNotice}
            </p>
          </AnimatedSection>
        </div>

        {/* Featured Lead Competition Card (Wide Editorial Split) */}
        <AnimatedSection delay={0.08} className="mt-14">
          <article className="group rounded-xl border border-white/14 bg-[#2A1766]/80 hover:border-[#C9A84C]/55 transition-all duration-200 overflow-hidden">
            <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
              <div className="lg:col-span-7 p-7 sm:p-10 flex flex-col justify-between">
                <div>
                  <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-medium text-[#E2C675] mb-4">
                    <span className="font-mono tabular-nums">Cabang {featuredBranch.index}</span>
                    <span aria-hidden="true" className="text-white/30">
                      ·
                    </span>
                    <span>{featuredBranch.category}</span>
                    <span aria-hidden="true" className="text-white/30">
                      ·
                    </span>
                    <span className="text-[#CFC0E8]">{featuredBranch.officialStatus}</span>
                  </div>

                  <h3 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
                    {featuredBranch.name}
                  </h3>

                  <p className="mt-4 text-sm sm:text-base text-[#D7C7F0] leading-relaxed">
                    {featuredBranch.shortDescription}
                  </p>

                  <div className="mt-6 pt-5 border-t border-white/10 space-y-2.5">
                    {featuredBranch.requirements.slice(0, 2).map((req, idx) => (
                      <div key={idx} className="flex items-start gap-2.5 text-sm text-[#CFC0E8]">
                        <CheckCircle2 className="w-4 h-4 text-[#C9A84C] shrink-0 mt-0.5" />
                        <span>{req}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-8 flex flex-wrap items-center justify-between gap-4 pt-5 border-t border-white/10">
                  <div className="inline-flex items-center gap-2 text-xs sm:text-sm text-[#B99AE1]">
                    <Users className="w-4 h-4 text-[#C9A84C] shrink-0" />
                    <span>Bagian dari 12 peserta per kontingen</span>
                  </div>

                  <button
                    type="button"
                    onClick={() => setSelectedBranch(featuredBranch)}
                    className="inline-flex items-center gap-2 rounded-lg border border-[#C9A84C]/50 bg-[#C9A84C]/12 px-4 py-2.5 text-sm font-semibold text-[#E2C675] hover:bg-[#C9A84C] hover:text-[#170C38] transition-all duration-200 cursor-pointer whitespace-nowrap shrink-0"
                  >
                    <span>Informasi Lebih Lanjut</span>
                    <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                  </button>
                </div>
              </div>

              {/* Architectural Geometric Visual Panel */}
              <div className="lg:col-span-5 relative bg-gradient-to-br from-[#3B2186] via-[#2D1B69] to-[#1A0E42] p-7 sm:p-10 flex flex-col justify-between border-t lg:border-t-0 lg:border-l border-white/10 overflow-hidden">
                <svg
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-10 -bottom-10 w-64 h-64 opacity-25"
                  viewBox="0 0 240 240"
                  fill="none"
                >
                  <circle cx="120" cy="120" r="108" stroke="#C9A84C" strokeWidth="1" />
                  <circle
                    cx="120"
                    cy="120"
                    r="76"
                    stroke="#B99AE1"
                    strokeWidth="0.9"
                    strokeDasharray="4 6"
                  />
                  <path d="M120 26L182 120L120 214L58 120L120 26Z" stroke="#C9A84C" strokeWidth="1" />
                </svg>

                <div className="relative z-10">
                  <span className="font-mono tabular-nums text-5xl sm:text-6xl font-bold text-[#C9A84C]/85">
                    {featuredBranch.index}
                  </span>
                  <p className="mt-3 text-sm font-semibold text-white">Ketentuan Utama</p>
                  <ul className="mt-3 space-y-2.5 text-xs sm:text-sm text-[#D7C7F0]">
                    {featuredBranch.keyRules.map((rule, idx) => (
                      <li key={idx} className="leading-relaxed">
                        {idx + 1}. {rule}
                      </li>
                    ))}
                  </ul>
                </div>

                <p className="relative z-10 mt-6 text-xs text-[#B99AE1]">
                  {featuredBranch.participantInfo}
                </p>
              </div>
            </div>
          </article>
        </AnimatedSection>

        {/* Secondary Branches Grid (Cabang 02 & Cabang 03) */}
        <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
          {secondaryBranches.map((branch, idx) => (
            <AnimatedSection key={branch.id} delay={0.12 + idx * 0.08} className="h-full">
              <article className="group h-full rounded-xl border border-white/14 bg-[#26155E]/75 hover:border-[#C9A84C]/55 hover:-translate-y-0.5 transition-all duration-200 p-7 sm:p-8 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between gap-4 mb-5">
                    <div className="flex flex-wrap items-center gap-x-2 text-xs font-medium text-[#E2C675]">
                      <span className="font-mono tabular-nums">Cabang {branch.index}</span>
                      <span aria-hidden="true" className="text-white/30">
                        ·
                      </span>
                      <span className="text-[#CFC0E8]">{branch.officialStatus}</span>
                    </div>
                    <span className="font-mono tabular-nums text-2xl font-bold text-[#C9A84C]/60">
                      {branch.index}
                    </span>
                  </div>

                  <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-white">
                    {branch.name}
                  </h3>

                  <p className="mt-3 text-sm sm:text-base text-[#D7C7F0] leading-relaxed">
                    {branch.shortDescription}
                  </p>

                  <div className="mt-6 pt-5 border-t border-white/10 space-y-2.5">
                    {branch.requirements.slice(0, 2).map((req, reqIdx) => (
                      <div key={reqIdx} className="flex items-start gap-2.5 text-sm text-[#CFC0E8]">
                        <CheckCircle2 className="w-4 h-4 text-[#C9A84C] shrink-0 mt-0.5" />
                        <span>{req}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-8 pt-5 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
                  <span className="text-xs text-[#B99AE1]">1 Kontingen · 12 Peserta</span>
                  <button
                    type="button"
                    onClick={() => setSelectedBranch(branch)}
                    className="inline-flex items-center gap-2 text-sm font-semibold text-[#E2C675] hover:text-white transition-colors cursor-pointer whitespace-nowrap shrink-0"
                  >
                    <span>Informasi Lebih Lanjut</span>
                    <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
                  </button>
                </div>
              </article>
            </AnimatedSection>
          ))}
        </div>
      </div>

      {/* Competition Detail Modal */}
      <AnimatePresence>
        {selectedBranch && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
            role="dialog"
            aria-modal="true"
            aria-labelledby="competition-modal-title"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setSelectedBranch(null)}
              className="fixed inset-0 bg-[#0D0624]/82 backdrop-blur-sm"
            />

            <motion.div
              initial={{ opacity: 0, y: 16, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.98 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              className="relative z-10 w-full max-w-2xl max-h-[88vh] overflow-y-auto rounded-xl bg-[#20124D] border border-white/15 p-6 sm:p-8 text-[#F5F0FC] shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setSelectedBranch(null)}
                aria-label="Tutup rincian cabang lomba"
                className="absolute right-4 top-4 inline-flex h-10 w-10 items-center justify-center rounded-lg text-[#B99AE1] hover:bg-white/10 hover:text-white transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="flex items-center gap-2 text-xs font-medium text-[#E2C675] mb-2">
                <span className="font-mono tabular-nums">Cabang {selectedBranch.index}</span>
                <span aria-hidden="true">·</span>
                <span>{selectedBranch.officialStatus}</span>
              </div>

              <h3
                id="competition-modal-title"
                className="text-2xl sm:text-3xl font-extrabold text-white pr-8"
              >
                {selectedBranch.name}
              </h3>

              <p className="mt-4 text-sm sm:text-base text-[#D7C7F0] leading-relaxed">
                {selectedBranch.fullDescription}
              </p>

              <div className="mt-6 rounded-lg bg-[#160C38] border border-white/10 p-4 flex items-start gap-3">
                <Info className="w-4 h-4 text-[#C9A84C] shrink-0 mt-0.5" />
                <p className="text-xs sm:text-sm text-[#CFC0E8] leading-relaxed">
                  {selectedBranch.participantInfo}
                </p>
              </div>

              <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <h4 className="text-sm font-bold text-white mb-3">Persyaratan Peserta</h4>
                  <ul className="space-y-2.5">
                    {selectedBranch.requirements.map((item, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-2 text-xs sm:text-sm text-[#D7C7F0] leading-relaxed"
                      >
                        <CheckCircle2 className="w-4 h-4 text-[#C9A84C] shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="text-sm font-bold text-white mb-3">Ketentuan Utama</h4>
                  <ul className="space-y-2.5">
                    {selectedBranch.keyRules.map((item, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-2 text-xs sm:text-sm text-[#D7C7F0] leading-relaxed"
                      >
                        <span className="font-mono tabular-nums text-xs text-[#E2C675] mt-0.5">
                          0{idx + 1}.
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => setSelectedBranch(null)}
                  className="rounded-lg border border-white/20 px-5 py-3 text-sm font-medium text-white hover:bg-white/10 transition-colors cursor-pointer"
                >
                  Tutup Rincian
                </button>
                <RegisterAction label="Daftar Sekarang" variant="gold" />
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
