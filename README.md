# Muhammadiyah Youth Festival (MYF) 2027 — Official Website

> **"Satu Jiwa, Satu Gerakan, Sejuta Prestasi."**

Website resmi **Muhammadiyah Youth Festival (MYF) 2027** yang diselenggarakan oleh **Organisasi Peserta Didik Intra Madrasah (OPDIM) VISTARA 2026/2027**, Madrasah Aliyah Muhammadiyah Unggulan Kota Gorontalo.

- **Domain Resmi:** `https://myf.my.id`
- **Halaman Konfirmasi (Redirect Tally):** `https://myf.my.id/thank-you`
- **Tanggal Pelaksanaan:** Sabtu, 23 Januari 2027 (07.00–22.00 WITA)
- **Ketentuan Kontingen:** 12 Peserta per Madrasah (6 Putra · 6 Putri) · 3 Cabang Lomba (PBB, Tari, Yel-Yel) · Rp250.000 per madrasah

---

## 1. Deskripsi Proyek

Platform digital ini berfungsi sebagai pusat informasi resmi MYF 2027 dan gerbang pendaftaran kontingen terintegrasi dengan **Tally** serta konfirmasi administrasi manual melalui **WhatsApp** narahubung panitia. Website tidak menggunakan database pendaftaran custom atau backend pendaftaran internal; seluruh respons formulir disimpan aman di Tally, lalu diverifikasi secara manual oleh panitia setelah pengiriman bukti pembayaran melalui WhatsApp.

### Alur Pendaftaran Utama
1. Pengunjung membuka `https://myf.my.id/` dan mempelajari informasi kegiatan, tiga cabang perlombaan, jadwal, serta persyaratan kontingen.
2. Pengunjung menekan tombol **Daftar Sekarang** dan diarahkan ke formulir eksternal **Tally**.
3. Pengunjung melengkapi seluruh data kontingen (12 peserta) lalu menekan submit.
4. Tally mengarahkan pengunjung secara otomatis ke `https://myf.my.id/thank-you`.
5. Pengunjung menekan tombol **CONFIRM VIA WHATSAPP**, melengkapi pesan konfirmasi yang telah disiapkan, dan melampirkan bukti pembayaran secara manual.
6. Panitia memeriksa data dan melakukan verifikasi manual sebelum pendaftaran dinyatakan resmi.

---

## 2. Teknologi yang Digunakan

- **React 19** + **Vite 8** + **TypeScript**
- **Tailwind CSS v4** (Design System Royal Purple × Modern Youth × Golden Elegance)
- **React Router DOM** (`/` dan `/thank-you` dengan SPA rewrite Vercel pada `vercel.json`)
- **Motion (`motion/react`)** untuk animasi transisi & scroll reveal yang menghormati `prefers-reduced-motion`
- **Lucide React** untuk ikon fungsional

---

## 3. Cara Menjalankan Secara Lokal

Pastikan Node.js (disarankan v20+) sudah terpasang.

```bash
# 1. Instal dependensi
npm install

# 2. (Opsional) Salin file environment contoh
cp .env.example .env

# 3. Jalankan development server (port 3000)
npm run dev

# 4. Uji production build
npm run build
```

---

## 4. Struktur Repository

```text
├── index.html                  # Metadata SEO, OpenGraph, Twitter Card, JSON-LD Event, Google Fonts
├── vercel.json                 # SPA rewrite agar /thank-you dapat diakses langsung di Vercel
├── public/
│   ├── favicon.svg             # Favicon geometris MYF 2027
│   ├── robots.txt              # Pengaturan indeks mesin pencari
│   └── sitemap.xml             # Peta situs XML resmi myf.my.id
└── src/
    ├── App.tsx                 # Routing utama (/ dan /thank-you)
    ├── index.css               # Token warna, tipografi, dan aturan reduced-motion
    ├── config/
    │   └── site.ts             # Konfigurasi terpusat: Tally URL, WhatsApp, identitas, & kontak
    ├── context/
    │   └── ActionModalContext.tsx
    ├── data/
    │   ├── competitions.ts     # Data 3 cabang perlombaan resmi (PBB, Tari, Yel-Yel)
    │   ├── schedule.ts         # Data rundown Sabtu, 23 Januari 2027 (07.00–22.00 WITA)
    │   ├── requirements.ts     # Konten Latar Belakang, 7 Tujuan, Penghargaan, & Persyaratan
    │   └── faq.ts              # 9 pertanyaan & jawaban FAQ
    ├── pages/
    │   ├── HomePage.tsx        # Halaman utama (Section 01–11)
    │   └── ThankYouPage.tsx    # Halaman terima kasih (/thank-you)
    └── components/
        ├── layout/             # Navbar.tsx, Footer.tsx
        ├── sections/           # Hero, About, Competitions, Schedule, Requirements, RegistrationProcess, FAQ, FinalCTA, Contact
        ├── shared/             # AnimatedSection.tsx
        └── ui/                 # BrandEmblem, Countdown, RegisterAction, RegistrationModal, SectionHeading
```

---

## 5. Cara Mengubah URL Tally

Terdapat dua cara (pilih salah satu):

### Opsi A — Melalui Environment Variable di Vercel (Disarankan)
Tambahkan environment variable berikut pada pengaturan proyek Vercel:
```env
VITE_TALLY_FORM_URL=https://tally.so/r/KODE_FORM_ANDA
```

### Opsi B — Langsung di `src/config/site.ts`
Buka `src/config/site.ts` dan ubah baris `TALLY_FORM_URL`:
```ts
export const TALLY_FORM_URL: string =
  (env.VITE_TALLY_FORM_URL || 'https://tally.so/r/KODE_FORM_ANDA').trim();
```

Seluruh tombol **Daftar Sekarang** dan **REGISTER YOUR CONTINGENT** di seluruh website akan otomatis terhubung ke URL Tally tersebut.

---

## 6. Cara Mengubah Nomor WhatsApp

Buka `src/config/site.ts` (atau atur melalui environment variable Vercel):

- `VITE_WHATSAPP_NUMBER` / `WHATSAPP_NUMBER`: Format internasional tanpa `+` atau `0` di depan. Contoh: `6281234567890`.
- `VITE_WHATSAPP_DISPLAY_NUMBER` / `WHATSAPP_DISPLAY_NUMBER`: Format tampilan bagi pengunjung. Contoh: `+62 812-3456-7890`.

Template pesan konfirmasi resmi berada pada fungsi `buildWhatsAppConfirmationMessage()` di `src/config/site.ts`.

---

## 7. Cara Mengubah Informasi Acara

Seluruh identitas acara, tanggal (`eventDateISO`, `eventDateDisplay`), lokasi (`eventLocationShort`, `eventLocationFull`), nama narahubung (`contact.contactPersonName`), dan tautan Instagram (`contact.instagramHandle`, `contact.instagramUrl`) dikelola terpusat di:
- `src/config/site.ts`
- `src/data/requirements.ts` (untuk teks About MYF & rincian persyaratan pendaftaran)

---

## 8. Cara Mengubah Cabang Lomba

Buka `src/data/competitions.ts`. Perbarui tepat **3 objek cabang perlombaan** pada array `COMPETITIONS` sesuai dokumen Proposal Resmi MYF 2027 (nama cabang, kategori, deskripsi, kuota peserta, persyaratan, dan ketentuan utama).

---

## 9. Cara Mengubah Rundown

Buka `src/data/schedule.ts`. Perbarui array `SCHEDULE_ITEMS` (waktu, fase, judul agenda, deskripsi, dan lokasi ruang) mengikuti rundown resmi pada Proposal MYF 2027.

---

## 10. Cara Mengatur Redirect Tally

Pengaturan redirect dilakukan di dashboard akun Tally Anda (tidak dapat diubah otomatis dari kode website):

1. Masuk ke dashboard **Tally** dan buka formulir pendaftaran MYF 2027.
2. Buka tab **Settings** → bagian **Thank you page & redirects** (atau **Redirect on completion**).
3. Aktifkan opsi **Redirect on completion**.
4. Masukkan URL tujuan:
   ```text
   https://myf.my.id/thank-you
   ```
5. Simpan perubahan dan lakukan uji coba pengisian formulir hingga memastikan halaman otomatis berpindah ke `https://myf.my.id/thank-you`.

---

## 11. Cara Deploy ke Vercel

1. Push repository ini ke akun **GitHub** panitia.
2. Buka [Vercel Dashboard](https://vercel.com), klik **Add New Project**, lalu pilih repository MYF 2027.
3. Pastikan konfigurasi build otomatis terdeteksi:
   - **Framework Preset:** Vite
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
4. Tambahkan Environment Variables (`VITE_TALLY_FORM_URL`, `VITE_WHATSAPP_NUMBER`, `VITE_WHATSAPP_DISPLAY_NUMBER`, `VITE_INSTAGRAM_URL`) jika menggunakan Opsi A.
5. Klik **Deploy**. File `vercel.json` sudah disertakan agar rute `/thank-you` tidak menghasilkan error 404.

---

## 12. Cara Menghubungkan Domain `myf.my.id`

1. Di proyek Vercel Anda, buka **Settings → Domains**.
2. Masukkan `myf.my.id` dan `www.myf.my.id` lalu klik **Add**.
3. Pada panel DNS registrar domain `myf.my.id`, tambahkan catatan DNS yang diminta Vercel (umumnya `A Record` untuk `@` menuju `76.76.21.21` dan `CNAME` untuk `www` menuju `cname.vercel-dns.com`).
4. Tunggu propagasi DNS dan penerbitan sertifikat SSL otomatis oleh Vercel hingga `https://myf.my.id` aktif dengan HTTPS.

---

## Catatan Konfirmasi Lanjutan Panitia

Informasi berikut mengacu penuh pada Proposal Resmi MYF 2027 dan menunggu konfirmasi lanjutan panitia sebelum dipublikasikan secara spesifik:
- URL Formulir Tally (`VITE_TALLY_FORM_URL` atau `src/config/site.ts`)
- Rekening tujuan pembayaran resmi biaya pendaftaran **Rp250.000 per madrasah** (terpisah dari rekening donasi OPDIM)
- Ketentuan teknis/juknis pelaksanaan & kriteria penilaian cabang PBB, Tari, dan Yel-Yel serta pembagian kuota 12 peserta per cabang
- Batas akhir pendaftaran dan jadwal technical meeting (jika ditetapkan)

---

## Checklist Konfigurasi Manual Panitia

- [ ] URL formulir Tally sudah dimasukkan.
- [x] Dua nomor WhatsApp narahubung resmi sudah dimasukkan (`Selvianingsih Salilama, S.Pd.` & `Rafael Ahmad Baihaqih Djafara`).
- [x] Pesan konfirmasi WhatsApp sudah disesuaikan dengan format resmi.
- [ ] Tally Redirect on completion sudah diarahkan ke `/thank-you`.
- [x] Informasi proposal (23 Januari 2027, 7 tujuan, PBB/Tari/Yel-Yel, jadwal, biaya Rp250.000/madrasah, penghargaan) telah disinkronkan.
- [ ] Production verification & domain `myf.my.id` aktif.
