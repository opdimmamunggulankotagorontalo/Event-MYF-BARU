/**
 * Konfigurasi Terpusat Website Resmi Muhammadiyah Youth Festival (MYF) 2027
 *
 * PANDUAN PEMBARUAN CEPAT PANITIA:
 * 1. TALLY_FORM_URL: Isi dengan URL formulir Tally resmi (contoh: "https://tally.so/r/wXXXX")
 *    atau atur melalui environment variable VITE_TALLY_FORM_URL di Vercel.
 * 2. WHATSAPP_NUMBER: Isi nomor WhatsApp narahubung resmi format internasional tanpa "+"
 *    atau "0" di depan (contoh: "6281234567890").
 * 3. WHATSAPP_DISPLAY_NUMBER: Isi nomor yang ditampilkan ke pengunjung
 *    (contoh: "+62 812-3456-7890").
 * 4. Pastikan di dashboard Tally, fitur "Redirect on completion" diarahkan ke:
 *    https://myf.my.id/thank-you
 */

const env = import.meta.env;

export const TALLY_FORM_URL: string = (env.VITE_TALLY_FORM_URL || '').trim();
export const WHATSAPP_NUMBER: string = (env.VITE_WHATSAPP_NUMBER || '').trim().replace(/[^0-9]/g, '');
export const WHATSAPP_DISPLAY_NUMBER: string =
  (env.VITE_WHATSAPP_DISPLAY_NUMBER || '').trim() || '[Menunggu Nomor Narahubung Resmi]';

export const isTallyConfigured = Boolean(TALLY_FORM_URL && /^https?:\/\//i.test(TALLY_FORM_URL));
export const isWhatsAppConfigured = Boolean(WHATSAPP_NUMBER && WHATSAPP_NUMBER.length >= 10);

export interface WhatsAppConfirmationDetails {
  schoolName?: string;
  contingentLeader?: string;
  mentorName?: string;
}

/**
 * Menghasilkan template pesan konfirmasi WhatsApp sesuai ketentuan resmi panitia MYF 2027.
 */
export function buildWhatsAppConfirmationMessage(details?: WhatsAppConfirmationDetails): string {
  const school = details?.schoolName?.trim() || '';
  const leader = details?.contingentLeader?.trim() || '';
  const mentor = details?.mentorName?.trim() || '';

  return [
    "Assalamu'alaikum warahmatullahi wabarakatuh.",
    '',
    'Halo, Panitia Muhammadiyah Youth Festival 2027.',
    '',
    'Saya ingin melakukan konfirmasi pendaftaran kontingen dengan data berikut:',
    '',
    `Nama Sekolah/Madrasah: ${school}`,
    `Nama Ketua Kontingen: ${leader}`,
    `Nama Pendamping: ${mentor}`,
    '',
    'Saya telah mengisi formulir pendaftaran MYF melalui website resmi.',
    '',
    'Saya juga akan melampirkan bukti pembayaran melalui pesan ini.',
    '',
    'Mohon bantuan panitia untuk melakukan verifikasi pendaftaran kami.',
    '',
    'Terima kasih.',
    '',
    "Wassalamu'alaikum warahmatullahi wabarakatuh.",
  ].join('\n');
}

/**
 * Menghasilkan URL wa.me ter-encode untuk konfirmasi pendaftaran atau pertanyaan umum.
 */
export function getWhatsAppUrl(customMessage?: string): string | null {
  if (!isWhatsAppConfigured) return null;
  const text = customMessage ?? buildWhatsAppConfirmationMessage();
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
}

export const SITE_CONFIG = {
  eventName: 'Muhammadiyah Youth Festival',
  shortName: 'MYF 2027',
  year: '2027',
  theme: 'Satu Jiwa, Satu Gerakan, Sejuta Prestasi.',
  heroKicker: 'Prestasi Sebagai Gerakan.',
  presenterLine: 'OPDIM VISTARA 2026–2027 Presents',
  domain: 'https://myf.my.id',
  thankYouUrl: 'https://myf.my.id/thank-you',

  // Tanggal pelaksanaan resmi (WITA / UTC+8 — Kota Gorontalo)
  eventDateISO: '2027-01-25T08:00:00+08:00',
  eventDateDisplay: '25 Januari 2027',
  eventLocationShort: 'Kota Gorontalo',
  eventLocationFull: 'Kota Gorontalo — Lokasi Detail Mengacu Proposal Resmi MYF 2027',

  // Identitas penyelenggara resmi
  organizer: {
    organization: 'Organisasi Peserta Didik Intra Madrasah (OPDIM)',
    institution: 'MA Muhammadiyah Unggulan Kota Gorontalo',
    period: 'OPDIM VISTARA 2026–2027',
    slogan: 'Satu Pilihan, Seribu Perubahan.',
  },

  // Informasi kontak & media sosial (Placeholder terpusat — perbarui sesuai data resmi panitia)
  contact: {
    contactPersonName: '[Narahubung Resmi Panitia MYF 2027]',
    contactRole: 'Sekretariat & Verifikasi Pendaftaran MYF 2027',
    whatsappDisplay: WHATSAPP_DISPLAY_NUMBER,
    email: '[Menunggu Email Resmi Panitia]',
    instagramHandle: '@opdim.vistara (Placeholder — Verifikasi Panitia)',
    instagramUrl: (env.VITE_INSTAGRAM_URL || '').trim(),
    secretariatAddress: 'MA Muhammadiyah Unggulan Kota Gorontalo, Kota Gorontalo',
  },

  // Ringkasan kontingen resmi
  contingentMetrics: {
    participants: 12,
    contingents: 1,
    branches: 3,
  },

  // Navigasi utama (5 tautan ringkas 1 baris)
  navLinks: [
    { label: 'About', href: '#about' },
    { label: 'Competitions', href: '#competitions' },
    { label: 'Schedule', href: '#schedule' },
    { label: 'Requirements', href: '#requirements' },
    { label: 'FAQ', href: '#faq' },
  ],
} as const;
