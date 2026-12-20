/**
 * Data Rundown / Jadwal Kegiatan MYF 2027
 *
 * Tanggal pelaksanaan resmi: 25 Januari 2027.
 * Jam detail setiap sesi belum dicantumkan karena menunggu dokumen Proposal Resmi MYF 2027.
 * Panitia dapat langsung memperbarui properti `time` dan detail agenda di file ini.
 */

export type SchedulePhase = 'all' | 'opening' | 'competition' | 'closing';

export interface ScheduleItem {
  id: string;
  step: string;
  time: string;
  phase: Exclude<SchedulePhase, 'all'>;
  phaseLabel: string;
  title: string;
  description: string;
  location: string;
}

export const SCHEDULE_META = {
  sectionTitle: 'Mark Your Calendar.',
  eventDate: '25 Januari 2027',
  timezoneNote: 'Waktu Indonesia Tengah (WITA) · Rincian jam resmi mengacu Proposal MYF 2027',
  subtitle:
    'Rangkaian agenda Muhammadiyah Youth Festival 2027 pada 25 Januari 2027 disusun terstruktur mulai dari registrasi ulang kontingen hingga penganugerahan prestasi.',
};

export const SCHEDULE_PHASES: { id: SchedulePhase; label: string }[] = [
  { id: 'all', label: 'Semua Agenda' },
  { id: 'opening', label: 'Pembukaan' },
  { id: 'competition', label: 'Kompetisi' },
  { id: 'closing', label: 'Penutupan' },
];

export const SCHEDULE_ITEMS: ScheduleItem[] = [
  {
    id: 'agenda-01',
    step: '01',
    time: 'Waktu Mengacu Proposal',
    phase: 'opening',
    phaseLabel: 'Registrasi & Pembukaan',
    title: 'Registrasi Ulang Kontingen',
    description:
      'Kedatangan kontingen (12 peserta beserta pendamping), verifikasi daftar hadir, dan pengambilan kelengkapan festival di meja sekretariat panitia.',
    location: 'Meja Sekretariat MYF 2027',
  },
  {
    id: 'agenda-02',
    step: '02',
    time: 'Waktu Mengacu Proposal',
    phase: 'opening',
    phaseLabel: 'Registrasi & Pembukaan',
    title: 'Opening Ceremony MYF 2027',
    description:
      'Seremoni pembukaan resmi Muhammadiyah Youth Festival 2027 bersama OPDIM VISTARA 2026–2027, pimpinan madrasah, tamu undangan, dan seluruh kontingen.',
    location: 'Arena Utama MYF 2027',
  },
  {
    id: 'agenda-03',
    step: '03',
    time: 'Waktu Mengacu Proposal',
    phase: 'competition',
    phaseLabel: 'Pelaksanaan Lomba',
    title: 'Pelaksanaan Tiga Cabang Perlombaan',
    description:
      'Penyelenggaraan rangkaian kompetisi dari tiga cabang perlombaan resmi MYF 2027 sesuai pembagian ruang, urutan tampil, dan ketentuan teknis proposal.',
    location: 'Zona Perlombaan Cabang I, II & III',
  },
  {
    id: 'agenda-04',
    step: '04',
    time: 'Waktu Mengacu Proposal',
    phase: 'competition',
    phaseLabel: 'Pelaksanaan Lomba',
    title: 'Ishoma & Rekapitulasi Penilaian Dewan Juri',
    description:
      'Waktu istirahat, shalat, dan makan bersama seluruh kontingen serta proses rekapitulasi dan sidang penilaian resmi oleh dewan juri.',
    location: 'Area Kegiatan MYF 2027',
  },
  {
    id: 'agenda-05',
    step: '05',
    time: 'Waktu Mengacu Proposal',
    phase: 'closing',
    phaseLabel: 'Penutupan & Penghargaan',
    title: 'Pengumuman Pemenang & Closing Ceremony',
    description:
      'Penganugerahan penghargaan bagi kontingen dan peserta terbaik pada tiga cabang perlombaan, dilanjutkan penutupan resmi MYF 2027.',
    location: 'Arena Utama MYF 2027',
  },
];
