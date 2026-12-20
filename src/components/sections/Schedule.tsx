import React, { useState } from 'react';
import { Calendar, Clock, Users } from 'lucide-react';
import {
  SCHEDULE_ITEMS,
  SCHEDULE_META,
  SCHEDULE_PHASES,
  SchedulePhase,
} from '../../data/schedule';
import { AnimatedSection } from '../shared/AnimatedSection';
import { SectionHeading } from '../ui/SectionHeading';

export function Schedule() {
  const [activePhase, setActivePhase] = useState<SchedulePhase>('all');

  const filteredItems =
    activePhase === 'all'
      ? SCHEDULE_ITEMS
      : SCHEDULE_ITEMS.filter((item) => item.phase === activePhase);

  return (
    <section id="schedule" className="bg-[#F5F0FC] text-[#1E1148] py-16 sm:py-28 lg:py-32">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-5 sm:gap-8">
          <AnimatedSection>
            <SectionHeading
              index="03"
              eyebrow="Rundown Resmi"
              title={SCHEDULE_META.sectionTitle}
              subtitle={SCHEDULE_META.subtitle}
              theme="light"
            />
          </AnimatedSection>

          <AnimatedSection delay={0.1} className="flex flex-col sm:items-start lg:items-end gap-1.5">
            <div className="inline-flex items-center gap-2 text-sm font-bold text-[#2D1B69]">
              <Calendar className="w-4 h-4 text-[#8A6B1E] shrink-0" />
              <span>
                {SCHEDULE_META.eventDate} · {SCHEDULE_META.eventHours}
              </span>
            </div>
            <p className="text-xs sm:text-sm text-[#5B4785] lg:text-right">
              {SCHEDULE_META.timezoneNote}
            </p>
          </AnimatedSection>
        </div>

        {/* Interactive Phase Filter Bar — Horizontal Scroll on Mobile, Inline on Desktop */}
        <AnimatedSection delay={0.12} className="mt-8 sm:mt-10 -mx-4 px-4 sm:mx-0 sm:px-0">
          <div
            role="tablist"
            aria-label="Filter sesi jadwal kegiatan"
            className="flex sm:inline-flex items-center gap-1.5 overflow-x-auto no-scrollbar rounded-lg bg-[#EAE0F8] p-1.5 border border-[#2D1B69]/10"
          >
            {SCHEDULE_PHASES.map((phase) => {
              const isActive = activePhase === phase.id;
              return (
                <button
                  key={phase.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActivePhase(phase.id)}
                  className={`min-h-[44px] px-4 py-2 text-xs sm:text-sm font-semibold rounded-md transition-all duration-200 cursor-pointer whitespace-nowrap shrink-0 ${
                    isActive
                      ? 'bg-[#2D1B69] text-white shadow-sm'
                      : 'text-[#4A3870] hover:text-[#1E1148] hover:bg-white/60'
                  }`}
                >
                  {phase.label}
                </button>
              );
            })}
          </div>
        </AnimatedSection>

        {/* Responsive Timeline (Vertical Rail on Mobile, Architectural 12-Col Rail on Desktop) */}
        <div className="mt-10 sm:mt-12 relative">
          {/* Continuous Vertical Line */}
          <div
            aria-hidden="true"
            className="absolute left-3.5 sm:left-4 top-2 bottom-2 w-px bg-[#2D1B69]/18 lg:left-[33.333%]"
          />

          <div className="space-y-6 sm:space-y-9">
            {filteredItems.map((item, idx) => {
              const isLast = idx === filteredItems.length - 1;
              return (
                <AnimatedSection
                  key={item.id}
                  delay={idx * 0.04}
                  className="relative grid grid-cols-1 lg:grid-cols-12 gap-2.5 sm:gap-3.5 lg:gap-8 pl-10 sm:pl-12 lg:pl-0"
                >
                  {/* Node Marker */}
                  <div
                    aria-hidden="true"
                    className="absolute left-0 top-0.5 lg:left-[33.333%] lg:-translate-x-1/2 flex h-7 w-7 sm:h-8 sm:w-8 items-center justify-center rounded-full border border-[#C9A84C] bg-[#F5F0FC] font-mono tabular-nums text-[11px] sm:text-xs font-bold text-[#2D1B69]"
                  >
                    {item.step}
                  </div>

                  {/* Left Column (Time & Phase) */}
                  <div className="lg:col-span-4 lg:pr-10 lg:text-right pt-0.5">
                    <div className="inline-flex lg:flex lg:justify-end items-center gap-1.5 text-sm font-bold text-[#2D1B69]">
                      <Clock className="w-3.5 h-3.5 text-[#8A6B1E] shrink-0" />
                      <span className="font-mono tabular-nums">{item.time}</span>
                    </div>
                    <p className="mt-0.5 sm:mt-1 text-xs font-medium text-[#6B3FA0]">
                      {item.phaseLabel}
                    </p>
                  </div>

                  {/* Right Column (Agenda Details) */}
                  <div
                    className={`lg:col-span-8 lg:pl-10 ${
                      isLast ? 'pb-0' : 'pb-6 border-b border-[#2D1B69]/10'
                    }`}
                  >
                    <h3 className="text-lg sm:text-2xl font-bold tracking-tight text-[#1E1148]">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 sm:mt-2 text-sm sm:text-base text-[#4A3870] leading-relaxed max-w-[65ch]">
                      {item.description}
                    </p>
                    <div className="mt-2.5 sm:mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-[#6B3FA0]">
                      <Users className="w-3.5 h-3.5 text-[#8A6B1E]" />
                      <span>{item.participants}</span>
                    </div>
                  </div>
                </AnimatedSection>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
