import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
<<<<<<< HEAD
import {
  fetchNewsList,
  fetchProfileOverview,
} from '../services/api';
import GallerySection from '../components/GallerySection';

const HERO_IMAGE_URL = '/hero-sekolah.png';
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
    if (!pmbmOpen) return;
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

  return (
    <>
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

      <section className="home-section why-section">
        <div className="container">
          <h2 className="why-section__title">
            Kenapa harus MI Muhammadiyah Karanganyar?
          </h2>

          <div className="why-section__grid">
            <p className="why-section__copy">
              Keberadaan MI Muhammadiyah Karanganyar sebagai salah satu amal usaha
              Muhammadiyah di samping Amal Usaha-amal usaha yang lain. MI
              Muhammadiyah Karanganyar bukanlah merupakan produk warisan yang
              sudah matang dan tinggal menikmati, namun merupakan hasil perjuangan
              yang gigih, dan hasil kerja yang dilakukan persyarikatan dengan
              tenaga pendidiknya dilandasi dengan ikhlas, penuh dedikasi,
              tanggung jawab dan selalu menjunjung tinggi cita-cita
              persyarikatan.
            </p>

            <div className="why-section__right">
              <span className="why-section__divider" aria-hidden="true" />
              <p className="why-section__copy">
                Saat ini kehadiran Madrasah Ibtidaiyah Muhammadiyah (MIM)
                Karanganyar telah memberi citra positif terhadap perkembangan
                pendidikan Islam di Kabupaten Karanganyar. Kendati tanpa tambahan
                label Sekolah Unggulan atau sejenisnya, madrasah ini telah mampu
                menampakkan citranya sebagai lembaga pendidikan Islam yang
                mengutamakan kualitas.
              </p>
              <Link
                to="/profil/selayang-pandang"
                className="why-section__link"
              >
                Lebih lengkap tentang MIM Karanganyar
              </Link>
            </div>
          </div>

          {embedUrl && (
            <div className="why-section__video">
              <div className="video-embed-frame">
                <iframe
                  src={embedUrl}
                  title="Video Profil MI Muhammadiyah Karanganyar Tahun 2026"
                  loading="lazy"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  referrerPolicy="strict-origin-when-cross-origin"
                  allowFullScreen
                />
              </div>
            </div>
          )}

          <section className="vm-showcase">
            <h2 className="vm-showcase__eyebrow">VISI &amp; MISI</h2>

            <div className="vm-showcase__divider" aria-hidden="true">
              <span className="vm-showcase__line" />
              <span className="vm-showcase__dot" />
              <span className="vm-showcase__dot" />
              <span className="vm-showcase__dot" />
            </div>

            <p className="vm-showcase__school">MI Muhammadiyah Karanganyar</p>

            <div
              className="vm-showcase__tabs"
              role="tablist"
              aria-label="Visi dan Misi Madrasah"
            >
              <button
                type="button"
                role="tab"
                aria-selected={activeVmTab === 'visi'}
                className={`vm-showcase__tab ${activeVmTab === 'visi' ? 'is-active' : ''}`}
                onClick={() => setActiveVmTab('visi')}
              >
                VISI MADRASAH
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={activeVmTab === 'misi'}
                className={`vm-showcase__tab ${activeVmTab === 'misi' ? 'is-active' : ''}`}
                onClick={() => setActiveVmTab('misi')}
              >
                MISI MADRASAH
              </button>
            </div>

            <div className="vm-showcase__panel" role="tabpanel">
              {loading ? (
                <p className="vm-showcase__empty">Memuat visi &amp; misi...</p>
              ) : activeVmTab === 'visi' ? (
                vision ? (
                  <p className="vm-showcase__text">{vision}</p>
                ) : (
                  <p className="vm-showcase__empty">
                    Visi belum diisi di panel admin.
                  </p>
                )
              ) : missions.length > 0 ? (
                <ol className="vm-showcase__list">
                  {missions.map((item, idx) => (
                    <li key={`${idx}-${item.slice(0, 16)}`}>{item}</li>
                  ))}
                </ol>
              ) : (
                <p className="vm-showcase__empty">
                  Misi belum diisi di panel admin.
                </p>
              )}
            </div>
          </section>
        </div>
      </section>

      <GallerySection
        overview={overview}
        onOpenPmbm={() => setPmbmSlideIndex(0)}
      />

      <section className="home-section">
        <div className="container">
          <div className="home-section__header">
            <h2>Layanan &amp; Program</h2>
            <Link to="/profil/layanan-program">Lihat semua →</Link>
          </div>
          {loading ? (
            <p>Memuat layanan &amp; program...</p>
          ) : programs.length === 0 ? (
            <div className="home-card">
              Belum ada layanan/program yang ditampilkan di panel admin.
            </div>
          ) : (
            <div className="home-grid">
              {programs.slice(0, 3).map((item, idx) => (
                <article key={item.id || item.slug || idx} className="home-card">
                  <h3 style={{ marginTop: 0 }}>{item.title || item.name}</h3>
                  <p style={{ marginBottom: 0 }}>
                    {item.description || item.summary || ''}
                  </p>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      <section className="home-section">
        <div className="container">
          <div className="home-section__header">
            <h2>Berita Terbaru</h2>
            <Link to="/berita">Semua berita →</Link>
          </div>
          {loading ? (
            <p>Memuat berita...</p>
          ) : news.length === 0 ? (
            <div className="home-card">Belum ada berita terbaru.</div>
          ) : (
            <div className="home-grid">
              {news.slice(0, 3).map((item) => (
                <article key={item.slug || item.id} className="home-card">
                  <h3 style={{ marginTop: 0 }}>{item.title}</h3>
                  <p>{item.summary || item.excerpt || ''}</p>
                  {item.slug && <Link to={`/berita/${item.slug}`}>Baca →</Link>}
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      <section className="home-section">
        <div className="container">
          <div className="home-section__header">
            <h2>Agenda Mendatang</h2>
            <Link to="/agenda">Semua agenda →</Link>
          </div>
          {loading ? (
            <p>Memuat agenda...</p>
          ) : agendas.length === 0 ? (
            <div className="home-card">Belum ada agenda mendatang.</div>
          ) : (
            <div className="home-grid">
              {agendas.slice(0, 3).map((item, idx) => (
                <article key={item.id || idx} className="home-card">
                  <h3 style={{ marginTop: 0 }}>{item.title || item.name}</h3>
                  <p style={{ marginBottom: 0 }}>
                    {item.date || item.start_date || ''}{' '}
                    {item.location ? `— ${item.location}` : ''}
                  </p>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      {pmbmOpen && (
        <div
          className="pmbm-modal"
          role="dialog"
          aria-modal="true"
          aria-label="Poster Informasi PMBM"
          onClick={() => setPmbmSlideIndex(null)}
        >
          <div className="pmbm-modal__box" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="pmbm-modal__close"
              aria-label="Tutup poster PMBM"
              onClick={() => setPmbmSlideIndex(null)}
            >
              ×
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
              ‹
            </button>

            <img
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
              ›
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
