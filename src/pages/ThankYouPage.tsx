import React, { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'motion/react';
import {
  ArrowLeft,
  ArrowUpRight,
  Check,
  Copy,
  MessageCircle,
  ShieldAlert,
} from 'lucide-react';
import {
  OFFICIAL_CONTACTS,
  SITE_CONFIG,
  buildWhatsAppConfirmationMessage,
  getWhatsAppUrl,
} from '../config/site';
import { Navbar } from '../components/layout/Navbar';
import { Footer } from '../components/layout/Footer';
import { OfficialBrandLockup, VistaraMascot } from '../components/ui/BrandEmblem';
import { SeoHead } from '../components/shared/SeoHead';

const CONFIRMATION_STEPS = [
  {
    number: '01',
    text: 'Pilih salah satu tombol narahubung WhatsApp resmi panitia di bawah.',
  },
  {
    number: '02',
    text: 'Periksa pesan konfirmasi identitas kontingen lalu tekan kirim di WhatsApp.',
  },
  {
    number: '03',
    text: 'Lampirkan bukti pembayaran secara manual agar diverifikasi panitia.',
  },
];

export function ThankYouPage() {
  const prefersReducedMotion = useReducedMotion();

  const [schoolName, setSchoolName] = useState('');
  const [contingentLeader, setContingentLeader] = useState('');
  const [mentorName, setMentorName] = useState('');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const prefilledMessage = useMemo(
    () =>
      buildWhatsAppConfirmationMessage({
        schoolName,
        contingentLeader,
        mentorName,
      }),
    [schoolName, contingentLeader, mentorName]
  );

  const handleCopyMessage = async () => {
    try {
      await navigator.clipboard.writeText(prefilledMessage);
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#170C3B] text-[#F5F0FC]">
      <SeoHead
        title="Konfirmasi Pendaftaran | Muhammadiyah Youth Festival 2027"
        description="Langkah lanjutan konfirmasi pendaftaran kontingen dan pengiriman bukti pembayaran Muhammadiyah Youth Festival 2027 melalui WhatsApp resmi panitia OPDIM VISTARA."
        robots="noindex, follow"
      />
      <Navbar />

      <main id="main-content" className="relative flex-1 overflow-hidden pt-24 pb-16 sm:pt-36 sm:pb-28">
        {/* Celebratory Atmospheric Lighting */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
          <div className="absolute -top-24 left-1/2 -translate-x-1/2 h-[480px] w-[820px] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(107,63,160,0.42)_0%,rgba(201,168,76,0.12)_50%,transparent_75%)] blur-3xl" />
        </div>

        <div className="relative z-10 mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          {/* Animated Success Emblem & Confirmation Header */}
          <div className="text-center">
            <motion.div
              initial={prefersReducedMotion ? false : { scale: 0.72, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
              className="mx-auto mb-7 inline-flex h-20 w-20 items-center justify-center rounded-full border border-[#C9A84C]/55 bg-[#2A1766]/90 shadow-[0_0_48px_rgba(201,168,76,0.22)]"
            >
              <svg
                viewBox="0 0 48 48"
                fill="none"
                className="h-10 w-10"
                aria-hidden="true"
              >
                <motion.path
                  d="M12 24.5L20.5 33L36 16.5"
                  stroke="#E2C675"
                  strokeWidth="3.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  initial={prefersReducedMotion ? false : { pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 0.55, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
                />
              </svg>
            </motion.div>

            <motion.p
              initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.12 }}
              className="text-xs sm:text-sm font-semibold tracking-[0.14em] text-[#C9A84C] mb-3"
            >
              {SITE_CONFIG.eventName} {SITE_CONFIG.year} · {SITE_CONFIG.eventDateDisplay}
            </motion.p>

            <motion.h1
              initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.18 }}
              className="text-[clamp(1.65rem,6vw,3rem)] font-extrabold tracking-tight text-white leading-[1.1]"
            >
              FORMULIR BERHASIL DIKIRIM!
            </motion.h1>

            <motion.p
              initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.24 }}
              className="mt-4 font-serif italic text-lg sm:text-2xl text-[#E6DAF8]"
            >
              Terima kasih telah mendaftarkan kontingen Anda dalam Muhammadiyah Youth Festival 2027.
            </motion.p>

            <motion.p
              initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.3 }}
              className="mt-4 text-sm sm:text-base text-[#CFC0E8] leading-relaxed max-w-xl mx-auto"
            >
              Pengiriman formulir adalah langkah awal pendaftaran. Lanjutkan tahap konfirmasi
              berikut agar panitia dapat memverifikasi keikutsertaan madrasah Anda.
            </motion.p>
          </div>

          {/* SELESAIKAN KONFIRMASI PENDAFTARAN */}
          <motion.section
            aria-labelledby="next-step-heading"
            initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.35 }}
            className="mt-10 sm:mt-12 rounded-xl border border-white/15 bg-[#221254]/85 p-6 sm:p-9"
          >
            <p className="text-xs font-semibold tracking-[0.12em] text-[#E2C675] uppercase">
              SELESAIKAN KONFIRMASI PENDAFTARAN
            </p>
            <h2 id="next-step-heading" className="mt-2 text-xl sm:text-2xl font-bold text-white">
              Konfirmasi Pendaftaran &amp; Bukti Pembayaran via WhatsApp
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#D7C7F0] leading-relaxed">
              Setelah mengirimkan formulir, silakan hubungi salah satu narahubung resmi panitia
              melalui WhatsApp untuk melakukan konfirmasi pendaftaran dan mengirimkan bukti
              pembayaran.
            </p>

            {/* Three Steps */}
            <ol className="mt-7 grid grid-cols-1 sm:grid-cols-3 gap-4 border-y border-white/12 py-6">
              {CONFIRMATION_STEPS.map((step) => (
                <li key={step.number} className="space-y-1.5">
                  <span className="font-mono tabular-nums text-xs font-bold text-[#E2C675]">
                    {step.number}.
                  </span>
                  <p className="text-sm font-medium text-white leading-relaxed">{step.text}</p>
                </li>
              ))}
            </ol>

            {/* Optional Quick-Fill to Personalize Prefilled WhatsApp Message */}
            <div className="mt-7">
              <p className="text-xs font-semibold text-[#CFC0E8] mb-3">
                Opsional: Isi identitas di bawah agar langsung terisi di pesan WhatsApp Anda
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label
                    htmlFor="confirm-school"
                    className="block text-xs text-[#B99AE1] mb-1.5"
                  >
                    Nama Sekolah/Madrasah
                  </label>
                  <input
                    id="confirm-school"
                    type="text"
                    value={schoolName}
                    onChange={(e) => setSchoolName(e.target.value)}
                    placeholder="Contoh: MTs Muhammadiyah..."
                    className="w-full min-h-[48px] rounded-lg border border-white/15 bg-[#160C38] px-3.5 py-2.5 text-base sm:text-sm text-white placeholder:text-[#8E77B8] focus:border-[#C9A84C] focus:outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="confirm-leader"
                    className="block text-xs text-[#B99AE1] mb-1.5"
                  >
                    Nama Ketua Kontingen
                  </label>
                  <input
                    id="confirm-leader"
                    type="text"
                    value={contingentLeader}
                    onChange={(e) => setContingentLeader(e.target.value)}
                    placeholder="Nama ketua kontingen"
                    className="w-full min-h-[48px] rounded-lg border border-white/15 bg-[#160C38] px-3.5 py-2.5 text-base sm:text-sm text-white placeholder:text-[#8E77B8] focus:border-[#C9A84C] focus:outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="confirm-mentor"
                    className="block text-xs text-[#B99AE1] mb-1.5"
                  >
                    Nama Guru/Pendamping
                  </label>
                  <input
                    id="confirm-mentor"
                    type="text"
                    value={mentorName}
                    onChange={(e) => setMentorName(e.target.value)}
                    placeholder="Nama guru/pendamping"
                    className="w-full min-h-[48px] rounded-lg border border-white/15 bg-[#160C38] px-3.5 py-2.5 text-base sm:text-sm text-white placeholder:text-[#8E77B8] focus:border-[#C9A84C] focus:outline-none"
                  />
                </div>
              </div>
            </div>

            {/* Live Prefilled Message Preview */}
            <div className="mt-6 rounded-lg border border-white/10 bg-[#160C38] p-4 sm:p-5">
              <div className="flex items-center justify-between gap-3 mb-2">
                <span className="text-xs font-medium text-[#B99AE1]">
                  Pratinjau Pesan Konfirmasi WhatsApp
                </span>
                <button
                  type="button"
                  onClick={handleCopyMessage}
                  className="min-h-[44px] inline-flex items-center gap-1.5 px-2 -mr-2 text-xs font-semibold text-[#E2C675] hover:text-white transition-colors cursor-pointer whitespace-nowrap"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5" />
                      <span>Tersalin</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Salin Pesan</span>
                    </>
                  )}
                </button>
              </div>
              <span className="sr-only" aria-live="polite">
                {copied ? 'Pesan konfirmasi WhatsApp berhasil disalin' : ''}
              </span>
              <pre className="whitespace-pre-wrap font-sans text-xs sm:text-sm text-[#E5DAFA] leading-relaxed">
                {prefilledMessage}
              </pre>
            </div>

            {/* Dual Official Committee WhatsApp Buttons */}
            <div className="mt-7 space-y-3">
              <p className="text-xs font-semibold tracking-wide text-[#E2C675] uppercase">
                Pilih Salah Satu Narahubung Resmi Panitia:
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {OFFICIAL_CONTACTS.map((contact) => {
                  const whatsappHref = getWhatsAppUrl(prefilledMessage, contact.whatsappNumber);
                  return (
                    <a
                      key={contact.id}
                      href={whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex flex-col justify-between gap-3 rounded-xl border border-[#C9A84C]/55 bg-[#C9A84C] px-5 py-4 text-[#170C38] hover:bg-[#D9B95E] transition-all duration-200 shadow-[0_8px_28px_rgba(201,168,76,0.22)]"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <span className="block text-sm sm:text-base font-extrabold leading-snug">
                            {contact.name}
                          </span>
                          <span className="mt-0.5 block font-mono tabular-nums text-xs font-semibold text-[#2D1B69]">
                            {contact.phoneDisplay}
                          </span>
                        </div>
                        <ArrowUpRight className="w-4 h-4 shrink-0 mt-0.5" />
                      </div>
                      <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wide">
                        <MessageCircle className="w-4 h-4" />
                        <span>Konfirmasi via WhatsApp</span>
                      </span>
                    </a>
                  );
                })}
              </div>
            </div>

            {/* Back to Homepage Button & Official Organizer Seal */}
            <div className="mt-6 pt-5 border-t border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <Link
                to="/"
                className="min-h-[48px] inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-lg border border-white/20 bg-white/[0.04] px-6 py-3.5 text-sm font-semibold text-white hover:bg-white/10 transition-colors whitespace-nowrap"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Kembali ke Beranda</span>
              </Link>

              <div className="flex items-center gap-4 self-center sm:self-auto">
                <OfficialBrandLockup theme="dark" size="sm" />
                <VistaraMascot className="h-16 w-auto shrink-0" />
              </div>
            </div>

            {/* Explicit Manual Verification Disclaimer */}
            <div className="mt-6 rounded-lg border border-[#C9A84C]/30 bg-[#1B0F45] px-4 py-3.5 flex items-start gap-3">
              <ShieldAlert className="w-4 h-4 text-[#E2C675] shrink-0 mt-0.5" />
              <div className="text-xs sm:text-sm text-[#D7C7F0] leading-relaxed">
                <p className="font-semibold text-white">
                  Pengiriman formulir belum berarti pendaftaran dinyatakan resmi. Pendaftaran akan
                  dikonfirmasi setelah proses verifikasi oleh panitia.
                </p>
                <p className="mt-1 text-xs text-[#B99AE1]">
                  Catatan: Pesan konfirmasi disiapkan secara otomatis di tautan WhatsApp untuk
                  memudahkan Anda, namun Anda tetap perlu menekan tombol kirim dan melampirkan
                  bukti pembayaran secara manual di aplikasi WhatsApp.
                </p>
              </div>
            </div>
          </motion.section>
        </div>
      </main>

      <Footer />
    </div>
  );
}
