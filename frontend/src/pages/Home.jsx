import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  MapPin,
  X,
} from 'lucide-react';
import Hero from '../components/Hero';
import WhySection from '../components/WhySection';
import NewsCard from '../components/NewsCard';
import {
  EKTRA_GALLERY,
  PRESTASI_HIGHLIGHTS,
} from '../data/siteData';
import {
  fetchAgendaList,
  fetchNewsList,
  fetchProfileOverview,
} from '../services/api';
import { truncate } from '../utils/format';

const PMBM_SLIDES = [
  {
    src: '/PMBM-1.jpeg',
    alt: 'Brosur dan alur pendaftaran PMBM MI Muhammadiyah Karanganyar',
    label: 'Slide 1',
  },
  {
    src: '/PMBM-2.jpeg',
    alt: 'Program unggulan, biaya, dan ekstrakurikuler MI Muhammadiyah Karanganyar',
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
    // Biarkan jika input sudah berupa ID video langsung.
  }

  if (!videoId) return '';

  const params = new URLSearchParams({ rel: '0', modestbranding: '1' });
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
  if (!iso) return { day: '—', month: '', year: '' };
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return { day: '—', month: '', year: '' };
  return {
    day: String(date.getDate()).padStart(2, '0'),
    month: date.toLocaleDateString('id-ID', { month: 'short' }),
    year: String(date.getFullYear()),
  };
}

export default function Home() {
  const [overview, setOverview] = useState(null);
  const [news, setNews] = useState([]);
  const [agendas, setAgendas] = useState([]);
  const [loading, setLoading] = useState(true);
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

  const profile = overview?.profile || null;
  const programs = overview?.programs || overview?.services || [];
  const embedUrl = getYouTubeEmbedUrl(
    overview?.youtube_url || overview?.video_url || YOUTUBE_VIDEO_URL
  );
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

    function onKeyDown(event) {
      if (event.key === 'Escape') {
        setPmbmSlideIndex(null);
      } else if (event.key === 'ArrowLeft') {
        setPmbmSlideIndex((prev) =>
          prev === null ? 0 : (prev - 1 + pmbmSlides.length) % pmbmSlides.length
        );
      } else if (event.key === 'ArrowRight') {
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
      <Hero profile={profile} onOpenPmbm={() => setPmbmSlideIndex(0)} />

      <WhySection embedUrl={embedUrl} profile={profile} />

      {/* Visi & Misi */}
      <section className="section vision" id="visi-misi">
        <div className="container vision__layout">
          <div className="vision__intro">
            <p className="kicker kicker--light">Arah Madrasah</p>
            <h2 className="section-title section-title--light">Visi &amp; Misi</h2>
            <p className="vision__school">MI Muhammadiyah Karanganyar</p>
          </div>

          <div className="vision__content">
            <div className="vision__block">
              <h3>Visi</h3>
              {loading ? (
                <p className="vision__statement">Memuat visi madrasah...</p>
              ) : vision ? (
                <p className="vision__statement">{vision}</p>
              ) : (
                <p className="vision__statement">Visi belum diisi di panel admin.</p>
              )}
            </div>

            <div className="vision__block">
              <h3>Misi</h3>
              {loading ? (
                <p className="vision__empty">Memuat misi madrasah...</p>
              ) : missions.length > 0 ? (
                <ol className="mission-list">
                  {missions.map((item, index) => (
                    <li key={`${index}-${item.slice(0, 18)}`}>
                      <span>{String(index + 1).padStart(2, '0')}</span>
                      <p>{item}</p>
                    </li>
                  ))}
                </ol>
              ) : (
                <p className="vision__empty">Misi belum diisi di panel admin.</p>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Layanan & Program */}
      <section className="section programs" id="program">
        <div className="container">
          <div className="section-head">
            <div>
              <p className="kicker">Program Pendidikan</p>
              <h2 className="section-title">Layanan &amp; Program</h2>
            </div>
            <Link to="/profil/layanan-program" className="text-link">
              Lihat semua program
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>

          {loading ? (
            <div className="program-list" aria-hidden="true">
              {[0, 1, 2, 3].map((item) => (
                <div key={item} className="program-item program-item--skeleton">
                  <span className="skeleton skeleton--line skeleton--short" />
                  <div className="program-item__body">
                    <span className="skeleton skeleton--line skeleton--medium" />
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
              {programs.slice(0, 4).map((item, index) => (
                <article className="program-item" key={item.id || item.slug || index}>
                  <span className="program-item__num">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <div className="program-item__body">
                    <h3>{item.title || item.name}</h3>
                    <p>{truncate(item.description || item.summary || '', 190)}</p>
                  </div>
                  <Link
                    to="/profil/layanan-program"
                    className="program-item__link"
                    aria-label={`Lihat program ${item.title || item.name}`}
                  >
                    <ArrowUpRight size={20} aria-hidden="true" />
                  </Link>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Prestasi Siswa */}
      <section className="section prestasi" id="prestasi">
        <div className="container">
          <div className="section-head">
            <div>
              <p className="kicker">Capaian Siswa</p>
              <h2 className="section-title">Prestasi &amp; Juara</h2>
            </div>
            <p className="section-lead">
              Medali emas, perak, perunggu, dan juara 1 yang diraih siswa pada
              Tahun Pelajaran 2024/2025.
            </p>
          </div>

          <div className="prestasi-marquee" aria-hidden="true">
            {[0, 1].map((dup) => (
              <div className="prestasi-track" key={dup}>
                {PRESTASI_HIGHLIGHTS.slice(0, 24).map((item, index) => (
                  <article className="prestasi-card" key={`${dup}-${index}`}>
                    <span className="prestasi-card__medal">
                      {item.prestasi.startsWith('Medali Emas')
                        ? '🥇'
                        : item.prestasi.startsWith('Medali Perak')
                          ? '🥈'
                          : item.prestasi.startsWith('Medali Perunggu')
                            ? '🥉'
                            : '🏆'}
                    </span>
                    <h3>{item.prestasi}</h3>
                    <p>
                      {item.nama} · Kelas {item.kelas}
                    </p>
                  </article>
                ))}
              </div>
            ))}
          </div>

          <p className="prestasi-note">
            dan <strong>{PRESTASI_HIGHLIGHTS.length - 24}+ prestasi</strong> lainnya
            pada Tahun Pelajaran 2024/2025.
          </p>
        </div>
      </section>

      {/* Ekstrakurikuler */}
      <section className="section ekstra" id="ekstrakurikuler">
        <div className="container">
          <div className="section-head">
            <div>
              <p className="kicker">Pengembangan Diri</p>
            </div>
            <Link to="/ekstrakurikuler" className="text-link">
              Selengkapnya
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>

          <div className="ekstra-hero">
            <h2 className="ekstra-hero__title">
              Ekstra&shy;kurikuler
            </h2>
            <p className="ekstra-hero__lead">
              32 cabang kegiatan untuk menumbuhkan bakat, minat, dan
              karakter siswa di luar kelas.
            </p>
          </div>

          <div className="ekstra-mosaic">
            {EKTRA_GALLERY.map((item) => (
              <article
                className={`ekstra-mosaic__card ekstra-mosaic__card--${item.slug}`}
                key={item.slug}
              >
                <img
                  src={item.image}
                  alt={item.alt}
                  loading="lazy"
                  width="1024"
                  height="640"
                />
                <div className="ekstra-mosaic__overlay">
                  <span className="ekstra-mosaic__badge">{item.bidang}</span>
                  <h3>{item.nama}</h3>
                  <span className="ekstra-mosaic__kelas">
                    Kelas {item.kelas}
                  </span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Berita Terbaru */}
      <section className="section news-home" id="berita">
        <div className="container">
          <div className="section-head">
            <div>
              <p className="kicker">Berita &amp; Kegiatan</p>
              <h2 className="section-title">Kabar terbaru</h2>
            </div>
            <Link to="/berita" className="text-link">
              Semua berita
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>

          {loading ? (
            <div className="news-skeleton" aria-hidden="true">
              {[0, 1, 2].map((item) => (
                <div className="skeleton-card" key={item}>
                  <div className="skeleton skeleton--media" />
                  <div className="skeleton skeleton--line skeleton--short" />
                  <div className="skeleton skeleton--line" />
                  <div className="skeleton skeleton--line skeleton--medium" />
                </div>
              ))}
            </div>
          ) : news.length === 0 ? (
            <div className="empty-state">Belum ada berita terbaru.</div>
          ) : (
            <div className="news-feature">
              <div className="news-feature__main">
                <NewsCard item={news[0]} variant="featured" />
              </div>
              <div className="news-feature__side">
                {news.slice(1, 3).map((item) => (
                  <NewsCard key={item.slug || item.id} item={item} variant="compact" />
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Agenda Mendatang */}
      <section className="section agenda-home" id="agenda">
        <div className="container agenda-home__layout">
          <div className="agenda-home__intro">
            <p className="kicker">Jadwal Kegiatan</p>
            <h2 className="section-title">Agenda mendatang</h2>
            <p className="section-lead">
              Rangkaian kegiatan, penilaian, dan momen penting warga madrasah.
            </p>
            <Link to="/agenda" className="text-link">
              Semua agenda
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>

          <div className="agenda-list">
            {loading ? (
              [0, 1].map((item) => (
                <div className="agenda-row" key={item} aria-hidden="true">
                  <div className="skeleton skeleton--date" />
                  <div>
                    <div className="skeleton skeleton--line skeleton--medium" />
                    <div className="skeleton skeleton--line" />
                  </div>
                </div>
              ))
            ) : agendas.length === 0 ? (
              <div className="empty-state">Belum ada agenda mendatang.</div>
            ) : (
              agendas.slice(0, 3).map((item, index) => {
                const parts = dateParts(item.start_time);
                return (
                  <article className="agenda-row" key={item.id || index}>
                    <div className="agenda-row__date">
                      <span className="agenda-row__day">{parts.day}</span>
                      <span className="agenda-row__month">
                        {parts.month} {parts.year}
                      </span>
                    </div>
                    <div className="agenda-row__body">
                      <h3>{item.title || item.name}</h3>
                      {item.location && (
                        <p className="agenda-row__meta">
                          <MapPin size={14} aria-hidden="true" />
                          {item.location}
                        </p>
                      )}
                      {item.description && (
                        <p>{truncate(item.description, 140)}</p>
                      )}
                    </div>
                  </article>
                );
              })
            )}
          </div>
        </div>
      </section>

      {/* CTA PMBM */}
      <section className="section cta">
        <div className="container cta__inner">
          <div className="cta__copy">
            <p className="kicker">PMBM 2028/2029</p>
            <h2>Informasi Penerimaan Murid Baru</h2>
            <p>
              Alur pendaftaran, rincian biaya, program unggulan, dan daftar
              ekstrakurikuler tersedia dalam poster resmi PMBM madrasah.
            </p>
          </div>
          <div className="cta__actions">
            <button
              type="button"
              className="btn btn--primary"
              onClick={() => setPmbmSlideIndex(0)}
            >
              Lihat poster PMBM
              <ArrowUpRight size={16} aria-hidden="true" />
            </button>
            <Link to="/kontak" className="btn btn--outline">
              Hubungi kami
            </Link>
          </div>
        </div>
      </section>

      {/* Lokasi Madrasah */}
      <section className="section lokasi" id="lokasi">
        <div className="container">
          <div className="section-head">
            <div>
              <p className="kicker">Kunjungi Kami</p>
              <h2 className="section-title">Lokasi madrasah</h2>
            </div>
            <a
              href="https://maps.google.com/?q=Jl.+Citarum+I+No.+9,+Manggeh,+Tegalgede,+Karanganyar,+Jawa+Tengah+57714"
              target="_blank"
              rel="noreferrer"
              className="text-link"
            >
              Buka di Google Maps
              <MapPin size={16} aria-hidden="true" />
            </a>
          </div>

          <div className="lokasi__grid">
            <div className="lokasi__info">
              <h3>MI Muhammadiyah Karanganyar</h3>
              <p>
                Jl. Citarum I No. 9, Manggeh, Tegalgede, Kec. Karanganyar,
                Kabupaten Karanganyar, Jawa Tengah 57714
              </p>
              <dl>
                <div>
                  <dt>Telepon</dt>
                  <dd>
                    <a href="tel:0271494485">0271-494485</a>
                  </dd>
                </div>
                <div>
                  <dt>Email</dt>
                  <dd>
                    <a href="mailto:mimuhkra1@gmail.com">mimuhkra1@gmail.com</a>
                  </dd>
                </div>
              </dl>
              <Link to="/kontak" className="btn btn--outline btn--small">
                Halaman kontak
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </div>

            <div className="lokasi__map">
              <iframe
                src="https://www.google.com/maps?q=Jl.+Citarum+I+No.+9,+Manggeh,+Tegalgede,+Karanganyar,+Jawa+Tengah+57714&output=embed"
                title="Peta lokasi MI Muhammadiyah Karanganyar"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>
          </div>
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
          <div className="pmbm-modal__box" onClick={(event) => event.stopPropagation()}>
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
              <ChevronLeft size={22} aria-hidden="true" />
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
              <ChevronRight size={22} aria-hidden="true" />
            </button>

            <div className="pmbm-modal__dots" role="tablist" aria-label="Pilih slide PMBM">
              {pmbmSlides.map((slide, index) => (
                <button
                  key={slide.label}
                  type="button"
                  role="tab"
                  aria-selected={pmbmSlideIndex === index}
                  aria-label={slide.label}
                  className={`pmbm-modal__dot ${
                    pmbmSlideIndex === index ? 'is-active' : ''
                  }`}
                  onClick={() => setPmbmSlideIndex(index)}
                />
              ))}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
