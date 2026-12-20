/**
 * Konfigurasi Terpusat Website Resmi Muhammadiyah Youth Festival (MYF) 2027
 * Sumber kebenaran tunggal mengacu pada Proposal Kegiatan Resmi MYF 2027.
 *
 * CATATAN KONFIGURASI TALLY:
 * - TALLY_FORM_URL: Atur melalui VITE_TALLY_FORM_URL di environment variable
 *   atau isi langsung di bawah bila perlu.
 * - Di dashboard Tally, pastikan "Redirect on completion" diarahkan ke:
 *   https://myf.my.id/thank-you
 */

const env = (import.meta.env ?? {}) as Record<string, string | undefined>;

export const TALLY_FORM_URL: string = (
  env.VITE_TALLY_FORM_URL || 'https://tally.so/r/1WKoz4'
).trim();
export const isTallyConfigured = Boolean(TALLY_FORM_URL && /^https?:\/\//i.test(TALLY_FORM_URL));

export interface OfficialContact {
  id: string;
  name: string;
  role: string;
  phoneDisplay: string;
  whatsappNumber: string;
  whatsappBaseUrl: string;
}

/**
 * Dua narahubung resmi panitia sesuai Proposal Kegiatan MYF 2027.
 */
export const OFFICIAL_CONTACTS: OfficialContact[] = [
  {
    id: 'selvianingsih',
    name: 'Selvianingsih Salilama, S.Pd.',
    role: 'Narahubung Resmi Panitia MYF 2027',
    phoneDisplay: '+62 853-9462-4668',
    whatsappNumber: '6285394624668',
    whatsappBaseUrl: 'https://wa.me/6285394624668',
  },
  {
    id: 'rafael',
    name: 'Rafael Ahmad Baihaqih Djafara',
    role: 'Narahubung Resmi Panitia MYF 2027',
    phoneDisplay: '+62 838-5035-9403',
    whatsappNumber: '6283850359403',
    whatsappBaseUrl: 'https://wa.me/6283850359403',
  },
];

export const WHATSAPP_NUMBER: string =
  (env.VITE_WHATSAPP_NUMBER || OFFICIAL_CONTACTS[0].whatsappNumber).trim().replace(/[^0-9]/g, '');
export const WHATSAPP_DISPLAY_NUMBER: string =
  (env.VITE_WHATSAPP_DISPLAY_NUMBER || OFFICIAL_CONTACTS[0].phoneDisplay).trim();

export const isWhatsAppConfigured = Boolean(
  OFFICIAL_CONTACTS.length > 0 && WHATSAPP_NUMBER.length >= 10
);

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
    'Saya ingin melakukan konfirmasi pendaftaran kontingen.',
    '',
    `Nama Sekolah/Madrasah: ${school}`,
    `Nama Ketua Kontingen: ${leader}`,
    `Nama Guru/Pendamping: ${mentor}`,
    '',
    'Saya telah mengisi formulir pendaftaran MYF melalui website resmi.',
    '',
    'Mohon informasi lebih lanjut mengenai proses konfirmasi pembayaran.',
    '',
    'Saya juga akan melampirkan bukti pembayaran melalui pesan ini.',
    '',
    'Terima kasih.',
    '',
    "Wassalamu'alaikum warahmatullahi wabarakatuh.",
  ].join('\n');
}

/**
 * Menghasilkan URL wa.me ter-encode untuk narahubung spesifik atau narahubung utama.
 */
export function getWhatsAppUrl(customMessage?: string, whatsappNumber?: string): string {
  const targetNumber = (whatsappNumber || WHATSAPP_NUMBER).replace(/[^0-9]/g, '');
  const text = customMessage ?? buildWhatsAppConfirmationMessage();
  return `https://wa.me/${targetNumber}?text=${encodeURIComponent(text)}`;
}

export const SITE_CONFIG = {
  eventName: 'Muhammadiyah Youth Festival',
  shortName: 'MYF 2027',
  year: '2027',
  theme: 'Satu Jiwa, Satu Gerakan, Sejuta Prestasi',
  heroKicker: 'Festival & Ajang Kompetisi Pelajar',
  presenterLine: 'OPDIM VISTARA 2026/2027 PRESENTS',
  domain: 'https://myf.my.id',
  thankYouUrl: 'https://myf.my.id/thank-you',

  // Tanggal, waktu, dan lokasi pelaksanaan resmi (WITA / UTC+08:00 — Asia/Makassar)
  eventDateISO: '2027-01-23T07:00:00+08:00',
  eventDayDisplay: 'Sabtu',
  eventDateShort: '23 Januari 2027',
  eventDateDisplay: 'Sabtu, 23 Januari 2027',
  eventHoursDisplay: '07.00–22.00 WITA',
  eventLocationShort: 'Madrasah Aliyah Muhammadiyah Unggulan Kota Gorontalo',
  eventLocationFull: 'Madrasah Aliyah Muhammadiyah Unggulan Kota Gorontalo',

  // Identitas penyelenggara resmi
  organizer: {
    organization: 'Organisasi Peserta Didik Intra Madrasah (OPDIM)',
    institution: 'Madrasah Aliyah Muhammadiyah Unggulan Kota Gorontalo',
    period: 'VISTARA 2026/2027',
    fullPeriodLabel: 'OPDIM VISTARA 2026/2027',
    slogan: 'Satu Pilihan Seribu Perubahan',
  },

  // Target kepesertaan & biaya pendaftaran resmi
  participation: {
    schoolEligibility: 'MTs/SMP Muhammadiyah Sederajat',
    invitedSchoolsRange: '15–20 madrasah',
    targetSchools: 15,
    participantsPerSchool: 12,
    malePerSchool: 6,
    femalePerSchool: 6,
    totalTargetParticipants: 180,
    branchesCount: 3,
    registrationFeeAmount: 'Rp250.000',
    registrationFeeUnit: 'per madrasah',
    registrationFeeDisplay: 'Rp250.000 per madrasah',
  },

  // Informasi kontak & media sosial resmi
  contact: {
    contacts: OFFICIAL_CONTACTS,
    whatsappDisplay: OFFICIAL_CONTACTS.map((c) => `${c.name} (${c.phoneDisplay})`).join(' · '),
    instagramHandle: '@opdim.mamunggulankotagtlo',
    instagramUrl: (
      env.VITE_INSTAGRAM_URL || 'https://www.instagram.com/opdim.mamunggulankotagtlo'
    ).trim(),
    secretariatAddress: 'Madrasah Aliyah Muhammadiyah Unggulan Kota Gorontalo',
  },

  // Ringkasan angka resmi
  contingentMetrics: {
    participants: 12,
    male: 6,
    female: 6,
    targetSchools: 15,
    totalParticipants: 180,
    branches: 3,
  },

  // Navigasi utama (5 tautan ringkas 1 baris)
  navLinks: [
    { label: 'Tentang', href: '#about' },
    { label: 'Lomba', href: '#competitions' },
    { label: 'Jadwal', href: '#schedule' },
    { label: 'Persyaratan', href: '#requirements' },
    { label: 'FAQ', href: '#faq' },
  ],
} as const;
