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
    <section id="schedule" className="bg-[#F5F0FC] text-[#1E1148] py-20 sm:py-28 lg:py-32">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8">
          <AnimatedSection>
            <SectionHeading
              index="03"
              eyebrow="Rundown Resmi"
              title={SCHEDULE_META.sectionTitle}
              subtitle={SCHEDULE_META.subtitle}
              theme="light"
            />
          </AnimatedSection>

          <AnimatedSection delay={0.1} className="flex flex-col sm:items-start lg:items-end gap-2">
            <div className="inline-flex items-center gap-2 text-sm font-bold text-[#2D1B69]">
              <Calendar className="w-4 h-4 text-[#A68632]" />
              <span>
                {SCHEDULE_META.eventDate} · {SCHEDULE_META.eventHours}
              </span>
            </div>
            <p className="text-xs sm:text-sm text-[#5B4785] lg:text-right">
              {SCHEDULE_META.timezoneNote}
            </p>
          </AnimatedSection>
        </div>

        {/* Interactive Phase Filter Bar */}
        <AnimatedSection delay={0.12} className="mt-10">
          <div
            role="tablist"
            aria-label="Filter sesi jadwal kegiatan"
            className="inline-flex flex-wrap items-center gap-1.5 rounded-lg bg-[#EAE0F8] p-1.5 border border-[#2D1B69]/10"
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
                  className={`px-4 py-2 text-xs sm:text-sm font-semibold rounded-md transition-all duration-200 cursor-pointer whitespace-nowrap shrink-0 ${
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
        <div className="mt-12 relative">
          {/* Continuous Vertical Line */}
          <div
            aria-hidden="true"
            className="absolute left-4 top-2 bottom-2 w-px bg-[#2D1B69]/18 lg:left-[33.333%]"
          />

          <div className="space-y-7 sm:space-y-9">
            {filteredItems.map((item, idx) => (
              <AnimatedSection
                key={item.id}
                delay={idx * 0.04}
                className="relative grid grid-cols-1 lg:grid-cols-12 gap-3.5 lg:gap-8 pl-12 lg:pl-0"
              >
                {/* Node Marker */}
                <div
                  aria-hidden="true"
                  className="absolute left-0 top-1 lg:left-[33.333%] lg:-translate-x-1/2 flex h-8 w-8 items-center justify-center rounded-full border border-[#C9A84C] bg-[#F5F0FC] font-mono tabular-nums text-xs font-bold text-[#2D1B69]"
                >
                  {item.step}
                </div>

                {/* Left Column (Time & Phase) */}
                <div className="lg:col-span-4 lg:pr-10 lg:text-right pt-0.5">
                  <div className="inline-flex lg:flex lg:justify-end items-center gap-1.5 text-sm font-bold text-[#2D1B69]">
                    <Clock className="w-3.5 h-3.5 text-[#A68632] shrink-0" />
                    <span className="font-mono tabular-nums">{item.time}</span>
                  </div>
                  <p className="mt-1 text-xs font-medium text-[#6B3FA0]">{item.phaseLabel}</p>
                </div>

                {/* Right Column (Agenda Details) */}
                <div className="lg:col-span-8 lg:pl-10 pb-6 border-b border-[#2D1B69]/10 last:border-b-0">
                  <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-[#1E1148]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm sm:text-base text-[#4A3870] leading-relaxed max-w-[65ch]">
                    {item.description}
                  </p>
                  <div className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-[#6B3FA0]">
                    <Users className="w-3.5 h-3.5 text-[#A68632]" />
                    <span>{item.participants}</span>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
