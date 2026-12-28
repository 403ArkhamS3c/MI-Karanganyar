export const PROFILE_MENU_ITEMS = [
  { label: 'Selayang Pandang', to: '/profil/selayang-pandang' },
  { label: 'Visi dan Misi', to: '/profil/visi-misi' },
  { label: 'Fasilitas Madrasah', to: '/profil/fasilitas' },
  { label: 'Layanan/Program Madrasah', to: '/profil/layanan-program' },
  { label: 'Civitas Akademika', to: '/profil/civitas-akademika' },
];

export const NAV_ITEMS = [
  { label: 'Beranda', to: '/' },
  { label: 'Profil', to: '/profil/selayang-pandang' },
  { label: 'Berita', to: '/berita' },
  { label: 'Agenda', to: '/agenda' },
  { label: 'Kontak', to: '/kontak' },
];

export const SCHOOL_INFO = {
  name: 'MI Muhammadiyah Karanganyar',
  address: 'Jl. Citarum I No. 9, Karanganyar',
  principalName: 'Sartini, S.Pd., M.Pd.',
  principalPeriod: '2025–2029',
  principalPhoto: '/kepala-madrasah.jpg',
};

export const PROFILE_SECTIONS = [
  { id: 'selayang-pandang', title: 'Selayang Pandang', type: 'selayang' },
  { id: 'visi-misi', title: 'Visi dan Misi', type: 'visi-misi' },
  { id: 'fasilitas', title: 'Fasilitas Madrasah', type: 'fasilitas' },
  { id: 'layanan-program', title: 'Layanan/Program Madrasah', type: 'layanan-program' },
  { id: 'civitas-akademika', title: 'Civitas Akademika', type: 'civitas' },
];

export const STATS_DATA = [];
export const AGENDA_DATA = [];
export const SERVICES_DATA = [];

/**
 * Foto lokal untuk berita yang belum memiliki gambar di panel admin.
 * Diambil dari dokumentasi kegiatan resmi mimkra.sch.id (Desember 2026).
 */
export const NEWS_IMAGE_FALLBACKS = [
  { prefix: 'kasi-penma-karanganyar', image: '/berita-kasi-penma.webp' },
  { prefix: 'memburu-inspirasi-pendidikan-terbaik', image: '/berita-rakornas.webp' },
  { prefix: 'mim-karanganyar-berjaya', image: '/berita-omi-ipas.webp' },
  { prefix: 'english-level-up', image: '/berita-english-level-up.webp' },
  { prefix: 'mukhayyam-dan-ujian-tahfidz', image: '/berita-mukhayyam-tahfidz.webp' },
  {
    prefix: 'mi-muhammadiyah-karanganyar-sampaikan-ucapan-selamat',
    image: '/berita-hut-karanganyar.webp' },
  { prefix: 'dari-rumah-hamka-malaysia', image: '/rumah-hamka.webp' },
  {
    prefix: 'guru-mi-muhammadiyah-karanganyar-ikuti-madrasah-perempuan',
    image: '/aisyiyah-aum.webp',
  },
  { prefix: 'global-learning-islamic-values', image: '/brainy-bunch.webp' },
  { prefix: 'fakhri-al-ghozali-wakili-jawa-tengah', image: '/fakhri-omi.webp' },
  { prefix: 'perkuat-internasional-class-program', image: '/cambridge-icp.webp' },
  {
    prefix: 'kepala-mi-muhammadiyah-karanganyar-raih-peserta-terbaik',
    image: '/diksuskamad.webp',
  },
];

export function newsFallbackImage(slug = '') {
  const match = NEWS_IMAGE_FALLBACKS.find((item) => slug.startsWith(item.prefix));
  return match ? match.image : '';
}

/**
 * Prestasi siswa (medali emas/perak/perunggu & juara 1) dari
 * data/pages/prestasi.md — Tahun Pelajaran 2024/2025 (dua semester).
 */
export const PRESTASI_HIGHLIGHTS = [
  {
    "nama": "Adkiya Zahra Zhafira A.",
    "kelas": "4i",
    "prestasi": "Medali Emas Olimpiade Matematika dalam Ajang Sains & Matematika Indonesia 2025"
  },
  {
    "nama": "Adkiya Zahra Zhafira A.",
    "kelas": "4i",
    "prestasi": "Medali Emas Olimpiade IPS dalam Ajang Sains & Matematika Indonesia 2025"
  },
  {
    "nama": "Adkiya Zahra Zhafira A.",
    "kelas": "4i",
    "prestasi": "Medali Emas Olimpiade Bahasa Inggris dalam Ajang Sains & Matematika Indonesia 2025"
  },
  {
    "nama": "Ainun Nisa Putri G.",
    "kelas": "3",
    "prestasi": "Medali Emas Olimpiade Matematika SCN Math Competition (SMC) 2 Solo Raya 2025"
  },
  {
    "nama": "Ainun Nisa Putri G.",
    "kelas": "3",
    "prestasi": "Medali Emas Olimpiade Matematika OMNI Sains Indonesia 2025"
  },
  {
    "nama": "Aisyaqila Shezan R.",
    "kelas": "2",
    "prestasi": "Medali Emas Olimpiade Matematika SCN Math Competition (SMC) 2 Solo Raya 2025"
  },
  {
    "nama": "Almira nayla Z.",
    "kelas": "6",
    "prestasi": "Medali Emas Bidang Bahasa Inggris dalam Olimpiade Sains Muhammadiyah Jawa Tengah Season 3 Tahun 2024"
  },
  {
    "nama": "Alvaro Ezra Dzaky K.",
    "kelas": "6",
    "prestasi": "Medali Emas Bidang Bahasa Inggris dalam Olimpiade Sains Muhammadiyah Jawa Tengah Season 3 Tahun 2024"
  },
  {
    "nama": "Aufa Assafa Izzatul I.",
    "kelas": "6F",
    "prestasi": "Medali Emas Olimpiade Sains Nasional Divya Competition"
  },
  {
    "nama": "Aufa Assafa Izzatul I.",
    "kelas": "6",
    "prestasi": "Medali Emas Olimpiade PPKn Olimpiade Nasional Hari Pahlawan 2024"
  },
  {
    "nama": "Aufa Assafa Izzatul I.",
    "kelas": "6",
    "prestasi": "Medali Emas Olimpiade Bahasa Indonesia Olimpiade Nasional Hari Pahlawan 2024"
  },
  {
    "nama": "Aufa Assafa Izzatul I.",
    "kelas": "6",
    "prestasi": "Medali Emas Olimpiade Matematika Olimpiade Nasional Hari Pahlawan 2024"
  },
  {
    "nama": "Azzam Alkhalifi P.",
    "kelas": "4",
    "prestasi": "Medali Emas Olimpiade Matematika SCN Math Competition (SMC) 2 Solo Raya 2025"
  },
  {
    "nama": "Azzam Alkhalifi P.",
    "kelas": "4",
    "prestasi": "Medali Emas Olimpiade Matematika OMNI Sains Indonesia 2025"
  },
  {
    "nama": "Farras Izzatul Agha",
    "kelas": "5",
    "prestasi": "Medali Emas Olimpiade IPA dalam Rumbo Competition Surabaya 2025"
  },
  {
    "nama": "Farras Izzatul Agha",
    "kelas": "5",
    "prestasi": "Medali Emas Olimpiade IPA MKOC Tingkat Solo Raya 2025"
  },
  {
    "nama": "Farras Izzatul Agha",
    "kelas": "5",
    "prestasi": "Medali Emas Olimpiade IPA MKOC Tingkat Nasional 2025"
  },
  {
    "nama": "Fiona Almeera J",
    "kelas": "4",
    "prestasi": "Medali Emas Olimpiade IPA MKOC Tingkat Nasional 2025"
  },
  {
    "nama": "Gaizka Rahlil W",
    "kelas": "2",
    "prestasi": "Medali Emas Olimpiade Matematika SCN Math Competition (SMC) 2 Solo Raya 2025"
  },
  {
    "nama": "Gayatri Pramudita M.",
    "kelas": "6",
    "prestasi": "Medali Emas Bidang Matematika dalam Olimpiade Sains Muhammadiyah Jawa Tengah Season 3 Tahun 2024"
  },
  {
    "nama": "Hanif Nurfarah",
    "kelas": "6",
    "prestasi": "Medali Emas Bidang PPKn dalam Nusantara Science & Social Olympiad Tahun 2024"
  },
  {
    "nama": "Izza Anindya P.",
    "kelas": "6A",
    "prestasi": "Medali Emas Olimpiade IPA dalam Rumbo Competition Surabaya 2025"
  },
  {
    "nama": "Khansa Zahwa Hinata",
    "kelas": "5",
    "prestasi": "Medali Emas Sains Level 2 pada Grand Final Pemilihan Pelajar Teladan Berprestasi Tingkat Nasional Tahun 2024"
  },
  {
    "nama": "Muhammad Farras",
    "kelas": "5",
    "prestasi": "Medali Emas Olimpiade Matematika SCN Math Competition (SMC) 2 Solo Raya 2025"
  },
  {
    "nama": "Nabil Fayadh A.",
    "kelas": "5B",
    "prestasi": "Medali Emas Kejuaraan Kasal Cup 2 Internasional Open Taekwondo Championship Purna Krida Bali"
  },
  {
    "nama": "Nabil Fayadh A.",
    "kelas": "5",
    "prestasi": "Medali Emas Pra Cadet Under 28 kg Putra dalam Ajang Kejuaraan PMS Dragon Taekwondo Championship 2025"
  },
  {
    "nama": "Nabil Fayadz A.",
    "kelas": "",
    "prestasi": "Medali Emas Kejuaraan Taekwondo Kelas Kyorugy Pra Cadet C Festival U 26 Putra Tahun 2024"
  },
  {
    "nama": "Nadiva Raffani Anindita",
    "kelas": "4",
    "prestasi": "Medali Emas Taekwondo Kyurugi dalam Ajang Kejuaraan PMS Open Taekwondo Championship 2025"
  },
  {
    "nama": "Narendra Rafaa N.",
    "kelas": "5",
    "prestasi": "Medali Emas Olimpiade IPA MKOC Tingkat Solo Raya 2025"
  },
  {
    "nama": "Oza Dua A Deta",
    "kelas": "6i",
    "prestasi": "Medali Emas Olimpiade Matematika SD dalam Indonesia Science Excellence Competition 2025"
  },
  {
    "nama": "Oza Dua A Deta",
    "kelas": "6",
    "prestasi": "Medali Emas Olimpiade Matematika SCN Math Competition (SMC) 2 Solo Raya 2025"
  },
  {
    "nama": "Oza Dua A Deta",
    "kelas": "6",
    "prestasi": "Medali Emas Olimpiade Matematika dalam Kompetisi Sains Hardiknas Nasional 2025"
  },
  {
    "nama": "Oza Dua A Deta",
    "kelas": "6",
    "prestasi": "Medali Emas Bidang Matematika dalam Olimpiade Sains Muhammadiyah Jawa Tengah Season 3 Tahun 2024"
  },
  {
    "nama": "Rafa Hamizan W.",
    "kelas": "3",
    "prestasi": "Medali Emas IPA Kompetisi Sains Terbuka (KST 8) PPO Jateng Tingkat Solo Raya Tahun 2024"
  },
  {
    "nama": "Sakeeza Nadhifa W.",
    "kelas": "4",
    "prestasi": "Medali Emas Olimpiade IPA dalam Rumbo Competition Surabaya 2025"
  },
  {
    "nama": "Aghna Nisa Anggraeni",
    "kelas": "2",
    "prestasi": "Medali Perak Matematika Kompetisi Sains Terbuka (KST 8) PPO Jateng Tingkat Solo Raya Tahun 2024"
  },
  {
    "nama": "Aghna Nisa Anggraeni",
    "kelas": "2",
    "prestasi": "Medali Perak Olimpiade Matematika Heat Round Big Bay Bei Tahun 2024"
  },
  {
    "nama": "Ailsa Putri Septiana Az Zahra",
    "kelas": "5",
    "prestasi": "Medali Perak Sains Level 2 pada Grand Final Pemilihan Pelajar Teladan Berprestasi Tingkat Nasional Tahun 2024"
  },
  {
    "nama": "Ailsa Putri Septiana Az Zahra",
    "kelas": "5",
    "prestasi": "Medali Perak IPA Final Kompetisi Sains Terbuka (KST 8) PPO Jateng Tingkat Jateng & DIY Tahun 2024"
  },
  {
    "nama": "Ailsa Putri Septiana Az Zahra",
    "kelas": "5",
    "prestasi": "Medali Perak IPA Kompetisi Sains Terbuka (KST 8) PPO Jateng Tingkat Solo Raya Tahun 2024"
  },
  {
    "nama": "Ainun Nisa Putri G.",
    "kelas": "3",
    "prestasi": "Medali Perak Olimpiade Matematika MKOC Tingkat Solo Raya 2025"
  },
  {
    "nama": "Aisha Wisita S.",
    "kelas": "6C",
    "prestasi": "Medali Perak Olimpiade IPA MKOC Tingkat Solo Raya 2025"
  },
  {
    "nama": "Aisha Wisita S.",
    "kelas": "6",
    "prestasi": "Medali Perak Olimpiade IPA MKOC Tingkat Nasional 2025"
  },
  {
    "nama": "Aisha Wisita S.",
    "kelas": "6",
    "prestasi": "Medali Perak Olimpiade JSO Tingkat Provinsi Tahun 2025"
  },
  {
    "nama": "Aisha Wisita S.",
    "kelas": "6",
    "prestasi": "Medali Perak Bidang IPA dalam Olimpiade Sains Muhammadiyah Jawa Tengah Season 3 Tahun 2024"
  },
  {
    "nama": "Alifia Ammar H.",
    "kelas": "6",
    "prestasi": "Medali Perak Bahasa Inggris Olimpiade Sains Hari Sumpah Pemuda Tahun 2024"
  },
  {
    "nama": "Alya Zahira F.",
    "kelas": "6",
    "prestasi": "Medali Perak Bidang IPA dalam Olimpiade Sains Muhammadiyah Jawa Tengah Season 3 Tahun 2024"
  },
  {
    "nama": "Alya Zahira Firzana",
    "kelas": "6D",
    "prestasi": "Medali Perak Olimpiade IPA MKOC Tingkat Solo Raya 2025"
  }
];

/**
 * Daftar 32 ekstrakurikuler (bidang, nama, kelas) dari data/pages/ekstrakurikuler.md.
 */
export const EKSTRAKURIKULER = [
  {
    "bidang": "Seni",
    "nama": "Drumb Band / Marching Band Surya Candra Kirana",
    "kelas": "2-5"
  },
  {
    "bidang": "Seni",
    "nama": "Seni Lukis",
    "kelas": "2-4"
  },
  {
    "bidang": "Seni",
    "nama": "Seni Tari",
    "kelas": "2-4"
  },
  {
    "bidang": "Seni",
    "nama": "Seni Bela Diri / Tapak Suci Putra Muhammadiyah",
    "kelas": "3-5"
  },
  {
    "bidang": "Seni",
    "nama": "Seni Rebana",
    "kelas": "3-5"
  },
  {
    "bidang": "Seni",
    "nama": "Seni Karawitan",
    "kelas": "3-5"
  },
  {
    "bidang": "Seni",
    "nama": "Seni Paduan Suara",
    "kelas": "3-5"
  },
  {
    "bidang": "Seni",
    "nama": "Seni Kaligrafi",
    "kelas": "3-5"
  },
  {
    "bidang": "Agama",
    "nama": "BTA (Iqro’)",
    "kelas": "1"
  },
  {
    "bidang": "Agama",
    "nama": "Tilawah",
    "kelas": "3-5"
  },
  {
    "bidang": "Agama",
    "nama": "Hafidz Quran",
    "kelas": "3-5"
  },
  {
    "bidang": "Agama",
    "nama": "Bina Iman",
    "kelas": "6"
  },
  {
    "bidang": "Olahraga",
    "nama": "Futsal / MIFC",
    "kelas": "4-5"
  },
  {
    "bidang": "Olahraga",
    "nama": "Bola Voli",
    "kelas": "4-5"
  },
  {
    "bidang": "Olahraga",
    "nama": "Panahan",
    "kelas": "4-5"
  },
  {
    "bidang": "Olahraga",
    "nama": "Tenis Meja",
    "kelas": "4-5"
  },
  {
    "bidang": "Olahraga",
    "nama": "Renang",
    "kelas": "4-5"
  },
  {
    "bidang": "Olahraga",
    "nama": "Atletik",
    "kelas": "4-5"
  },
  {
    "bidang": "Olahraga",
    "nama": "Badminton",
    "kelas": "4-5"
  },
  {
    "bidang": "Akademis",
    "nama": "Klub Mapel Matematika",
    "kelas": "4-5"
  },
  {
    "bidang": "Akademis",
    "nama": "Klub Mapel IPA / Sains",
    "kelas": "4-5"
  },
  {
    "bidang": "Akademis",
    "nama": "Klub Mapel IPS",
    "kelas": "4-5"
  },
  {
    "bidang": "Akademis",
    "nama": "Klub Mapel Bahasa Inggris / Bilingual",
    "kelas": "4-5"
  },
  {
    "bidang": "Akademis",
    "nama": "Pidato Bahasa Indonesia",
    "kelas": "4-5"
  },
  {
    "bidang": "Akademis",
    "nama": "Pidato Bahasa Jawa",
    "kelas": "4-5"
  },
  {
    "bidang": "Akademis",
    "nama": "Pidato Bahasa Arab",
    "kelas": "4-5"
  },
  {
    "bidang": "Akademis",
    "nama": "Teknologi Informasi dan Komunikasi (TIK)",
    "kelas": "4-5"
  },
  {
    "bidang": "Kesehatan",
    "nama": "Pendidikan Lingkungan Hidup",
    "kelas": "3-5"
  },
  {
    "bidang": "Kesehatan",
    "nama": "Dokter Kecil (PMR)",
    "kelas": "3-5"
  },
  {
    "bidang": "Kesehatan",
    "nama": "Polisi Kecil",
    "kelas": "2-5"
  },
  {
    "bidang": "Kesehatan",
    "nama": "Robotik",
    "kelas": "3-5"
  },
  {
    "bidang": "Kepanduan",
    "nama": "Hizbul Wathan",
    "kelas": "3-5"
  }
];

/**
 * Galeri unggulan ekstrakurikuler untuk landing page (8 kategori foto).
 * Foto resmi dari homepage mimkra.sch.id (image accordion), dikompres WebP 16:10.
 */
export const EKTRA_GALLERY = [
  {
    slug: "tapak-suci",
    nama: "Tapak Suci",
    bidang: "Bela Diri",
    kelas: "3-5",
    image: "/ekstra/tapak-suci.webp",
    alt: "Latihan Tapak Suci Putra Muhammadiyah",
    deskripsi:
      "Seni bela diri khas Muhammadiyah untuk membentuk fisik kuat, disiplin, dan sportivitas.",
  },
  {
    slug: "memanah",
    nama: "Memanah",
    bidang: "Olahraga",
    kelas: "4-5",
    image: "/ekstra/memanah.webp",
    alt: "Ekstrakurikuler panahan",
    deskripsi:
      "Melatih fokus, ketenangan, dan ketelitian melalui olahraga memanah.",
  },
  {
    slug: "futsal",
    nama: "Futsal / MIFC",
    bidang: "Olahraga",
    kelas: "4-5",
    image: "/ekstra/futsal.webp",
    alt: "Tim futsal MIFC",
    deskripsi:
      "Membangun kerja sama tim, strategi, dan kebugaran lewat futsal.",
  },
  {
    slug: "robotik",
    nama: "Robotik",
    bidang: "Teknologi",
    kelas: "3-5",
    image: "/ekstra/robotik.webp",
    alt: "Ekstrakurikuler robotik",
    deskripsi:
      "Belajar pemrograman dan logika sains dengan merakit serta memprogram robot.",
  },
  {
    slug: "hizbul-wathan",
    nama: "Hizbul Wathan",
    bidang: "Kepanduan",
    kelas: "3-5",
    image: "/ekstra/hizbul-wathan.webp",
    alt: "Kegiatan Hizbul Wathan",
    deskripsi:
      "Kepanduan khas Muhammadiyah untuk menumbuhkan kemandirian dan jiwa kepemimpinan.",
  },
  {
    slug: "seni-lukis",
    nama: "Seni Lukis",
    bidang: "Seni",
    kelas: "2-4",
    image: "/ekstra/seni-lukis.webp",
    alt: "Kegiatan seni lukis",
    deskripsi:
      "Menyalurkan kreativitas dan imajinasi siswa melalui karya seni rupa.",
  },
  {
    slug: "drumband",
    nama: "Drumb Band SCK",
    bidang: "Seni",
    kelas: "2-5",
    image: "/ekstra/drumband.webp",
    alt: "Drumb Band Surya Candra Kirana",
    deskripsi:
      "Marching band Surya Candra Kirana untuk melatih kekompakan dan kepercayaan diri tampil.",
  },
  {
    slug: "karawitan",
    nama: "Karawitan",
    bidang: "Seni",
    kelas: "3-5",
    image: "/ekstra/karawitan.webp",
    alt: "Seni karawitan",
    deskripsi:
      "Mengenal dan melestarikan musik tradisional Jawa gamelan sejak dini.",
  },
];

/**
 * Fasilitas madrasah dari data/pages/activities.md.
 */
export const FASILITAS_TAMBAHAN = [
  {
    name: "Ruang Kelas",
    description: "Ruang kelas yang nyaman dan sangat memadai."
  },
  {
    name: "Perpustakaan",
    description: "Ruang perpustakaan yang sangat representatif dan memiliki ribuan koleksi buku dan media belajar multimedia"
  },
  {
    name: "Masjid",
    description: "Masjid sebagai tempat ibadah yang dapat menampung 500 siswa."
  },
  {
    name: "Laboratorium Komputer",
    description: "Laboratorium komputer yang dapat menunjang kegiatan belajar teknologi informasi dan komunikasi"
  },
  {
    name: "Laboratorium Matematika/IPA",
    description: "Laboratorium matematika/IPA yang didukung dengan peralatan/kit matematika/IPA yang lengkap"
  },
  {
    name: "Joglo Serba Guna",
    description: "Joglo serba guna yang sangat luas yang dapat digunakan untuk proses belajar mengajar maupun pengembangan diri peserta didik"
  },
  {
    name: "Ruang Kesenian",
    description: "Ruang kesenian lengkap dengan alat musik rebana dan karawitan"
  },
  {
    name: "Ruang UKS",
    description: "Ruang Usaha Kesehatan Sekolah (UKS) yang dikelola oleh seorang perawat professional."
  },
  {
    name: "Halaman Madrasah",
    description: "Halaman yang cukup luas sebagai penunjang berbagai kegiatan belajar mengajar, pengembangan diri peserta didik dan juga parkir kendaraan orang tua murid."
  },
  {
    name: "Kebun Madrasah",
    description: "Kebun madrasah yang luas untuk kebutuhan laboratorium dan kebun percobaan."
  },
  {
    name: "Koperasi / Toko Al-Fath",
    description: "Toko \"Al-Fath\" yang menyediakan berbagai kebutuhan peserta didik seperti peralatan belajar dan foto copy"
  },
  {
    name: "Armada Antar Jemput",
    description: "Armada antar jemput yang melayani antar jemput siswa sampai ke semua penjuru wilayah."
  },
  {
    name: "Layanan Katering",
    description: "Pelayanan katering siswa dengan menu sehat bagi siswa."
  }
];

/**
 * Arsip dokumen perangkat pembelajaran (RPP/silabus/program) dari situs lama
 * (mimkaranganyar.wordpress.com, arsip KTSP 2013-2014).
 */
export const DOKUMEN_AKADEMIK = [
  {
    judul: 'RPP Pendidikan Kewarganegaraan (KTSP 2013-2014)',
    arsip: 'mimkaranganyar.wordpress.com/wp-content/uploads/2013/08/',
  },
  {
    judul: 'Silabus Pendidikan Kewarganegaraan (KTSP 2013-2014)',
    arsip: 'mimkaranganyar.wordpress.com/wp-content/uploads/2013/08/',
  },
  {
    judul: 'Program Semester (KTSP 2013-2014)',
    arsip: 'mimkaranganyar.wordpress.com/wp-content/uploads/2013/08/',
  },
  {
    judul: 'Program Tahunan (KTSP 2013-2014)',
    arsip: 'mimkaranganyar.wordpress.com/wp-content/uploads/2013/08/',
  },
];
