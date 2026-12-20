import React from 'react';
import { Check, Info, Wallet } from 'lucide-react';
import { PARTICIPATION_SUMMARY, REQUIREMENT_CATEGORIES } from '../../data/requirements';
import { COMPETITIONS } from '../../data/competitions';
import { SITE_CONFIG } from '../../config/site';
import { AnimatedSection } from '../shared/AnimatedSection';
import { SectionHeading } from '../ui/SectionHeading';
import { RegisterAction } from '../ui/RegisterAction';

export function Requirements() {
  return (
    <section
      id="requirements"
      className="bg-[#1A0F42] text-[#F5F0FC] py-16 sm:py-28 lg:py-32 border-y border-white/10"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <AnimatedSection>
          <SectionHeading
            index="04"
            eyebrow="Target Peserta, Ketentuan & Biaya"
            title="Ketentuan Kepesertaan & Kontingen."
            subtitle="Terbuka bagi pelajar MTs/SMP Muhammadiyah Sederajat. Pastikan komposisi kontingen serta ketentuan pendaftaran telah sesuai sebelum mengisi formulir Tally resmi."
            theme="dark"
          />
        </AnimatedSection>

        {/* Official Participation Target Grid: 2x2 Bento on Mobile, 4-Col Row on Desktop */}
        <AnimatedSection delay={0.08} className="mt-10 sm:mt-14">
          <div className="grid grid-cols-2 lg:grid-cols-4 rounded-xl border border-white/14 bg-[#24145A]/80 overflow-hidden">
            {PARTICIPATION_SUMMARY.map((metric, idx) => (
              <div
                key={metric.label}
                className={`p-4 sm:p-7 border-white/12 ${
                  idx % 2 === 0 ? 'border-r' : 'lg:border-r'
                } ${idx < 2 ? 'border-b lg:border-b-0' : ''} ${
                  idx === 3 ? 'lg:border-r-0' : ''
                }`}
              >
                <p
                  className={`font-mono tabular-nums text-3xl sm:text-5xl font-bold tracking-tight ${
                    idx === 2 ? 'text-[#E2C675]' : 'text-white'
                  }`}
                >
                  {metric.value}
                </p>
                <p className="mt-2 sm:mt-3 text-xs sm:text-sm font-bold tracking-[0.04em] text-white uppercase leading-snug">
                  {metric.label}
                </p>
                <p className="mt-1.5 sm:mt-2 text-xs sm:text-sm text-[#CFC0E8] leading-relaxed">
                  {metric.detail}
                </p>
              </div>
            ))}
          </div>
        </AnimatedSection>

        {/* Official Registration Fee & Payment Clarification Banner */}
        <AnimatedSection delay={0.1} className="mt-6">
          <div className="rounded-xl border border-[#C9A84C]/40 bg-gradient-to-r from-[#24135B] via-[#2D1B69] to-[#24135B] p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            <div className="lg:col-span-5">
              <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-wider text-[#E2C675] uppercase">
                <Wallet className="w-4 h-4 shrink-0" />
                <span>Biaya Pendaftaran Resmi</span>
              </div>
              <p className="mt-2 font-mono tabular-nums text-3xl sm:text-4xl font-extrabold text-white">
                {SITE_CONFIG.participation.registrationFeeAmount}{' '}
                <span className="text-base sm:text-lg font-semibold text-[#E2C675] font-sans">
                  {SITE_CONFIG.participation.registrationFeeUnit}
                </span>
              </p>
              <p className="mt-1.5 text-xs sm:text-sm text-[#D7C7F0]">
                Biaya berlaku untuk satu kontingen madrasah (12 peserta: 6 putra dan 6 putri), bukan
                per individu peserta.
              </p>
            </div>

            <div className="lg:col-span-7 lg:border-l lg:border-white/15 lg:pl-7 flex items-start gap-3">
              <Info className="w-4 h-4 text-[#E2C675] shrink-0 mt-1" />
              <div className="text-xs sm:text-sm text-[#E0D4F5] leading-relaxed space-y-1.5">
                <p className="font-semibold text-white">
                  Konfirmasi Tujuan Pembayaran Melalui Panitia Resmi
                </p>
                <p>
                  Untuk mendapatkan informasi rekening tujuan dan tata cara pembayaran biaya
                  pendaftaran Rp250.000 per madrasah secara resmi, silakan menghubungi salah satu
                  narahubung panitia MYF 2027.
                </p>
              </div>
            </div>
          </div>
        </AnimatedSection>

        {/* Visual Contingent Composition Diagram */}
        <AnimatedSection delay={0.12} className="mt-6">
          <div className="rounded-xl border border-white/10 bg-[#150B36] p-6 sm:p-8">
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
              <div className="lg:max-w-sm">
                <p className="text-xs font-semibold text-[#C9A84C] tracking-wide uppercase">
                  Struktur Kontingen Madrasah
                </p>
                <p className="mt-1.5 text-base font-bold text-white">
                  1 Madrasah = 12 Peserta (6 Putra · 6 Putri)
                </p>
                <p className="mt-1.5 text-xs sm:text-sm text-[#B99AE1] leading-relaxed">
                  Tiga cabang perlombaan resmi MYF 2027. Pembagian detail peserta di tiap cabang
                  mengikuti arahan dan konfirmasi panitia.
                </p>
              </div>

              <div className="flex-1 grid grid-cols-1 sm:grid-cols-3 gap-3">
                {COMPETITIONS.map((branch) => (
                  <div
                    key={branch.id}
                    className="rounded-lg border border-white/12 bg-[#231456]/60 px-4 py-3.5 flex items-center justify-between gap-3"
                  >
                    <div>
                      <span className="font-mono tabular-nums text-xs text-[#E2C675]">
                        {branch.index}
                      </span>
                      <p className="text-sm font-semibold text-white mt-0.5">{branch.shortName}</p>
                    </div>
                    <span className="text-[11px] text-[#CFC0E8]">Cabang Resmi</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </AnimatedSection>

        {/* 4 Detailed Requirement Categories */}
        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6">
          {REQUIREMENT_CATEGORIES.map((category, idx) => (
            <AnimatedSection key={category.id} delay={0.05 * idx}>
              <div className="h-full rounded-xl border border-white/12 bg-[#231356]/60 p-6 sm:p-8">
                <div className="flex items-baseline gap-3 mb-2">
                  <span className="font-mono tabular-nums text-xs font-semibold text-[#E2C675]">
                    {category.index}.
                  </span>
                  <h3 className="text-lg sm:text-xl font-bold text-white">{category.title}</h3>
                </div>
                <p className="text-xs sm:text-sm text-[#B99AE1] mb-5">{category.summary}</p>

                <ul className="space-y-3">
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
          ))}
        </div>

        {/* Direct Tally Registration Bar */}
        <AnimatedSection
          delay={0.14}
          className="mt-12 rounded-xl border border-[#C9A84C]/35 bg-gradient-to-r from-[#2D1B69] to-[#3B2186] p-7 sm:p-9 flex flex-col md:flex-row md:items-center md:justify-between gap-6"
        >
          <div className="max-w-xl">
            <h3 className="text-xl sm:text-2xl font-bold text-white">
              Siap Mendaftarkan Kontingen Madrasah Anda?
            </h3>
            <p className="mt-2 text-sm sm:text-base text-[#D7C7F0]">
              Seluruh pendaftaran kontingen dilakukan melalui formulir resmi Tally. Siapkan data
              12 peserta (6 putra &amp; 6 putri) sebelum mengisi formulir.
            </p>
          </div>
          <RegisterAction label="Daftar Sekarang" variant="gold" className="w-full md:w-auto" />
        </AnimatedSection>
      </div>
    </section>
  );
}
