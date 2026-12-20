/**
 * Data Tiga Cabang Perlombaan Resmi MYF 2027
 * Mengacu pada Proposal Kegiatan Resmi Muhammadiyah Youth Festival 2027:
 * 1. PBB (Peraturan Baris-Berbaris)
 * 2. TARI
 * 3. YEL-YEL
 */

import pbb640 from '../assets/images/lomba-pbb_640.webp';
import pbb1200 from '../assets/images/lomba-pbb_1200.webp';
import tari640 from '../assets/images/lomba-tari_640.webp';
import tari1200 from '../assets/images/lomba-tari_1200.webp';
import yelyel640 from '../assets/images/lomba-yel-yel_640.webp';
import yelyel1200 from '../assets/images/lomba-yel-yel_1200.webp';

export interface CompetitionBranch {
  id: string;
  index: string;
  name: string;
  shortName: string;
  tagline: string;
  image: string;
  imageSrcSet: string;
  imageAlt: string;
  imagePosition: string;
  accentLabel: string;
  scheduleBlock: string;
  shortDescription: string;
  purposePoints: string[];
  proposalSummary: string;
  confirmationNote: string;
}

export const COMPETITIONS_META = {
  sectionTitle: 'Tiga Cabang Perlombaan Resmi.',
  sectionSubtitle:
    'MYF 2027 menghadirkan tepat tiga cabang perlombaan bagi kontingen pelajar MTs/SMP Muhammadiyah Sederajat sebagai ruang pengembangan disiplin, kreativitas, dan kerja sama tim.',
  proposalNotice:
    'Setiap madrasah mengirimkan 12 peserta (6 putra dan 6 putri). Ketentuan teknis pelaksanaan, tata tertib lomba, dan rubrik penilaian resmi dikonfirmasi melalui narahubung panitia MYF 2027.',
};

export const COMPETITIONS: CompetitionBranch[] = [
  {
    id: 'pbb',
    index: '01',
    name: 'PBB (Peraturan Baris-Berbaris)',
    shortName: 'PBB',
    tagline: 'Disiplin, Ketegasan & Kekompakan Formasi',
    image: pbb1200,
    imageSrcSet: `${pbb640} 640w, ${pbb1200} 1200w`,
    imageAlt:
      'Kontingen pelajar berseragam Hizbul Wathan berbaris rapi membawa tongkat formasi dalam cabang Lomba Peraturan Baris-Berbaris (PBB)',
    imagePosition: 'object-[center_42%]',
    accentLabel: 'Kedisiplinan & Kepemimpinan',
    scheduleBlock: '09.15–15.00 WITA (Sabtu, 23 Januari 2027)',
    shortDescription:
      'Cabang perlombaan baris-berbaris untuk melatih kedisiplinan, ketegasan, koordinasi, ketepatan gerak, kepemimpinan, dan kerja sama tim dalam satu formasi yang padu.',
    purposePoints: [
      'Mengembangkan kedisiplinan dan ketepatan gerak dalam barisan.',
      'Melatih ketegasan, koordinasi komando, dan jiwa kepemimpinan.',
      'Menumbuhkan kekompakan serta kerja sama tim dalam satu formasi utuh.',
    ],
    proposalSummary:
      'Dalam proposal resmi MYF 2027, lomba PBB dilaksanakan pada sesi pagi hingga siang hari (09.15–15.00 WITA) bersama pelaksanaan lomba Yel-Yel.',
    confirmationNote:
      'Komposisi peserta dari 12 delegasi madrasah serta ketentuan teknis baris-berbaris akan diinformasikan secara resmi oleh panitia melalui narahubung atau technical meeting.',
  },
  {
    id: 'tari',
    index: '02',
    name: 'Tari',
    shortName: 'Tari',
    tagline: 'Ekspresi Seni, Kreativitas & Kekayaan Budaya',
    image: tari1200,
    imageSrcSet: `${tari640} 640w, ${tari1200} 1200w`,
    imageAlt:
      'Tim pelajar tampil serempak mengenakan busana tari tradisi bernuansa batik di atas panggung dalam cabang Lomba Tari',
    imagePosition: 'object-[center_42%]',
    accentLabel: 'Ekspresi Seni & Budaya',
    scheduleBlock: '15.30–17.30 WITA & 19.30–21.00 WITA',
    shortDescription:
      'Wadah ekspresi kreativitas, olah seni, kekayaan budaya, kerja sama tim, dan kemampuan artistik pelajar di atas panggung Muhammadiyah Youth Festival 2027.',
    purposePoints: [
      'Memberikan ruang ekspresi kreativitas dan kemampuan artistik peserta didik.',
      'Menampilkan kekayaan budaya melalui gerak tari yang harmonis di atas panggung.',
      'Melatih kekompakan, keselarasan, dan tanggung jawab kolektif tim.',
    ],
    proposalSummary:
      'Berdasarkan jadwal resmi proposal MYF 2027, Lomba Tari dilaksanakan dalam dua sesi pada Sabtu, 23 Januari 2027: sesi sore pukul 15.30–17.30 WITA dan lanjutan malam pukul 19.30–21.00 WITA (diselingi waktu Ishoma).',
    confirmationNote:
      'Detail durasi tampil, konsep karya, kostum, serta ketentuan teknis panggung mengikuti arahan resmi panitia MYF 2027.',
  },
  {
    id: 'yel-yel',
    index: '03',
    name: 'Yel-Yel',
    shortName: 'Yel-Yel',
    tagline: 'Antusiasme, Komunikasi & Identitas Kelompok',
    image: yelyel1200,
    imageSrcSet: `${yelyel640} 640w, ${yelyel1200} 1200w`,
    imageAlt:
      'Kontingen pelajar berbaret hijau tampil penuh semangat dan kekompakan meneriakkan yel-yel tim di lapangan lomba',
    imagePosition: 'object-[center_26%]',
    accentLabel: 'Kreativitas & Semangat Tim',
    scheduleBlock: '09.15–15.00 WITA (Sabtu, 23 Januari 2027)',
    shortDescription:
      'Cabang lomba yang mengembangkan kreativitas, antusiasme, komunikasi, kerja sama tim, serta ekspresi positif identitas kelompok secara penuh semangat.',
    purposePoints: [
      'Mengasah kreativitas dan daya ekspresi positif identitas madrasah/kelompok.',
      'Membangun antusiasme, energi kebersamaan, dan komunikasi tim yang solid.',
      'Menanamkan sportivitas dan sikap saling menghargai antarpeserta.',
    ],
    proposalSummary:
      'Dalam jadwal resmi proposal MYF 2027, Lomba Yel-Yel berlangsung dalam blok waktu yang sama dengan Lomba PBB pada pukul 09.15–15.00 WITA.',
    confirmationNote:
      'Ketentuan teknis penampilan dan pembagian anggota tim dari total 12 peserta madrasah dikonfirmasikan melalui panitia resmi MYF 2027.',
  },
];
