import { useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ArrowDown,
  ArrowUpRight,
  Search,
  Sparkles,
} from 'lucide-react';
import { CountUp, Magnetic, Reveal, SplitText } from './Motion';

export default function Hero({ profile, onOpenPmbm }) {
  const navigate = useNavigate();
  const sectionRef = useRef(null);
  const [query, setQuery] = useState('');

  function handlePointerMove(event) {
    if (event.pointerType !== 'mouse') return;
    const el = sectionRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty('--mx', ((event.clientX - rect.left) / rect.width - 0.5).toFixed(3));
    el.style.setProperty('--my', ((event.clientY - rect.top) / rect.height - 0.5).toFixed(3));
  }

  function handleSearch(event) {
    event.preventDefault();
    const trimmed = query.trim();
    navigate(trimmed ? `/berita?q=${encodeURIComponent(trimmed)}` : '/berita');
  }

  const foundedYear = profile?.founded_date
    ? new Date(profile.founded_date).getFullYear()
    : null;

  return (
    <section
      className="hero"
      ref={sectionRef}
      onPointerMove={handlePointerMove}
      aria-label="Beranda MI Muhammadiyah Karanganyar"
    >
      <div className="hero__bg" aria-hidden="true" />
      <div className="hero__veil" aria-hidden="true" />
      <div className="hero__glow" aria-hidden="true" />
      <div className="hero__orb hero__orb--one" aria-hidden="true" />
      <div className="hero__orb hero__orb--two" aria-hidden="true" />
      <div className="hero__noise" aria-hidden="true" />

      <div className="container hero__inner">
        <div className="hero__copy">
          <Reveal className="hero__eyebrow" variant="fade">
            <span className="eyebrow__line" aria-hidden="true" />
            MI Muhammadiyah Karanganyar
          </Reveal>

          <h1 className="hero__title">
            <span className="hero__title-brand">
              Madrasah Ibtidaiyah Muhammadiyah Karanganyar
            </span>
            <span className="hero__title-line">
              <SplitText text="Madrasahnya" delay={120} />
            </span>
            <span className="hero__title-line hero__title-line--accent">
              <em>
                <SplitText text="Para Juara," delay={280} />
              </em>
            </span>
            <span className="hero__title-line hero__title-line--sub">
              <SplitText text="Cerdas, Kreatif, dan Sholih." delay={440} />
            </span>
          </h1>

          <Reveal as="p" className="hero__desc" delay={620}>
            Ruang tumbuh yang hangat bagi anak-anak untuk belajar, berkarya,
            dan menanamkan akhlak mulia sejak dini.
          </Reveal>

          <Reveal className="hero__actions" delay={720}>
            <Magnetic>
              <Link to="/profil/selayang-pandang" className="btn btn--rose">
                Jelajahi Profil
                <ArrowUpRight size={18} aria-hidden="true" />
              </Link>
            </Magnetic>
            <Magnetic strength={8}>
              <button
                type="button"
                className="btn btn--ghost"
                onClick={onOpenPmbm}
              >
                Informasi PMBM
                <Sparkles size={17} aria-hidden="true" />
              </button>
            </Magnetic>
          </Reveal>

          <Reveal delay={820}>
            <form className="hero-search" onSubmit={handleSearch} role="search">
              <Search size={18} className="hero-search__icon" aria-hidden="true" />
              <input
                type="text"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Cari berita, program, atau kegiatan..."
                aria-label="Cari di website"
              />
              <button type="submit">Cari</button>
            </form>
          </Reveal>
        </div>

        <aside className="hero__panel" aria-label="Ringkasan madrasah">
          <div className="hero__panel-top">
            <span className="hero__panel-label">Sekilas Madrasah</span>
            <span className="hero__panel-dot" aria-hidden="true" />
          </div>

          <div className="hero__panel-grid">
            <div className="hero-stat">
              <strong>
                <CountUp value={profile?.student_count ?? 1205} />
              </strong>
              <span>Siswa aktif</span>
            </div>
            <div className="hero-stat">
              <strong>
                <CountUp value={profile?.teacher_count ?? 104} />
              </strong>
              <span>Guru &amp; karyawan</span>
            </div>
            <div className="hero-stat">
              <strong>
                {profile?.accreditation ? profile.accreditation : 'A'}
              </strong>
              <span>Akreditasi</span>
            </div>
            <div className="hero-stat">
              <strong>{foundedYear || '1974'}</strong>
              <span>Berdiri sejak</span>
            </div>
          </div>

          <div className="hero__panel-foot">
            <span>{profile?.headmaster || 'Kepala Madrasah'}</span>
            <small>Kepala Madrasah</small>
          </div>
        </aside>
      </div>

      <a href="#tentang" className="hero__scroll" aria-label="Gulir ke konten">
        <span>Gulir untuk mengenal</span>
        <ArrowDown size={16} aria-hidden="true" />
      </a>

      <div className="hero__marquee" aria-hidden="true">
        <div className="hero__marquee-track">
          {[0, 1].map((group) => (
            <span key={group} className="hero__marquee-group">
              Cerdas <i>✦</i> Kreatif <i>✦</i> Sholih <i>✦</i> Berakhlak Mulia{' '}
              <i>✦</i> Berprestasi <i>✦</i> Peduli Lingkungan <i>✦</i>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
