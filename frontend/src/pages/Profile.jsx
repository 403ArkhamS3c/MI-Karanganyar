import { Link } from 'react-router-dom';
import { BookOpenCheck, Target } from 'lucide-react';
import { profileData } from '../data/dummyData';

export default function Profile() {
  return (
    <div style={{ paddingBottom: '56px' }}>
      {/* Header Halaman */}
      <section
        style={{
          backgroundColor: 'var(--color-cream)',
          padding: '56px 0',
          borderBottom: '1px solid var(--color-sky-tint)',
        }}
      >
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
            Profil Madrasah
          </span>
          <h1 style={{ fontSize: 'clamp(1.9rem, 3.5vw, 2.6rem)', fontWeight: 800, marginBottom: '12px' }}>
            Mengenal Lebih Dekat MI Karanganyar
          </h1>
          <p style={{ color: 'var(--color-text-muted)', maxWidth: '640px' }}>
            Madrasah Ibtidaiyah yang berkomitmen menghadirkan pendidikan dasar Islam yang hangat,
            terstruktur, dan mendampingi tumbuh kembang siswa setiap hari.
          </p>
        </div>
      </section>

      {/* Identitas Singkat */}
      <section className="container" style={{ paddingTop: '40px' }}>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
            gap: '20px',
            marginBottom: '44px',
          }}
        >
          {profileData.highlights.map((item) => (
            <div
              key={item.label}
              style={{
                backgroundColor: 'var(--color-white)',
                border: '2px solid var(--color-sky-tint)',
                borderRadius: 'var(--radius-md)',
                padding: '22px',
              }}
            >
              <div style={{ fontSize: '0.85rem', color: 'var(--color-text-muted)', marginBottom: '4px' }}>
                {item.label}
              </div>
              <div style={{ fontSize: '1.35rem', fontWeight: 800 }}>{item.value}</div>
            </div>
          ))}
        </div>

        {/* Visi & Misi */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '24px',
          }}
        >
          <div
            style={{
              backgroundColor: 'var(--color-sky-tint)',
              borderRadius: 'var(--radius-md)',
              padding: '28px',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '14px' }}>
              <Target size={22} />
              <h2 style={{ fontSize: '1.4rem' }}>Visi Madrasah</h2>
            </div>
            <p style={{ fontSize: '1rem', color: 'var(--color-text-blue)' }}>{profileData.vision}</p>
          </div>

          <div
            style={{
              backgroundColor: 'var(--color-cream)',
              borderRadius: 'var(--radius-md)',
              padding: '28px',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '14px' }}>
              <BookOpenCheck size={22} />
              <h2 style={{ fontSize: '1.4rem' }}>Misi Madrasah</h2>
            </div>
            <ul
              style={{
                paddingLeft: '20px',
                display: 'flex',
                flexDirection: 'column',
                gap: '10px',
                color: 'var(--color-text-blue)',
              }}
            >
              {profileData.missions.map((mission, idx) => (
                <li key={idx}>{mission}</li>
              ))}
            </ul>
          </div>
        </div>

        {/* Ajakan ke Halaman Guru / PPDB */}
        <div
          style={{
            marginTop: '44px',
            backgroundColor: 'var(--color-white)',
            border: '2px solid var(--color-pastel-yellow)',
            borderRadius: 'var(--radius-md)',
            padding: '28px',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '16px',
          }}
        >
          <div>
            <h3 style={{ fontSize: '1.25rem', marginBottom: '6px' }}>
              Ingin berkenalan dengan para pendidik kami?
            </h3>
            <p style={{ color: 'var(--color-text-muted)', fontSize: '0.94rem' }}>
              Lihat daftar guru dan tenaga kependidikan yang membimbing siswa setiap hari.
            </p>
          </div>
          <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
            <Link to="/guru" className="btn btn-primary">
              Lihat Daftar Guru
            </Link>
            <Link to="/kontak" className="btn btn-secondary">
              Hubungi Madrasah
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}