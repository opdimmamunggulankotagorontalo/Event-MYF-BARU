/**
 * Data Tiga Cabang Perlombaan MYF 2027
 *
 * CATATAN PENTING UNTUK PANITIA:
 * File ini belum diisi nama cabang spesifik karena dokumen proposal resmi MYF 2027
 * belum dilampirkan di repository. Sesuai ketentuan proyek, jangan mengarang nama cabang,
 * ketentuan teknis, maupun biaya. Perbarui langsung objek di bawah ini mengikuti
 * Proposal Resmi Muhammadiyah Youth Festival 2027.
 */

export interface CompetitionBranch {
  id: string;
  index: string;
  name: string;
  officialStatus: string;
  category: string;
  shortDescription: string;
  fullDescription: string;
  participantInfo: string;
  requirements: string[];
  keyRules: string[];
  featured?: boolean;
}

export const COMPETITIONS_META = {
  sectionTitle: 'Explore the Competitions.',
  sectionSubtitle:
    'Setiap kontingen terdiri dari 12 peserta yang berkompetisi pada tiga cabang perlombaan resmi sesuai pedoman proposal Muhammadiyah Youth Festival 2027.',
  proposalNotice:
    'Rincian nama cabang, juknis, dan rubrik penilaian mengikuti dokumen Proposal Resmi MYF 2027. Panitia dapat memperbarui data pada src/data/competitions.ts.',
};

export const COMPETITIONS: CompetitionBranch[] = [
  {
    id: 'cabang-01',
    index: '01',
    name: 'Cabang Perlombaan I',
    officialStatus: 'Mengacu Proposal Resmi MYF 2027',
    category: 'Cabang Utama Kontingen',
    shortDescription:
      'Bagian pertama dari rangkaian tiga cabang perlombaan resmi Muhammadiyah Youth Festival 2027 yang dirancang mengasah kapasitas, sportivitas, dan kolaborasi pelajar.',
    fullDescription:
      'Detail nama cabang, format babak penyisihan hingga final, durasi tampil, serta kriteria penilaian mengikuti ketentuan dalam dokumen Proposal Resmi MYF 2027 yang diterbitkan oleh OPDIM VISTARA 2026–2027.',
    participantInfo: 'Komposisi peserta mengacu pembagian resmi dari total 12 peserta dalam 1 kontingen.',
    requirements: [
      'Peserta merupakan pelajar aktif yang terdaftar secara sah dalam satu kontingen resmi.',
      'Identitas peserta wajib didaftarkan melalui formulir Tally resmi MYF 2027.',
      'Kelengkapan berkas peserta dan surat tugas/rekomendasi mengacu proposal resmi.',
    ],
    keyRules: [
      'Peserta wajib mengikuti seluruh rangkaian teknis dan arahan dewan juri.',
      'Ketentuan teknis, perlengkapan, dan sistem gugur/penilaian mengacu juknis resmi proposal.',
      'Keputusan dewan juri bersifat mutlak sesuai tata tertib MYF 2027.',
    ],
    featured: true,
  },
  {
    id: 'cabang-02',
    index: '02',
    name: 'Cabang Perlombaan II',
    officialStatus: 'Mengacu Proposal Resmi MYF 2027',
    category: 'Cabang Utama Kontingen',
    shortDescription:
      'Bagian kedua dari tiga cabang perlombaan resmi MYF 2027 yang mewadahi daya cipta, kecakapan intelektual, dan keberanian berekspresi generasi muda.',
    fullDescription:
      'Nama cabang resmi, petunjuk pelaksanaan (juklak), petunjuk teknis (juknis), serta jadwal spesifik cabang perlombaan kedua ditetapkan penuh berdasarkan Proposal Resmi MYF 2027.',
    participantInfo: 'Komposisi peserta mengacu pembagian resmi dari total 12 peserta dalam 1 kontingen.',
    requirements: [
      'Peserta tercatat dalam daftar resmi kontingen yang telah diajukan melalui formulir Tally.',
      'Memenuhi ketentuan jenjang dan verifikasi identitas pelajar sesuai proposal.',
      'Didampingi oleh pembina/pendamping resmi kontingen saat registrasi ulang.',
    ],
    keyRules: [
      'Kehadiran tepat waktu sesuai jadwal pemanggilan cabang perlombaan.',
      'Tema karya/materi dan ketentuan peralatan mengikuti buku panduan resmi panitia.',
      'Menjunjung tinggi sportivitas, etika pelajar, dan nilai kebersamaan MYF 2027.',
    ],
  },
  {
    id: 'cabang-03',
    index: '03',
    name: 'Cabang Perlombaan III',
    officialStatus: 'Mengacu Proposal Resmi MYF 2027',
    category: 'Cabang Utama Kontingen',
    shortDescription:
      'Bagian ketiga dari rangkaian tiga cabang perlombaan resmi MYF 2027 yang memperkuat sinergi tim, karakter kepemimpinan, dan semangat prestasi kolektif.',
    fullDescription:
      'Judul resmi cabang ketiga, mekanisme perlombaan, daftar perlengkapan, serta ketentuan penghargaan merujuk sepenuhnya pada dokumen Proposal Resmi MYF 2027.',
    participantInfo: 'Komposisi peserta mengacu pembagian resmi dari total 12 peserta dalam 1 kontingen.',
    requirements: [
      'Terdaftar sebagai bagian dari kuota 12 peserta dalam 1 kontingen resmi.',
      'Telah menyelesaikan proses pendaftaran Tally dan verifikasi administrasi panitia.',
      'Mematuhi seluruh persyaratan khusus cabang yang tercantum dalam proposal.',
    ],
    keyRules: [
      'Pelaksanaan perlombaan berlangsung sesuai alur resmi pada 25 Januari 2027.',
      'Perubahan atau penggantian nama peserta wajib dikoordinasikan dengan panitia sebelum batas ketentuan.',
      'Seluruh ketentuan sanksi dan diskualifikasi mengikuti pedoman resmi MYF 2027.',
    ],
  },
];
