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