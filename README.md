# Undangan Perayaan Natal Digital 2026 — PKUK LONSUM

Undangan perayaan Natal digital untuk **Persekutuan Kasih Umat Kristen (PKUK)** di **Gunung Bais Estate**, milik **PT. PP. London Sumatra Indonesia Tbk.**

Website ini dirancang sebagai undangan interaktif dan mobile-first dengan navigasi halaman demi halaman, hitungan mundur, galeri foto, konfirmasi kehadiran (RSVP), dan pemutar musik latar Natal.

---

## 🎄 Fitur Utama

- **Cover undangan** dengan animasi buka undangan
- **Navigasi slide** halaman demi halaman (sentuhan & klik)
- **Hitungan mundur** ke acara perayaan Natal
- **Detail acara**: tanggal, waktu, lokasi, dan pembicara
- **Integrasi Google Maps** (petunjuk arah & embed peta)
- **Galeri foto** dengan lightbox per kategorinya
- **Konfirmasi kehadiran (RSVP)** dengan penyimpanan lokal atau Supabase
- **Pemutar musik latar** Natal (dapat dinyalakan/dimatikan)
- **Animasi salju** dan hiasan Natal (reindeer, snowflake, ornament)
- **Desain responsif** dan mobile-first

---

## 🛠️ Teknologi yang Digunakan

| Teknologi | Versi | Keuntungan |
|-----------|-------|------------|
| [React](https://react.dev/) | ^18.3.1 | Library UI berbasis komponen |
| [Vite](https://vitejs.dev/) | ^7.3.8 | Build tool & dev server yang cepat |
| [Tailwind CSS](https://tailwindcss.com/) | ^3.4.15 | Styling utility-first |
| [lucide-react](https://lucide.dev/) | ^0.460.0 | Ikon SVG ringan |
| [Supabase](https://supabase.com/) | — | Backend untuk penyimpanan data RSVP |
| [PostCSS](https://postcss.org/) | ^8.4.49 | Prosesor CSS |
| [Autoprefixer](https://github.com/postcss/autoprefixer) | ^10.4.20 | Prefiks CSS otomatis |

---

## 📦 Cara Instalasi & Menjalankan

### 1. Clone repositori
```bash
git clone https://github.com/NAMA_GITHUB_ANDA/undangan-natal-digital.git
cd undangan-natal-digital
```

### 2. Install dependensi
```bash
npm install
```

### 3. Konfigurasi environment
Salin file `.env.example` menjadi `.env` dan isi dengan kredensial Supabase Anda:

```env
VITE_SUPABASE_URL=https://your-project-id.supabase.co
VITE_SUPABASE_ANON_KEY=your-supabase-anon-key
```

Jika tidak menggunakan Supabase, RSVP akan disimpan secara lokal di browser (`localStorage`).

### 4. Jalankan dalam mode development
```bash
npm run dev
```

Buka browser di `http://localhost:5173`.

### 5. Build untuk production
```bash
npm run build
```

Hasil build akan berada di folder `dist`.

### 6. Preview build production
```bash
npm run preview
```

---

## 📁 Struktur Proyek

```
undangan-natal-digital/
├── public/
│   └── assets/
│       ├── logo-lonsum.png
│       ├── logo-pkuk.png
│       ├── music/christmas-bgm.mp3
│       └── gallery/
├── src/
│   ├── components/
│   │   ├── AudioPlayer.jsx
│   │   ├── BibleThemeSection.jsx
│   │   ├── ChristmasDecor.jsx
│   │   ├── CommitteeFooter.jsx
│   │   ├── CoverModal.jsx
│   │   ├── EventDetailsSection.jsx
│   │   ├── GallerySection.jsx
│   │   ├── LocationSection.jsx
│   │   ├── LogoPair.jsx
│   │   ├── RsvpSection.jsx
│   │   └── SnowfallCanvas.jsx
│   ├── data/
│   │   └── invitationData.js
│   ├── services/
│   │   └── rsvpService.js
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── index.html
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
├── package.json
└── README.md
```

---

## 📝 Lisensi & Penggunaan

Anda bebas menggunakan, memodifikasi, dan mendistribusikan ulang proyek ini untuk keperluan perayaan Natal Anda sendiri atau organisasi lainnya.

**Namun, jika Anda menggunakan proyek ini (secara utuh atau sebagian), harap cantumkan nama pengasuh / GitHub asli sebagai berikut:**

```
Dibuat oleh: [NAMA_GITHUB_ANDA]
Asli: https://github.com/[NAMA_GITHUB_ANDA]/undangan-natal-digital
```

Contoh penempatan kredit:
- Di footer website undangan Anda, atau
- Di file README proyek Anda, atau
- Dalam komentar kode sumber

Terima kasih telah menghargai karya ini. Selamat merayakan Natal! 🎄

---

## 👤 Kontak

Jika ada pertanyaan atau butuh bantuan dalam pengaturan, silakan buat **Issue** di repositori GitHub atau hubungi pengasuh melalui profil GitHub tersebut.

---

*Undangan Perayaan Natal 2026 — PKUK Gunung Bais, PT. PP. London Sumatra Indonesia Tbk.*

---

*© 2026 Yohanes Adi Prasetya. Crafted with ♡ and lots of ☕*
