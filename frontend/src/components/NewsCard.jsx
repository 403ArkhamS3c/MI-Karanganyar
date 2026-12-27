import { Link } from 'react-router-dom';

export default function NewsCard({ news }) {
  return (
    <article
      style={{
        backgroundColor: 'var(--color-white)',
        borderRadius: 'var(--radius-md)',
        overflow: 'hidden',
        border: '1px solid var(--accent-pink-border)',
        display: 'flex',
        flexDirection: 'column',
        boxShadow: 'var(--shadow-soft)',
      }}
    >
      <img
        src={news.image}
        alt={news.title}
        style={{ width: '100%', height: '190px', objectFit: 'cover' }}
      />
      <div style={{ padding: '20px', flex: 1, display: 'flex', flexDirection: 'column' }}>
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: '8px',
            marginBottom: '10px',
            fontSize: '0.8rem',
          }}
        >
          <span
            style={{
              backgroundColor: 'var(--bg-card-soft)',
              color: 'var(--accent-pink-text)',
              border: '1px solid var(--accent-pink-border)',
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

        <p
          style={{
            fontSize: '0.9rem',
            color: 'var(--color-text-muted)',
            marginBottom: '16px',
            flex: 1,
          }}
        >
          {news.excerpt}
        </p>

        <Link
          to={`/berita/${news.slug}`}
          style={{ fontWeight: 700, fontSize: '0.9rem', color: 'var(--accent-pink-strong)' }}
        >
          Baca Selengkapnya →
        </Link>
      </div>
    </article>
  );
}