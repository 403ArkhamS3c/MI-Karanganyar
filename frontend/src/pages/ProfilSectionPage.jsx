import { useEffect, useState } from 'react';
import { Link, useLocation, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowUpRight,
  Building2,
  ChevronDown,
  Compass,
  Layers,
  Target,
  Users,
} from 'lucide-react';
import PageHero from '../components/PageHero';
import { Reveal } from '../components/Motion';
import { fetchProfileOverview } from '../services/api';
import { initials } from '../utils/format';

const SECTIONS = [
  {
    slug: 'selayang-pandang',
    label: 'Selayang Pandang',
    heading: 'Selayang',
    accent: 'Pandang',
    icon: Compass,
  },
  {
    slug: 'visi-misi',
    label: 'Visi dan Misi',
    heading: 'Visi &',
    accent: 'Misi',
    icon: Target,
  },
  {
    slug: 'fasilitas',
    label: 'Fasilitas Madrasah',
    heading: 'Fasilitas',
    accent: 'Madrasah',
    icon: Building2,
  },
  {
    slug: 'layanan-program',
    label: 'Layanan/Program Madrasah',
    heading: 'Layanan &',
    accent: 'Program',
    icon: Layers,
  },
  {
    slug: 'civitas-akademika',
    label: 'Civitas Akademika',
    heading: 'Civitas',
    accent: 'Akademika',
    icon: Users,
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

function toParagraphs(raw, maxLen = 430) {
  if (!raw) return [];
  const blocks = String(raw)
    .split(/\n\s*\n|\r?\n/)
    .map((block) => block.trim())
    .filter(Boolean);
  const paragraphs = [];

  blocks.forEach((block) => {
    if (block.length <= maxLen + 160) {
      paragraphs.push(block);
      return;
    }
    const sentences = block.match(/[^.!?]+[.!?]+(?:\s|$)|[^.!?]+$/g) || [block];
    let current = '';
    sentences.forEach((sentence) => {
      const candidate = `${current} ${sentence}`.trim();
      if (candidate.length > maxLen && current) {
        paragraphs.push(current);
        current = sentence.trim();
      } else {
        current = candidate;
      }
    });
    if (current) paragraphs.push(current);
  });

  return paragraphs;
}

function cleanDescription(raw) {
  return String(raw || '')
    .replace(/\r/g, '')
    .replace(/\*\*(.+?)\*\*/g, '$1')
    .replace(/^#{1,6}\s*/gm, '')
    .replace(/^[-*]\s+/gm, '• ')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}

function ProgramCard({ item, idx }) {
  const [open, setOpen] = useState(false);
  const description = cleanDescription(item.description || item.summary || '');
  const canExpand = description.length > 240;

  return (
    <Reveal
      as="article"
      className={`profil-program ${open ? 'is-open' : ''}`}
      delay={(idx % 3) * 70}
    >
      <span className="profil-program__num">
        {String(idx + 1).padStart(2, '0')}
      </span>
      <h3>{item.title || item.name}</h3>
      {description && (
        <p className={canExpand && !open ? 'is-clamped' : undefined}>
          {description}
        </p>
      )}
      {canExpand && (
        <button
          type="button"
          className="profil-program__toggle"
          aria-expanded={open}
          onClick={() => setOpen((prev) => !prev)}
        >
          {open ? 'Tutup' : 'Selengkapnya'}
          <ChevronDown size={15} aria-hidden="true" />
        </button>
      )}
    </Reveal>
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
      : null;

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

  const foundedYear = profile?.founded_date
    ? new Date(profile.founded_date).getFullYear()
    : null;

  function renderContent() {
    if (loading) {
      return <p className="profil-empty">Memuat data profil...</p>;
    }

    if (activeSection === 'selayang-pandang') {
      return (
        <>
          {selayangPandang ? (
            toParagraphs(selayangPandang).map((paragraph, idx) => (
              <p
                key={`${idx}-${paragraph.slice(0, 18)}`}
                className={idx === 0 ? 'profil-lead' : 'profil-copy'}
              >
                {paragraph}
              </p>
            ))
          ) : (
            <p className="profil-empty">
              Belum ada narasi Selayang Pandang di panel admin.
            </p>
          )}

          {profile && (
            <div className="profil-facts">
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
          <p className="profil-empty">
            Belum ada data Visi &amp; Misi di panel admin.
          </p>
        );
      }
      return (
        <div className="profil-vm">
          <div className="profil-vision">
            <span className="profil-vision__label">Visi</span>
            <p className="profil-vision__text">
              {vision || 'Visi belum diisi di panel admin.'}
            </p>
          </div>
          <div className="profil-mission">
            <span className="profil-vision__label profil-vision__label--soft">
              Misi
            </span>
            {missions.length > 0 ? (
              <ol className="profil-mission__list">
                {missions.map((item, idx) => (
                  <li key={`${idx}-${item.slice(0, 12)}`}>
                    <span className="profil-mission__num">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <p>{item}</p>
                  </li>
                ))}
              </ol>
            ) : (
              <p className="profil-empty">Misi belum diisi di panel admin.</p>
            )}
          </div>
        </div>
      );
    }

    if (activeSection === 'fasilitas') {
      if (!Array.isArray(facilities) || facilities.length === 0) {
        return (
          <p className="profil-empty">
            Belum ada data fasilitas di panel admin.
          </p>
        );
      }
      return (
        <div className="profil-list">
          {facilities.map((item, idx) => (
            <Reveal
              as="article"
              className="profil-list__item"
              key={item.id || idx}
              delay={idx * 70}
            >
              <span className="profil-list__num">
                {String(idx + 1).padStart(2, '0')}
              </span>
              <div>
                <h3>{item.title || item.name}</h3>
                {item.description && <p>{item.description}</p>}
              </div>
            </Reveal>
          ))}
        </div>
      );
    }

    if (activeSection === 'layanan-program') {
      if (!Array.isArray(programs) || programs.length === 0) {
        return (
          <p className="profil-empty">
            Belum ada layanan/program di panel admin.
          </p>
        );
      }
      return (
        <div className="profil-programs">
          {programs.map((item, idx) => (
            <ProgramCard
              key={item.id || item.slug || idx}
              item={item}
              idx={idx}
            />
          ))}
        </div>
      );
    }

    if (!Array.isArray(civitas) || civitas.length === 0) {
      return (
        <p className="profil-empty">
          Belum ada data civitas akademika di panel admin.
        </p>
      );
    }

    return (
      <div className="profil-people">
        {civitas.map((item, idx) => (
          <Reveal
            as="article"
            className="person-card"
            key={item.id || idx}
            delay={(idx % 4) * 60}
          >
            <div className="person-card__avatar">
              {item.photo ? (
                <img
                  src={item.photo}
                  alt={item.name || item.title || 'Pengurus'}
                  loading="lazy"
                />
              ) : (
                <span>{initials(item.name || item.title)}</span>
              )}
            </div>
            <div className="person-card__body">
              <h3>{item.name || item.title}</h3>
              {(item.role || item.position) && (
                <p>{item.role || item.position}</p>
              )}
              {item.period && <small>{item.period}</small>}
            </div>
          </Reveal>
        ))}
      </div>
    );
  }

  return (
    <>
      <PageHero
        eyebrow="Profil Madrasah"
        title="Mengenal lebih dekat"
        accent="MI Muhammadiyah Karanganyar."
        description="Sejarah, visi-misi, fasilitas, layanan program, hingga civitas akademika madrasah."
      />

      <section className="section profil-page">
        <div className="container profil-layout">
          <aside className="profil-aside">
            <nav className="profil-nav" aria-label="Bagian profil madrasah">
              <span className="profil-nav__label">Daftar Bagian</span>
              {SECTIONS.map((item, idx) => {
                const Icon = item.icon;
                const isActive = item.slug === activeSection;
                return (
                  <Link
                    key={item.slug}
                    to={`/profil/${item.slug}`}
                    aria-current={isActive ? 'page' : undefined}
                    className={`profil-nav__item ${isActive ? 'is-active' : ''}`}
                  >
                    <span className="profil-nav__num">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <span className="profil-nav__text">
                      <Icon size={16} aria-hidden="true" />
                      {item.label}
                    </span>
                    <ArrowUpRight
                      size={16}
                      className="profil-nav__arrow"
                      aria-hidden="true"
                    />
                  </Link>
                );
              })}
            </nav>

            <div className="profil-side-card">
              {profile?.accreditation && (
                <div className="profil-side-card__accredit">
                  <span>Akreditasi</span>
                  <strong>{profile.accreditation}</strong>
                </div>
              )}
              {profile?.headmaster && (
                <p>
                  <span>Kepala Madrasah</span>
                  <strong>{profile.headmaster}</strong>
                </p>
              )}
              <Link to="/" className="back-link back-link--dark">
                <ArrowLeft size={15} aria-hidden="true" />
                Kembali ke Beranda
              </Link>
            </div>
          </aside>

          <div className="profil-content">
            <div className="profil-content__head">
              <p className="eyebrow">
                <span className="eyebrow__line" aria-hidden="true" />
                {currentMeta.label}
              </p>
              <h2 className="profil-heading">
                {currentMeta.heading} <em>{currentMeta.accent}</em>
              </h2>
            </div>

            <div className="profil-content__body" key={activeSection}>
              {renderContent()}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
