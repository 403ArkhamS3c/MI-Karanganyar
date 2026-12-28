import { useEffect, useState } from 'react';
import { Link, useParams, useSearchParams } from 'react-router-dom';
import {
  fetchNewsDetail,
  fetchNewsList,
  submitContactMessage,
} from '../services/api';

export function NewsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialQuery = searchParams.get('q') || '';
  const [query, setQuery] = useState(initialQuery);
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError('');

    fetchNewsList({ page: 1, pageSize: 9, q: initialQuery })
      .then((res) => {
        if (!active) return;
        setItems(res.items || []);
      })
      .catch(() => {
        if (!active) return;
        setError('Gagal memuat daftar berita.');
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [initialQuery]);

  function handleSearch(e) {
    e.preventDefault();
    const trimmed = query.trim();
    setSearchParams(trimmed ? { q: trimmed } : {});
  }

  return (
    <section className="home-section">
      <div className="container">
        <div className="home-section__header">
          <h2>Berita Madrasah</h2>
        </div>

        <form onSubmit={handleSearch} className="hero-search" style={{ marginBottom: 24 }}>
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Cari berita..."
          />
          <button type="submit">Cari</button>
        </form>

        {loading && <p>Memuat berita...</p>}
        {error && <p>{error}</p>}
        {!loading && !error && items.length === 0 && (
          <div className="home-card">Belum ada berita yang dipublikasikan.</div>
        )}

        <div className="home-grid">
          {items.map((item) => (
            <article key={item.slug || item.id} className="home-card">
              <h3>{item.title || 'Tanpa Judul'}</h3>
              <p>{item.summary || item.excerpt || ''}</p>
              {item.slug && (
                <Link to={`/berita/${item.slug}`}>Baca selengkapnya →</Link>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function NewsDetailPage() {
  const { slug } = useParams();
  const [article, setArticle] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    setLoading(true);

    fetchNewsDetail(slug)
      .then((data) => {
        if (active) setArticle(data);
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [slug]);

  return (
    <section className="home-section">
      <div className="container">
        <p style={{ marginBottom: 16 }}>
          <Link to="/berita">← Kembali ke Berita</Link>
        </p>

        {loading && <p>Memuat artikel...</p>}
        {!loading && !article && (
          <div className="home-card">Artikel tidak ditemukan.</div>
        )}
        {!loading && article && (
          <article className="home-card">
            <h1>{article.title}</h1>
            {article.published_at && (
              <p style={{ color: '#64748b', fontSize: '0.9rem' }}>
                {article.published_at}
              </p>
            )}
            <div style={{ whiteSpace: 'pre-line' }}>
              {article.content || article.body || article.summary || ''}
            </div>
          </article>
        )}
      </div>
    </section>
  );
}

export function AgendaPage() {
  return (
    <section className="home-section">
      <div className="container">
        <div className="home-section__header">
          <h2>Agenda Madrasah</h2>
        </div>
        <div className="home-card">
          Belum ada jadwal agenda yang ditampilkan. Kelola data agenda melalui panel admin.
        </div>
      </div>
    </section>
  );
}

export function ContactPage() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState('');
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setSubmitting(true);
    setStatus('');

    try {
      await submitContactMessage(form);
      setStatus('Pesan berhasil dikirim.');
      setForm({ name: '', email: '', message: '' });
    } catch {
      setStatus('Gagal mengirim pesan. Silakan coba lagi.');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section className="home-section">
      <div className="container">
        <div className="home-section__header">
          <h2>Kontak Madrasah</h2>
        </div>

        <div className="home-card" style={{ maxWidth: 640 }}>
          <p>
            <strong>Alamat:</strong> Jl. Citarum I No. 9, Karanganyar
          </p>

          <form onSubmit={handleSubmit} style={{ display: 'grid', gap: 12, marginTop: 16 }}>
            <input
              type="text"
              required
              placeholder="Nama lengkap"
              value={form.name}
              onChange={(e) => setForm((prev) => ({ ...prev, name: e.target.value }))}
              style={{ padding: 10, borderRadius: 6, border: '1px solid #cbd5e1' }}
            />
            <input
              type="email"
              required
              placeholder="Email"
              value={form.email}
              onChange={(e) => setForm((prev) => ({ ...prev, email: e.target.value }))}
              style={{ padding: 10, borderRadius: 6, border: '1px solid #cbd5e1' }}
            />
            <textarea
              required
              rows={5}
              placeholder="Tulis pesan Anda..."
              value={form.message}
              onChange={(e) => setForm((prev) => ({ ...prev, message: e.target.value }))}
              style={{ padding: 10, borderRadius: 6, border: '1px solid #cbd5e1' }}
            />
            <button
              type="submit"
              disabled={submitting}
              style={{
                padding: '10px 18px',
                borderRadius: 6,
                border: 0,
                background: '#1d4ed8',
                color: '#fff',
                cursor: 'pointer',
              }}
            >
              {submitting ? 'Mengirim...' : 'Kirim Pesan'}
            </button>
          </form>

          {status && <p style={{ marginTop: 12 }}>{status}</p>}
        </div>
      </div>
    </section>
  );
}