import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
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

function dateParts(iso) {
  if (!iso) return { day: '—', month: '' };
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return { day: '—', month: '' };
  return {
    day: String(date.getDate()).padStart(2, '0'),
    month: date.toLocaleDateString('id-ID', { month: 'short', year: 'numeric' }),
  };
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
      fetchAgendaList(),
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
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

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
      <Hero profile={profile} onOpenPmbm={() => setPmbmSlideIndex(0)} />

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

      {/* Layanan & Program */}
      <section className="section programs">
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
