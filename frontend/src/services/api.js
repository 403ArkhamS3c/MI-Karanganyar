<<<<<<< HEAD
const API_BASE_URL = (import.meta.env.VITE_API_URL || '').replace(/\/$/, '');
=======
/** Akses REST API backend MI Karanganyar (Django REST Framework). */

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000/api';
>>>>>>> c04187c (feat: sambungkan frontend ke backend & lengkapi panduan website)

export async function fetchFromApi(endpoint, options = {}) {
  const response = await fetch(`${API_BASE_URL}${endpoint}`, options);
  if (!response.ok) {
    throw new Error(`HTTP ${response.status} saat mengakses ${endpoint}`);
  }
  return response.json();
}

<<<<<<< HEAD
export async function fetchNewsList({ page = 1, pageSize = 6, q = '' } = {}) {
  const params = new URLSearchParams({
    page: String(page),
    page_size: String(pageSize),
  });
  if (q && q.trim()) {
    params.set('q', q.trim());
  }

  try {
    const data = await fetchFromApi(`/api/news/?${params.toString()}`);
    if (Array.isArray(data)) {
      return {
        items: data,
        results: data,
        count: data.length,
        page,
        pageSize,
      };
    }

    const items = Array.isArray(data?.results) ? data.results : [];
    return {
      items,
      results: items,
      count: typeof data?.count === 'number' ? data.count : items.length,
      page,
      pageSize,
    };
  } catch {
    return {
      items: [],
      results: [],
      count: 0,
      page,
      pageSize,
    };
  }
}

export async function fetchNewsDetail(slug) {
  if (!slug) return null;
  try {
    return await fetchFromApi(`/api/news/${encodeURIComponent(slug)}/`);
  } catch {
    return null;
  }
}

export async function fetchFacilities() {
  try {
    const data = await fetchFromApi('/api/facilities/');
    const items = Array.isArray(data)
      ? data
      : Array.isArray(data?.results)
        ? data.results
        : [];
    return items.map((item) => ({
      id: item.id,
      title: item.title || '',
      description: item.description || '',
      imageUrl: item.image_url || item.image || '',
      order: item.order ?? 0,
    }));
  } catch {
    return [];
  }
}

export async function fetchProfileOverview() {
  try {
    const data = await fetchFromApi('/api/profile/overview/');
    return {
      profile: data?.profile || null,
      facilities: Array.isArray(data?.facilities) ? data.facilities : [],
      programs: Array.isArray(data?.programs) ? data.programs : [],
      teachers: Array.isArray(data?.teachers) ? data.teachers : [],
      staff: Array.isArray(data?.staff) ? data.staff : [],
    };
  } catch {
    return {
      profile: null,
      facilities: [],
      programs: [],
      teachers: [],
      staff: [],
    };
  }
}

export async function submitContactMessage(payload) {
  return fetchFromApi('/api/messages/', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
}

export function normalizeProfileResponse(data) {
  if (!data) return null;
  if (Array.isArray(data)) return data[0] ?? null;
  if (Array.isArray(data.results)) return data.results[0] ?? null;
  if (data.data && !Array.isArray(data.data)) return data.data;
  return data;
}
=======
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
>>>>>>> c04187c (feat: sambungkan frontend ke backend & lengkapi panduan website)
