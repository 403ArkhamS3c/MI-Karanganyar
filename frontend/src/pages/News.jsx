import { useEffect, useState } from 'react';
import NewsCard from '../components/NewsCard';
import { getBerita, getKategori } from '../services/api';
import { toNewsCard } from '../utils/format';

const PER_HALAMAN = 6; // kontrak backend: tepat 6 berita per halaman

export default function News() {
  const [kategoriList, setKategoriList] = useState([]);
  const [kategori, setKategori] = useState('');
  const [inputSearch, setInputSearch] = useState('');
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);

  // Daftar kategori untuk chip filter (gagal pun tidak memblokir halaman).
  useEffect(() => {
    let active = true;
    getKategori()
      .then((items) => {
        if (active) setKategoriList(items);
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  function pilihKategori(slug) {
    setKategori(slug);
    setPage(1);
  }

  function submitSearch(event) {
    event.preventDefault();
    setSearch(inputSearch.trim());
    setPage(1);
  }

  return (
    <div style={{ paddingBottom: '56px' }}>
      {/* Header */}
      <section style={{ backgroundColor: 'var(--color-cream)', padding: '56px 0' }}>
        <div className="container">
          <span
            style={{
              display: 'inline-block',
              backgroundColor: 'var(--color-sky-tint)',
              padding: '5px 14px',
              borderRadius: '999px',
              fontSize: '0.84rem',
              fontWeight: 600,
              marginBottom: '14px',
            }}
          >
            Berita & Pengumuman
          </span>
          <h1 style={{ fontSize: 'clamp(1.9rem, 3.5vw, 2.6rem)', fontWeight: 800, marginBottom: '12px' }}>
            Kabar Terbaru Madrasah
          </h1>
          <p style={{ color: 'var(--color-text-muted)', maxWidth: '640px' }}>
            Informasi prestasi, kegiatan siswa, dan pengumuman resmi MI Muhammadiyah Karanganyar.
          </p>
        </div>
      </section>

      <section className="container" style={{ paddingTop: '36px' }}>
        {/* Pencarian */}
        <form
          onSubmit={submitSearch}
          style={{ display: 'flex', gap: '10px', marginBottom: '18px', maxWidth: '520px' }}
        >
          <input
            type="search"
            value={inputSearch}
            onChange={(event) => setInputSearch(event.target.value)}
            placeholder="Cari berita…"
            aria-label="Cari berita"
            style={{
              flex: 1,
              padding: '11px 16px',
              borderRadius: 'var(--radius-md)',
              border: '2px solid var(--color-sky-tint)',
              fontSize: '0.92rem',
              backgroundColor: 'var(--color-white)',
            }}
          />
          <button type="submit" className="btn btn-primary">
            Cari
          </button>
        </form>

        {/* Filter kategori */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', marginBottom: '32px' }}>
          {[{ slug: '', name: 'Semua' }, ...kategoriList].map((item) => {
            const active = kategori === item.slug;
            return (
              <button
                key={item.slug || 'semua'}
                onClick={() => pilihKategori(item.slug)}
                className="btn"
                style={{
                  padding: '8px 15px',
                  fontSize: '0.86rem',
                  backgroundColor: active ? 'var(--color-pastel-yellow)' : 'var(--color-white)',
                  borderColor: active ? 'var(--color-pastel-yellow)' : 'var(--color-sky-tint)',
                }}
              >
                {item.name}
              </button>
            );
          })}
        </div>

        {/* key mereset state daftar saat filter/halaman berubah */}
        <DaftarBerita
          key={`${page}|${search}|${kategori}`}
          page={page}
          search={search}
          kategori={kategori}
          onPageChange={setPage}
        />
      </section>
    </div>
  );
}

function DaftarBerita({ page, search, kategori, onPageChange }) {
  const [data, setData] = useState({ count: 0, results: [] });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;
    getBerita({ page, search, kategori })
      .then((result) => {
        if (!active) return;
        setData(result);
        setError('');
      })
      .catch(() => {
        if (active) setError('Gagal memuat berita. Pastikan backend berjalan di http://localhost:8000.');
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [page, search, kategori]);

  const totalHalaman = Math.max(1, Math.ceil(data.count / PER_HALAMAN));

  return (
    <>
      {error && <p style={{ color: '#B3261E', fontWeight: 600, marginBottom: '20px' }}>{error}</p>}

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: '24px',
          minHeight: '200px',
        }}
      >
        {loading
          ? Array.from({ length: PER_HALAMAN }).map((_, index) => (
              <div
                key={index}
                style={{
                  height: '340px',
                  backgroundColor: 'var(--color-white)',
                  border: '1px solid var(--color-sky-tint)',
                  borderRadius: 'var(--radius-md)',
                }}
              />
            ))
          : data.results.map((item) => <NewsCard key={item.id} news={toNewsCard(item)} />)}
      </div>

      {!loading && !error && data.count === 0 && (
        <p style={{ color: 'var(--color-text-muted)', textAlign: 'center', padding: '40px 0' }}>
          Tidak ada berita yang cocok dengan pencarian Anda.
        </p>
      )}

      {/* Paginasi */}
      {!loading && data.count > 0 && (
        <nav
          aria-label="Navigasi halaman berita"
          style={{
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            gap: '16px',
            marginTop: '40px',
            flexWrap: 'wrap',
          }}
        >
          <button
            className="btn btn-secondary"
            disabled={page <= 1}
            onClick={() => onPageChange(Math.max(1, page - 1))}
            style={{ opacity: page <= 1 ? 0.5 : 1 }}
          >
            ← Sebelumnya
          </button>
          <span style={{ fontSize: '0.92rem', color: 'var(--color-text-muted)' }}>
            Halaman {page} dari {totalHalaman} · {data.count} berita
          </span>
          <button
            className="btn btn-secondary"
            disabled={page >= totalHalaman}
            onClick={() => onPageChange(Math.min(totalHalaman, page + 1))}
            style={{ opacity: page >= totalHalaman ? 0.5 : 1 }}
          >
            Berikutnya →
          </button>
        </nav>
      )}
    </>
  );
}
