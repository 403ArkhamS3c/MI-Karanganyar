import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { NAV_ITEMS } from '../data/siteData';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="container site-footer__inner">
        <div className="site-footer__brand">
          <Link to="/" className="footer-brand">
            <img
              src="/logo-mi.png"
              alt="Logo MI Muhammadiyah Karanganyar"
              width="128"
              height="128"
            />
            <span>MI Muhammadiyah Karanganyar</span>
          </Link>
          <p>
            Jl. Citarum I No. 9, Manggeh, Tegalgede, Kec. Karanganyar, Kabupaten
            Karanganyar, Jawa Tengah 57714
          </p>
          <dl className="site-footer__contact">
            <div>
              <dt>Telepon</dt>
              <dd>
                <a href="tel:0271494485">0271-494485</a>
              </dd>
            </div>
            <div>
              <dt>Email</dt>
              <dd>
                <a href="mailto:mimuhkra1@gmail.com">mimuhkra1@gmail.com</a>
              </dd>
            </div>
          </dl>
        </div>

        <div className="site-footer__col">
          <h3>Jelajahi</h3>
          <ul>
            {NAV_ITEMS.map((item) => (
              <li key={item.to}>
                <Link to={item.to}>{item.label}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="site-footer__col">
          <h3>Tentang Website</h3>
          <p>
            Website ini dibuat untuk memenuhi Tugas 2 mata kuliah Pemrograman
            Web berbasis Framework (TIF1336) dan bukan merupakan website resmi
            MI Muhammadiyah Karanganyar. Informasi resmi madrasah:{' '}
            <a
              href="https://mimkra.sch.id/"
              target="_blank"
              rel="noreferrer"
              className="footer-link"
            >
              mimkra.sch.id
            </a>
          </p>
          <Link to="/kontak" className="footer-link">
            Hubungi kami
            <ArrowRight size={15} aria-hidden="true" />
          </Link>
        </div>
      </div>

      <div className="container">
        <p className="site-footer__disclaimer" role="note">
          <strong>Disclaimer:</strong> Website ini dibuat untuk memenuhi Tugas 2
          mata kuliah Pemrograman Web berbasis Framework (TIF1336) dan{' '}
          <strong>bukan merupakan website resmi</strong> MI Muhammadiyah
          Karanganyar.
        </p>
      </div>

      <div className="container site-footer__bottom">
        <p>© {year} MI Muhammadiyah Karanganyar.</p>
        <p>Madrasah Ibtidaiyah Muhammadiyah · Karanganyar</p>
      </div>
    </footer>
  );
}
