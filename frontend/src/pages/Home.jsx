import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
<<<<<<< HEAD
import {
<<<<<<< HEAD
  fetchNewsList,
  fetchProfileOverview,
} from '../services/api';
import GallerySection from '../components/GallerySection';
=======
  ArrowRight,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  MapPin,
  Sparkles,
  X,
} from 'lucide-react';
import Hero from '../components/Hero';
import WhySection from '../components/WhySection';
import NewsCard from '../components/NewsCard';
import { Magnetic, Reveal } from '../components/Motion';
import {
  fetchAgendaList,
  fetchNewsList,
  fetchProfileOverview,
} from '../services/api';
import { truncate } from '../utils/format';
>>>>>>> 157941a (feat(frontend): redesign semua halaman dengan tema 'Madrasah in Motion')

const PMBM_SLIDES = [
  {
    src: '/PMBM-1.jpeg',
    alt: 'Brosur & Alur Pendaftaran PMBM MI Muhammadiyah Karanganyar',
    label: 'Slide 1',
  },
  {
    src: '/PMBM-2.jpeg',
    alt: 'Program Unggulan, Biaya & 32 Ekstrakurikuler MI Muhammadiyah Karanganyar',
    label: 'Slide 2',
  },
];
const YOUTUBE_VIDEO_URL = 'https://youtu.be/5tot1qsZoNE?si=qDR7HX17BFnYMS6p';

function getYouTubeEmbedUrl(input, { autoplay = false, mute = false, loop = false } = {}) {
  if (!input) return '';

  let videoId = input.trim();
  try {
    const url = new URL(videoId);
    if (url.hostname.includes('youtu.be')) {
      videoId = url.pathname.replace('/', '');
    } else if (url.searchParams.get('v')) {
      videoId = url.searchParams.get('v');
    } else if (url.pathname.includes('/embed/')) {
      videoId = url.pathname.split('/embed/')[1]?.split('/')[0] || '';
    }
  } catch {
    // Biarkan jika input sudah berupa ID video langsung
  }

  if (!videoId) return '';

  const params = new URLSearchParams({
    rel: '0',
    modestbranding: '1',
  });

  if (autoplay) params.set('autoplay', '1');
  if (mute) params.set('mute', '1');
  if (loop) {
    params.set('loop', '1');
    params.set('playlist', videoId);
  }

  return `https://www.youtube-nocookie.com/embed/${videoId}?${params.toString()}`;
}

function parseMissionItems(rawMission) {
  if (Array.isArray(rawMission)) {
    return rawMission.map((item) => String(item).trim()).filter(Boolean);
  }
  if (typeof rawMission !== 'string' || !rawMission.trim()) {
    return [];
  }

  return rawMission
    .split(/\r?\n|•|;/)
    .map((line) => line.replace(/^\s*(\d+[.)]|[-*])\s*/, '').trim())
    .filter(Boolean);
}

function extractVisionMission(overview) {
  const source =
    overview?.profile && typeof overview.profile === 'object'
      ? overview.profile
      : overview?.data && typeof overview.data === 'object'
        ? overview.data
        : overview;

  const vision =
    source?.vision ||
    source?.visi ||
    source?.vision_text ||
    source?.visi_text ||
    '';

  const missions = parseMissionItems(
    source?.missions ??
      source?.mission ??
      source?.misi ??
      source?.mission_text ??
      source?.misi_text
  );

  return {
    vision: typeof vision === 'string' ? vision.trim() : '',
    missions,
  };
}

<<<<<<< HEAD
async function fetchAgendaFallback() {
  const baseUrl = (import.meta.env.VITE_API_BASE_URL || '').replace(/\/$/, '');
  const endpoint = baseUrl ? `${baseUrl}/api/agendas/` : '/api/agendas/';
  const res = await fetch(endpoint);
  if (!res.ok) {
    throw new Error('Gagal memuat agenda');
  }
  const data = await res.json();
  if (Array.isArray(data)) return data;
  return data?.items || data?.results || [];
=======
function dateParts(iso) {
  if (!iso) return { day: '—', month: '' };
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return { day: '—', month: '' };
  return {
    day: String(date.getDate()).padStart(2, '0'),
    month: date.toLocaleDateString('id-ID', { month: 'short', year: 'numeric' }),
  };
>>>>>>> 157941a (feat(frontend): redesign semua halaman dengan tema 'Madrasah in Motion')
}

export default function Home() {
  const [overview, setOverview] = useState(null);
  const [news, setNews] = useState([]);
  const [agendas, setAgendas] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeVmTab, setActiveVmTab] = useState('visi');
  const [pmbmSlideIndex, setPmbmSlideIndex] = useState(null);

  const pmbmOpen = pmbmSlideIndex !== null;

  useEffect(() => {
    let active = true;

    Promise.allSettled([
      fetchProfileOverview(),
      fetchNewsList({ page: 1, pageSize: 3 }),
      fetchAgendaFallback(),
    ])
      .then(([overviewRes, newsRes, agendaRes]) => {
        if (!active) return;

        if (overviewRes.status === 'fulfilled') {
          setOverview(overviewRes.value);
        }

        if (newsRes.status === 'fulfilled') {
          const newsData = newsRes.value;
          setNews(
            newsData?.items ||
              newsData?.results ||
              (Array.isArray(newsData) ? newsData : [])
          );
        }

        if (agendaRes.status === 'fulfilled') {
          setAgendas(agendaRes.value || []);
=======
import Hero from '../components/Hero';
import ProgramCard from '../components/ProgramCard';
import NewsCard from '../components/NewsCard';
import { getBerita, getLayanan, getProfil } from '../services/api';
import { formatNumber, toNewsCard, truncate } from '../utils/format';

const WARNA_PROGRAM = ['var(--color-sky-tint)', 'var(--color-pastel-yellow)', 'var(--color-cream)'];

export default function Home() {
  const [profil, setProfil] = useState(null);
  const [program, setProgram] = useState([]);
  const [news, setNews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;
    Promise.all([getProfil(), getLayanan(), getBerita()])
      .then(([profilData, layananData, beritaData]) => {
        if (!active) return;
        setProfil(profilData);
        setProgram(layananData.results.slice(0, 3));
        setNews(beritaData.results.slice(0, 3).map(toNewsCard));
      })
      .catch(() => {
        if (active) {
          setError('Gagal memuat data. Pastikan backend berjalan di http://localhost:8000.');
>>>>>>> c04187c (feat: sambungkan frontend ke backend & lengkapi panduan website)
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });
<<<<<<< HEAD

=======
>>>>>>> c04187c (feat: sambungkan frontend ke backend & lengkapi panduan website)
    return () => {
      active = false;
    };
  }, []);

<<<<<<< HEAD
  const programs = overview?.programs || overview?.services || [];
  const videoUrlFromApi =
    overview?.youtube_url || overview?.video_url || YOUTUBE_VIDEO_URL;
  const embedUrl = getYouTubeEmbedUrl(videoUrlFromApi);
  const { vision, missions } = extractVisionMission(overview);

  const pmbmSlides = [
    {
      ...PMBM_SLIDES[0],
      src:
        overview?.pmbm_poster_url ||
        overview?.pmb_image_url ||
        overview?.poster_url ||
        PMBM_SLIDES[0].src,
    },
    {
      ...PMBM_SLIDES[1],
      src:
        overview?.pmbm_poster_2_url ||
        overview?.pmb_slide_2_url ||
        PMBM_SLIDES[1].src,
    },
  ];

  useEffect(() => {
    if (!pmbmOpen) return undefined;
    function onKeyDown(e) {
      if (e.key === 'Escape') {
        setPmbmSlideIndex(null);
      } else if (e.key === 'ArrowLeft') {
        setPmbmSlideIndex((prev) =>
          prev === null ? 0 : (prev - 1 + pmbmSlides.length) % pmbmSlides.length
        );
      } else if (e.key === 'ArrowRight') {
        setPmbmSlideIndex((prev) =>
          prev === null ? 0 : (prev + 1) % pmbmSlides.length
        );
      }
    }
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [pmbmOpen, pmbmSlides.length]);

  const profile = overview?.profile || null;

  return (
    <>
<<<<<<< HEAD
      <section
        className="hero-banner"
        style={{
          backgroundImage: `linear-gradient(180deg, rgba(11, 37, 86, 0.52), rgba(11, 37, 86, 0.68)), url('${HERO_IMAGE_URL}')`,
        }}
      >
        <div className="container">
          <h1>MADRASAH IBTIDAIYAH MUHAMMADIYAH KARANGANYAR</h1>
          <p className="hero-subtitle">
            Madrasahnya Para Juara, Cerdas, Kreatif dan Sholih
          </p>
          <div className="hero-actions">
            <Link to="/profil/selayang-pandang" className="hero-btn hero-btn--primary">
              Profil Madrasah
            </Link>
            <button
              type="button"
              className="hero-btn hero-btn--ghost"
              onClick={() => setPmbmSlideIndex(0)}
            >
              Informasi PMBM
            </button>
=======
  const schoolStats = profil
    ? [
        { id: 1, label: 'Siswa Aktif', value: formatNumber(profil.student_count) },
        { id: 2, label: 'Guru & Staf', value: formatNumber(profil.teacher_count) },
        { id: 3, label: 'Akreditasi', value: `Terakreditasi ${profil.accreditation}` },
        { id: 4, label: 'Tahun Berdiri', value: profil.founded_date?.slice(0, 4) ?? '-' },
      ]
    : [];

  return (
    <>
      <Hero />

      {error && (
        <div className="container" style={{ paddingTop: '24px' }}>
          <p style={{ color: '#B3261E', fontWeight: 600 }}>{error}</p>
        </div>
      )}

      {/* Statistik Singkat */}
      <section style={{ padding: '40px 0' }}>
        <div
          className="container"
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
            gap: '20px',
          }}
        >
          {(loading ? Array.from({ length: 4 }) : schoolStats).map((stat, index) => (
            <div
              key={stat?.id ?? index}
              style={{
                backgroundColor: 'var(--color-white)',
                border: '2px solid var(--color-sky-tint)',
                borderRadius: 'var(--radius-md)',
                padding: '24px',
                textAlign: 'center',
              }}
            >
              <div style={{ fontSize: '2rem', fontWeight: 800, color: 'var(--color-text-blue)' }}>
                {loading ? '…' : stat.value}
              </div>
              <div style={{ fontSize: '0.92rem', color: 'var(--color-text-muted)', fontWeight: 500 }}>
                {loading ? 'Memuat' : stat.label}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Program Unggulan */}
      <section style={{ padding: '48px 0' }}>
        <div className="container">
          <div style={{ textAlign: 'center', maxWidth: '600px', margin: '0 auto 36px' }}>
            <h2 style={{ fontSize: '1.9rem', marginBottom: '10px' }}>Program Unggulan Madrasah</h2>
            <p style={{ color: 'var(--color-text-muted)' }}>
              Kurikulum terpadu yang menyeimbangkan pendidikan agama, karakter, dan akademik umum.
            </p>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
              gap: '24px',
            }}
          >
            {(loading ? Array.from({ length: 3 }) : program).map((item, index) => (
              <ProgramCard
                key={item?.id ?? index}
                title={loading ? 'Memuat…' : item.title}
                description={loading ? '' : truncate(item.description, 170)}
                bgColor={WARNA_PROGRAM[index % WARNA_PROGRAM.length]}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Berita Terbaru */}
      <section style={{ padding: '48px 0' }}>
        <div className="container">
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: '16px',
              marginBottom: '32px',
            }}
          >
            <div>
              <h2 style={{ fontSize: '1.9rem', marginBottom: '6px' }}>Kabar & Kegiatan Terbaru</h2>
              <p style={{ color: 'var(--color-text-muted)' }}>
                Informasi prestasi, kegiatan siswa, dan pengumuman resmi madrasah.
              </p>
            </div>
            <Link to="/berita" className="btn btn-secondary">
              Lihat Semua Berita
            </Link>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
              gap: '24px',
            }}
          >
            {(loading ? Array.from({ length: 3 }) : news).map((item, index) =>
              loading ? (
                <div
                  key={index}
                  style={{
                    height: '320px',
                    backgroundColor: 'var(--color-white)',
                    border: '1px solid var(--color-sky-tint)',
                    borderRadius: 'var(--radius-md)',
                  }}
                />
              ) : (
                <NewsCard key={item.id} news={item} />
              ),
            )}
>>>>>>> c04187c (feat: sambungkan frontend ke backend & lengkapi panduan website)
          </div>
        </div>
      </section>
=======
      <Hero profile={profile} onOpenPmbm={() => setPmbmSlideIndex(0)} />
>>>>>>> 157941a (feat(frontend): redesign semua halaman dengan tema 'Madrasah in Motion')

      <WhySection embedUrl={embedUrl} />

      {/* Visi & Misi */}
      <section className="section vm" id="visi-misi">
        <div className="vm__noise" aria-hidden="true" />
        <div className="vm__orb" aria-hidden="true" />
        <div className="container vm__inner">
          <div className="vm__aside">
            <Reveal className="eyebrow eyebrow--light" variant="fade">
              <span className="eyebrow__line" aria-hidden="true" />
              Arah &amp; Komitmen
            </Reveal>
            <Reveal as="h2" className="vm__title" delay={80}>
              Visi &amp; <em>Misi</em>
            </Reveal>
            <Reveal as="p" className="vm__school" delay={140}>
              MI Muhammadiyah Karanganyar
            </Reveal>
            <Reveal className="vm__quote-mark" delay={200} variant="fade" aria-hidden="true">
              “
            </Reveal>
          </div>

          <div className="vm__panel">
            <div className="vm__tabs" role="tablist" aria-label="Visi dan Misi Madrasah">
              <span
                className="vm__tab-indicator"
                aria-hidden="true"
                style={{ left: activeVmTab === 'visi' ? '5px' : '50%' }}
              />
              <button
                type="button"
                role="tab"
                aria-selected={activeVmTab === 'visi'}
                className={`vm__tab ${activeVmTab === 'visi' ? 'is-active' : ''}`}
                onClick={() => setActiveVmTab('visi')}
              >
                VISI MADRASAH
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={activeVmTab === 'misi'}
                className={`vm__tab ${activeVmTab === 'misi' ? 'is-active' : ''}`}
                onClick={() => setActiveVmTab('misi')}
              >
                MISI MADRASAH
              </button>
            </div>

            <div className="vm__content" role="tabpanel" key={activeVmTab}>
              {loading ? (
                <p className="vm__empty">Memuat visi &amp; misi...</p>
              ) : activeVmTab === 'visi' ? (
                vision ? (
                  <p className="vm__text">{vision}</p>
                ) : (
                  <p className="vm__empty">Visi belum diisi di panel admin.</p>
                )
              ) : missions.length > 0 ? (
                <ol className="vm__list">
                  {missions.map((item, idx) => (
                    <li key={`${idx}-${item.slice(0, 16)}`}>
                      <span className="vm__list-num">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ol>
              ) : (
                <p className="vm__empty">Misi belum diisi di panel admin.</p>
              )}
            </div>
          </div>
        </div>
      </section>

<<<<<<< HEAD
      <GallerySection
        overview={overview}
        onOpenPmbm={() => setPmbmSlideIndex(0)}
      />

      <section className="home-section">
=======
      {/* Layanan & Program */}
      <section className="section programs">
>>>>>>> 157941a (feat(frontend): redesign semua halaman dengan tema 'Madrasah in Motion')
        <div className="container">
          <div className="section-head">
            <div>
              <Reveal className="eyebrow" variant="fade">
                <span className="eyebrow__line" aria-hidden="true" />
                Layanan &amp; Program
              </Reveal>
              <Reveal as="h2" className="section-title" delay={60}>
                Ruang tumbuh yang <em>beragam.</em>
              </Reveal>
            </div>
            <Reveal delay={120} variant="fade">
              <Link to="/profil/layanan-program" className="text-link">
                Lihat semua
                <ArrowRight size={17} aria-hidden="true" />
              </Link>
            </Reveal>
          </div>

          {loading ? (
            <div className="program-list">
              {[0, 1, 2].map((item) => (
                <div key={item} className="program-row program-row--skeleton">
                  <span className="skeleton skeleton--num" />
                  <div className="program-row__body">
                    <span className="skeleton skeleton--title" />
                    <span className="skeleton skeleton--line" />
                  </div>
                </div>
              ))}
            </div>
          ) : programs.length === 0 ? (
            <div className="empty-state">
              Belum ada layanan/program yang ditampilkan di panel admin.
            </div>
          ) : (
            <div className="program-list">
              {programs.slice(0, 4).map((item, idx) => (
                <Reveal
                  as="article"
                  key={item.id || item.slug || idx}
                  className="program-row"
                  delay={idx * 70}
                >
                  <span className="program-row__num">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <div className="program-row__body">
                    <h3>{item.title || item.name}</h3>
                    <p>{truncate(item.description || item.summary || '', 190)}</p>
                  </div>
                  <Link
                    to="/profil/layanan-program"
                    className="program-row__arrow"
                    aria-label={`Lihat program ${item.title || item.name}`}
                  >
                    <ArrowUpRight size={22} aria-hidden="true" />
                  </Link>
                </Reveal>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Berita Terbaru */}
      <section className="section news-home">
        <div className="container">
          <div className="section-head">
            <div>
              <Reveal className="eyebrow" variant="fade">
                <span className="eyebrow__line" aria-hidden="true" />
                Kabar Madrasah
              </Reveal>
              <Reveal as="h2" className="section-title" delay={60}>
                Berita <em>terbaru.</em>
              </Reveal>
            </div>
            <Reveal delay={120} variant="fade">
              <Link to="/berita" className="text-link">
                Semua berita
                <ArrowRight size={17} aria-hidden="true" />
              </Link>
            </Reveal>
          </div>

          {loading ? (
            <div className="news-skeleton">
              <div className="skeleton skeleton--block" />
              <div className="news-skeleton__side">
                <div className="skeleton skeleton--block" />
                <div className="skeleton skeleton--block" />
              </div>
            </div>
          ) : news.length === 0 ? (
            <div className="empty-state">Belum ada berita terbaru.</div>
          ) : (
            <div className="news-feature">
              <Reveal className="news-feature__main">
                <NewsCard item={news[0]} variant="featured" />
              </Reveal>
              <div className="news-feature__side">
                {news.slice(1, 3).map((item, idx) => (
                  <Reveal key={item.slug || item.id} delay={100 + idx * 90}>
                    <NewsCard item={item} variant="compact" />
                  </Reveal>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Agenda Mendatang */}
      <section className="section agenda-home">
        <div className="container">
          <div className="section-head">
            <div>
              <Reveal className="eyebrow" variant="fade">
                <span className="eyebrow__line" aria-hidden="true" />
                Jadwal Kegiatan
              </Reveal>
              <Reveal as="h2" className="section-title" delay={60}>
                Agenda <em>mendatang.</em>
              </Reveal>
            </div>
            <Reveal delay={120} variant="fade">
              <Link to="/agenda" className="text-link text-link--dark">
                Semua agenda
                <ArrowRight size={17} aria-hidden="true" />
              </Link>
            </Reveal>
          </div>

          {loading ? (
            <div className="agenda-strip">
              {[0, 1].map((item) => (
                <div key={item} className="agenda-card agenda-card--skeleton">
                  <span className="skeleton skeleton--date" />
                  <div className="agenda-card__body">
                    <span className="skeleton skeleton--title" />
                    <span className="skeleton skeleton--line" />
                  </div>
                </div>
              ))}
            </div>
          ) : agendas.length === 0 ? (
            <div className="empty-state empty-state--light">
              Belum ada agenda mendatang.
            </div>
          ) : (
            <div className="agenda-strip">
              {agendas.slice(0, 3).map((item, idx) => {
                const parts = dateParts(item.start_time);
                return (
                  <Reveal
                    as="article"
                    key={item.id || idx}
                    className="agenda-card"
                    delay={idx * 80}
                  >
                    <div className="agenda-card__date">
                      <span className="agenda-card__day">{parts.day}</span>
                      <span className="agenda-card__month">{parts.month}</span>
                    </div>
                    <div className="agenda-card__body">
                      <h3>{item.title || item.name}</h3>
                      {item.location && (
                        <p className="agenda-card__loc">
                          <MapPin size={14} aria-hidden="true" />
                          {item.location}
                        </p>
                      )}
                      {item.description && (
                        <p className="agenda-card__desc">
                          {truncate(item.description, 120)}
                        </p>
                      )}
                    </div>
                    <span className="agenda-card__index">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                  </Reveal>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* CTA PMBM */}
      <section className="cta-band">
        <div className="cta-band__glow" aria-hidden="true" />
        <div className="container cta-band__inner">
          <Reveal className="cta-band__copy">
            <p className="eyebrow eyebrow--light">
              <span className="eyebrow__line" aria-hidden="true" />
              Penerimaan Murid Baru
            </p>
            <h2>
              Siap menjadi bagian dari <em>keluarga besar</em> kami?
            </h2>
          </Reveal>
          <Reveal className="cta-band__actions" delay={120}>
            <Magnetic>
              <button
                type="button"
                className="btn btn--cream"
                onClick={() => setPmbmSlideIndex(0)}
              >
                Lihat Info PMBM
                <Sparkles size={17} aria-hidden="true" />
              </button>
            </Magnetic>
            <Magnetic strength={8}>
              <Link to="/kontak" className="btn btn--ghost">
                Hubungi Kami
                <ArrowUpRight size={17} aria-hidden="true" />
              </Link>
            </Magnetic>
          </Reveal>
        </div>
      </section>

      {/* Modal Poster PMBM */}
      {pmbmOpen && (
        <div
          className="pmbm-modal"
          role="dialog"
          aria-modal="true"
          aria-label="Poster Informasi PMBM"
          onClick={() => setPmbmSlideIndex(null)}
        >
          <div className="pmbm-modal__box" onClick={(e) => e.stopPropagation()}>
            <div className="pmbm-modal__bar">
              <span className="pmbm-modal__label">Informasi PMBM</span>
              <span className="pmbm-modal__counter">
                {String(pmbmSlideIndex + 1).padStart(2, '0')} /{' '}
                {String(pmbmSlides.length).padStart(2, '0')}
              </span>
            </div>

            <button
              type="button"
              className="pmbm-modal__close"
              aria-label="Tutup poster PMBM"
              onClick={() => setPmbmSlideIndex(null)}
            >
              <X size={20} aria-hidden="true" />
            </button>

            <button
              type="button"
              className="pmbm-modal__nav pmbm-modal__nav--prev"
              aria-label="Slide PMBM sebelumnya"
              onClick={() =>
                setPmbmSlideIndex(
                  (prev) => (prev - 1 + pmbmSlides.length) % pmbmSlides.length
                )
              }
            >
              <ChevronLeft size={24} aria-hidden="true" />
            </button>

            <img
              key={pmbmSlides[pmbmSlideIndex].src}
              src={pmbmSlides[pmbmSlideIndex].src}
              alt={pmbmSlides[pmbmSlideIndex].alt}
              className="pmbm-modal__img"
            />

            <button
              type="button"
              className="pmbm-modal__nav pmbm-modal__nav--next"
              aria-label="Slide PMBM berikutnya"
              onClick={() =>
                setPmbmSlideIndex((prev) => (prev + 1) % pmbmSlides.length)
              }
            >
              <ChevronRight size={24} aria-hidden="true" />
            </button>

            <div className="pmbm-modal__dots" role="tablist" aria-label="Pilih slide PMBM">
              {pmbmSlides.map((slide, idx) => (
                <button
                  key={slide.label}
                  type="button"
                  role="tab"
                  aria-selected={pmbmSlideIndex === idx}
                  aria-label={slide.label}
                  className={`pmbm-modal__dot ${pmbmSlideIndex === idx ? 'is-active' : ''}`}
                  onClick={() => setPmbmSlideIndex(idx)}
                />
              ))}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
