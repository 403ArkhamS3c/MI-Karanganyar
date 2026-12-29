import { useEffect, useState } from 'react';
import ReactMarkdown from 'react-markdown';
import { Link, useParams, useSearchParams } from 'react-router-dom';
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Clock,
  ExternalLink,
  MapPin,
  Play,
  Search,
  Send,
  X,
} from 'lucide-react';
import PageHero from '../components/PageHero';
import NewsCard from '../components/NewsCard';
import {
  fetchAgendaList,
  fetchNewsDetail,
  getBerita,
  getKategori,
  getProfil,
  getTautan,
  submitContactMessage,
} from '../services/api';
import { formatDate } from '../utils/format';
import { EKSTRAKURIKULER, newsFallbackImage, VIDEO_GALLERY } from '../data/siteData';

/* -------------------------------------------------------------------------- */
/*                                  BERITA                                    */
/* -------------------------------------------------------------------------- */

export function NewsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialQuery = searchParams.get('q') || '';
  const [input, setInput] = useState(initialQuery);
  const [search, setSearch] = useState(initialQuery);
  const [kategori, setKategori] = useState('');
  const [page, setPage] = useState(1);
  const [kategoriList, setKategoriList] = useState([]);

  useEffect(() => {
    let active = true;
    getKategori()
      .then((items) => {
        if (active) setKategoriList(Array.isArray(items) ? items : []);
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  function submitSearch(event) {
    event.preventDefault();
    const trimmed = input.trim();
    setSearch(trimmed);
    setPage(1);
    setSearchParams(trimmed ? { q: trimmed } : {});
  }

  function pilihKategori(slug) {
    setKategori(slug);
    setPage(1);
  }

  function ubahHalaman(nextPage) {
    setPage(nextPage);
    document.getElementById('daftar-berita')?.scrollIntoView({ block: 'start' });
  }

  return (
    <>
      <PageHero
        eyebrow="Berita & Pengumuman"
        title="Kabar terbaru dari"
        accent="madrasah"
        description="Informasi prestasi, kegiatan siswa, dan pengumuman resmi MI Muhammadiyah Karanganyar."
      />

      <section className="section news-page">
        <div className="container">
          <div className="news-toolbar">
            <form className="news-search" onSubmit={submitSearch} role="search">
              <Search size={18} aria-hidden="true" />
              <input
                type="search"
                value={input}
                onChange={(event) => setInput(event.target.value)}
                placeholder="Cari berita..."
                aria-label="Cari berita"
              />
              <button type="submit" className="btn btn--primary btn--small">
                Cari
              </button>
            </form>

            <div className="news-filters" aria-label="Filter kategori berita">
              {[{ slug: '', name: 'Semua' }, ...kategoriList].map((item) => {
                const active = kategori === item.slug;
                return (
                  <button
                    key={item.slug || 'semua'}
                    type="button"
                    className={`filter-btn ${active ? 'is-active' : ''}`}
                    aria-pressed={active}
                    onClick={() => pilihKategori(item.slug)}
                  >
                    {item.name}
                  </button>
                );
              })}
            </div>
          </div>

          <div id="daftar-berita">
            <NewsResults
              key={`${page}|${search}|${kategori}`}
              page={page}
              search={search}
              kategori={kategori}
              onPageChange={ubahHalaman}
            />
          </div>
        </div>
      </section>
    </>
  );
}

function NewsResults({ page, search, kategori, onPageChange }) {
  const [state, setState] = useState({
    items: [],
    count: 0,
    loading: true,
    error: '',
  });

  useEffect(() => {
    let active = true;
    getBerita({ page, search, kategori })
      .then((data) => {
        if (!active) return;
        setState({
          items: Array.isArray(data?.results)
            ? data.results
            : Array.isArray(data)
              ? data
              : [],
          count: typeof data?.count === 'number' ? data.count : 0,
          loading: false,
          error: '',
        });
      })
      .catch(() => {
        if (!active) return;
        setState({
          items: [],
          count: 0,
          loading: false,
          error: 'Gagal memuat daftar berita. Pastikan server backend berjalan.',
        });
      });
    return () => {
      active = false;
    };
  }, [page, search, kategori]);

  if (state.loading) {
    return (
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
    );
  }

  if (state.error) {
    return <div className="empty-state">{state.error}</div>;
  }

  if (state.items.length === 0) {
    return (
      <div className="empty-state">
        Belum ada berita yang cocok dengan pencarian atau filter tersebut.
      </div>
    );
  }

  const totalPages = Math.max(1, Math.ceil(state.count / 6));

  return (
    <>
      <p className="news-result-count">
        Menampilkan {state.items.length} dari {state.count} berita
        {search ? ` untuk “${search}”` : ''}
      </p>

      <div className="news-index">
        <div className="news-index__lead">
          <NewsCard item={state.items[0]} variant="featured" />
        </div>

        {state.items.length > 1 && (
          <div className="news-index__side">
            {state.items.slice(1, 3).map((item) => (
              <NewsCard key={item.slug || item.id} item={item} variant="compact" />
            ))}
          </div>
        )}

        {state.items.length > 3 && (
          <div className="news-grid">
            {state.items.slice(3).map((item) => (
              <NewsCard key={item.slug || item.id} item={item} variant="grid" />
            ))}
          </div>
        )}
      </div>

      {totalPages > 1 && (
        <nav className="pagination" aria-label="Navigasi halaman berita">
          <button
            type="button"
            className="btn btn--outline btn--small"
            disabled={page <= 1}
            onClick={() => onPageChange(page - 1)}
          >
            <ArrowLeft size={15} aria-hidden="true" />
            Sebelumnya
          </button>
          <span className="pagination__info">
            Halaman <strong>{page}</strong> dari {totalPages}
          </span>
          <button
            type="button"
            className="btn btn--outline btn--small"
            disabled={page >= totalPages}
            onClick={() => onPageChange(page + 1)}
          >
            Berikutnya
            <ArrowRight size={15} aria-hidden="true" />
          </button>
        </nav>
      )}
    </>
  );
}

/* -------------------------------------------------------------------------- */
/*                              DETAIL BERITA                                 */
/* -------------------------------------------------------------------------- */

export function NewsDetailPage() {
  const { slug } = useParams();
  return <NewsDetailContent key={slug} slug={slug} />;
}

function NewsDetailContent({ slug }) {
  const [article, setArticle] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    fetchNewsDetail(slug)
      .then((data) => {
        if (active) setArticle(data);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [slug]);

  if (loading) {
    return (
      <section className="page-state">
        <div className="container">
          <p className="page-state__text">Memuat artikel...</p>
        </div>
      </section>
    );
  }

  if (!article) {
    return (
      <section className="page-state">
        <div className="container empty-state">
          <p>Artikel tidak ditemukan.</p>
          <Link to="/berita" className="btn btn--outline">
            <ArrowLeft size={16} aria-hidden="true" />
            Kembali ke Berita
          </Link>
        </div>
      </section>
    );
  }

  const categories = article.categories || [];
  const date = formatDate(article.published_at);
  const image = article.image || newsFallbackImage(article.slug);

  return (
    <article className="article">
      <header className="article__header">
        <div className="container article__header-inner">
          <Link to="/berita" className="back-link">
            <ArrowLeft size={16} aria-hidden="true" />
            Berita
          </Link>

          <p className="kicker">
            {categories.length > 0
              ? categories.map((category) => category.name).join(' · ')
              : 'Berita Madrasah'}
          </p>

          <h1 className="article__title">{article.title || 'Berita Madrasah'}</h1>

          {article.excerpt && <p className="article__excerpt">{article.excerpt}</p>}

          {date && (
            <p className="article__date">
              <Clock size={15} aria-hidden="true" />
              {date}
            </p>
          )}
        </div>
      </header>

      <div className="container article__layout">
        {image && (
          <figure className="article__media">
            <img src={image} alt={article.title || 'Gambar berita'} />
          </figure>
        )}

        <div className="article__content article-md">
          <ReactMarkdown>
            {article.content || article.body || article.summary || ''}
          </ReactMarkdown>
        </div>

        <footer className="article__footer">
          <Link to="/berita" className="btn btn--outline">
            <ArrowLeft size={16} aria-hidden="true" />
            Kembali ke daftar berita
          </Link>
        </footer>
      </div>
    </article>
  );
}

/* -------------------------------------------------------------------------- */
/*                                  AGENDA                                    */
/* -------------------------------------------------------------------------- */

function dateParts(iso) {
  if (!iso) return { day: '—', month: '', year: '' };
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return { day: '—', month: '', year: '' };
  return {
    day: String(date.getDate()).padStart(2, '0'),
    month: date.toLocaleDateString('id-ID', { month: 'long' }),
    year: String(date.getFullYear()),
  };
}

export function AgendaPage() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    fetchAgendaList()
      .then((data) => {
        if (active) setItems(data || []);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  return (
    <>
      <PageHero
        eyebrow="Jadwal & Kegiatan"
        title="Agenda"
        accent="mendatang"
        description="Ikuti rangkaian kegiatan, penilaian, dan momen penting MI Muhammadiyah Karanganyar."
      />

      <section className="section agenda-page">
        <div className="container">
          {loading ? (
            <p className="page-state__text">Memuat agenda...</p>
          ) : items.length === 0 ? (
            <div className="empty-state">
              Belum ada jadwal agenda yang ditampilkan. Kelola data agenda melalui
              panel admin.
            </div>
          ) : (
            <div className="agenda-timeline">
              {items.map((item, index) => {
                const parts = dateParts(item.start_time);
                return (
                  <article className="agenda-entry" key={item.id || index}>
                    <div className="agenda-entry__date" aria-hidden="true">
                      <span className="agenda-entry__day">{parts.day}</span>
                      <span className="agenda-entry__month">{parts.month}</span>
                      <span className="agenda-entry__year">{parts.year}</span>
                    </div>
                    <div className="agenda-entry__body">
                      <h2>{item.title || item.name}</h2>
                      {(item.location || item.date) && (
                        <div className="agenda-entry__meta">
                          {item.location && (
                            <span>
                              <MapPin size={15} aria-hidden="true" />
                              {item.location}
                            </span>
                          )}
                          {item.date && (
                            <span>
                              <Clock size={15} aria-hidden="true" />
                              {item.date}
                            </span>
                          )}
                        </div>
                      )}
                      {item.description && <p>{item.description}</p>}
                    </div>
                  </article>
                );
              })}
            </div>
          )}

          <div className="agenda-page__cta">
            <p>Ingin tahu lebih lanjut atau mendaftar kegiatan madrasah?</p>
            <Link to="/kontak" className="btn btn--primary">
              Hubungi Kami
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

/* -------------------------------------------------------------------------- */
/*                                  KONTAK                                    */
/* -------------------------------------------------------------------------- */

const FALLBACK_CONTACT = {
  address:
    'Jl. Citarum I No. 9, Manggeh, Tegalgede, Kec. Karanganyar, Jawa Tengah 57714',
  phone: '0271-494485',
  email: 'mimuhkra1@gmail.com',
  website: 'https://mimkra.sch.id',
};

const FORM_KOSONG = { name: '', email: '', subject: '', body: '' };

export function ContactPage() {
  const [profile, setProfile] = useState(null);
  const [agenda, setAgenda] = useState([]);
  const [tautan, setTautan] = useState([]);
  const [form, setForm] = useState(FORM_KOSONG);
  const [status, setStatus] = useState({ type: '', text: '' });
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    let active = true;
    Promise.allSettled([getProfil(), fetchAgendaList(), getTautan()]).then(
      ([profileRes, agendaRes, tautanRes]) => {
        if (!active) return;
        if (profileRes.status === 'fulfilled') setProfile(profileRes.value);
        if (agendaRes.status === 'fulfilled') setAgenda(agendaRes.value || []);
        if (tautanRes.status === 'fulfilled') {
          setTautan(Array.isArray(tautanRes.value) ? tautanRes.value : []);
        }
      }
    );
    return () => {
      active = false;
    };
  }, []);

  function ubahField(event) {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setSubmitting(true);
    setStatus({ type: '', text: '' });

    try {
      await submitContactMessage(form);
      setStatus({
        type: 'success',
        text: 'Terima kasih! Pesan Anda sudah terkirim dan akan segera kami tanggapi.',
      });
      setForm(FORM_KOSONG);
    } catch (err) {
      setStatus({
        type: 'error',
        text: err.message || 'Gagal mengirim pesan. Silakan coba lagi.',
      });
    } finally {
      setSubmitting(false);
    }
  }

  const contactInfo = profile
    ? {
        address: profile.address || FALLBACK_CONTACT.address,
        phone: profile.phone || FALLBACK_CONTACT.phone,
        email: profile.email || FALLBACK_CONTACT.email,
        website: profile.website || FALLBACK_CONTACT.website,
      }
    : FALLBACK_CONTACT;

  return (
    <>
      <PageHero
        eyebrow="Kontak & PPDB"
        title="Hubungi"
        accent="MI Muhammadiyah Karanganyar"
        description="Sampaikan pertanyaan, masukan, atau kebutuhan informasi penerimaan peserta didik baru kepada kami."
      />

      <section className="section contact-page">
        <div className="container contact-layout">
          <div className="contact-info">
            <p className="kicker">Informasi Madrasah</p>
            <h2 className="section-title">Kunjungi atau hubungi kami</h2>

            <dl className="contact-list">
              <div>
                <dt>Alamat</dt>
                <dd>{contactInfo.address}</dd>
              </div>
              <div>
                <dt>Telepon</dt>
                <dd>
                  <a href={`tel:${contactInfo.phone}`}>{contactInfo.phone}</a>
                </dd>
              </div>
              <div>
                <dt>Email</dt>
                <dd>
                  <a href={`mailto:${contactInfo.email}`}>{contactInfo.email}</a>
                </dd>
              </div>
              <div>
                <dt>Website</dt>
                <dd>
                  <a href={contactInfo.website} target="_blank" rel="noreferrer">
                    {contactInfo.website}
                  </a>
                </dd>
              </div>
            </dl>

            {agenda.length > 0 && (
              <div className="contact-aside">
                <h3>Agenda terdekat</h3>
                <ul>
                  {agenda.slice(0, 3).map((item, index) => (
                    <li key={item.id || index}>
                      <strong>{item.title}</strong>
                      <small>
                        {item.date}
                        {item.location ? ` · ${item.location}` : ''}
                      </small>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {tautan.length > 0 && (
              <div className="contact-aside">
                <h3>Tautan terkait</h3>
                <ul>
                  {tautan.slice(0, 5).map((item) => (
                    <li key={item.id || item.url}>
                      <a href={item.url} target="_blank" rel="noreferrer">
                        <span>{item.title}</span>
                        <ExternalLink size={15} aria-hidden="true" />
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          <div className="contact-form-wrap">
            <div className="contact-form-head">
              <p className="kicker">Formulir Pesan</p>
              <h2 className="section-title">Kirim pesan kepada kami</h2>
              <p>
                Isi data di bawah ini, tim kami akan membalas pesan Anda secepatnya.
              </p>
            </div>

            <form className="contact-form" onSubmit={handleSubmit}>
              <div className="field">
                <label htmlFor="contact-name">Nama lengkap</label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  required
                  autoComplete="name"
                  placeholder="Nama lengkap"
                  value={form.name}
                  onChange={ubahField}
                />
              </div>

              <div className="field">
                <label htmlFor="contact-email">Email</label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  required
                  autoComplete="email"
                  placeholder="nama@email.com"
                  value={form.email}
                  onChange={ubahField}
                />
              </div>

              <div className="field">
                <label htmlFor="contact-subject">Subjek</label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  required
                  placeholder="Topik pesan"
                  value={form.subject}
                  onChange={ubahField}
                />
              </div>

              <div className="field">
                <label htmlFor="contact-body">Pesan</label>
                <textarea
                  id="contact-body"
                  name="body"
                  rows={5}
                  required
                  placeholder="Tuliskan pesan Anda..."
                  value={form.body}
                  onChange={ubahField}
                />
              </div>

              <button
                type="submit"
                className="btn btn--primary contact-submit"
                disabled={submitting}
              >
                {submitting ? 'Mengirim...' : 'Kirim Pesan'}
                <Send size={16} aria-hidden="true" />
              </button>

              {status.text && (
                <div
                  className={`form-alert form-alert--${status.type}`}
                  role="status"
                >
                  {status.type === 'success' ? (
                    <CheckCircle2 size={18} aria-hidden="true" />
                  ) : (
                    <AlertCircle size={18} aria-hidden="true" />
                  )}
                  <span>{status.text}</span>
                </div>
              )}
            </form>
          </div>
        </div>
      </section>
    </>
  );
}

/* -------------------------------------------------------------------------- */
/*                                   VIDEO                                    */
/* -------------------------------------------------------------------------- */

export function VideoPage() {
  const [activeVideo, setActiveVideo] = useState(null);

  useEffect(() => {
    if (!activeVideo) return undefined;
    function onKey(event) {
      if (event.key === 'Escape') setActiveVideo(null);
    }
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [activeVideo]);

  return (
    <>
      <PageHero
        eyebrow="Media"
        title="Arsip"
        accent="Video"
        description="Kumpulan video kegiatan dan profil MI Muhammadiyah Karanganyar."
      />

      <section className="section video-page">
        <div className="container">
          <div className="video-grid">
            {VIDEO_GALLERY.map((video) => (
              <article className="video-card" key={video.id}>
                <button
                  type="button"
                  className="video-card__trigger"
                  onClick={() => setActiveVideo(video)}
                  aria-label={`Putar video: ${video.judul}`}
                >
                  <img
                    src={`https://i.ytimg.com/vi/${video.id}/hqdefault.jpg`}
                    alt=""
                    loading="lazy"
                    width="480"
                    height="360"
                  />
                  <span className="video-card__play" aria-hidden="true">
                    <Play size={22} fill="currentColor" />
                  </span>
                </button>
                <div className="video-card__body">
                  <h2>{video.judul}</h2>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {activeVideo && (
        <div
          className="video-modal"
          role="dialog"
          aria-modal="true"
          aria-label={`Video: ${activeVideo.judul}`}
          onClick={(event) => {
            if (event.target === event.currentTarget) setActiveVideo(null);
          }}
        >
          <div className="video-modal__inner">
            <button
              type="button"
              className="video-modal__close"
              onClick={() => setActiveVideo(null)}
              aria-label="Tutup video"
            >
              <X size={20} aria-hidden="true" />
            </button>
            <div className="video-modal__frame">
              <iframe
                src={`https://www.youtube-nocookie.com/embed/${activeVideo.id}?autoplay=1`}
                title={activeVideo.judul}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
          </div>
        </div>
      )}
    </>
  );
}

/* -------------------------------------------------------------------------- */
/*                              EKSTRAKURIKULER                               */
/* -------------------------------------------------------------------------- */

const EKSTRA_NUMBERED = EKSTRAKURIKULER.map((item, index) => ({
  ...item,
  nomor: index + 1,
}));

const EKSTRA_BIDANG = EKSTRA_NUMBERED.reduce((groups, item) => {
  const group = groups.find((entry) => entry.bidang === item.bidang);
  if (group) {
    group.items.push(item);
  } else {
    groups.push({ bidang: item.bidang, items: [item] });
  }
  return groups;
}, []);

export function EkstrakurikulerPage() {
  return (
    <>
      <PageHero
        eyebrow="Pengembangan Diri"
        title="Ekstra"
        accent="kurikuler"
        description="32 cabang kegiatan untuk menumbuhkan bakat, minat, dan karakter siswa di luar kelas."
      />

      <section className="section ekstra-page">
        <div className="container">
          <div className="ekstra-page__intro">
            <p>
              MI Muhammadiyah Karanganyar merupakan salah satu madrasah
              ibtidaiyah unggulan yang tidak hanya fokus pada pencapaian
              akademik, tetapi juga mengembangkan bakat, minat, serta potensi
              siswa melalui kegiatan ekstrakurikuler yang beragam. Saat ini
              tersedia <strong>32 jenis ekstrakurikuler</strong> yang dapat
              diikuti oleh siswa sesuai minat dan kemampuannya.
            </p>
            <p>
              Ragam kegiatan tersebut mencakup bidang keagamaan, olahraga,
              seni, teknologi, kepemimpinan, hingga lingkungan. Dengan
              banyaknya pilihan ekstrakurikuler, siswa diberikan kesempatan
              untuk belajar, berkreasi, serta mengasah keterampilan di luar
              kelas. Hal ini sejalan dengan visi sekolah untuk mencetak
              generasi berakhlak mulia, berprestasi, mandiri, dan berdaya
              saing tinggi.
            </p>
            <p>
              Keberadaan 32 ekstrakurikuler di MI Muhammadiyah Karanganyar
              menjadi bukti nyata komitmen sekolah dalam memberikan
              <strong> pendidikan holistik</strong>, yaitu pendidikan yang
              menyeimbangkan aspek intelektual, spiritual, emosional, dan
              keterampilan hidup bagi setiap peserta didik.
            </p>
          </div>

          <div className="ekstra-table-wrap">
            <table
              className="ekstra-table"
              aria-label="Daftar kegiatan ekstrakurikuler di MI Muhammadiyah Karanganyar"
            >
              <thead>
                <tr>
                  <th scope="col" className="ekstra-table__no">
                    No.
                  </th>
                  <th scope="col">Jenis Kegiatan</th>
                  <th scope="col" className="ekstra-table__kelas">
                    Kelas
                  </th>
                </tr>
              </thead>
              {EKSTRA_BIDANG.map((group) => (
                <tbody key={group.bidang}>
                  <tr className="ekstra-table__group">
                    <th colSpan={3} scope="colgroup">
                      Bidang {group.bidang}
                    </th>
                  </tr>
                  {group.items.map((item) => (
                    <tr key={item.nama}>
                      <td className="ekstra-table__no">{item.nomor}.</td>
                      <td>{item.nama}</td>
                      <td className="ekstra-table__kelas">{item.kelas}</td>
                    </tr>
                  ))}
                </tbody>
              ))}
            </table>
          </div>

          <div className="ekstra-page__cta">
            <p>Ingin tahu lebih lanjut tentang kegiatan ekstrakurikuler madrasah?</p>
            <Link to="/kontak" className="btn btn--primary">
              Hubungi Kami
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
