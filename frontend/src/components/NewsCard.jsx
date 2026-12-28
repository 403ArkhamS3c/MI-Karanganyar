import { Link } from 'react-router-dom';

export default function NewsCard({ item }) {
  const slug = item?.slug || '';
  const title = item?.title || 'Berita Madrasah';
  const excerpt = item?.excerpt || item?.summary || 'Baca selengkapnya informasi terbaru dari sekolah.';

  return (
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
        </Link>
      )}
    </article>
  );
}