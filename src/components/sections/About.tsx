import React from 'react';
import { SITE_CONFIG } from '../../config/site';
import { ABOUT_CONTENT } from '../../data/requirements';
import { AnimatedSection } from '../shared/AnimatedSection';
import { SectionHeading } from '../ui/SectionHeading';

export function About() {
  return (
    <section id="about" className="bg-[#F5F0FC] text-[#1E1148] py-20 sm:py-28 lg:py-32">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        {/* Editorial Asymmetric Intro */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <AnimatedSection className="lg:col-span-6">
            <SectionHeading
              index="01"
              eyebrow="Tentang Festival"
              title={ABOUT_CONTENT.title}
              subtitle={ABOUT_CONTENT.leadDescription}
              theme="light"
            />
          </AnimatedSection>

          <AnimatedSection delay={0.1} className="lg:col-span-6 lg:pt-8">
            <blockquote className="border-y border-[#2D1B69]/18 py-7 sm:py-8">
              <p className="font-serif italic text-2xl sm:text-3xl lg:text-[2rem] text-[#2D1B69] leading-[1.3]">
                &ldquo;{ABOUT_CONTENT.pullStatement}&rdquo;
              </p>
              <footer className="mt-5 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs sm:text-sm font-medium text-[#6B3FA0]">
                <span>{SITE_CONFIG.eventName} 2027</span>
                <span aria-hidden="true">·</span>
                <span>{SITE_CONFIG.organizer.period}</span>
              </footer>
            </blockquote>
          </AnimatedSection>
        </div>

        {/* 5 Editorial Chapters Separated by Hairlines */}
        <div className="mt-16 sm:mt-20 border-t border-[#2D1B69]/15 divide-y divide-[#2D1B69]/12">
          {ABOUT_CONTENT.pillars.map((pillar, idx) => (
            <AnimatedSection
              key={pillar.index}
              delay={idx * 0.05}
              className="py-7 sm:py-9 grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 items-baseline"
            >
              <div className="md:col-span-5 flex items-baseline gap-4">
                <span className="font-mono tabular-nums text-xs sm:text-sm font-semibold text-[#A68632]">
                  {pillar.index}.
                </span>
                <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-[#1E1148]">
                  {pillar.title}
                </h3>
              </div>
              <div className="md:col-span-7">
                <p className="text-sm sm:text-base text-[#4A3870] leading-[1.7] max-w-[65ch]">
                  {pillar.body}
                </p>
              </div>
            </AnimatedSection>
          ))}
        </div>

        {/* Organizer Identity Anchor Strip */}
        <AnimatedSection
          delay={0.12}
          className="mt-12 rounded-xl bg-[#2D1B69] px-6 py-7 sm:px-9 sm:py-8 text-[#F5F0FC] flex flex-col md:flex-row md:items-center md:justify-between gap-5"
        >
          <div>
            <p className="text-xs font-medium text-[#E2C675] tracking-wide">
              Diselenggarakan Oleh
            </p>
            <p className="mt-1 text-lg sm:text-xl font-bold text-white">
              {SITE_CONFIG.organizer.organization} — {SITE_CONFIG.organizer.period}
            </p>
            <p className="mt-0.5 text-sm text-[#CFC0E8]">
              {SITE_CONFIG.organizer.institution}
            </p>
          </div>
          <div className="md:text-right border-t md:border-t-0 pt-4 md:pt-0 border-white/12">
            <p className="text-xs text-[#B99AE1]">Slogan Organisasi</p>
            <p className="mt-1 font-serif italic text-lg sm:text-xl text-[#E2C675]">
              &ldquo;{SITE_CONFIG.organizer.slogan}&rdquo;
            </p>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}
