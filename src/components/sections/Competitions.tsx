import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, Calendar, CheckCircle2, Info, Users, X } from 'lucide-react';
import {
  COMPETITIONS,
  COMPETITIONS_META,
  CompetitionBranch,
} from '../../data/competitions';
import { AnimatedSection } from '../shared/AnimatedSection';
import { SectionHeading } from '../ui/SectionHeading';
import { RegisterAction } from '../ui/RegisterAction';
import { SkeletonImage } from '../ui/SkeletonImage';

export function Competitions() {
  const [selectedBranch, setSelectedBranch] = useState<CompetitionBranch | null>(null);
  const [activePreviewId, setActivePreviewId] = useState<string>(COMPETITIONS[0].id);

  useEffect(() => {
    if (!selectedBranch) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedBranch(null);
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [selectedBranch]);

  const activeBranch =
    COMPETITIONS.find((branch) => branch.id === activePreviewId) ?? COMPETITIONS[0];

  return (
    <section
      id="competitions"
      className="relative bg-[#1F114C] text-[#F5F0FC] py-16 sm:py-28 lg:py-32 border-y border-white/10"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-5 sm:gap-6">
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

        {/* Interactive Featured Spotlight Switcher — Tablet & Desktop Only (avoids duplicate scroll on mobile) */}
        <AnimatedSection delay={0.08} className="hidden md:block mt-12">
          <div
            className="flex flex-wrap items-center gap-2 mb-5"
            role="tablist"
            aria-label="Pilih sorotan cabang lomba"
          >
            {COMPETITIONS.map((branch) => {
              const isActive = branch.id === activeBranch.id;
              return (
                <button
                  key={branch.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActivePreviewId(branch.id)}
                  className={`min-h-[44px] inline-flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold transition-all duration-200 cursor-pointer ${
                    isActive
                      ? 'bg-[#C9A84C] text-[#170C38] shadow-sm'
                      : 'border border-white/15 bg-white/[0.04] text-[#D7C7F0] hover:bg-white/10 hover:text-white'
                  }`}
                >
                  <span className="font-mono tabular-nums">{branch.index}</span>
                  <span>{branch.shortName}</span>
                </button>
              );
            })}
          </div>

          <article className="rounded-xl border border-white/14 bg-[#2A1766]/80 overflow-hidden">
            <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
              <div className="lg:col-span-6 relative min-h-[300px] lg:min-h-[360px] bg-[#160C38] overflow-hidden">
                <SkeletonImage
                  src={activeBranch.image}
                  srcSet={activeBranch.imageSrcSet}
                  sizes="(min-width: 1024px) 580px, 100vw"
                  width={1200}
                  height={800}
                  loading="lazy"
                  decoding="async"
                  alt={activeBranch.imageAlt}
                  className="h-full w-full"
                  imgClassName={`h-full w-full object-cover ${activeBranch.imagePosition} transition-transform duration-500`}
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 z-[2] bg-gradient-to-t from-[#1A0E42] via-[#1A0E42]/25 to-transparent lg:bg-gradient-to-r lg:from-transparent lg:via-[#1A0E42]/20 lg:to-[#2A1766]/90"
                />
                <div className="absolute left-5 bottom-5 right-5 z-[3] flex items-center justify-between gap-3">
                  <span className="rounded-md border border-[#C9A84C]/50 bg-[#170C38]/85 px-3 py-1 text-xs font-semibold text-[#E2C675] backdrop-blur-sm">
                    {activeBranch.accentLabel}
                  </span>
                  <span className="font-mono tabular-nums text-xs text-[#E5DAFA] bg-[#170C38]/85 px-2.5 py-1 rounded-md border border-white/15">
                    Cabang {activeBranch.index}
                  </span>
                </div>
              </div>

              <div className="lg:col-span-6 p-8 lg:p-10 flex flex-col justify-between">
                <div>
                  <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-medium text-[#E2C675] mb-3">
                    <Calendar className="w-3.5 h-3.5 shrink-0" />
                    <span>{activeBranch.scheduleBlock}</span>
                  </div>

                  <h3 className="text-2xl lg:text-3xl font-extrabold tracking-tight text-white">
                    {activeBranch.name}
                  </h3>

                  <p className="mt-1.5 font-serif italic text-base lg:text-lg text-[#E6DAF8]">
                    {activeBranch.tagline}
                  </p>

                  <p className="mt-4 text-sm lg:text-base text-[#D7C7F0] leading-relaxed">
                    {activeBranch.shortDescription}
                  </p>

                  <ul className="mt-5 pt-5 border-t border-white/10 space-y-2.5">
                    {activeBranch.purposePoints.map((point, idx) => (
                      <li key={idx} className="flex items-start gap-2.5 text-sm text-[#CFC0E8]">
                        <CheckCircle2 className="w-4 h-4 text-[#C9A84C] shrink-0 mt-0.5" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-7 pt-5 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
                  <div className="inline-flex items-center gap-2 text-sm text-[#B99AE1]">
                    <Users className="w-4 h-4 text-[#C9A84C] shrink-0" />
                    <span>12 Peserta per Madrasah</span>
                  </div>

                  <button
                    type="button"
                    onClick={() => setSelectedBranch(activeBranch)}
                    className="min-h-[44px] inline-flex items-center gap-2 rounded-lg border border-[#C9A84C]/50 bg-[#C9A84C]/12 px-4 py-2.5 text-sm font-semibold text-[#E2C675] hover:bg-[#C9A84C] hover:text-[#170C38] transition-all duration-200 cursor-pointer whitespace-nowrap shrink-0"
                  >
                    <span>Detail Cabang</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </article>
        </AnimatedSection>

        {/* Three Distinguishable Visual Competition Cards */}
        <div className="mt-8 sm:mt-8 grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6">
          {COMPETITIONS.map((branch, idx) => {
            const isHighlighted = branch.id === activeBranch.id;
            return (
              <AnimatedSection key={branch.id} delay={0.08 + idx * 0.06} className="h-full">
                <article
                  className={`group h-full rounded-xl border transition-all duration-200 overflow-hidden flex flex-col justify-between ${
                    isHighlighted
                      ? 'border-[#C9A84C]/55 bg-[#2C186C]/85 md:shadow-[0_12px_36px_rgba(0,0,0,0.22)]'
                      : 'border-white/14 bg-[#26155E]/75 hover:border-[#C9A84C]/45 md:hover:-translate-y-0.5'
                  }`}
                >
                  <div>
                    <div className="relative aspect-[3/2] w-full overflow-hidden bg-[#160C38]">
                      <SkeletonImage
                        src={branch.image}
                        srcSet={branch.imageSrcSet}
                        sizes="(min-width: 768px) 380px, 100vw"
                        width={1200}
                        height={800}
                        loading="lazy"
                        decoding="async"
                        alt={branch.imageAlt}
                        className="h-full w-full"
                        imgClassName={`h-full w-full object-cover ${branch.imagePosition} transition-transform duration-500 group-hover:scale-[1.03]`}
                      />
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 z-[2] bg-gradient-to-t from-[#26155E] via-transparent to-transparent"
                      />
                      <span className="absolute top-3 left-3 z-[3] font-mono tabular-nums text-xs font-bold text-[#E2C675] bg-[#170C38]/85 border border-[#C9A84C]/40 px-2.5 py-1 rounded-md">
                        {branch.index}
                      </span>
                    </div>

                    <div className="p-5 sm:p-6">
                      <p className="text-[11px] font-semibold tracking-wider text-[#E2C675] uppercase">
                        {branch.accentLabel}
                      </p>
                      <h3 className="mt-1.5 text-lg sm:text-xl font-bold tracking-tight text-white">
                        {branch.name}
                      </h3>
                      <p className="mt-2 text-sm text-[#D7C7F0] leading-relaxed">
                        {branch.shortDescription}
                      </p>
                    </div>
                  </div>

                  <div className="px-5 pb-5 pt-3.5 sm:px-6 sm:pb-6 sm:pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs text-[#B99AE1] font-mono tabular-nums">
                      {branch.scheduleBlock.split('(')[0].trim()}
                    </span>
                    <button
                      type="button"
                      onClick={() => setSelectedBranch(branch)}
                      className="min-h-[44px] inline-flex items-center gap-1.5 px-2 -mr-2 text-sm font-semibold text-[#E2C675] hover:text-white transition-colors cursor-pointer whitespace-nowrap shrink-0"
                    >
                      <span>Selengkapnya</span>
                      <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
                    </button>
                  </div>
                </article>
              </AnimatedSection>
            );
          })}
        </div>
      </div>

      {/* Competition Detail Modal */}
      <AnimatePresence>
        {selectedBranch && (
          <div
            className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-6"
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
              initial={{ opacity: 0, y: 24, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 16, scale: 0.98 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              className="relative z-10 w-full max-w-2xl max-h-[90dvh] overflow-y-auto overscroll-contain rounded-t-2xl sm:rounded-xl bg-[#20124D] border-t sm:border border-white/15 text-[#F5F0FC] shadow-2xl"
            >
              <div className="relative aspect-[3/2] w-full overflow-hidden bg-[#160C38]">
                <SkeletonImage
                  src={selectedBranch.image}
                  srcSet={selectedBranch.imageSrcSet}
                  sizes="(min-width: 640px) 640px, 100vw"
                  width={1200}
                  height={800}
                  alt={selectedBranch.imageAlt}
                  className="h-full w-full"
                  imgClassName={`h-full w-full object-cover ${selectedBranch.imagePosition}`}
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 z-[2] bg-gradient-to-t from-[#20124D] via-[#20124D]/35 to-transparent"
                />
                <button
                  type="button"
                  onClick={() => setSelectedBranch(null)}
                  aria-label="Tutup rincian cabang lomba"
                  className="absolute right-3 top-3 sm:right-4 sm:top-4 z-[3] inline-flex h-11 w-11 items-center justify-center rounded-lg bg-[#170C38]/85 border border-white/20 text-white hover:bg-[#170C38] transition-colors cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="p-5 sm:p-8">
                <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-[#E2C675] mb-2">
                  <span className="font-mono tabular-nums">Cabang {selectedBranch.index}</span>
                  <span aria-hidden="true">·</span>
                  <span>{selectedBranch.accentLabel}</span>
                </div>

                <h3
                  id="competition-modal-title"
                  className="text-2xl sm:text-3xl font-extrabold text-white"
                >
                  {selectedBranch.name}
                </h3>

                <p className="mt-3 text-sm sm:text-base text-[#D7C7F0] leading-relaxed">
                  {selectedBranch.shortDescription}
                </p>

                <div className="mt-5 rounded-lg bg-[#160C38] border border-white/10 p-4 space-y-1.5">
                  <p className="text-xs font-semibold text-[#E2C675]">Jadwal Pelaksanaan</p>
                  <p className="text-sm font-medium text-white">{selectedBranch.scheduleBlock}</p>
                  <p className="text-xs text-[#CFC0E8] leading-relaxed">
                    {selectedBranch.proposalSummary}
                  </p>
                </div>

                <div className="mt-6">
                  <h4 className="text-sm font-bold text-white mb-3">Tujuan Pembinaan Cabang</h4>
                  <ul className="space-y-2.5">
                    {selectedBranch.purposePoints.map((item, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-2.5 text-xs sm:text-sm text-[#D7C7F0] leading-relaxed"
                      >
                        <CheckCircle2 className="w-4 h-4 text-[#C9A84C] shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 rounded-lg border border-[#C9A84C]/30 bg-[#1B0F45] p-4 flex items-start gap-3">
                  <Info className="w-4 h-4 text-[#E2C675] shrink-0 mt-0.5" />
                  <p className="text-xs sm:text-sm text-[#CFC0E8] leading-relaxed">
                    {selectedBranch.confirmationNote}
                  </p>
                </div>

                <div className="mt-7 pt-5 border-t border-white/10 flex flex-col-reverse sm:flex-row items-stretch sm:items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => setSelectedBranch(null)}
                    className="min-h-[48px] rounded-lg border border-white/20 px-5 py-3 text-sm font-medium text-white hover:bg-white/10 transition-colors cursor-pointer"
                  >
                    Tutup Rincian
                  </button>
                  <RegisterAction label="Daftar Sekarang" variant="gold" />
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
