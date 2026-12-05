# Personal Portfolio Website — Muhammad Rohendi

Website portofolio pribadi **Muhammad Rohendi**, mahasiswa Program Studi Sistem Informasi, Universitas Pamulang (2024–Sekarang). Website ini dirancang dengan konsep **Modern Minimalist** dan **Dark Editorial** menggunakan satu halaman (single-page) yang responsif untuk desktop, tablet, dan smartphone.

---

## Teknologi yang Digunakan

- **HTML5**: Struktur semantik untuk seluruh enam section utama.
- **CSS3**: Styling custom, layout responsif, CSS Variables untuk tema Dark/Light, dan desain Floating Pill Navbar.
- **Bootstrap 5**: Grid system responsif, utilities, dan komponen Modal untuk menampilkan detail proyek.
- **JavaScript (Vanilla)**: Logika tema Dark/Light dengan `localStorage`, active navigation, filter kategori proyek, render data proyek dinamis, dan copyright tahun otomatis.
- **GSAP & ScrollTrigger**: Animasi bertahap saat scroll, termasuk efek *word-by-word reveal* pada judul setiap section.
- **Lenis**: Smooth scrolling yang terintegrasi dengan GSAP ScrollTrigger.
- **Bootstrap Icons & Google Fonts**: Ikon antarmuka dan tipografi (*Plus Jakarta Sans* & *JetBrains Mono*).

---

## Struktur Folder

```text
Rohen_Profile/
│
├── index.html               # Struktur utama seluruh section website
│
├── css/
│   └── style.css            # Styling, CSS Variables tema, Floating Pill, & responsive
│
├── js/
│   ├── script.js            # Data 7 proyek, modal detail, filter, tema, & navigasi aktif
│   └── animations.js        # Konfigurasi Lenis smooth scroll & animasi GSAP
│
├── assets/
│   ├── images/
│   │   └── profile.jpeg     # Foto profil asli
│   │
│   └── icons/
│       └── favicon.svg      # Ikon tab browser (MR.)
│
└── README.md                # Dokumentasi proyek
```

---

## Cara Menjalankan Website

Website ini bersifat statis (tanpa backend), sehingga dapat dijalankan dengan sangat mudah:

1. **Menggunakan VS Code Live Server (Direkomendasikan)**
   - Buka folder proyek di Visual Studio Code.
   - Install ekstensi **Live Server** (jika belum ada).
   - Klik kanan pada file `index.html`, lalu pilih **Open with Live Server**.

2. **Membuka Langsung di Browser**
   - Klik dua kali file `index.html` untuk membukanya langsung di Chrome, Edge, atau Firefox.
   - Pastikan perangkat terhubung ke internet agar library CDN (Bootstrap, GSAP, Lenis, Google Fonts) dapat dimuat.

---

## Panduan Mengubah & Mengembangkan Konten

### 1. Cara Mengganti Foto Profil
- Simpan foto baru ke dalam folder `assets/images/` (misalnya `foto-baru.jpg`).
- Buka `index.html`, cari elemen `<figure class="hero-portrait-frame">`, lalu ubah atribut `src` pada tag `<img>`:
  ```html
  <img
    src="assets/images/foto-baru.jpg"
    alt="Foto profil Muhammad Rohendi"
    class="hero-photo"
  />
  ```
- Jika posisi wajah dirasa terlalu ke atas/bawah, sesuaikan nilai `object-position` pada class `.hero-photo` di `css/style.css` (saat ini `50% 16%`).

### 2. Cara Mengubah Warna Tema
- Buka file `css/style.css`.
- Pada bagian atas file terdapat blok `:root, [data-theme="dark"]` dan `[data-theme="light"]`.
- Ubah nilai kode Hex pada variabel berikut sesuai kebutuhan:
  - `--bg-primary`: Background utama
  - `--bg-secondary`: Background sekunder
  - `--bg-card`: Background kartu
  - `--text-primary`: Warna teks utama
  - `--text-secondary`: Warna teks sekunder
  - `--accent-primary`: Warna aksen (tombol, link aktif, highlight)
  - `--border-color`: Warna garis batas

### 3. Cara Mengubah Informasi Profil
- Buka file `index.html`.
- Edit teks langsung pada section yang diinginkan:
  - **Hero**: `#home` (nama, peran, deskripsi singkat, tautan media sosial).
  - **About Me**: `#about` (narasi latar belakang, riwayat pendidikan, dan bidang minat).
  - **Skills**: `#skills` (daftar keahlian teknis dan soft skills).
  - **Contact**: `#contact` (tautan GitHub, LinkedIn, Instagram, WhatsApp).

### 4. Cara Menambahkan atau Mengedit Proyek Baru (dan Gambar Opsional)
- Buka file `js/script.js`.
- Cari array `PROJECTS_DATA` di bagian paling atas file.
- Salin salah satu objek proyek, ubah `id` menjadi angka urut berikutnya, dan isi `code`, `title`, `category`, `filterGroup`, `image`, `technologies`, `shortStatus`, `statusDetail`, `description`, serta `sections`.
- **Menyisipkan Gambar Proyek (Opsional)**: Simpan screenshot proyek ke `assets/images/`, lalu isi properti `image` (contoh: `image: "assets/images/kantin-idaman.png"`). Jika dibiarkan kosong `""`, kartu proyek otomatis memakai placeholder editorial.
- Kartu proyek dan modal detail akan otomatis dibuat berdasarkan data tersebut.

---

## Catatan Pembelajaran Singkat

### 1. Floating Pill Navbar
Floating pill navbar dibuat menggunakan CSS biasa pada elemen `<nav>` di dalam `<header class="floating-nav-wrapper">` (`css/style.css`):
- `position: fixed`: Membuat navbar tetap berada di bagian atas layar walaupun halaman di-scroll.
- `left: 50%; transform: translateX(-50%)`: Menjaga posisi navbar selalu tepat di tengah horizontal layar.
- `border-radius: 999px`: Membentuk sudut kapsul melingkar penuh.
- `backdrop-filter: blur(14px)`: Memberikan efek kaca buram ringan (glassmorphism).
- **Active Navigation**: File `js/script.js` memantau posisi scroll dan membandingkannya dengan posisi setiap `<section id="...">` untuk menambahkan class `.active` pada menu yang sedang terlihat.

### 2. GSAP & ScrollTrigger
Dikonfigurasi di `js/animations.js`:
- **GSAP** menangani animasi transisi CSS seperti `opacity` dan perpindahan posisi `y`.
- `gsap.from(...)` menganimasikan elemen *dari* keadaan tersembunyi/bergeser menuju tampilan normalnya.
- **ScrollTrigger** memastikan animasi baru berjalan saat elemen masuk ke area pandang layar (`start: "top 88%"`).
- **Word-by-Word Reveal**: Judul section dengan class `.reveal-heading` dipecah per kata ke dalam `<span>` lalu dianimasikan berurutan menggunakan `stagger: 0.09`.
- Untuk mengubah kecepatan animasi, ubah angka `duration` (semakin kecil berarti semakin cepat).

### 3. Lenis Smooth Scrolling
Dikonfigurasi di `js/animations.js`:
- **Lenis** diinisialisasi dengan `new Lenis({...})` untuk memperhalus pergerakan scroll roda mouse dan trackpad.
- Lenis dijalankan di setiap frame layar melalui `gsap.ticker.add(...)` yang memanfaatkan `requestAnimationFrame`.
- Setiap event scroll Lenis memanggil `ScrollTrigger.update` agar pemicu animasi GSAP tetap sinkron dengan posisi scroll.
- Untuk kenyamanan aksesibilitas, animasi otomatis dinonaktifkan jika sistem pengguna mengaktifkan pengaturan **prefers-reduced-motion**.
