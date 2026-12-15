import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import ReactMarkdown from 'react-markdown';
import { getBeritaBySlug } from '../services/api';
import { formatDate } from '../utils/format';

/** Styling konten Markdown agar konsisten dengan tema situs. */
const markdownComponents = {
  p: ({ children }) => (
    <p style={{ marginBottom: '16px', lineHeight: 1.75, color: 'var(--color-text-blue)' }}>{children}</p>
  ),
  h1: ({ children }) => <h2 style={{ fontSize: '1.5rem', margin: '28px 0 12px' }}>{children}</h2>,
  h2: ({ children }) => <h2 style={{ fontSize: '1.3rem', margin: '24px 0 10px' }}>{children}</h2>,
  h3: ({ children }) => <h3 style={{ fontSize: '1.12rem', margin: '20px 0 8px' }}>{children}</h3>,
  a: ({ href, children }) => (
    <a href={href} target="_blank" rel="noreferrer" style={{ color: 'var(--color-text-blue)', fontWeight: 600 }}>
      {children}
    </a>
  ),
  ul: ({ children }) => <ul style={{ paddingLeft: '22px', marginBottom: '16px', lineHeight: 1.7 }}>{children}</ul>,
  ol: ({ children }) => <ol style={{ paddingLeft: '22px', marginBottom: '16px', lineHeight: 1.7 }}>{children}</ol>,
  li: ({ children }) => <li style={{ marginBottom: '6px' }}>{children}</li>,
  img: ({ src, alt }) => (
    <img src={src} alt={alt} style={{ maxWidth: '100%', borderRadius: 'var(--radius-md)', margin: '8px 0 16px' }} />
  ),
  blockquote: ({ children }) => (
    <blockquote
      style={{
        borderLeft: '4px solid var(--color-soft-blue)',
        paddingLeft: '16px',
        margin: '0 0 16px',
        color: 'var(--color-text-muted)',
      }}
    >
      {children}
    </blockquote>
  ),
};

export default function NewsDetail() {
  const { slug } = useParams();

  return (
    <div style={{ paddingBottom: '56px' }}>
      <section className="container" style={{ paddingTop: '40px', maxWidth: '820px' }}>
        <Link
          to="/berita"
          style={{ fontWeight: 600, fontSize: '0.9rem', color: 'var(--color-text-blue)' }}
        >
          ← Kembali ke daftar berita
        </Link>

        {/* key={slug} mereset state loading saat slug berganti */}
        <NewsContent key={slug} slug={slug} />
      </section>
    </div>
  );
}

function NewsContent({ slug }) {
  const [news, setNews] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;
    getBeritaBySlug(slug)
      .then((data) => {
        if (active) setNews(data);
      })
      .catch(() => {
        if (active) setError('Berita tidak ditemukan atau gagal dimuat.');
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [slug]);

  return (
    <>
      {loading && (
        <p style={{ color: 'var(--color-text-muted)', marginTop: '32px' }}>Memuat berita…</p>
      )}

      {error && (
        <div style={{ marginTop: '32px' }}>
          <p style={{ color: '#B3261E', fontWeight: 600, marginBottom: '16px' }}>{error}</p>
          <Link to="/berita" className="btn btn-secondary">
            Lihat Semua Berita
          </Link>
        </div>
      )}

      {news && (
        <article style={{ marginTop: '24px' }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '14px' }}>
            {news.categories.map((category) => (
              <span
                key={category.id}
                style={{
                  backgroundColor: 'var(--color-pastel-yellow)',
                  padding: '4px 12px',
                  borderRadius: '999px',
                  fontSize: '0.78rem',
                  fontWeight: 600,
                }}
              >
                {category.name}
              </span>
            ))}
          </div>

          <h1 style={{ fontSize: 'clamp(1.6rem, 3vw, 2.2rem)', fontWeight: 800, marginBottom: '12px' }}>
            {news.title}
          </h1>
          <p style={{ color: 'var(--color-text-muted)', fontSize: '0.92rem', marginBottom: '24px' }}>
            Dipublikasikan {formatDate(news.published_at)}
          </p>

          {news.image && (
            <img
              src={news.image}
              alt={news.title}
              style={{
                width: '100%',
                maxHeight: '420px',
                objectFit: 'cover',
                borderRadius: 'var(--radius-md)',
                marginBottom: '28px',
              }}
            />
          )}

          <div style={{ fontSize: '1rem' }}>
            <ReactMarkdown components={markdownComponents}>{news.content}</ReactMarkdown>
          </div>

          {news.source_url && (
            <p style={{ marginTop: '28px', fontSize: '0.88rem', color: 'var(--color-text-muted)' }}>
              Sumber:{' '}
              <a
                href={news.source_url}
                target="_blank"
                rel="noreferrer"
                style={{ color: 'var(--color-text-blue)', fontWeight: 600 }}
              >
                {news.source_url}
              </a>
            </p>
          )}
        </article>
      )}
    </>
  );
}
