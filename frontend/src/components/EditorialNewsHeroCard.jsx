import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { truncate } from '../utils/format';

function resolveMediaUrl(rawUrl) {
  if (!rawUrl || typeof rawUrl !== 'string') return '';
  const trimmed = rawUrl.trim();
  if (!trimmed) return '';

  if (/^https?:\/\//i.test(trimmed) || trimmed.startsWith('data:')) {
    return trimmed;
  }

  const baseUrl = (import.meta.env.VITE_API_BASE_URL || '').replace(/\/$/, '');
  const normalizedPath = trimmed.startsWith('/') ? trimmed : `/${trimmed}`;
  return baseUrl ? `${baseUrl}${normalizedPath}` : normalizedPath;
}

function getNewsImage(item) {
  const raw =
    item?.cover_image ||
    item?.cover_url ||
    item?.image ||
    item?.image_url ||
    item?.thumbnail ||
    item?.thumbnail_url ||
    item?.photo ||
    item?.photo_url ||
    item?.banner ||
    item?.banner_url ||
    '';

  return resolveMediaUrl(raw);
}

function getNewsDescription(item) {
  const raw =
    item?.short_description ||
    item?.short_desc ||
    item?.summary ||
    item?.excerpt ||
    item?.subtitle ||
    item?.description ||
    item?.content ||
    '';

  const cleaned = typeof raw === 'string' ? raw.trim() : '';
  return cleaned ? truncate(cleaned, 155) : '';
}

function getNewsHref(item) {
  if (item?.slug) return `/berita/${item.slug}`;
  if (item?.id) return `/berita/${item.id}`;
  return '/berita';
}

export default function EditorialNewsHeroCard({ item }) {
  if (!item || typeof item !== 'object') return null;

  const title = typeof item.title === 'string' ? item.title.trim() : '';
  const description = getNewsDescription(item);
  const imageUrl = getNewsImage(item);
  const href = getNewsHref(item);

  if (!title && !description && !imageUrl) return null;

  return (
    <article
      className={`editorial-news-card ${!imageUrl ? 'editorial-news-card--no-media' : ''}`}
    >
      <Link to={href} className="editorial-news-card__link">
        {imageUrl && (
          <img
            src={imageUrl}
            alt={title || 'Berita Madrasah'}
            loading="lazy"
            className="editorial-news-card__img"
          />
        )}

        <div className="editorial-news-card__scrim" aria-hidden="true" />

        <div className="editorial-news-card__panel">
          {title && <h3 className="editorial-news-card__title">{title}</h3>}
          {description && (
            <p className="editorial-news-card__excerpt">{description}</p>
          )}
          <span className="editorial-news-card__cta">
            Baca berita
            <ArrowRight size={17} aria-hidden="true" />
          </span>
        </div>
      </Link>
    </article>
  );
}