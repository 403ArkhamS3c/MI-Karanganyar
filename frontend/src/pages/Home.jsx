import { Link } from 'react-router-dom';
import Hero from '../components/Hero';
import ProgramCard from '../components/ProgramCard';
import NewsCard from '../components/NewsCard';
import { schoolStats, programsData, newsData } from '../data/dummyData';

export default function Home() {
  return (
    <>
      <Hero />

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
          {schoolStats.map((stat) => (
            <div
              key={stat.id}
              style={{
                backgroundColor: 'var(--color-white)',
                border: '2px solid var(--color-sky-tint)',
                borderRadius: 'var(--radius-md)',
                padding: '24px',
                textAlign: 'center',
              }}
            >
              <div style={{ fontSize: '2rem', fontWeight: 800, color: 'var(--color-text-blue)' }}>
                {stat.value}
              </div>
              <div style={{ fontSize: '0.92rem', color: 'var(--color-text-muted)', fontWeight: 500 }}>
                {stat.label}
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
            {programsData.map((program) => (
              <ProgramCard key={program.id} {...program} />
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
            {newsData.map((item) => (
              <NewsCard key={item.id} news={item} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}