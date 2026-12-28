import { DEFAULT_NEWS } from './dummyData';

export { DEFAULT_NEWS };

const AUTH_KEY = 'mimkra_admin_auth_v1';
const NEWS_KEY = 'mimkra_admin_news_v1';

export function slugify(text = '') {
  return (
    String(text)
      .toLowerCase()
      .replace(/[^a-z0-9\s-]/g, '')
      .trim()
      .replace(/\s+/g, '-') || `item-${Date.now()}`
  );
}

export function isAdminAuthenticated() {
  try {
    return localStorage.getItem(AUTH_KEY) === 'true';
  } catch {
    return false;
  }
}

export function setAdminAuthenticated(value) {
  try {
    if (value) {
      localStorage.setItem(AUTH_KEY, 'true');
    } else {
      localStorage.removeItem(AUTH_KEY);
    }
  } catch {
    // Abaikan error penyimpanan lokal
  }
}

export function getAdminNews() {
  try {
    const raw = localStorage.getItem(NEWS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveAdminNews(items) {
  try {
    localStorage.setItem(NEWS_KEY, JSON.stringify(Array.isArray(items) ? items : []));
  } catch {
    // Abaikan error penyimpanan lokal
  }
}

export function loadNews() {
  const custom = getAdminNews();
  if (custom.length > 0) return custom;
  return DEFAULT_NEWS;
}

export function saveNews(items) {
  saveAdminNews(items);
}