/**
 * Data Rundown / Jadwal Resmi Kegiatan MYF 2027
 * Sumber: Proposal Kegiatan Resmi Muhammadiyah Youth Festival 2027
 * Hari/Tanggal: Sabtu, 23 Januari 2027
 * Waktu Pelaksanaan: 07.00–22.00 WITA
 * Lokasi: Madrasah Aliyah Muhammadiyah Unggulan Kota Gorontalo
 */

export type SchedulePhase = 'all' | 'opening' | 'competition' | 'closing';

export interface ScheduleItem {
  id: string;
  step: string;
  time: string;
  phase: Exclude<SchedulePhase, 'all'>;
  phaseLabel: string;
  title: string;
  participants: string;
  description: string;
}

export const SCHEDULE_META = {
  sectionTitle: 'Jadwal Resmi Kegiatan.',
  eventDate: 'Sabtu, 23 Januari 2027',
  eventHours: '07.00–22.00 WITA',
  timezoneNote: 'Waktu Indonesia Tengah (WITA) · Madrasah Aliyah Muhammadiyah Unggulan Kota Gorontalo',
  subtitle:
    'Rangkaian kegiatan Muhammadiyah Youth Festival 2027 berlangsung selama satu hari penuh pada Sabtu, 23 Januari 2027 mulai pukul 07.00 hingga sekitar 22.00 WITA.',
};

export const SCHEDULE_PHASES: { id: SchedulePhase; label: string }[] = [
  { id: 'all', label: 'Semua Agenda' },
  { id: 'opening', label: 'Registrasi & Pembukaan' },
  { id: 'competition', label: 'Perlombaan & Ishoma' },
  { id: 'closing', label: 'Penutupan & Kejuaraan' },
];

export const SCHEDULE_ITEMS: ScheduleItem[] = [
  {
    id: 'agenda-01',
    step: '01',
    time: '07.00–08.00 WITA',
    phase: 'opening',
    phaseLabel: 'Registrasi Awal',
    title: 'Registrasi Peserta',
    participants: 'Seluruh peserta dan tamu undangan',
    description:
      'Penerimaan dan pencatatan kehadiran seluruh peserta dari masing-masing madrasah serta tamu undangan sebelum acara pembukaan dimulai.',
  },
  {
    id: 'agenda-02',
    step: '02',
    time: '08.00–09.00 WITA',
    phase: 'opening',
    phaseLabel: 'Pembukaan Resmi',
    title: 'Pembukaan Kegiatan',
    participants: 'Seluruh peserta dan tamu undangan',
    description:
      'Seremoni pembukaan Muhammadiyah Youth Festival 2027 bersama pimpinan madrasah, OPDIM VISTARA 2026/2027, tamu undangan, dan seluruh kontingen.',
  },
  {
    id: 'agenda-03',
    step: '03',
    time: '09.00–09.15 WITA',
    phase: 'opening',
    phaseLabel: 'Jeda Persiapan',
    title: 'Coffee Break',
    participants: 'Seluruh peserta',
    description:
      'Waktu istirahat singkat bagi seluruh peserta sebelum memasuki sesi perlombaan pagi.',
  },
  {
    id: 'agenda-04',
    step: '04',
    time: '09.15–15.00 WITA',
    phase: 'competition',
    phaseLabel: 'Blok Lomba I',
    title: 'Lomba PBB dan Yel-Yel',
    participants: 'Peserta lomba',
    description:
      'Pelaksanaan cabang Lomba Peraturan Baris-Berbaris (PBB) dan Lomba Yel-Yel dalam satu blok jadwal utama dari pagi hingga siang hari.',
  },
  {
    id: 'agenda-05',
    step: '05',
    time: '15.30–17.30 WITA',
    phase: 'competition',
    phaseLabel: 'Blok Lomba II · Sesi 1',
    title: 'Lomba Tari',
    participants: 'Peserta lomba',
    description:
      'Pelaksanaan sesi pertama cabang Lomba Tari bagi peserta lomba sebelum jeda Ishoma sore.',
  },
  {
    id: 'agenda-06',
    step: '06',
    time: '17.30–19.30 WITA',
    phase: 'competition',
    phaseLabel: 'Istirahat, Shalat & Makan',
    title: 'Ishoma',
    participants: 'Seluruh peserta',
    description:
      'Waktu istirahat, pelaksanaan ibadah shalat Maghrib dan Isya, serta makan bersama seluruh peserta.',
  },
  {
    id: 'agenda-07',
    step: '07',
    time: '19.30–21.00 WITA',
    phase: 'competition',
    phaseLabel: 'Blok Lomba II · Sesi 2',
    title: 'Lanjutan Lomba Tari',
    participants: 'Peserta lomba',
    description:
      'Sesi lanjutan cabang Lomba Tari pada malam hari hingga seluruh rangkaian penampilan peserta selesai.',
  },
  {
    id: 'agenda-08',
    step: '08',
    time: '21.00–22.00 WITA',
    phase: 'closing',
    phaseLabel: 'Penutupan & Penghargaan',
    title: 'Penutupan dan Pengumuman Kejuaraan',
    participants: 'Seluruh peserta dan tamu undangan',
    description:
      'Penutupan resmi Muhammadiyah Youth Festival 2027 disertai pengumuman kejuaraan bagi para pemenang lomba.',
  },
];
