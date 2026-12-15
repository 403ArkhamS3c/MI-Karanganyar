import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { BookOpenCheck, Target } from 'lucide-react';
import { getProfil } from '../services/api';
import { formatNumber } from '../utils/format';

export default function Profile() {
  const [profil, setProfil] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;
    getProfil()
      .then((data) => active && setProfil(data))
      .catch(() => active && setError('Gagal memuat profil. Pastikan backend berjalan di http://localhost:8000.'))
      .finally(() => active && setLoading(false));
    return () => {
      active = false;
    };
  }, []);

  const highlights = profil
    ? [
        { label: 'Tahun Berdiri', value: profil.founded_date?.slice(0, 4) ?? '-' },
        { label: 'Status Akreditasi', value: `Terakreditasi ${profil.accreditation}` },
        { label: 'Jumlah Siswa', value: formatNumber(profil.student_count) },
        { label: 'Guru & Staf', value: formatNumber(profil.teacher_count) },
      ]
    : [];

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
            {loading ? 'Memuat…' : profil?.name ?? 'Profil Madrasah'}
          </h1>
          <p style={{ color: 'var(--color-text-muted)', maxWidth: '640px' }}>
            {loading
              ? 'Memuat data profil madrasah…'
              : profil?.description ??
                'Madrasah Ibtidaiyah yang berkomitmen menghadirkan pendidikan dasar Islam yang hangat, terstruktur, dan mendampingi tumbuh kembang siswa setiap hari.'}
          </p>
        </div>
      </section>

      {error && (
        <div className="container" style={{ paddingTop: '24px' }}>
          <p style={{ color: '#B3261E', fontWeight: 600 }}>{error}</p>
        </div>
      )}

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
          {(loading ? Array.from({ length: 4 }) : highlights).map((item, index) => (
            <div
              key={item?.label ?? index}
              style={{
                backgroundColor: 'var(--color-white)',
                border: '2px solid var(--color-sky-tint)',
                borderRadius: 'var(--radius-md)',
                padding: '22px',
              }}
            >
              <div style={{ fontSize: '0.85rem', color: 'var(--color-text-muted)', marginBottom: '4px' }}>
                {loading ? 'Memuat' : item.label}
              </div>
              <div style={{ fontSize: '1.35rem', fontWeight: 800 }}>{loading ? '…' : item.value}</div>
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
            <p style={{ fontSize: '1rem', color: 'var(--color-text-blue)' }}>
              {loading ? 'Memuat…' : profil?.vision ?? '-'}
            </p>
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
              {(loading ? Array.from({ length: 3 }) : profil?.mission ?? []).map((mission, idx) => (
                <li key={idx}>{loading ? 'Memuat…' : mission}</li>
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
