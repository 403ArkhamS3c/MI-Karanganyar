/** Akses REST API backend MI Karanganyar (Django REST Framework). */

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000/api';

export async function fetchFromApi(endpoint) {
  const response = await fetch(`${API_BASE_URL}${endpoint}`);
  if (!response.ok) {
    throw new Error(`Gagal memuat data dari ${endpoint}`);
  }
  return response.json();
}

/** Profil madrasah (objek tunggal). */
export const getProfil = () => fetchFromApi('/profil/');

/** Daftar pengurus struktural. */
export const getPengurus = () => fetchFromApi('/pengurus/');

/** Daftar layanan/program (paginated: {count, results}). */
export const getLayanan = () => fetchFromApi('/layanan/');

/** Kategori berita terbit (list, tanpa paginasi). */
export const getKategori = () => fetchFromApi('/kategori/');

/** Agenda kegiatan (paginated). */
export const getAgenda = () => fetchFromApi('/agenda/');

/** Tautan terkait (list). */
export const getTautan = () => fetchFromApi('/tautan/');

/**
 * Daftar berita: 6/halaman.
 * @param {{page?: number, search?: string, kategori?: string}} opts
 */
export function getBerita({ page = 1, search = '', kategori = '' } = {}) {
  const params = new URLSearchParams();
  if (page > 1) params.set('page', String(page));
  if (search) params.set('search', search);
  if (kategori) params.set('kategori', kategori);
  const query = params.toString();
  return fetchFromApi(`/berita/${query ? `?${query}` : ''}`);
}

/** Detail satu berita berdasarkan slug (termasuk content Markdown). */
export const getBeritaBySlug = (slug) => fetchFromApi(`/berita/${encodeURIComponent(slug)}/`);

/**
 * Kirim pesan dari formulir kontak ke POST /api/pesan/.
 * @param {{name: string, email: string, subject: string, body: string}} payload
 */
export async function kirimPesan({ name, email, subject, body }) {
  const response = await fetch(`${API_BASE_URL}/pesan/`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name, email, subject, body }),
  });
  const data = await response.json().catch(() => null);
  if (!response.ok) {
    const message =
      data && typeof data === 'object'
        ? Object.values(data)
            .flat()
            .join(' ')
        : 'Gagal mengirim pesan. Silakan coba lagi.';
    throw new Error(message);
  }
  return data;
}
