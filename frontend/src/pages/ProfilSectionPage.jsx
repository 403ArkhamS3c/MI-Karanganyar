import { useEffect, useState } from 'react';
import { Link, useLocation, useParams } from 'react-router-dom';
import { fetchProfileOverview } from '../services/api';

const SECTIONS = [
  { slug: 'selayang-pandang', label: 'Selayang Pandang' },
  { slug: 'visi-misi', label: 'Visi dan Misi' },
  { slug: 'fasilitas', label: 'Fasilitas Madrasah' },
  { slug: 'layanan-program', label: 'Layanan/Program Madrasah' },
  { slug: 'civitas-akademika', label: 'Civitas Akademika' },
];

const ALIASES = {
  'visi-dan-misi': 'visi-misi',
  fasilitas: 'fasilitas',
  'fasilitas-madrasah': 'fasilitas',
  layanan: 'layanan-program',
  program: 'layanan-program',
  civitas: 'civitas-akademika',
};

function resolveSection(sectionParam, hash) {
  const raw = (sectionParam || hash.replace(/^#/, '') || 'selayang-pandang')
    .trim()
    .toLowerCase();
  const normalized = ALIASES[raw] || raw;
  return SECTIONS.some((s) => s.slug === normalized)
    ? normalized
    : 'selayang-pandang';
}

function parseList(raw) {
  if (Array.isArray(raw)) {
    return raw.map((v) => String(v).trim()).filter(Boolean);
  }
  if (typeof raw !== 'string' || !raw.trim()) return [];
  return raw
    .split(/\r?\n|•|;/)
    .map((line) => line.replace(/^\s*(\d+[.)]|[-*])\s*/, '').trim())
    .filter(Boolean);
}

export default function ProfilSectionPage() {
  const { section } = useParams();
  const { hash } = useLocation();
  const activeSection = resolveSection(section, hash);

  const [overview, setOverview] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    setLoading(true);
    fetchProfileOverview()
      .then((data) => {
        if (active) setOverview(data);
      })
      .catch(() => {
        if (active) setOverview(null);
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  const profile =
    overview?.profile && typeof overview.profile === 'object'
      ? overview.profile
      : overview?.data && typeof overview.data === 'object'
        ? overview.data
        : overview;

  const currentMeta =
    SECTIONS.find((s) => s.slug === activeSection) || SECTIONS[0];

  const selayangPandang =
    profile?.about || profile?.selayang_pandang || profile?.description || '';

  const vision =
    profile?.vision ||
    profile?.visi ||
    profile?.vision_text ||
    profile?.visi_text ||
    '';

  const missions = parseList(
    profile?.missions ??
      profile?.mission ??
      profile?.misi ??
      profile?.mission_text ??
      profile?.misi_text
  );

  const facilities = profile?.facilities || overview?.facilities || [];
  const programs =
    profile?.programs ||
    profile?.services ||
    overview?.programs ||
    overview?.services ||
    [];
  const civitas =
    profile?.management ||
    profile?.staff ||
    overview?.management ||
    overview?.members ||
    [];

  return (
    <section className="profil-page">
      <div className="container">
        <div className="profil-card">
          <div className="profil-header">
            <div>
              <p className="profil-kicker">Profil Madrasah</p>
              <h1 className="profil-title">{currentMeta.label.toUpperCase()}</h1>
            </div>
            <Link to="/" className="profil-back">
              ← Kembali ke Beranda
            </Link>
          </div>

          <nav className="profil-tabs" aria-label="Navigasi Profil">
            {SECTIONS.map((item) => {
              const isActive = item.slug === activeSection;
              return (
                <Link
                  key={item.slug}
                  to={`/profil/${item.slug}`}
                  aria-current={isActive ? 'page' : undefined}
                  className={`profil-tab ${isActive ? 'is-active' : ''}`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="profil-body">
            {loading ? (
              <div className="profil-empty">Memuat data profil...</div>
            ) : activeSection === 'selayang-pandang' ? (
              selayangPandang ? (
                <p className="profil-text">{selayangPandang}</p>
              ) : (
                <p className="profil-empty">
                  Belum ada narasi Selayang Pandang di panel admin.
                </p>
              )
            ) : activeSection === 'visi-misi' ? (
              !vision && missions.length === 0 ? (
                <p className="profil-empty">
                  Belum ada data Visi &amp; Misi di panel admin.
                </p>
              ) : (
                <div className="profil-vm-grid">
                  <div className="profil-vm-box profil-vm-box--vision">
                    <span className="profil-badge">Visi</span>
                    <p className="profil-vm-quote">
                      {vision || 'Visi belum diisi di panel admin.'}
                    </p>
                  </div>

                  <div className="profil-vm-box">
                    <span className="profil-badge profil-badge--soft">Misi</span>
                    {missions.length > 0 ? (
                      <ol className="profil-mission-list">
                        {missions.map((m, idx) => (
                          <li key={`${idx}-${m.slice(0, 12)}`}>
                            <span className="profil-num">
                              {String(idx + 1).padStart(2, '0')}
                            </span>
                            <span>{m}</span>
                          </li>
                        ))}
                      </ol>
                    ) : (
                      <p className="profil-empty">
                        Misi belum diisi di panel admin.
                      </p>
                    )}
                  </div>
                </div>
              )
            ) : activeSection === 'fasilitas' ? (
              Array.isArray(facilities) && facilities.length > 0 ? (
                <div className="profil-grid">
                  {facilities.map((item, idx) => (
                    <article key={item.id || idx} className="profil-item">
                      <h2>{item.title || item.name}</h2>
                      {item.description && <p>{item.description}</p>}
                    </article>
                  ))}
                </div>
              ) : (
                <p className="profil-empty">
                  Belum ada data fasilitas di panel admin.
                </p>
              )
            ) : activeSection === 'layanan-program' ? (
              Array.isArray(programs) && programs.length > 0 ? (
                <div className="profil-grid">
                  {programs.map((item, idx) => (
                    <article key={item.id || item.slug || idx} className="profil-item">
                      <h2>{item.title || item.name}</h2>
                      {(item.description || item.summary) && (
                        <p>{item.description || item.summary}</p>
                      )}
                    </article>
                  ))}
                </div>
              ) : (
                <p className="profil-empty">
                  Belum ada layanan/program di panel admin.
                </p>
              )
            ) : Array.isArray(civitas) && civitas.length > 0 ? (
              <div className="profil-grid">
                {civitas.map((item, idx) => (
                  <article key={item.id || idx} className="profil-item">
                    <h2>{item.name || item.title}</h2>
                    {(item.role || item.position) && (
                      <p>{item.role || item.position}</p>
                    )}
                  </article>
                ))}
              </div>
            ) : (
              <p className="profil-empty">
                Belum ada data civitas akademika di panel admin.
              </p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}