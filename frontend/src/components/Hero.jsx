import { Link } from 'react-router-dom';
import { Sparkles } from 'lucide-react';

export default function Hero() {
  return (
    <section
      style={{
        backgroundColor: 'var(--color-cream)',
        padding: '64px 0 80px',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Aksen bentuk pastel lembut di sudut kanan atas */}
      <div
        style={{
          position: 'absolute',
          top: '-40px',
          right: '-40px',
          width: '320px',
          height: '320px',
          borderRadius: '45% 55% 60% 40%',
          backgroundColor: 'var(--color-pastel-yellow)',
          opacity: 0.65,
          zIndex: 0,
        }}
      />

      <div
        className="container"
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
          alignItems: 'center',
          gap: '48px',
          position: 'relative',
          zIndex: 1,
        }}
      >
        {/* Sisi Kiri: Headline & Tombol */}
        <div>
          <span
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
              backgroundColor: 'var(--color-sky-tint)',
              padding: '6px 14px',
              borderRadius: '999px',
              fontSize: '0.85rem',
              fontWeight: 600,
              marginBottom: '18px',
            }}
          >
            <Sparkles size={16} /> Penerimaan Siswa Baru Dibuka
          </span>

          <h1 style={{ fontSize: 'clamp(2.2rem, 4vw, 3.2rem)', fontWeight: 800, marginBottom: '18px' }}>
            Tempat Anak Belajar dengan{' '}
            <span style={{ color: '#E09F1F' }}>Gembira</span> dan{' '}
            <span style={{ color: '#4A90E2' }}>Berakhlak.</span>
          </h1>

          <p
            style={{
              fontSize: '1.05rem',
              color: 'var(--color-text-muted)',
              maxWidth: '480px',
              marginBottom: '30px',
            }}
          >
            Pendidikan dasar Islam terpadu di Karanganyar yang menumbuhkan kemandirian, kecintaan
            pada Al-Qur’an, serta rasa ingin tahu sepanjang hayat.
          </p>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '14px' }}>
            <Link to="/kontak" className="btn btn-primary">
              Daftar PPDB Sekarang
            </Link>
            <Link to="/profil" className="btn btn-secondary">
              Kenali Madrasah Kami
            </Link>
          </div>
        </div>

        {/* Sisi Kanan: Bingkai Foto Siswa */}
        <div style={{ position: 'relative', display: 'flex', justifyContent: 'center' }}>
          <div
            style={{
              width: '100%',
              maxWidth: '460px',
              borderRadius: '32px',
              overflow: 'hidden',
              border: '8px solid var(--color-white)',
              boxShadow: 'var(--shadow-soft)',
              backgroundColor: 'var(--color-sky-tint)',
            }}
          >
            <img
              src="https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=900&q=80"
              alt="Kegiatan Belajar Siswa MI Karanganyar"
              style={{ width: '100%', height: '380px', objectFit: 'cover', display: 'block' }}
            />
          </div>

          {/* Badge dekoratif melayang */}
          <div
            style={{
              position: 'absolute',
              bottom: '-16px',
              left: '16px',
              backgroundColor: 'var(--color-soft-blue)',
              padding: '12px 20px',
              borderRadius: '16px',
              fontWeight: 700,
              fontSize: '0.9rem',
              boxShadow: 'var(--shadow-soft)',
            }}
          >
            Akreditasi A • Lingkungan Ramah Anak
          </div>
        </div>
      </div>
    </section>
  );
}