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
    image: '/berita-hut-karanganyar.webp',
  },
];

export function newsFallbackImage(slug = '') {
  const match = NEWS_IMAGE_FALLBACKS.find((item) => slug.startsWith(item.prefix));
  return match ? match.image : '';
}
