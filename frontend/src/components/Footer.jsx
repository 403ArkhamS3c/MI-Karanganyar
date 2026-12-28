import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="grid-cards">
          <div>
            <div className="brand-title" style={{ marginBottom: '8px' }}>
              MI Muhammadiyah Karanganyar
            </div>
            <p style={{ margin: 0 }}>
              Membentuk generasi berakhlak mulia, cerdas, dan berprestasi di Kabupaten Karanganyar.
            </p>
          </div>
          <div>
            <div style={{ fontWeight: 700, color: 'var(--accent-pink-text)', marginBottom: '8px' }}>
              Tautan Cepat
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
              <Link to="/profil">Profil Madrasah</Link>
              <Link to="/akademik">Program Akademik</Link>
              <Link to="/berita">Berita &amp; Kegiatan</Link>
              <Link to="/kontak">Kontak &amp; PPDB</Link>
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          © {new Date().getFullYear()} MI Muhammadiyah Karanganyar. Seluruh hak cipta dilindungi.
        </div>
      </div>
    </footer>
  );
}