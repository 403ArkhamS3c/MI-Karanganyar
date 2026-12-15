import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Hero from '../components/Hero';
import ProgramCard from '../components/ProgramCard';
import NewsCard from '../components/NewsCard';
import { getBerita, getLayanan, getProfil } from '../services/api';
import { formatNumber, toNewsCard, truncate } from '../utils/format';

const WARNA_PROGRAM = ['var(--color-sky-tint)', 'var(--color-pastel-yellow)', 'var(--color-cream)'];

export default function Home() {
  const [profil, setProfil] = useState(null);
  const [program, setProgram] = useState([]);
  const [news, setNews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;
    Promise.all([getProfil(), getLayanan(), getBerita()])
      .then(([profilData, layananData, beritaData]) => {
        if (!active) return;
        setProfil(profilData);
        setProgram(layananData.results.slice(0, 3));
        setNews(beritaData.results.slice(0, 3).map(toNewsCard));
      })
      .catch(() => {
        if (active) {
          setError('Gagal memuat data. Pastikan backend berjalan di http://localhost:8000.');
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const schoolStats = profil
    ? [
        { id: 1, label: 'Siswa Aktif', value: formatNumber(profil.student_count) },
        { id: 2, label: 'Guru & Staf', value: formatNumber(profil.teacher_count) },
        { id: 3, label: 'Akreditasi', value: `Terakreditasi ${profil.accreditation}` },
        { id: 4, label: 'Tahun Berdiri', value: profil.founded_date?.slice(0, 4) ?? '-' },
      ]
    : [];

  return (
    <>
      <Hero />

      {error && (
        <div className="container" style={{ paddingTop: '24px' }}>
          <p style={{ color: '#B3261E', fontWeight: 600 }}>{error}</p>
        </div>
      )}

      {/* Statistik Singkat */}
      <section style={{ padding: '40px 0' }}>
        <div
          className="container"
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
            gap: '20px',
          }}
        >
          {(loading ? Array.from({ length: 4 }) : schoolStats).map((stat, index) => (
            <div
              key={stat?.id ?? index}
              style={{
                backgroundColor: 'var(--color-white)',
                border: '2px solid var(--color-sky-tint)',
                borderRadius: 'var(--radius-md)',
                padding: '24px',
                textAlign: 'center',
              }}
            >
              <div style={{ fontSize: '2rem', fontWeight: 800, color: 'var(--color-text-blue)' }}>
                {loading ? '…' : stat.value}
              </div>
              <div style={{ fontSize: '0.92rem', color: 'var(--color-text-muted)', fontWeight: 500 }}>
                {loading ? 'Memuat' : stat.label}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Program Unggulan */}
      <section style={{ padding: '48px 0' }}>
        <div className="container">
          <div style={{ textAlign: 'center', maxWidth: '600px', margin: '0 auto 36px' }}>
            <h2 style={{ fontSize: '1.9rem', marginBottom: '10px' }}>Program Unggulan Madrasah</h2>
            <p style={{ color: 'var(--color-text-muted)' }}>
              Kurikulum terpadu yang menyeimbangkan pendidikan agama, karakter, dan akademik umum.
            </p>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
              gap: '24px',
            }}
          >
            {(loading ? Array.from({ length: 3 }) : program).map((item, index) => (
              <ProgramCard
                key={item?.id ?? index}
                title={loading ? 'Memuat…' : item.title}
                description={loading ? '' : truncate(item.description, 170)}
                bgColor={WARNA_PROGRAM[index % WARNA_PROGRAM.length]}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Berita Terbaru */}
      <section style={{ padding: '48px 0' }}>
        <div className="container">
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: '16px',
              marginBottom: '32px',
            }}
          >
            <div>
              <h2 style={{ fontSize: '1.9rem', marginBottom: '6px' }}>Kabar & Kegiatan Terbaru</h2>
              <p style={{ color: 'var(--color-text-muted)' }}>
                Informasi prestasi, kegiatan siswa, dan pengumuman resmi madrasah.
              </p>
            </div>
            <Link to="/berita" className="btn btn-secondary">
              Lihat Semua Berita
            </Link>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
              gap: '24px',
            }}
          >
            {(loading ? Array.from({ length: 3 }) : news).map((item, index) =>
              loading ? (
                <div
                  key={index}
                  style={{
                    height: '320px',
                    backgroundColor: 'var(--color-white)',
                    border: '1px solid var(--color-sky-tint)',
                    borderRadius: 'var(--radius-md)',
                  }}
                />
              ) : (
                <NewsCard key={item.id} news={item} />
              ),
            )}
          </div>
        </div>
      </section>
    </>
  );
}
