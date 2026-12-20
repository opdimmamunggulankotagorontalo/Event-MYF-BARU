import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, ChevronDown } from 'lucide-react';
import { FAQ_ITEMS } from '../../data/faq';
import { AnimatedSection } from '../shared/AnimatedSection';
import { SectionHeading } from '../ui/SectionHeading';

export function FAQ() {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0]?.id ?? null);

  const toggleItem = (id: string) => {
    setOpenId((current) => (current === id ? null : id));
  };

  return (
    <section id="faq" className="bg-[#F5F0FC] text-[#1E1148] py-16 sm:py-28 lg:py-32">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 lg:gap-14 items-start">
          {/* Left Sticky Editorial Intro */}
          <AnimatedSection className="lg:col-span-4 lg:sticky lg:top-28">
            <SectionHeading
              index="07"
              eyebrow="Pusat Informasi"
              title="Pertanyaan yang Sering Diajukan."
              subtitle="Jawaban resmi seputar pelaksanaan, sasaran peserta, cabang lomba, biaya pendaftaran, dan mekanisme konfirmasi panitia."
              theme="light"
            />

            <div className="mt-6 sm:mt-8 pt-5 sm:pt-6 border-t border-[#2D1B69]/15">
              <p className="text-sm font-semibold text-[#1E1148]">Masih memiliki pertanyaan lain?</p>
              <p className="mt-1.5 text-sm text-[#4A3870] leading-relaxed">
                Hubungi narahubung resmi OPDIM VISTARA 2026/2027 untuk informasi teknis lebih lanjut.
              </p>
              <a
                href="#contact"
                className="mt-3 min-h-[44px] inline-flex items-center gap-2 text-sm font-bold text-[#2D1B69] hover:text-[#6B3FA0] transition-colors"
              >
                <span>Hubungi Panitia</span>
                <ArrowRight className="w-4 h-4 text-[#8A6B1E]" />
              </a>
            </div>
          </AnimatedSection>

          {/* Right Interactive Accordion */}
          <AnimatedSection delay={0.08} className="lg:col-span-8">
            <div className="border-t border-[#2D1B69]/16 divide-y divide-[#2D1B69]/14">
              {FAQ_ITEMS.map((item, idx) => {
                const isOpen = openId === item.id;
                const panelId = `${item.id}-panel`;

                return (
                  <div key={item.id}>
                    <button
                      type="button"
                      onClick={() => toggleItem(item.id)}
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      className="w-full min-h-[56px] py-4 sm:py-5 flex items-center justify-between gap-4 text-left group cursor-pointer"
                    >
                      <span className="flex items-baseline gap-3 sm:gap-3.5 pr-1">
                        <span className="font-mono tabular-nums text-xs font-semibold text-[#8A6B1E] shrink-0">
                          {String(idx + 1).padStart(2, '0')}
                        </span>
                        <span className="text-[15px] sm:text-lg font-bold text-[#1E1148] group-hover:text-[#6B3FA0] transition-colors leading-snug">
                          {item.question}
                        </span>
                      </span>

                      <span
                        aria-hidden="true"
                        className={`inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition-all duration-200 ${
                          isOpen
                            ? 'border-[#2D1B69] bg-[#2D1B69] text-[#E2C675] rotate-180'
                            : 'border-[#2D1B69]/20 text-[#2D1B69] group-hover:border-[#2D1B69]/50'
                        }`}
                      >
                        <ChevronDown className="w-4 h-4" />
                      </span>
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          id={panelId}
                          role="region"
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                          className="overflow-hidden"
                        >
                          <div className="pb-5 pl-7 sm:pl-9 pr-2 sm:pr-10">
                            <p className="text-sm sm:text-base text-[#4A3870] leading-[1.7]">
                              {item.answer}
                            </p>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}
