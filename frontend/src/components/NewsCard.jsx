import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { formatDate, truncate } from '../utils/format';

export default function NewsCard({ item, variant = 'grid' }) {
  const slug = item?.slug || '';
  const title = item?.title || 'Berita Madrasah';
  const excerpt = item?.excerpt || item?.summary || '';
  const date = formatDate(item?.published_at);
  const categories = item?.categories || [];
  const category = categories[0]?.name || item?.category || 'Berita';
  const image = item?.image || '';

  const content = (
    <>
      <div className="news-card__media">
        {image ? (
          <img src={image} alt="" loading="lazy" />
        ) : (
          <div className="news-card__fallback" aria-hidden="true">
            <span>MI</span>
            <small>KARANGANYAR</small>
          </div>
        )}
        <span className="news-card__tag">{category}</span>
      </div>
      <div className="news-card__body">
        <div className="news-card__meta">
          {date && <span>{date}</span>}
          {categories.length > 1 && (
            <span className="news-card__extra-cat">
              {categories
                .slice(1, 3)
                .map((c) => c.name)
                .join(' · ')}
            </span>
          )}
        </div>
        <h3>{title}</h3>
        {excerpt && (
          <p>{truncate(excerpt, variant === 'featured' ? 190 : 125)}</p>
        )}
        <span className="news-card__more">
          Baca selengkapnya
          <ArrowUpRight size={16} aria-hidden="true" />
        </span>
      </div>
    </>
  );

  return (
    <article className={`news-card news-card--${variant}`}>
      {slug ? (
        <Link to={`/berita/${slug}`} className="news-card__link">
          {content}
        </Link>
      ) : (
        <div className="news-card__link">{content}</div>
      )}
    </article>
  );
}
