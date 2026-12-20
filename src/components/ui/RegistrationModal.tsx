import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import { X, Check, Copy, ArrowRight, FileText, MessageCircle } from 'lucide-react';
import {
  SITE_CONFIG,
  buildWhatsAppConfirmationMessage,
} from '../../config/site';
import { useActionModal } from '../../context/ActionModalContext';

export function RegistrationModal() {
  const { modalState, closeModal } = useActionModal();
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (modalState.type === 'closed') return;
    setCopied(false);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeModal();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [modalState, closeModal]);

  const messageText =
    modalState.type === 'whatsapp-preview'
      ? modalState.customMessage ?? buildWhatsAppConfirmationMessage(modalState.details)
      : '';

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(messageText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(false);
    }
  };

  return (
    <AnimatePresence>
      {modalState.type !== 'closed' && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-heading"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={closeModal}
            className="fixed inset-0 bg-[#0D0624]/80 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 w-full max-w-lg max-h-[90dvh] overflow-y-auto overscroll-contain rounded-xl bg-[#20124D] border border-white/15 p-5 sm:p-8 text-[#F5F0FC] shadow-2xl"
          >
            <button
              type="button"
              onClick={closeModal}
              aria-label="Tutup dialog"
              className="absolute right-3 top-3 sm:right-4 sm:top-4 inline-flex h-11 w-11 items-center justify-center rounded-lg text-[#B99AE1] hover:bg-white/10 hover:text-white transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            {modalState.type === 'tally-info' ? (
              <div>
                <div className="flex items-center gap-2.5 text-xs font-medium text-[#C9A84C] mb-3">
                  <FileText className="w-4 h-4" />
                  <span>Pendaftaran Resmi MYF 2027 · Tally Form</span>
                </div>

                <h3 id="modal-heading" className="text-xl sm:text-2xl font-bold text-white mb-3">
                  Tautan Formulir Tally Belum Dikonfigurasi
                </h3>

                <p className="text-sm sm:text-base text-[#D7C7F0] leading-relaxed mb-5">
                  Seluruh pendaftaran kontingen (12 peserta: 6 putra dan 6 putri untuk cabang PBB,
                  Tari, dan Yel-Yel) diproses melalui formulir resmi Tally. Saat ini panitia belum
                  menautkan URL Tally aktif pada konfigurasi website.
                </p>

                <div className="rounded-lg bg-[#160C38] border border-white/10 p-4 mb-6 space-y-2.5 text-xs sm:text-sm text-[#D7C7F0]">
                  <p className="font-semibold text-white">Panduan Aktivasi Cepat Panitia:</p>
                  <p>
                    1. Masukkan URL Tally resmi pada{' '}
                    <code className="font-mono text-[#E2C675]">TALLY_FORM_URL</code> di{' '}
                    <code className="font-mono text-[#E2C675]">src/config/site.ts</code> atau env{' '}
                    <code className="font-mono text-[#E2C675]">VITE_TALLY_FORM_URL</code>.
                  </p>
                  <p>
                    2. Atur <span className="text-white font-medium">Redirect on completion</span>{' '}
                    di dashboard Tally menuju{' '}
                    <code className="font-mono text-[#E2C675]">{SITE_CONFIG.thankYouUrl}</code>.
                  </p>
                </div>

                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                  <Link
                    to="/thank-you"
                    onClick={closeModal}
                    className="min-h-[48px] inline-flex items-center justify-center gap-2 rounded-lg bg-[#C9A84C] px-5 py-3 text-sm font-semibold text-[#170C38] hover:bg-[#D9B95E] transition-colors whitespace-nowrap"
                  >
                    <span>Lihat Halaman Konfirmasi</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                  <a
                    href="#contact"
                    onClick={closeModal}
                    className="min-h-[48px] inline-flex items-center justify-center gap-2 rounded-lg border border-white/20 px-5 py-3 text-sm font-medium text-white hover:bg-white/10 transition-colors whitespace-nowrap"
                  >
                    <span>Hubungi Panitia</span>
                  </a>
                </div>
              </div>
            ) : (
              <div>
                <div className="flex items-center gap-2.5 text-xs font-medium text-[#C9A84C] mb-3">
                  <MessageCircle className="w-4 h-4" />
                  <span>Konfirmasi WhatsApp · Narahubung Panitia</span>
                </div>

                <h3 id="modal-heading" className="text-xl sm:text-2xl font-bold text-white mb-2">
                  Nomor WhatsApp Narahubung Belum Dikonfigurasi
                </h3>

                <p className="text-sm text-[#D7C7F0] leading-relaxed mb-4">
                  Nomor WhatsApp resmi panitia belum dimasukkan pada{' '}
                  <code className="font-mono text-[#E2C675]">src/config/site.ts</code>. Anda tetap
                  dapat menyalin format pesan konfirmasi resmi di bawah ini untuk dikirimkan kepada
                  panitia beserta bukti pembayaran.
                </p>

                <div className="rounded-lg bg-[#160C38] border border-white/10 p-4 mb-5 max-h-56 overflow-y-auto">
                  <pre className="whitespace-pre-wrap font-sans text-xs sm:text-sm text-[#F5F0FC] leading-relaxed">
                    {messageText}
                  </pre>
                </div>

                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                  <button
                    type="button"
                    onClick={handleCopy}
                    className="min-h-[48px] inline-flex items-center justify-center gap-2 rounded-lg bg-[#C9A84C] px-5 py-3 text-sm font-semibold text-[#170C38] hover:bg-[#D9B95E] transition-colors cursor-pointer whitespace-nowrap"
                  >
                    {copied ? (
                      <>
                        <Check className="w-4 h-4" />
                        <span>Pesan Tersalin</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-4 h-4" />
                        <span>Salin Template Pesan</span>
                      </>
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={closeModal}
                    className="min-h-[48px] inline-flex items-center justify-center rounded-lg border border-white/20 px-5 py-3 text-sm font-medium text-white hover:bg-white/10 transition-colors cursor-pointer whitespace-nowrap"
                  >
                    Tutup
                  </button>
                </div>
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
