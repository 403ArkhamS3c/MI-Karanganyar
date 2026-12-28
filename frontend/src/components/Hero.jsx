import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { formatNumber } from '../utils/format';

export default function Hero({ profile, onOpenPmbm }) {
  const foundedYear = profile?.founded_date
    ? new Date(profile.founded_date).getFullYear()
    : 1974;

  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero__backdrop" aria-hidden="true">
        <img
          src="/hero-sekolah.webp"
          alt=""
          width="1637"
          height="961"
        />
      </div>

      <div className="container hero__layout">
        <div className="hero__copy">
          <p className="kicker">Madrasah Ibtidaiyah Muhammadiyah</p>
          <h1 id="hero-title">
            Mendidik generasi berakhlak mulia, cerdas, dan berwawasan global.
          </h1>
          <p className="hero__lead">
            Berdiri sejak 1 Januari 1974, MI Muhammadiyah Karanganyar adalah
            lembaga pendidikan dasar Islam di Kabupaten Karanganyar yang
            menekankan akhlak mulia, penguasaan ilmu, dan kepedulian terhadap
            lingkungan.
          </p>
          <div className="hero__actions">
            <Link to="/profil/selayang-pandang" className="btn btn--primary">
              Profil Madrasah
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
            <button type="button" className="btn btn--outline" onClick={onOpenPmbm}>
              Informasi PMBM
              <ArrowUpRight size={16} aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>

      <div className="container">
        <dl className="hero__facts">
          <div className="fact">
            <dt className="fact__label">Berdiri</dt>
            <dd className="fact__value">{foundedYear}</dd>
          </div>
          <div className="fact">
            <dt className="fact__label">Siswa aktif</dt>
            <dd className="fact__value">
              {formatNumber(profile?.student_count ?? 1205)}
            </dd>
          </div>
          <div className="fact">
            <dt className="fact__label">Guru &amp; karyawan</dt>
            <dd className="fact__value">
              {formatNumber(profile?.teacher_count ?? 104)}
            </dd>
          </div>
          <div className="fact">
            <dt className="fact__label">Akreditasi</dt>
            <dd className="fact__value">{profile?.accreditation || 'A'}</dd>
          </div>
        </dl>
      </div>
    </section>
  );
}
