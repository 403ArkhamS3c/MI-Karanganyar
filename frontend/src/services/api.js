/** Akses REST API backend MI Karanganyar (Django REST Framework). */

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000/api';

export async function fetchFromApi(endpoint, options = {}) {
  const response = await fetch(`${API_BASE_URL}${endpoint}`, options);
  if (!response.ok) {
    throw new Error(`HTTP ${response.status} saat mengakses ${endpoint}`);
  }
  return response.json();
}

/** Ambil daftar item dari respons list (array) atau respons paginasi ({results}). */
function extractList(data) {
  if (Array.isArray(data)) return data;
  if (Array.isArray(data?.results)) return data.results;
  return [];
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

// ---------------------------------------------------------------------------
// Adaptor untuk halaman tema baru (PublicPages, Home, ProfilSectionPage)
// ---------------------------------------------------------------------------

/** Daftar berita dengan bentuk respons yang dipakai komponen tema baru. */
export async function fetchNewsList({ page = 1, pageSize = 6, q = '', kategori = '' } = {}) {
  try {
    const data = await getBerita({ page, search: q.trim(), kategori });
    const items = extractList(data);
    return {
      items,
      results: items,
      count: typeof data?.count === 'number' ? data.count : items.length,
      page,
      pageSize,
      hasNext: Boolean(data?.next),
      hasPrevious: Boolean(data?.previous),
    };
  } catch {
    return {
      items: [],
      results: [],
      count: 0,
      page,
      pageSize,
      hasNext: false,
      hasPrevious: false,
    };
  }
}

/** Detail berita untuk halaman /berita/:slug. */
export async function fetchNewsDetail(slug) {
  if (!slug) return null;
  try {
    return await getBeritaBySlug(slug);
  } catch {
    return null;
  }
}

/** Daftar layanan sebagai fasilitas (adaptor bentuk data tema baru). */
export async function fetchFacilities() {
  try {
    const items = extractList(await getLayanan());
    return items.map((item) => ({
      id: item.id,
      title: item.title || '',
      description: item.description || '',
      imageUrl: item.image || '',
      order: item.order ?? 0,
    }));
  } catch {
    return [];
  }
}

/**
 * Ringkasan profil untuk Home/ProfilSectionPage:
 * profil + layanan (dipisah fasilitas vs program) + pengurus (civitas).
 */
export async function fetchProfileOverview() {
  const [profileRes, layananRes, pengurusRes] = await Promise.allSettled([
    getProfil(),
    getLayanan(),
    getPengurus(),
  ]);

  const profile =
    profileRes.status === 'fulfilled' ? normalizeProfileResponse(profileRes.value) : null;
  const services = layananRes.status === 'fulfilled' ? extractList(layananRes.value) : [];
  const members = pengurusRes.status === 'fulfilled' ? extractList(pengurusRes.value) : [];

  const isFacility = (item) => /fasilitas|sarana|prasarana/i.test(item?.title || '');
  const facilities = services.filter(isFacility);
  const programs = services.filter((item) => !isFacility(item));

  return {
    profile,
    facilities,
    programs,
    services,
    management: members,
    members,
    teachers: members,
    staff: members,
  };
}

/** Kirim pesan kontak dari form tema baru ({name, email, message}). */
export async function submitContactMessage(payload = {}) {
  const { name = '', email = '', subject = '', message = '', body = '' } = payload;
  return kirimPesan({
    name,
    email,
    subject: subject || 'Pesan dari website',
    body: body || message,
  });
}

/** Daftar agenda siap tampil (dengan field `date` terformat). */
export async function fetchAgendaList() {
  try {
    const items = extractList(await getAgenda());
    return items.map((item) => ({
      ...item,
      date: formatAgendaDate(item.start_time),
    }));
  } catch {
    return [];
  }
}

function formatAgendaDate(value) {
  if (!value) return '';
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return String(value);
  return date.toLocaleString('id-ID', { dateStyle: 'medium', timeStyle: 'short' });
}

export function normalizeProfileResponse(data) {
  if (!data) return null;
  if (Array.isArray(data)) return data[0] ?? null;
  if (Array.isArray(data.results)) return data.results[0] ?? null;
  if (data.data && !Array.isArray(data.data)) return data.data;
  return data;
}
