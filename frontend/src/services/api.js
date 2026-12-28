const API_BASE_URL = (import.meta.env.VITE_API_URL || '').replace(/\/$/, '');

export async function fetchFromApi(endpoint, options = {}) {
  const response = await fetch(`${API_BASE_URL}${endpoint}`, options);
  if (!response.ok) {
    throw new Error(`HTTP ${response.status} saat mengakses ${endpoint}`);
  }
  return response.json();
}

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