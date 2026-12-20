import React from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowDown, MapPin } from 'lucide-react';
import { SITE_CONFIG } from '../../config/site';
import { OfficialBrandLockup, VistaraMascot } from '../ui/BrandEmblem';
import { RegisterAction } from '../ui/RegisterAction';
import { Countdown } from '../ui/Countdown';
import heroBgDesktopUrl from '../../assets/images/latar-background-desktop.webp';
import heroBgMobileUrl from '../../assets/images/latar-background-mobile.webp';

const PARTICLES = [
  { top: '16%', left: '12%', size: 3, delay: 0, duration: 7 },
  { top: '28%', left: '84%', size: 4, delay: 1.2, duration: 8.5 },
  { top: '62%', left: '8%', size: 2.5, delay: 0.7, duration: 9 },
  { top: '44%', left: '91%', size: 3, delay: 2.1, duration: 7.5 },
  { top: '76%', left: '78%', size: 3.5, delay: 1.6, duration: 8 },
  { top: '20%', left: '66%', size: 2.5, delay: 2.8, duration: 9.5 },
];

export function Hero() {
  const prefersReducedMotion = useReducedMotion();

  const reveal = (delay = 0) =>
    prefersReducedMotion
      ? {}
      : {
          initial: { opacity: 0, y: 18 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.65, delay, ease: [0.16, 1, 0.3, 1] as const },
        };

  return (
    <section
      id="top"
      className="relative overflow-hidden bg-[#170C3B] pt-24 pb-14 sm:pt-36 sm:pb-24 lg:pt-40 lg:pb-28"
    >
      {/* Atmospheric Background Photo (Mobile & Desktop) + Royal Purple Radial Lighting */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        {/* Official Responsive Background Photos (Low Opacity + Smooth Bottom Fade) */}
        <div className="absolute inset-0 [mask-image:linear-gradient(to_bottom,rgba(0,0,0,0.95)_0%,rgba(0,0,0,0.72)_48%,rgba(0,0,0,0.18)_82%,transparent_100%)] [-webkit-mask-image:linear-gradient(to_bottom,rgba(0,0,0,0.95)_0%,rgba(0,0,0,0.72)_48%,rgba(0,0,0,0.18)_82%,transparent_100%)]">
          <picture className="block h-full w-full">
            <source media="(min-width: 768px)" srcSet={heroBgDesktopUrl} />
            <img
              src={heroBgMobileUrl}
              alt=""
              width={1067}
              height={1600}
              loading="eager"
              decoding="async"
              className="h-full w-full object-cover object-[center_45%] md:object-[center_24%] opacity-[0.18] md:opacity-[0.16] mix-blend-luminosity"
            />
          </picture>
          <div className="absolute inset-0 bg-gradient-to-b from-[#170C3B]/55 via-[#170C3B]/45 to-[#170C3B]" />
          <div className="hidden lg:block absolute inset-0 bg-gradient-to-r from-[#170C3B]/70 via-[#170C3B]/25 to-[#170C3B]/65" />
        </div>

        <div className="animate-ambient absolute -top-32 left-1/2 -translate-x-1/2 h-[540px] w-[960px] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(107,63,160,0.48)_0%,rgba(45,27,105,0.22)_48%,transparent_75%)] blur-2xl" />
        <div className="absolute -bottom-40 right-[-10%] h-[420px] w-[520px] rounded-full bg-[radial-gradient(circle_at_center,rgba(201,168,76,0.14)_0%,transparent_70%)] blur-3xl" />

        {/* Architectural Geometric Lattice SVG */}
        <svg
          className="absolute inset-0 h-full w-full opacity-[0.18]"
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="xMidYMid slice"
        >
          <defs>
            <pattern id="myf-grid" width="80" height="80" patternUnits="userSpaceOnUse">
              <path
                d="M 80 0 L 0 0 0 80"
                fill="none"
                stroke="#B99AE1"
                strokeOpacity="0.22"
                strokeWidth="0.75"
              />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#myf-grid)" />
          <circle
            cx="82%"
            cy="26%"
            r="260"
            fill="none"
            stroke="#C9A84C"
            strokeOpacity="0.28"
            strokeWidth="1"
          />
          <circle
            cx="82%"
            cy="26%"
            r="175"
            fill="none"
            stroke="#B99AE1"
            strokeOpacity="0.2"
            strokeWidth="0.85"
            strokeDasharray="4 6"
          />
          <path
            d="M 82% 8% L 86% 26% L 82% 44% L 78% 26% Z"
            fill="none"
            stroke="#C9A84C"
            strokeOpacity="0.18"
            strokeWidth="0.85"
          />
        </svg>

        {/* Subtle Floating Golden Particles */}
        {!prefersReducedMotion &&
          PARTICLES.map((p, idx) => (
            <motion.span
              key={idx}
              style={{
                top: p.top,
                left: p.left,
                width: p.size,
                height: p.size,
              }}
              animate={{
                y: [0, -14, 0],
                opacity: [0.25, 0.75, 0.25],
              }}
              transition={{
                duration: p.duration,
                delay: p.delay,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
              className="hidden sm:block absolute rounded-full bg-[#E2C675]"
            />
          ))}
      </div>

      {/* Hero Foreground Content */}
      <div className="relative z-10 mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        {/* Main Monumental Composition */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-10 items-end">
          <div className="lg:col-span-7">
            <motion.p
              {...reveal(0.08)}
              className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold tracking-[0.1em] text-[#C9A84C] mb-4 uppercase"
            >
              <MapPin className="w-3.5 h-3.5 shrink-0" />
              <span>{SITE_CONFIG.eventLocationFull}</span>
            </motion.p>

            <motion.h1
              {...reveal(0.14)}
              className="font-extrabold tracking-tight text-white leading-[1.04] text-[clamp(1.75rem,7vw,4.35rem)] uppercase"
            >
              <span className="block">Muhammadiyah</span>
              <span className="block">Youth Festival</span>
              <span className="mt-1 inline-flex items-baseline gap-4">
                <span className="text-[#E2C675]">2027</span>
                <span
                  aria-hidden="true"
                  className="hidden sm:inline-block h-[2px] w-20 bg-gradient-to-r from-[#C9A84C] to-transparent align-middle"
                />
              </span>
            </motion.h1>

            <motion.p
              {...reveal(0.22)}
              className="mt-6 font-serif italic text-xl sm:text-2xl lg:text-[1.75rem] text-[#E6DAF8] leading-snug max-w-2xl"
            >
              &ldquo;{SITE_CONFIG.theme}&rdquo;
            </motion.p>

            <motion.p
              {...reveal(0.28)}
              className="mt-4 text-sm sm:text-base text-[#C4B2E3] leading-relaxed max-w-xl"
            >
              Festival dan ajang kompetisi antarpelajar{' '}
              <span className="text-white font-medium">
                {SITE_CONFIG.participation.schoolEligibility}
              </span>{' '}
              yang diselenggarakan oleh {SITE_CONFIG.organizer.organization} (
              {SITE_CONFIG.organizer.period}), {SITE_CONFIG.organizer.institution}.
            </motion.p>

            {/* Primary & Secondary CTAs */}
            <motion.div
              {...reveal(0.34)}
              className="mt-8 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5"
            >
              <RegisterAction label="Daftar Sekarang" variant="gold" />
              <a
                href="#about"
                className="min-h-[48px] inline-flex items-center justify-center gap-2 rounded-lg border border-white/20 bg-white/[0.04] px-6 py-3.5 text-sm sm:text-base font-medium text-[#F5F0FC] hover:bg-white/10 hover:border-white/35 transition-all duration-200 whitespace-nowrap shrink-0"
              >
                <span>Pelajari Festival</span>
                <ArrowDown className="w-4 h-4 text-[#C9A84C]" />
              </a>
            </motion.div>
          </div>

          {/* Right Editorial Summary Column (Official Brand Assets & Figures) */}
          <motion.div
            {...reveal(0.32)}
            className="lg:col-span-5 lg:pb-1 border-t lg:border-t-0 lg:border-l border-white/12 pt-6 lg:pt-0 lg:pl-8 space-y-5"
          >
            <div className="flex items-center justify-between gap-3 sm:gap-4">
              <div className="min-w-0 space-y-3">
                <OfficialBrandLockup theme="dark" size="md" priority />
                <div>
                  <p className="text-xs font-medium text-[#B99AE1]">Penyelenggara Resmi</p>
                  <p className="mt-0.5 text-sm sm:text-base font-semibold text-white">
                    {SITE_CONFIG.organizer.fullPeriodLabel}
                  </p>
                  <p className="text-xs sm:text-sm text-[#CFC0E8] leading-snug">
                    {SITE_CONFIG.organizer.institution}
                  </p>
                </div>
              </div>

              {/* Official Transparent VISTARA Mascot */}
              <div className="relative shrink-0 self-end">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 -m-3 rounded-full bg-[radial-gradient(circle,rgba(132,92,188,0.34)_0%,rgba(201,168,76,0.12)_50%,transparent_75%)] blur-lg"
                />
                <VistaraMascot
                  className="relative h-28 sm:h-36 lg:h-40 w-auto"
                  priority
                />
              </div>
            </div>

            <div className="h-px bg-white/10" />

            <div className="grid grid-cols-3 gap-2.5 sm:gap-4">
              <div className="min-w-0">
                <p className="font-mono tabular-nums text-xl sm:text-2xl font-bold text-[#E2C675]">15</p>
                <p className="mt-0.5 text-[11px] sm:text-xs text-[#C4B2E3] leading-snug">Target Madrasah</p>
              </div>
              <div className="min-w-0">
                <p className="font-mono tabular-nums text-xl sm:text-2xl font-bold text-white">12</p>
                <p className="mt-0.5 text-[11px] sm:text-xs text-[#C4B2E3] leading-snug">Peserta / Sekolah</p>
              </div>
              <div className="min-w-0">
                <p className="font-mono tabular-nums text-xl sm:text-2xl font-bold text-white">03</p>
                <p className="mt-0.5 text-[11px] sm:text-xs text-[#C4B2E3] leading-snug">Cabang Lomba</p>
              </div>
            </div>

            <div className="rounded-lg border border-white/10 bg-white/[0.03] px-4 py-3 space-y-1">
              <p className="text-xs text-[#B99AE1]">Biaya Pendaftaran Resmi</p>
              <p className="font-mono tabular-nums text-base font-bold text-[#E2C675]">
                {SITE_CONFIG.participation.registrationFeeDisplay}
              </p>
              <p className="text-[11px] text-[#CFC0E8]">
                6 peserta putra &amp; 6 peserta putri per madrasah · PBB, Tari &amp; Yel-Yel
              </p>
            </div>
          </motion.div>
        </div>

        {/* Full-Width Countdown Row Below Hero Split */}
        <motion.div
          {...reveal(0.4)}
          className="mt-12 sm:mt-16 pt-8 border-t border-white/12 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center"
        >
          <div className="lg:col-span-4">
            <p className="text-xs font-semibold tracking-wider text-[#C9A84C]">
              Menuju Pembukaan Acara
            </p>
            <p className="mt-1 text-lg sm:text-xl font-bold text-white">
              {SITE_CONFIG.eventDateDisplay}
            </p>
            <p className="mt-0.5 text-xs sm:text-sm text-[#B99AE1]">
              Mulai 07.00 WITA (Asia/Makassar) · Hingga 22.00 WITA
            </p>
          </div>
          <div className="lg:col-span-8">
            <Countdown />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
