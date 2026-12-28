import { useEffect, useState } from 'react';
import { Link, useLocation, useParams } from 'react-router-dom';
import { ChevronDown } from 'lucide-react';
import PageHero from '../components/PageHero';
import { FASILITAS_TAMBAHAN, GURU_STAFF } from '../data/siteData';
import { fetchProfileOverview } from '../services/api';
import { initials } from '../utils/format';

const SECTIONS = [
  {
    slug: 'selayang-pandang',
    label: 'Selayang Pandang',
    heading: 'Selayang',
    accent: 'Pandang',
  },
  {
    slug: 'visi-misi',
    label: 'Visi dan Misi',
    heading: 'Visi &',
    accent: 'Misi',
  },
  {
    slug: 'fasilitas',
    label: 'Fasilitas Madrasah',
    heading: 'Fasilitas',
    accent: 'Madrasah',
  },
  {
    slug: 'layanan-program',
    label: 'Layanan/Program Madrasah',
    heading: 'Layanan &',
    accent: 'Program',
  },
  {
    slug: 'civitas-akademika',
    label: 'Civitas Akademika',
    heading: 'Civitas',
    accent: 'Akademika',
  },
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
  return SECTIONS.some((section) => section.slug === normalized)
    ? normalized
    : 'selayang-pandang';
}

function parseList(raw) {
  if (Array.isArray(raw)) {
    return raw.map((value) => String(value).trim()).filter(Boolean);
  }
  if (typeof raw !== 'string' || !raw.trim()) return [];
  return raw
    .split(/\r?\n|•|;/)
    .map((line) => line.replace(/^\s*(\d+[.)]|[-*])\s*/, '').trim())
    .filter(Boolean);
}

function toParagraphs(raw) {
  if (!raw) return [];
  return String(raw)
    .split(/\r?\n\s*\r?\n/)
    .map((block) => block.replace(/\s*\r?\n\s*/g, ' ').replace(/\s+/g, ' ').trim())
    .filter(Boolean);
}

function cleanDescription(raw) {
  return String(raw || '')
    .replace(/\r/g, '')
    .replace(/!\[[^\]]*\]\([^)]*\)/g, '')
    .replace(/\[([^\]]+)\]\([^)]*\)/g, (_, label) => label.trim())
    .replace(/^https?:\/\/\S+\s*$/gm, '')
    .replace(/^#{1,6}\s*/gm, '')
    .replace(/\*\*(.+?)\*\*/g, '$1')
    .replace(/^\s*[-*]\s+/gm, '• ')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}

function ProgramItem({ item, index }) {
  const [open, setOpen] = useState(false);
  const description = cleanDescription(item.description || item.summary || '');
  const canExpand = description.length > 240;

  return (
    <article className={`profile-program ${open ? 'is-open' : ''}`}>
      <span className="profile-program__num">
        {String(index + 1).padStart(2, '0')}
      </span>
      <h3>{item.title || item.name}</h3>
      {description && (
        <p className={canExpand && !open ? 'is-clamped' : undefined}>{description}</p>
      )}
      {canExpand && (
        <button
          type="button"
          className="profile-program__toggle"
          aria-expanded={open}
          onClick={() => setOpen((prev) => !prev)}
        >
          {open ? 'Tutup' : 'Selengkapnya'}
          <ChevronDown
            size={15}
            className={open ? 'is-open' : undefined}
            aria-hidden="true"
          />
        </button>
      )}
    </article>
  );
}

export default function ProfilSectionPage() {
  const { section } = useParams();
  const { hash } = useLocation();
  const activeSection = resolveSection(section, hash);

  const [overview, setOverview] = useState(null);
  const [loading, setLoading] = useState(true);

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

  const profile =
    overview?.profile && typeof overview.profile === 'object'
      ? overview.profile
      : null;

  const currentMeta =
    SECTIONS.find((item) => item.slug === activeSection) || SECTIONS[0];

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

  const foundedYear = profile?.founded_date
    ? new Date(profile.founded_date).getFullYear()
    : null;

  function renderContent() {
    if (loading) {
      return <p className="profile-empty">Memuat data profil...</p>;
    }

    if (activeSection === 'selayang-pandang') {
      return (
        <>
          {selayangPandang ? (
            toParagraphs(selayangPandang).map((paragraph, index) => (
              <p
                key={`${index}-${paragraph.slice(0, 18)}`}
                className={index === 0 ? 'profile-lead' : 'profile-copy'}
              >
                {paragraph}
              </p>
            ))
          ) : (
            <p className="profile-empty">
              Belum ada narasi Selayang Pandang di panel admin.
            </p>
          )}

          {profile && (
            <div className="profile-facts">
              <div>
                <span>Kepala Madrasah</span>
                <strong>{profile.headmaster || '—'}</strong>
              </div>
              <div>
                <span>Akreditasi</span>
                <strong>{profile.accreditation || '—'}</strong>
              </div>
              <div>
                <span>Berdiri Sejak</span>
                <strong>{foundedYear || '—'}</strong>
              </div>
              <div>
                <span>Alamat</span>
                <strong>{profile.address || '—'}</strong>
              </div>
            </div>
          )}
        </>
      );
    }

    if (activeSection === 'visi-misi') {
      if (!vision && missions.length === 0) {
        return (
          <p className="profile-empty">
            Belum ada data Visi &amp; Misi di panel admin.
          </p>
        );
      }
      return (
        <div className="profile-vm">
          <div className="profile-vision">
            <span className="profile-vision__label">Visi</span>
            <p className="profile-vision__text">
              {vision || 'Visi belum diisi di panel admin.'}
            </p>
          </div>
          <div className="profile-mission">
            <span className="profile-vision__label">Misi</span>
            {missions.length > 0 ? (
              <ol className="profile-mission__list">
                {missions.map((item, index) => (
                  <li key={`${index}-${item.slice(0, 12)}`}>
                    <span className="profile-mission__num">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <p>{item}</p>
                  </li>
                ))}
              </ol>
            ) : (
              <p className="profile-empty">Misi belum diisi di panel admin.</p>
            )}
          </div>
        </div>
      );
    }

    if (activeSection === 'fasilitas') {
      const apiItems = (Array.isArray(facilities) ? facilities : []).map(
        (item, index) => ({
          id: item.id || `api-${index}`,
          name: item.title || item.name,
          description: cleanDescription(item.description || ''),
        })
      );
      const items = [
        ...apiItems.filter(
          (item) => item.name && !/fasilitas madrasah/i.test(item.name)
        ),
        ...FASILITAS_TAMBAHAN,
      ];
      if (items.length === 0) {
        return (
          <p className="profile-empty">
            Belum ada data fasilitas di panel admin.
          </p>
        );
      }
      return (
        <div className="profile-list">
          {items.map((item, index) => (
            <article className="profile-list__item" key={item.id || index}>
              <span className="profile-list__num">
                {String(index + 1).padStart(2, '0')}
              </span>
              <div>
                <h3>{item.name}</h3>
                {item.description && <p>{item.description}</p>}
              </div>
            </article>
          ))}
        </div>
      );
    }

    if (activeSection === 'layanan-program') {
      if (!Array.isArray(programs) || programs.length === 0) {
        return (
          <p className="profile-empty">
            Belum ada layanan/program di panel admin.
          </p>
        );
      }
      return (
        <div className="profile-programs">
          {programs.map((item, index) => (
            <ProgramItem
              key={item.id || item.slug || index}
              item={item}
              index={index}
            />
          ))}
        </div>
      );
    }

    if (!Array.isArray(civitas) || civitas.length === 0) {
      return (
        <p className="profile-empty">
          Belum ada data civitas akademika di panel admin.
        </p>
      );
    }

    // Gabungkan pengurus struktural (API) + guru & staf (data statis),
    // tanpa duplikat berdasarkan nama.
    const apiNames = new Set(
      civitas.map((item) =>
        (item.name || item.title || '').toLowerCase().replace(/\s+/g, ' ').trim()
      )
    );
    const extraPeople = GURU_STAFF.filter(
      (person) => !apiNames.has(person.name.toLowerCase().replace(/\s+/g, ' ').trim())
    );
    const allPeople = [
      ...civitas.map((item) => ({
        name: item.name || item.title,
        role: item.role || item.position,
        photo: item.photo,
        period: item.period,
      })),
      ...extraPeople,
    ];

    const groups = [
      {
        label: 'Pimpinan & Tata Usaha',
        items: allPeople.filter(
          (p) =>
            !(p.role || '').startsWith('Guru') &&
            !/Petugas|Penjaga/.test(p.role || '')
        ),
      },
      {
        label: 'Guru',
        items: allPeople.filter((p) => (p.role || '').startsWith('Guru')),
      },
      {
        label: 'Staf & Petugas',
        items: allPeople.filter((p) => /Petugas|Penjaga/.test(p.role || '')),
      },
    ];
    return (
      <>
        {groups.map(
          (group) =>
            group.items.length > 0 && (
              <section key={group.label} className="civitas-group">
                <h2 className="civitas-group__title">{group.label}</h2>
                <div className="people-grid">
                  {group.items.map((person, index) => (
                    <article
                      className="person-card"
                      key={`${person.name}-${index}`}
                    >
                      <div className="person-card__avatar">
                        {person.photo ? (
                          <img
                            src={person.photo}
                            alt={person.name}
                            loading="lazy"
                          />
                        ) : (
                          <span>{initials(person.name)}</span>
                        )}
                      </div>
                      <div className="person-card__body">
                        <h3>{person.name}</h3>
                        <p>{person.role}</p>
                        {person.period && <small>{person.period}</small>}
                      </div>
                    </article>
                  ))}
                </div>
              </section>
            )
        )}
      </>
    );
  }

  return (
    <>
      <PageHero
        eyebrow="Profil Madrasah"
        title="Mengenal MI Muhammadiyah"
        accent="Karanganyar"
        description="Sejarah, visi-misi, fasilitas, layanan program, hingga civitas akademika madrasah."
      />

      <section className="section profile-page">
        <div className="container profile-layout">
          <aside className="profile-aside">
            <nav className="profile-nav" aria-label="Bagian profil madrasah">
              <p className="profile-nav__label">Daftar isi</p>
              {SECTIONS.map((item, index) => {
                const isActive = item.slug === activeSection;
                return (
                  <Link
                    key={item.slug}
                    to={`/profil/${item.slug}`}
                    aria-current={isActive ? 'page' : undefined}
                    className={`profile-nav__item ${isActive ? 'is-active' : ''}`}
                  >
                    <span className="profile-nav__num">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <span>{item.label}</span>
                  </Link>
                );
              })}
            </nav>

            <div className="profile-aside__meta">
              {profile?.accreditation && (
                <p>
                  <span>Akreditasi</span>
                  <strong>{profile.accreditation}</strong>
                </p>
              )}
              {profile?.headmaster && (
                <p>
                  <span>Kepala Madrasah</span>
                  <strong>{profile.headmaster}</strong>
                </p>
              )}
              {profile?.address && (
                <p>
                  <span>Alamat</span>
                  <strong>{profile.address}</strong>
                </p>
              )}
            </div>
          </aside>

          <div className="profile-content">
            <header className="profile-content__head">
              <p className="kicker">{currentMeta.label}</p>
              <h2 className="profile-heading">
                {currentMeta.heading} {currentMeta.accent}
              </h2>
            </header>

            <div className="profile-content__body" key={activeSection}>
              {renderContent()}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
