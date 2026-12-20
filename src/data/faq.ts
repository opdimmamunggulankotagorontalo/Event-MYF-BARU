/**
 * Data Pertanyaan yang Sering Diajukan (FAQ) MYF 2027
 *
 * Seluruh jawaban disusun berdasarkan informasi resmi yang terkonfirmasi.
 * Untuk detail angka/tanggal teknis yang masih mengacu proposal, pengunjung
 * diarahkan secara aman ke Proposal Resmi dan narahubung panitia.
 */

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FAQItem[] = [
  {
    id: 'faq-1',
    question: 'Apa itu Muhammadiyah Youth Festival?',
    answer:
      'Muhammadiyah Youth Festival (MYF) 2027 adalah festival pelajar bertema "Satu Jiwa, Satu Gerakan, Sejuta Prestasi." yang diselenggarakan oleh OPDIM VISTARA 2026–2027, MA Muhammadiyah Unggulan Kota Gorontalo. Kegiatan ini menghadirkan semangat kolaborasi, kompetisi, kreativitas, persaudaraan, dan pengembangan potensi pelajar pada 25 Januari 2027.',
  },
  {
    id: 'faq-2',
    question: 'Siapa yang dapat mengikuti MYF?',
    answer:
      'MYF 2027 terbuka bagi kontingen pelajar dari sekolah/madrasah sesuai ketentuan jenjang dan cakupan peserta yang tercantum dalam Proposal Resmi MYF 2027. Untuk kepastian kualifikasi instansi Anda, silakan merujuk pada proposal resmi atau menghubungi narahubung panitia.',
  },
  {
    id: 'faq-3',
    question: 'Berapa peserta dalam satu kontingen?',
    answer:
      'Sesuai ketentuan resmi yang telah ditetapkan, satu kontingen terdiri dari 12 peserta yang mencakup keikutsertaan pada tiga cabang perlombaan MYF 2027.',
  },
  {
    id: 'faq-4',
    question: 'Apakah semua cabang lomba wajib diikuti?',
    answer:
      'Setiap kontingen yang terdiri dari 12 peserta mencakup tiga cabang perlombaan resmi MYF 2027. Rincian komposisi peserta pada masing-masing cabang dan ketentuan teknis lengkapnya mengikuti dokumen Proposal Resmi MYF 2027.',
  },
  {
    id: 'faq-5',
    question: 'Bagaimana cara melakukan pendaftaran?',
    answer:
      'Pendaftaran dilakukan secara daring melalui tombol "Daftar Sekarang" yang mengarah langsung ke formulir resmi Tally. Setelah formulir dikirim, Anda akan diarahkan ke halaman terima kasih (myf.my.id/thank-you) untuk melanjutkan tahap konfirmasi ke WhatsApp narahubung resmi panitia.',
  },
  {
    id: 'faq-6',
    question: 'Bagaimana mekanisme pembayaran?',
    answer:
      'Nominal biaya pendaftaran dan informasi rekening resmi panitia mengacu sepenuhnya pada dokumen Proposal Resmi MYF 2027. Pastikan Anda hanya melakukan pembayaran ke tujuan resmi yang dikonfirmasi oleh panitia MYF 2027.',
  },
  {
    id: 'faq-7',
    question: 'Bagaimana cara mengirim bukti pembayaran?',
    answer:
      'Setelah mengisi formulir Tally dan tiba di halaman konfirmasi, tekan tombol WhatsApp yang tersedia. Pesan konfirmasi akan disiapkan secara otomatis; Anda cukup melengkapi data kontingen dan melampirkan foto atau dokumen bukti pembayaran secara manual pada ruang obrolan WhatsApp narahubung resmi.',
  },
  {
    id: 'faq-8',
    question: 'Kapan batas pendaftaran?',
    answer:
      'Kegiatan utama MYF 2027 dilaksanakan pada 25 Januari 2027. Untuk tanggal pasti penutupan pendaftaran dan jadwal technical meeting, silakan mengacu pada Proposal Resmi MYF 2027 atau konfirmasikan langsung kepada narahubung panitia.',
  },
  {
    id: 'faq-9',
    question: 'Siapa yang dapat dihubungi jika mengalami kendala?',
    answer:
      'Jika mengalami kendala saat pengisian formulir Tally, pertanyaan terkait persyaratan proposal, maupun proses verifikasi pembayaran, silakan menghubungi narahubung resmi panitia OPDIM VISTARA 2026–2027 melalui tombol WhatsApp pada bagian Contact & Organizer.',
  },
];
