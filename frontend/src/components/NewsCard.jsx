import { Link } from 'react-router-dom';
import { formatDate, truncate } from '../utils/format';
import { newsFallbackImage } from '../data/siteData';

export default function NewsCard({ item, variant = 'grid' }) {
  const slug = item?.slug || '';
  const title = item?.title || 'Berita Madrasah';
  const excerpt = item?.excerpt || item?.summary || '';
  const date = formatDate(item?.published_at);
  const categories = item?.categories || [];
  const category = categories[0]?.name || item?.category || 'Berita';
  const image = item?.image || newsFallbackImage(slug);
  const isFeatured = variant === 'featured';
  const isCompact = variant === 'compact';

  const content = (
    <>
      {image && (
        <div className="news-card__media">
          <img src={image} alt="" loading="lazy" />
        </div>
      )}
      <div className="news-card__body">
        <p className="news-card__meta">
          <span className="news-card__category">{category}</span>
          {date && <span>{date}</span>}
        </p>
        <h3 className="news-card__title">{title}</h3>
        {excerpt && (
          <p className="news-card__excerpt">
            {truncate(excerpt, isFeatured ? 240 : 120)}
          </p>
        )}
        {isFeatured && <span className="news-card__more">Baca selengkapnya</span>}
      </div>
    </>
  );

  return (
    <article className={`news-card news-card--${variant}`}>
      {slug ? (
        <Link
          to={`/berita/${slug}`}
          className={`news-card__link ${image && isCompact ? 'has-media' : ''}`}
        >
          {content}
        </Link>
      ) : (
        <div className={`news-card__link ${image && isCompact ? 'has-media' : ''}`}>
          {content}
        </div>
      )}
    </article>
  );
}
