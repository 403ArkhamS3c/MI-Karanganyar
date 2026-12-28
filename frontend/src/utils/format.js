/** Pemformat data untuk tampilan (tanggal, angka, potongan teks). */

const BULAN = [
  'Januari',
  'Februari',
  'Maret',
  'April',
  'Mei',
  'Juni',
  'Juli',
  'Agustus',
  'September',
  'Oktober',
  'November',
  'Desember',
];

/** Format ISO date -> "5 Desember 2026". */
export function formatDate(iso) {
  if (!iso) return '';
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return '';
  return `${date.getDate()} ${BULAN[date.getMonth()]} ${date.getFullYear()}`;
}

/** Format angka -> "1.205" (locale id-ID). */
export function formatNumber(value) {
  if (value === null || value === undefined) return '-';
  return new Intl.NumberFormat('id-ID').format(value);
}

/** Potong teks panjang, tambahkan elipsis. */
export function truncate(text, max = 160) {
  if (!text) return '';
  const clean = text.replace(/\s+/g, ' ').trim();
  return clean.length > max ? `${clean.slice(0, max).trimEnd()}…` : clean;
}

/** Ambil inisial nama untuk avatar (mis. "Sartini, S.Pd." -> "SA"). */
export function initials(name) {
  if (!name) return '?';
  const words = name
    .replace(/[.,]/g, ' ')
    .split(/\s+/)
    .filter(Boolean);
  if (words.length === 0) return '?';
  if (words.length === 1) return words[0].slice(0, 2).toUpperCase();
  return (words[0][0] + words[1][0]).toUpperCase();
}

/** Ubah objek berita API -> bentuk yang dipakai NewsCard. */
export function toNewsCard(item) {
  return {
    id: item.id,
    slug: item.slug,
    title: item.title,
    excerpt: item.excerpt,
    image: item.image,
    category: item.categories?.[0]?.name ?? 'Berita',
    date: formatDate(item.published_at),
  };
}
