import { Link } from 'react-router-dom';

export default function NewsCard({ news }) {
  return (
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
      <img
        src={news.image}
        alt={news.title}
        style={{ width: '100%', height: '190px', objectFit: 'cover' }}
      />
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
        </Link>
      </div>
    </article>
  );
}