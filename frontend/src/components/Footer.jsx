import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer
      style={{
        backgroundColor: 'var(--color-sky-tint)',
        padding: '56px 0 28px',
        marginTop: '64px',
      }}
    >
      <div
        className="container"
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
          gap: '32px',
          marginBottom: '40px',
        }}
      >
        <div>
          <h3 style={{ marginBottom: '12px' }}>MI Karanganyar</h3>
          <p style={{ fontSize: '0.92rem', color: 'var(--color-text-muted)' }}>
            Mencetak generasi Qur’ani, cerdas, kreatif, dan berakhlakul karimah di Kabupaten Karanganyar.
          </p>
        </div>

        <div>
          <h4 style={{ marginBottom: '12px' }}>Navigasi</h4>
          <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '8px', fontSize: '0.92rem' }}>
            <li><Link to="/profil">Profil Madrasah</Link></li>
            <li><Link to="/akademik">Program Akademik</Link></li>
            <li><Link to="/guru">Tenaga Pendidik</Link></li>
            <li><Link to="/berita">Berita & Pengumuman</Link></li>
          </ul>
        </div>

        <div>
          <h4 style={{ marginBottom: '12px' }}>Kontak & Alamat</h4>
          <p style={{ fontSize: '0.92rem', color: 'var(--color-text-muted)' }}>
            Kabupaten Karanganyar, Jawa Tengah<br />
            Email: info@mikaranganyar.sch.id<br />
            Telp/WA: 0812-0000-0000
          </p>
        </div>
      </div>

      <div
        className="container"
        style={{
          borderTop: '1px solid rgba(56, 86, 109, 0.12)',
          paddingTop: '20px',
          textAlign: 'center',
          fontSize: '0.85rem',
          color: 'var(--color-text-muted)',
        }}
      >
        © {new Date().getFullYear()} MI Karanganyar. All rights reserved.
      </div>
    </footer>
  );
}