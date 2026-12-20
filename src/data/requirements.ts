/**
 * Data Persyaratan Pendaftaran & Ketentuan Kontingen MYF 2027
 *
 * Mengacu pada ketentuan yang sudah ditetapkan:
 * - 12 Peserta per 1 Kontingen
 * - 3 Cabang Perlombaan per Kontingen
 * - Pendaftaran melalui formulir Tally resmi
 * - Konfirmasi dan pengiriman bukti pembayaran melalui WhatsApp narahubung resmi
 * - Verifikasi dilakukan secara manual oleh panitia
 */

export interface RequirementCategory {
  id: string;
  index: string;
  title: string;
  summary: string;
  items: string[];
}

export const ABOUT_CONTENT = {
  title: 'Lebih dari Sekadar Festival.',
  pullStatement:
    'Tempat potensi bertemu, gagasan bertumbuh, dan generasi muda bergerak bersama.',
  leadDescription:
    'Muhammadiyah Youth Festival (MYF) 2027 merupakan festival kepemudaan dan pelajar yang diselenggarakan oleh Organisasi Peserta Didik Intra Madrasah (OPDIM) VISTARA 2026–2027, MA Muhammadiyah Unggulan Kota Gorontalo.',
  pillars: [
    {
      index: '01',
      title: 'Apa itu MYF?',
      body: 'Muhammadiyah Youth Festival (MYF) adalah ajang festival pelajar yang menyatukan semangat kolaborasi, kompetisi sehat, kreativitas, persaudaraan, dan pengembangan potensi generasi muda dalam satu panggung berprestasi.',
    },
    {
      index: '02',
      title: 'Latar Belakang Kegiatan',
      body: 'Pelajar membutuhkan ruang aktualisasi yang terarah, berintegritas, dan inspiratif. MYF 2027 hadir sebagai wadah nyata bagi generasi muda untuk menunjukkan kapasitas diri sekaligus mempererat ukhuwah antarsekolah dan madrasah.',
    },
    {
      index: '03',
      title: 'Tujuan Kegiatan',
      body: 'Mendorong tumbuhnya budaya prestasi, mengasah kemampuan kompetitif serta kolaboratif pelajar di tiga cabang perlombaan, dan melahirkan generasi muda yang siap berkontribusi bagi kemajuan pendidikan serta masyarakat.',
    },
    {
      index: '04',
      title: 'Tema dan Makna',
      body: 'Mengusung tema "Satu Jiwa, Satu Gerakan, Sejuta Prestasi.", MYF 2027 memaknai prestasi bukan sekadar kemenangan individu, melainkan gerakan bersama yang menyatukan jiwa, gagasan, dan langkah nyata pelajar.',
    },
    {
      index: '05',
      title: 'Nilai yang Ingin Dibangun',
      body: 'Kolaborasi, sportivitas, kreativitas, persaudaraan, kedisiplinan, dan jiwa kepemimpinan progresif — sejalan dengan semangat OPDIM VISTARA 2026–2027: "Satu Pilihan, Seribu Perubahan."',
    },
  ],
};

export const REQUIREMENT_CATEGORIES: RequirementCategory[] = [
  {
    id: 'ketentuan-kontingen',
    index: '01',
    title: 'Ketentuan Kontingen',
    summary: 'Struktur resmi pengiriman peserta dari setiap instansi/madrasah/sekolah.',
    items: [
      'Setiap 1 kontingen wajib terdiri dari tepat 12 peserta.',
      'Setiap kontingen mencakup keikutsertaan pada 3 cabang perlombaan resmi MYF 2027.',
      'Setiap kontingen menunjuk Ketua Kontingen dan Pendamping resmi sebagai perwakilan komunikasi panitia.',
    ],
  },
  {
    id: 'identitas-peserta',
    index: '02',
    title: 'Identitas Peserta',
    summary: 'Validitas data seluruh anggota kontingen sesuai pedoman proposal.',
    items: [
      'Seluruh peserta merupakan pelajar aktif dari sekolah/madrasah pengirim.',
      'Nama lengkap dan data seluruh 12 peserta harus sesuai dokumen identitas resmi pelajar.',
      'Data peserta diinput secara lengkap dan akurat melalui formulir Tally resmi.',
    ],
  },
  {
    id: 'persyaratan-administrasi',
    index: '03',
    title: 'Persyaratan Administrasi',
    summary: 'Kelengkapan dokumen pendukung pendaftaran kontingen.',
    items: [
      'Mengisi seluruh kolom wajib pada formulir pendaftaran Tally resmi MYF 2027.',
      'Menyiapkan dokumen pendukung (seperti surat rekomendasi/mandat kontingen atau kartu pelajar) sesuai daftar berkas pada Proposal Resmi MYF 2027.',
      'Pengisian formulir Tally saja belum otomatis menetapkan status keikutsertaan sebelum verifikasi panitia selesai.',
    ],
  },
  {
    id: 'ketentuan-pembayaran',
    index: '04',
    title: 'Ketentuan Pembayaran',
    summary: 'Nominal biaya dan nomor rekening resmi mengacu Proposal Resmi MYF 2027.',
    items: [
      'Besaran biaya kontingen dan rincian tujuan transfer resmi tercantum pada Proposal Resmi MYF 2027 (jangan melakukan transfer ke pihak di luar informasi resmi panitia).',
      'Setelah mengisi formulir Tally, peserta wajib mengirimkan bukti pembayaran secara manual kepada narahubung melalui WhatsApp.',
      'Panitia akan memeriksa kesesuaian data formulir dan bukti pembayaran secara manual sebelum memberikan status terverifikasi.',
    ],
  },
  {
    id: 'aturan-pendaftaran',
    index: '05',
    title: 'Aturan Pendaftaran Lainnya',
    summary: 'Ketentuan ketertiban dan jadwal administrasi kontingen.',
    items: [
      'Batas akhir pendaftaran dan kuota kontingen mengacu ketetapan panitia dalam Proposal Resmi MYF 2027.',
      'Segala bentuk perubahan data peserta wajib dikonfirmasikan kepada narahubung sebelum masa pendaftaran ditutup.',
      'Dengan mendaftar, seluruh anggota kontingen menyatakan bersedia mematuhi seluruh tata tertib MYF 2027.',
    ],
  },
];

export const REGISTRATION_STEPS = [
  {
    step: '01',
    title: 'Explore',
    subtitle: 'Pelajari Informasi',
    description:
      'Pelajari latar belakang kegiatan, tiga cabang perlombaan, jadwal 25 Januari 2027, serta seluruh persyaratan kontingen (12 peserta).',
  },
  {
    step: '02',
    title: 'Register',
    subtitle: 'Isi Formulir Tally',
    description:
      'Tekan tombol Daftar Sekarang untuk membuka formulir pendaftaran resmi MYF 2027 melalui platform Tally dan lengkapi data kontingen.',
  },
  {
    step: '03',
    title: 'Submit',
    subtitle: 'Kirim Pendaftaran',
    description:
      'Periksa kembali ketepatan data 12 peserta, lalu kirim formulir. Anda akan diarahkan menuju halaman konfirmasi myf.my.id/thank-you.',
  },
  {
    step: '04',
    title: 'Confirm',
    subtitle: 'Konfirmasi WhatsApp',
    description:
      'Klik tombol konfirmasi WhatsApp, kirimkan data identitas kontingen, serta lampirkan bukti pembayaran secara langsung kepada narahubung.',
  },
  {
    step: '05',
    title: 'Verify',
    subtitle: 'Verifikasi Panitia',
    description:
      'Tunggu pemeriksaan dan verifikasi manual dari panitia MYF 2027 hingga status kepesertaan kontingen dinyatakan resmi.',
  },
] as const;
