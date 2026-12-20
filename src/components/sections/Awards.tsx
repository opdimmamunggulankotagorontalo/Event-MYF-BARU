import React from 'react';
import { Award, CheckCircle2, FileCheck2, Info } from 'lucide-react';
import { AWARDS_CONTENT } from '../../data/requirements';
import { AnimatedSection } from '../shared/AnimatedSection';
import { SectionHeading } from '../ui/SectionHeading';

export function Awards() {
  return (
    <section
      id="awards"
      className="bg-[#1F114C] text-[#F5F0FC] py-16 sm:py-28 border-y border-white/10"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <AnimatedSection>
          <SectionHeading
            index="06"
            eyebrow="Apresiasi & Sertifikat"
            title={AWARDS_CONTENT.sectionTitle}
            subtitle={AWARDS_CONTENT.sectionSubtitle}
            theme="dark"
          />
        </AnimatedSection>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Winners Card */}
          <AnimatedSection delay={0.06}>
            <div className="h-full rounded-xl border border-[#C9A84C]/45 bg-gradient-to-br from-[#2B1768] to-[#211152] p-7 sm:p-8 flex flex-col justify-between">
              <div>
                <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-wider text-[#E2C675] uppercase">
                  <Award className="w-4 h-4 shrink-0" />
                  <span>{AWARDS_CONTENT.winners.badge}</span>
                </div>

                <h3 className="mt-3 text-xl sm:text-2xl font-extrabold text-white">
                  {AWARDS_CONTENT.winners.title}
                </h3>

                <p className="mt-2.5 text-sm text-[#D7C7F0] leading-relaxed">
                  {AWARDS_CONTENT.winners.description}
                </p>

                <ul className="mt-6 pt-5 border-t border-white/12 space-y-3">
                  {AWARDS_CONTENT.winners.items.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm sm:text-base text-white font-medium leading-relaxed"
                    >
                      <CheckCircle2 className="w-4 h-4 text-[#E2C675] shrink-0 mt-1" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </AnimatedSection>

          {/* All Participants Card */}
          <AnimatedSection delay={0.12}>
            <div className="h-full rounded-xl border border-white/14 bg-[#24145A]/80 p-7 sm:p-8 flex flex-col justify-between">
              <div>
                <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-wider text-[#B99AE1] uppercase">
                  <FileCheck2 className="w-4 h-4 text-[#C9A84C] shrink-0" />
                  <span>{AWARDS_CONTENT.participants.badge}</span>
                </div>

                <h3 className="mt-3 text-xl sm:text-2xl font-extrabold text-white">
                  {AWARDS_CONTENT.participants.title}
                </h3>

                <p className="mt-2.5 text-sm text-[#D7C7F0] leading-relaxed">
                  {AWARDS_CONTENT.participants.description}
                </p>

                <ul className="mt-6 pt-5 border-t border-white/12 space-y-3">
                  {AWARDS_CONTENT.participants.items.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm sm:text-base text-[#E5DAFA] font-medium leading-relaxed"
                    >
                      <CheckCircle2 className="w-4 h-4 text-[#C9A84C] shrink-0 mt-1" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </AnimatedSection>
        </div>

        <AnimatedSection
          delay={0.16}
          className="mt-6 rounded-xl border border-white/12 bg-[#160C38] px-5 py-4 flex items-start gap-3"
        >
          <Info className="w-4 h-4 text-[#C9A84C] shrink-0 mt-0.5" />
          <p className="text-xs sm:text-sm text-[#CFC0E8] leading-relaxed">
            {AWARDS_CONTENT.clarificationNote}
          </p>
        </AnimatedSection>
      </div>
    </section>
  );
}
