export const PROFILE_MENU_ITEMS = [
  { label: 'Selayang Pandang', to: '/profil#selayang-pandang' },
  { label: 'Visi dan Misi', to: '/profil#visi-misi' },
  { label: 'Fasilitas Madrasah', to: '/profil#fasilitas' },
  { label: 'Layanan/Program Madrasah', to: '/profil#layanan-program' },
  { label: 'Civitas Akademika', to: '/profil#civitas-akademika' },
];

export const NAV_ITEMS = [
  { label: 'Beranda', to: '/' },
  {
    label: 'Profil',
    to: '/profil#selayang-pandang',
    children: PROFILE_MENU_ITEMS,
  },
  { label: 'Berita', to: '/berita' },
  { label: 'Agenda', to: '/agenda' },
  { label: 'Kontak', to: '/kontak' },
];

export const SCHOOL_INFO = {
  name: 'MI Muhammadiyah Karanganyar',
  address: 'Jl. Citarum I No. 9, Karanganyar',
  principalName: 'Ibu Sartini, S.Pd., M.Pd.',
  principalPeriod: '2025–2029',
  principalPhoto: '/kepala-madrasah.jpg',
  selayangPandang: [],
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