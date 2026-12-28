<<<<<<< HEAD
import { useEffect, useMemo, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { fetchProfileOverview } from '../services/api';

const PROFILE_TABS = [
  { id: 'selayang-pandang', label: 'Selayang Pandang' },
  { id: 'visi-misi', label: 'Visi dan Misi' },
  { id: 'fasilitas', label: 'Fasilitas Madrasah' },
  { id: 'layanan-program', label: 'Layanan/Program Madrasah' },
  { id: 'civitas-akademika', label: 'Civitas Akademika' },
];

const DEFAULT_TAB = 'selayang-pandang';

function resolveTabFromHash(hash) {
  const cleaned = (hash || '').replace(/^#/, '').trim().toLowerCase();
  const aliasMap = {
    'visi-dan-misi': 'visi-misi',
    fasilitas: 'fasilitas',
    'fasilitas-madrasah': 'fasilitas',
    layanan: 'layanan-program',
    program: 'layanan-program',
    civitas: 'civitas-akademika',
  };
  const normalized = aliasMap[cleaned] || cleaned;
  return PROFILE_TABS.some((tab) => tab.id === normalized)
    ? normalized
    : DEFAULT_TAB;
}

function parseList(raw) {
  if (Array.isArray(raw)) {
    return raw.map((item) => String(item).trim()).filter(Boolean);
  }
  if (typeof raw !== 'string' || !raw.trim()) return [];
  return raw
    .split(/\r?\n|•|;/)
    .map((line) => line.replace(/^\s*(\d+[.)]|[-*])\s*/, '').trim())
    .filter(Boolean);
}

export default function Profil() {
  const location = useLocation();
  const navigate = useNavigate();
  const [overview, setOverview] = useState(null);
  const [loading, setLoading] = useState(true);

  const activeTab = useMemo(
    () => resolveTabFromHash(location.hash),
    [location.hash]
  );

  useEffect(() => {
    let active = true;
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

  function handleSelectTab(tabId) {
    navigate(`/profil#${tabId}`, { replace: false });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  const profileSource =
    overview?.profile && typeof overview.profile === 'object'
      ? overview.profile
      : overview?.data && typeof overview.data === 'object'
        ? overview.data
        : overview;

  const selayangPandang =
    profileSource?.about ||
    profileSource?.selayang_pandang ||
    profileSource?.description ||
    '';

  const vision =
    profileSource?.vision ||
    profileSource?.visi ||
    profileSource?.vision_text ||
    '';

  const missions = parseList(
    profileSource?.missions ??
      profileSource?.mission ??
      profileSource?.misi ??
      profileSource?.mission_text
  );

  const facilities =
    profileSource?.facilities ||
    overview?.facilities ||
    [];

  const programs =
    profileSource?.programs ||
    profileSource?.services ||
    overview?.programs ||
    overview?.services ||
    [];

  const civitas =
    profileSource?.management ||
    profileSource?.staff ||
    overview?.management ||
    overview?.members ||
    [];

  const currentTabMeta =
    PROFILE_TABS.find((tab) => tab.id === activeTab) || PROFILE_TABS[0];

  return (
    <section className="mx-auto w-full max-w-6xl px-4 py-10 sm:px-6">
      <div className="rounded-2xl border border-[#cfe0f5] bg-white p-6 shadow-[0_12px_32px_rgba(19,72,150,0.07)] sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#e5effa] pb-5">
=======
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
>>>>>>> c04187c (feat: sambungkan frontend ke backend & lengkapi panduan website)
          <div>
            <p className="text-xs font-semibold tracking-[0.16em] text-[#134896] uppercase">
              Profil Madrasah
            </p>
            <h1 className="mt-1 text-2xl font-bold tracking-tight text-[#0f294a] sm:text-3xl">
              {currentTabMeta.label.toUpperCase()}
            </h1>
          </div>
          <Link
            to="/"
            className="text-sm font-medium text-[#134896] hover:underline"
          >
            ← Kembali ke Beranda
          </Link>
        </div>

        {/* Tab switcher agar tetap bisa pindah bagian tanpa buka dropdown */}
        <nav
          aria-label="Bagian Profil Madrasah"
          className="mt-5 flex flex-wrap gap-2"
        >
          {PROFILE_TABS.map((tab) => {
            const isActive = tab.id === activeTab;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => handleSelectTab(tab.id)}
                aria-current={isActive ? 'page' : undefined}
                className={
                  isActive
                    ? 'rounded-lg bg-[#134896] px-3.5 py-2 text-sm font-semibold text-white'
                    : 'rounded-lg border border-[#cfe0f5] bg-[#f4f8fe] px-3.5 py-2 text-sm font-medium text-[#0f294a] hover:bg-[#e7f1fd]'
                }
              >
                {tab.label}
              </button>
            );
          })}
        </nav>

        <div className="mt-8">
          {loading ? (
            <div className="h-40 animate-pulse rounded-xl bg-[#eef4fc]" />
          ) : activeTab === 'selayang-pandang' ? (
            selayangPandang ? (
              <p className="leading-relaxed whitespace-pre-line text-[#1e3552]">
                {selayangPandang}
              </p>
            ) : (
              <p className="text-center text-[#5d738d]">
                Belum ada narasi Selayang Pandang di panel admin.
              </p>
            )
          ) : activeTab === 'visi-misi' ? (
            !vision && missions.length === 0 ? (
              <p className="text-center text-[#5d738d]">
                Belum ada data Visi &amp; Misi di panel admin.
              </p>
            ) : (
              <div className="grid gap-6 md:grid-cols-12">
                <div className="rounded-xl border border-[#cfe0f5] bg-[#f3f8ff] p-6 md:col-span-5">
                  <span className="inline-block rounded-md bg-[#134896] px-3 py-1 text-xs font-semibold text-white uppercase">
                    Visi
                  </span>
                  <p className="mt-4 leading-relaxed font-medium text-[#0f294a]">
                    {vision || 'Visi belum diisi di panel admin.'}
                  </p>
                </div>
                <div className="rounded-xl border border-[#e2ecf8] bg-white p-6 md:col-span-7">
                  <span className="inline-block rounded-md bg-[#e8f1fc] px-3 py-1 text-xs font-semibold text-[#134896] uppercase">
                    Misi
                  </span>
                  {missions.length > 0 ? (
                    <ol className="mt-4 space-y-3">
                      {missions.map((item, idx) => (
                        <li
                          key={`${idx}-${item.slice(0, 16)}`}
                          className="flex items-start gap-3 rounded-lg border border-[#edf3fa] bg-[#fafcff] p-3 text-sm text-[#1e3552]"
                        >
                          <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#134896] text-xs font-bold text-white">
                            {idx + 1}
                          </span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ol>
                  ) : (
                    <p className="mt-4 text-sm text-[#5d738d]">
                      Misi belum diisi di panel admin.
                    </p>
                  )}
                </div>
              </div>
            )
          ) : activeTab === 'fasilitas' ? (
            Array.isArray(facilities) && facilities.length > 0 ? (
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {facilities.map((item, idx) => (
                  <article
                    key={item.id || idx}
                    className="rounded-xl border border-[#dce8f7] bg-[#fafcff] p-4"
                  >
                    <h2 className="font-semibold text-[#0f294a]">
                      {item.title || item.name}
                    </h2>
                    {item.description && (
                      <p className="mt-1.5 text-sm text-[#4b617d]">
                        {item.description}
                      </p>
                    )}
                  </article>
                ))}
              </div>
            ) : (
              <p className="text-center text-[#5d738d]">
                Belum ada data fasilitas di panel admin.
              </p>
            )
          ) : activeTab === 'layanan-program' ? (
            Array.isArray(programs) && programs.length > 0 ? (
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {programs.map((item, idx) => (
                  <article
                    key={item.id || item.slug || idx}
                    className="rounded-xl border border-[#dce8f7] bg-[#fafcff] p-4"
                  >
                    <h2 className="font-semibold text-[#0f294a]">
                      {item.title || item.name}
                    </h2>
                    {(item.description || item.summary) && (
                      <p className="mt-1.5 text-sm text-[#4b617d]">
                        {item.description || item.summary}
                      </p>
                    )}
                  </article>
                ))}
              </div>
            ) : (
              <p className="text-center text-[#5d738d]">
                Belum ada layanan/program yang ditampilkan di panel admin.
              </p>
            )
          ) : Array.isArray(civitas) && civitas.length > 0 ? (
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {civitas.map((item, idx) => (
                <article
                  key={item.id || idx}
                  className="rounded-xl border border-[#dce8f7] bg-[#fafcff] p-4"
                >
                  <h2 className="font-semibold text-[#0f294a]">
                    {item.name || item.title}
                  </h2>
                  {(item.role || item.position) && (
                    <p className="mt-1 text-sm text-[#4b617d]">
                      {item.role || item.position}
                    </p>
                  )}
                </article>
              ))}
            </div>
          ) : (
            <p className="text-center text-[#5d738d]">
              Belum ada data civitas akademika di panel admin.
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
