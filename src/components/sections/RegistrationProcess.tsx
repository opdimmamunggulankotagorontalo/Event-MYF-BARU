import React from 'react';
import { Info } from 'lucide-react';
import { REGISTRATION_STEPS } from '../../data/requirements';
import { AnimatedSection } from '../shared/AnimatedSection';
import { SectionHeading } from '../ui/SectionHeading';

export function RegistrationProcess() {
  return (
    <section id="process" className="bg-[#FAF7FE] text-[#1E1148] py-20 sm:py-28 lg:py-32">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <AnimatedSection>
          <SectionHeading
            index="05"
            eyebrow="Alur Pendaftaran"
            title="Cara Mengikuti MYF 2027."
            subtitle="Lima langkah terstruktur mulai dari mempelajari ketentuan hingga status kontingen madrasah Anda terverifikasi resmi oleh panitia."
            theme="light"
          />
        </AnimatedSection>

        {/* 5-Step Modern Process Diagram */}
        <div className="mt-14 relative">
          {/* Desktop Connecting Line */}
          <div
            aria-hidden="true"
            className="hidden lg:block absolute top-6 left-6 right-6 h-px bg-[#2D1B69]/18"
          />

          <ol className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-6">
            {REGISTRATION_STEPS.map((item, idx) => (
              <AnimatedSection
                key={item.step}
                delay={idx * 0.06}
                className="relative flex flex-col"
              >
                <div className="flex items-center gap-3 mb-5">
                  <div className="relative z-10 flex h-12 w-12 items-center justify-center rounded-full border border-[#C9A84C] bg-[#2D1B69] font-mono tabular-nums text-sm font-bold text-[#E2C675] shrink-0">
                    {item.step}
                  </div>
                  <div className="h-px flex-1 bg-[#2D1B69]/15 lg:hidden" aria-hidden="true" />
                </div>

                <h3 className="text-xl font-extrabold tracking-tight text-[#1E1148]">
                  {item.title}
                </h3>
                <p className="mt-0.5 text-xs font-semibold text-[#6B3FA0]">{item.subtitle}</p>
                <p className="mt-3 text-sm text-[#4A3870] leading-relaxed">{item.description}</p>
              </AnimatedSection>
            ))}
          </ol>
        </div>

        {/* Important Verification Notice */}
        <AnimatedSection
          delay={0.14}
          className="mt-14 rounded-xl border border-[#2D1B69]/15 bg-[#F0E8FB] px-6 py-5 flex items-start gap-3.5"
        >
          <Info className="w-5 h-5 text-[#6B3FA0] shrink-0 mt-0.5" />
          <p className="text-sm text-[#2D1B69] leading-relaxed">
            <span className="font-bold">Catatan Verifikasi:</span> Pengiriman formulir Tally tidak
            otomatis berarti pendaftaran telah diverifikasi atau diterima secara resmi. Pendaftaran
            dinyatakan resmi setelah peserta melakukan konfirmasi melalui WhatsApp narahubung,
            melampirkan bukti pembayaran, dan menerima verifikasi manual dari panitia MYF 2027.
          </p>
        </AnimatedSection>
      </div>
    </section>
  );
}
