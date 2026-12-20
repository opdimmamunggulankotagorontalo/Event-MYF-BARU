import React, { useEffect, useState } from 'react';
import { SITE_CONFIG } from '../../config/site';

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isLive: boolean;
}

function calculateTimeLeft(targetISO: string): TimeLeft {
  const diff = new Date(targetISO).getTime() - Date.now();
  if (diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, isLive: true };
  }

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);

  return { days, hours, minutes, seconds, isLive: false };
}

export function Countdown() {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>(() =>
    calculateTimeLeft(SITE_CONFIG.eventDateISO)
  );

  useEffect(() => {
    const timer = window.setInterval(() => {
      setTimeLeft(calculateTimeLeft(SITE_CONFIG.eventDateISO));
    }, 1000);
    return () => window.clearInterval(timer);
  }, []);

  if (timeLeft.isLive) {
    return (
      <div className="rounded-xl border border-[#C9A84C]/35 bg-[#231456]/75 px-6 py-5 text-center">
        <p className="font-serif italic text-xl sm:text-2xl text-[#E2C675]">
          Muhammadiyah Youth Festival 2027 Sedang Berlangsung
        </p>
        <p className="mt-1 text-xs sm:text-sm text-[#CFC0E8]">
          {SITE_CONFIG.eventDateDisplay} · {SITE_CONFIG.eventLocationShort}
        </p>
      </div>
    );
  }

  const units = [
    { label: 'Hari', value: String(timeLeft.days).padStart(2, '0') },
    { label: 'Jam', value: String(timeLeft.hours).padStart(2, '0') },
    { label: 'Menit', value: String(timeLeft.minutes).padStart(2, '0') },
    { label: 'Detik', value: String(timeLeft.seconds).padStart(2, '0') },
  ];

  return (
    <div
      aria-label="Hitung mundur menuju Muhammadiyah Youth Festival Sabtu, 23 Januari 2027 pukul 07.00 WITA"
      className="grid grid-cols-4 divide-x divide-white/10 rounded-xl border border-white/12 bg-[#1D104A]/80 backdrop-blur-md"
    >
      {units.map((unit) => (
        <div
          key={unit.label}
          className="min-w-0 px-1.5 py-3.5 sm:px-6 sm:py-5 text-center flex flex-col items-center justify-center"
        >
          <span className="font-mono tabular-nums text-xl sm:text-3xl lg:text-4xl font-semibold tracking-tight text-white">
            {unit.value}
          </span>
          <span className="mt-1 sm:mt-1.5 text-[11px] sm:text-xs font-medium text-[#B99AE1]">
            {unit.label}
          </span>
        </div>
      ))}
    </div>
  );
}
