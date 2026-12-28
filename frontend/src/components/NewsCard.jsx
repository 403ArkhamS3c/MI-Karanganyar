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
<<<<<<< HEAD
<<<<<<< HEAD
    <article className="card-pink" style={{ padding: '20px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
      <span className="badge-pink" style={{ alignSelf: 'flex-start' }}>
        {item?.category || 'Berita'}
      </span>
      <h3 style={{ margin: 0, fontSize: '1.15rem', color: 'var(--accent-pink-text)' }}>
        {title}
      </h3>
      <p style={{ margin: 0, color: 'var(--color-text-muted)', flex: 1 }}>
        {excerpt}
      </p>
      {slug && (
        <Link to={`/berita/${slug}`} className="btn btn-secondary" style={{ alignSelf: 'flex-start', marginTop: '6px' }}>
          Baca Selengkapnya
=======
    <article
      style={{
        backgroundColor: 'var(--color-white)',
        borderRadius: 'var(--radius-md)',
        overflow: 'hidden',
        border: '1px solid var(--color-sky-tint)',
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      {news.image ? (
        <img
          src={news.image}
          alt={news.title}
          style={{ width: '100%', height: '190px', objectFit: 'cover' }}
        />
      ) : (
        <div
          aria-hidden="true"
          style={{
            width: '100%',
            height: '190px',
            background: 'linear-gradient(135deg, var(--color-sky-tint), var(--color-pastel-yellow))',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '1.6rem',
            fontWeight: 800,
            color: 'var(--color-text-blue)',
            letterSpacing: '1px',
          }}
        >
          MI KARANGANYAR
        </div>
      )}
      <div style={{ padding: '20px', flex: 1, display: 'flex', flexDirection: 'column' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '10px', fontSize: '0.8rem' }}>
          <span
            style={{
              backgroundColor: 'var(--color-pastel-yellow)',
              padding: '3px 10px',
              borderRadius: '999px',
              fontWeight: 600,
            }}
          >
            {news.category}
          </span>
          <span style={{ color: 'var(--color-text-muted)' }}>{news.date}</span>
        </div>

        <h3 style={{ fontSize: '1.08rem', marginBottom: '10px' }}>
          <Link to={`/berita/${news.slug}`}>{news.title}</Link>
        </h3>

        <p style={{ fontSize: '0.9rem', color: 'var(--color-text-muted)', marginBottom: '16px', flex: 1 }}>
          {news.excerpt}
        </p>

        <Link
          to={`/berita/${news.slug}`}
          style={{ fontWeight: 700, fontSize: '0.9rem', color: 'var(--color-text-blue)' }}
        >
          Baca Selengkapnya →
>>>>>>> c04187c (feat: sambungkan frontend ke backend & lengkapi panduan website)
=======
    <article className={`news-card news-card--${variant}`}>
      {slug ? (
        <Link to={`/berita/${slug}`} className="news-card__link">
          {content}
>>>>>>> 157941a (feat(frontend): redesign semua halaman dengan tema 'Madrasah in Motion')
        </Link>
      ) : (
        <div className="news-card__link">{content}</div>
      )}
    </article>
  );
}
