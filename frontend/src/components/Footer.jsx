import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUp, MapPin } from 'lucide-react';
import { Magnetic } from './Motion';

const QUICK_LINKS = [
  { label: 'Profil Madrasah', to: '/profil' },
  { label: 'Layanan & Program', to: '/profil/layanan-program' },
  { label: 'Berita & Kegiatan', to: '/berita' },
  { label: 'Agenda Madrasah', to: '/agenda' },
  { label: 'Kontak & PPDB', to: '/kontak' },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="site-footer__glow" aria-hidden="true" />
      <div className="site-footer__mark" aria-hidden="true">
        MI
      </div>

      <div className="container site-footer__inner">
        <div className="site-footer__brand">
          <Link to="/" className="brand-link brand-link--footer">
            <span className="brand-logo-wrap">
              <img
                src="/logo-mi.png"
                alt="Logo MI Muhammadiyah Karanganyar"
                className="brand-logo"
              />
            </span>
            <span className="brand-text">
              <span className="brand-text__top">MI Muhammadiyah</span>
              <span className="brand-text__bottom">Karanganyar</span>
            </span>
          </Link>
          <p>
            Membentuk generasi berakhlak mulia, cerdas, kreatif, dan berprestasi
            di Kabupaten Karanganyar.
          </p>
          <div className="site-footer__place">
            <MapPin size={16} aria-hidden="true" />
            Karanganyar, Jawa Tengah
          </div>
        </div>

        <div className="site-footer__col">
          <h3>Jelajahi</h3>
          <ul>
            {QUICK_LINKS.map((item) => (
              <li key={item.to}>
                <Link to={item.to}>
                  <ArrowRight size={14} aria-hidden="true" />
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="site-footer__col site-footer__col--cta">
          <h3>Penerimaan Murid Baru</h3>
          <p>
            Bergabunglah dengan keluarga besar MI Muhammadiyah Karanganyar.
            Temukan informasi PMBM atau sampaikan pertanyaan Anda.
          </p>
          <Link to="/kontak" className="footer-cta">
            Hubungi Kami
            <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>
      </div>

      <div className="container site-footer__bottom">
        <p>
          © {year} MI Muhammadiyah Karanganyar. Seluruh hak cipta dilindungi.
        </p>
        <Magnetic strength={6}>
          <button
            type="button"
            className="to-top"
            aria-label="Kembali ke atas"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          >
            <ArrowUp size={18} aria-hidden="true" />
          </button>
        </Magnetic>
      </div>
    </footer>
  );
}
