/**
 * Data Latar Belakang, 7 Tujuan Resmi, Penghargaan, Persyaratan & Alur Pendaftaran MYF 2027
 * Sumber kebenaran: Proposal Kegiatan Resmi Muhammadiyah Youth Festival 2027.
 */

export interface OfficialObjective {
  index: string;
  title: string;
  description: string;
  focusTag: string;
}

export interface RequirementCategory {
  id: string;
  index: string;
  title: string;
  summary: string;
  items: string[];
}

export const ABOUT_CONTENT = {
  title: 'Lebih dari Sekadar Ajang Kompetisi.',
  pullStatement:
    'Wadah pembinaan karakter Islami, silaturahmi antarpelajar, dan pertukaran pengalaman antarmadrasah.',
  leadDescription:
    'Muhammadiyah Youth Festival (MYF) 2027 adalah festival dan kompetisi antarmadrasah yang mempertemukan pelajar dari berbagai MTs/SMP Muhammadiyah Sederajat dalam suasana yang konstruktif, kreatif, edukatif, dan penuh ukhuwah. Diselenggarakan oleh Organisasi Peserta Didik Intra Madrasah (OPDIM) VISTARA 2026/2027 Madrasah Aliyah Muhammadiyah Unggulan Kota Gorontalo.',
  islamicFoundation: {
    reference: 'QS. Al-Māidah: 2',
    arabicNote: 'Landasan Nilai Ukhuwah & Ta‘awun',
    explanation:
      'MYF 2027 dilandasi nilai ajaran Islam dalam QS. Al-Māidah ayat 2 tentang pentingnya saling tolong-menolong dalam kebaikan dan takwa. Semangat ini menjadi dasar bahwa perlombaan bukan sekadar mencari pemenang, melainkan ruang kebersamaan, pembinaan akhlak, serta hubungan antarsekolah yang harmonis.',
  },
  purposePillars: [
    'Mengembangkan karakter Islami dan kedisiplinan pelajar',
    'Melatih tanggung jawab, kemandirian, serta kepedulian sosial',
    'Mengasah kemampuan komunikasi, kolaborasi, dan kepemimpinan',
    'Mendorong kreativitas, sportivitas, dan silaturahmi antarmadrasah',
  ],
  platformRoles: [
    {
      label: 'Wadah Pembinaan Siswa',
      detail: 'Sarana pengembangan diri, bakat, dan kepemimpinan pelajar.',
    },
    {
      label: 'Ruang Ukhuwah Antarsekolah',
      detail: 'Kesempatan mempererat persahabatan antarpelajar MTs/SMP Muhammadiyah Sederajat.',
    },
    {
      label: 'Pertukaran Pengalaman',
      detail: 'Media saling belajar, bertukar inspirasi, dan menguatkan karakter pelajar.',
    },
  ],
  objectives: [
    {
      index: '01',
      title: 'Mempererat Silaturahmi Antarpelajar',
      focusTag: 'Ukhuwah & Persaudaraan',
      description:
        'Menghadirkan lingkungan yang positif bagi pelajar dari berbagai sekolah dan madrasah untuk berinteraksi, saling mengenal, serta menumbuhkan persaudaraan dalam suasana yang harmonis.',
    },
    {
      index: '02',
      title: 'Mengembangkan Bakat dan Kreativitas Peserta Didik',
      focusTag: 'Ekspresi & Potensi',
      description:
        'Memberikan ruang bagi peserta didik untuk menyalurkan bakat dan minatnya melalui kegiatan baris-berbaris (PBB), seni tari, dan yel-yel kreatif.',
    },
    {
      index: '03',
      title: 'Melatih Kedisiplinan dan Tanggung Jawab',
      focusTag: 'Karakter & Ketertiban',
      description:
        'Mendorong ketepatan waktu, kedisiplinan, kepatuhan terhadap aturan, dan rasa tanggung jawab selama proses persiapan maupun pelaksanaan perlombaan.',
    },
    {
      index: '04',
      title: 'Menumbuhkan Kekompakan dan Kerja Sama Tim',
      focusTag: 'Sinergi Kolektif',
      description:
        'Mengembangkan komunikasi yang efektif, koordinasi antaranggotanya, kerja sama tim, dan usaha bersama sebagai satu kesatuan kontingen.',
    },
    {
      index: '05',
      title: 'Menanamkan Sportivitas dan Sikap Saling Menghargai',
      focusTag: 'Etika Kompetisi',
      description:
        'Menumbuhkan kejujuran, sportivitas, sikap menghormati peserta lain, serta lapang dada dalam menerima hasil perlombaan.',
    },
    {
      index: '06',
      title: 'Menjadi Wadah Pertukaran Pengalaman Antarmadrasah',
      focusTag: 'Inspirasi Bersama',
      description:
        'Membuka kesempatan antarsekolah dan madrasah untuk saling berbagi pengalaman, belajar satu sama lain, dan bertukar inspirasi positif.',
    },
    {
      index: '07',
      title: 'Membangun Hubungan Positif Antara OPDIM dan Madrasah Peserta',
      focusTag: 'Kolaborasi Kelembagaan',
      description:
        'Memperkuat komunikasi kelembagaan, hubungan baik, dan kerja sama yang berkelanjutan antara OPDIM VISTARA 2026/2027 dan madrasah peserta.',
    },
  ] as OfficialObjective[],
};

export const PARTICIPATION_SUMMARY = [
  {
    value: '15–20',
    label: 'Madrasah Diundang',
    detail: 'Sekolah/madrasah jenjang MTs/SMP Muhammadiyah Sederajat yang diundang.',
  },
  {
    value: '15',
    label: 'Target Madrasah Peserta',
    detail: 'Target keikutsertaan madrasah berpartisipasi dalam MYF 2027.',
  },
  {
    value: '12',
    label: 'Peserta per Madrasah',
    detail: 'Terdiri dari 6 peserta putra dan 6 peserta putri dari setiap madrasah.',
  },
  {
    value: '180',
    label: 'Total Target Peserta',
    detail: 'Kalkulasi resmi 15 madrasah peserta × 12 siswa per madrasah.',
  },
] as const;

export const AWARDS_CONTENT = {
  sectionTitle: 'Penghargaan & Sertifikat Resmi.',
  sectionSubtitle:
    'Ketentuan penghargaan dan sertifikat bagi pemenang maupun seluruh peserta mengikuti pedoman resmi Proposal Kegiatan MYF 2027.',
  winners: {
    badge: 'Bagi Pemenang Lomba',
    title: 'Apresiasi Pemenang Kejuaraan',
    description:
      'Pengumuman kejuaraan dan penyerahan apresiasi dilaksanakan pada sesi Penutupan dan Pengumuman Kejuaraan pukul 21.00–22.00 WITA.',
    items: [
      'Memperoleh TISKA.',
      'Memperoleh sertifikat kejuaraan cetak yang disiapkan oleh panitia.',
      'Memperoleh penghargaan sesuai ketentuan panitia.',
    ],
  },
  participants: {
    badge: 'Bagi Seluruh Peserta',
    title: 'Sertifikat Keikutsertaan Digital',
    description:
      'Setiap pelajar yang berpartisipasi resmi dalam kontingen MYF 2027 mendapatkan bukti keikutsertaan resmi dari panitia.',
    items: [
      'Memperoleh sertifikat keikutsertaan dalam format PDF.',
      'Diberikan kepada seluruh peserta terdaftar yang mengikuti kegiatan.',
    ],
  },
  clarificationNote:
    'Jenis penghargaan hanya mengacu pada ketentuan di atas. Untuk rincian teknis distribusi sertifikat dan ketentuan kejuaraan lainnya, silakan mengacu pada konfirmasi resmi panitia MYF 2027.',
};

export const REQUIREMENT_CATEGORIES: RequirementCategory[] = [
  {
    id: 'sasaran-peserta',
    index: '01',
    title: 'Sasaran & Kuota Madrasah',
    summary: 'Ketentuan jenjang sekolah dan target kepesertaan resmi MYF 2027.',
    items: [
      'Terbuka bagi pelajar dari jenjang MTs/SMP Muhammadiyah Sederajat.',
      'Jumlah madrasah yang diundang sebanyak 15–20 madrasah dengan target partisipasi 15 madrasah.',
      'Total target keseluruhan peserta adalah 180 siswa (15 madrasah × 12 peserta).',
    ],
  },
  {
    id: 'komposisi-kontingen',
    index: '02',
    title: 'Komposisi 12 Peserta per Madrasah',
    summary: 'Keseimbangan delegasi putra dan putri dari setiap madrasah peserta.',
    items: [
      'Setiap madrasah mengirimkan tepat 12 peserta dalam satu kontingen resmi.',
      'Komposisi wajib terdiri dari 6 peserta putra dan 6 peserta putri.',
      'Rangkaian perlombaan mencakup 3 cabang lomba: PBB, Tari, dan Yel-Yel (pembagian teknis per cabang dikonfirmasi bersama panitia).',
    ],
  },
  {
    id: 'biaya-pendaftaran',
    index: '03',
    title: 'Biaya & Instruksi Pembayaran',
    summary: 'Biaya kontribusi resmi per madrasah dan prosedur konfirmasi pembayaran.',
    items: [
      'Biaya pendaftaran resmi adalah Rp250.000 per madrasah (bukan per individu peserta).',
      'Untuk memperoleh informasi rekening tujuan dan mekanisme pembayaran pendaftaran yang sah, silakan hubungi narahubung resmi panitia.',
      'Jangan melakukan transfer biaya pendaftaran sebelum mengonfirmasi kanal pembayaran resmi kepada panitia.',
    ],
  },
  {
    id: 'alur-administrasi',
    index: '04',
    title: 'Administrasi Tally & Verifikasi Manual',
    summary: 'Validasi data melalui formulir Tally dan konfirmasi manual via WhatsApp.',
    items: [
      'Seluruh data kontingen madrasah didaftarkan melalui formulir eksternal resmi Tally via tombol "Daftar Sekarang".',
      'Setelah mengirim formulir, peserta diarahkan ke halaman konfirmasi (myf.my.id/thank-you) untuk menghubungi salah satu narahubung resmi melalui WhatsApp.',
      'Pengiriman formulir Tally saja belum berarti pendaftaran dinyatakan resmi; keikutsertaan disahkan setelah bukti pembayaran dikirimkan dan diverifikasi manual oleh panitia.',
    ],
  },
];

export const REGISTRATION_STEPS = [
  {
    step: '01',
    title: 'Pelajari Ketentuan',
    subtitle: 'Pahami Panduan MYF',
    description:
      'Cermati tanggal pelaksanaan (Sabtu, 23 Januari 2027, 07.00–22.00 WITA), tiga cabang lomba (PBB, Tari, Yel-Yel), target 12 peserta (6 putra & 6 putri), serta biaya Rp250.000 per madrasah.',
  },
  {
    step: '02',
    title: 'Isi Formulir Tally',
    subtitle: 'Klik Daftar Sekarang',
    description:
      'Tekan tombol Daftar Sekarang untuk membuka formulir pendaftaran resmi Tally, lalu lengkapi identitas madrasah, ketua kontingen, pendamping, dan data 12 peserta.',
  },
  {
    step: '03',
    title: 'Kirim & Redirect',
    subtitle: 'Menuju Halaman Konfirmasi',
    description:
      'Periksa ketepatan data lalu kirim formulir Tally. Setelah selesai, halaman akan diarahkan ke myf.my.id/thank-you untuk langkah konfirmasi berikutnya.',
  },
  {
    step: '04',
    title: 'Konfirmasi WhatsApp',
    subtitle: 'Pilih Narahubung Resmi',
    description:
      'Pilih salah satu dari dua narahubung resmi panitia (Selvianingsih Salilama, S.Pd. atau Rafael Ahmad Baihaqih Djafara), tanyakan instruksi pembayaran jika belum diperoleh, dan kirimkan pesan konfirmasi beserta bukti pembayaran.',
  },
  {
    step: '05',
    title: 'Verifikasi Panitia',
    subtitle: 'Validasi Manual Resmi',
    description:
      'Panitia akan memeriksa kesesuaian data formulir dan bukti pembayaran secara manual hingga kontingen madrasah Anda dinyatakan resmi terdaftar.',
  },
] as const;
