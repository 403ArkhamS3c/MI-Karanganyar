import { useEffect, useState } from 'react';
import { Link, useParams, useSearchParams } from 'react-router-dom';
import {
<<<<<<< HEAD
=======
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Clock,
  ExternalLink,
  Globe,
  Mail,
  MapPin,
  Phone,
  Search,
  Send,
} from 'lucide-react';
import PageHero from '../components/PageHero';
import NewsCard from '../components/NewsCard';
import { Magnetic, Reveal, SplitText } from '../components/Motion';
import {
  fetchAgendaList,
>>>>>>> 157941a (feat(frontend): redesign semua halaman dengan tema 'Madrasah in Motion')
  fetchNewsDetail,
  getBerita,
  getKategori,
  getProfil,
  getTautan,
  submitContactMessage,
} from '../services/api';
import { formatDate } from '../utils/format';

<<<<<<< HEAD
export function NewsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialQuery = searchParams.get('q') || '';
  const [query, setQuery] = useState(initialQuery);
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError('');

    fetchNewsList({ page: 1, pageSize: 9, q: initialQuery })
      .then((res) => {
        if (!active) return;
        setItems(res.items || []);
      })
      .catch(() => {
        if (!active) return;
        setError('Gagal memuat daftar berita.');
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [initialQuery]);
=======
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
>>>>>>> 157941a (feat(frontend): redesign semua halaman dengan tema 'Madrasah in Motion')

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
        accent="madrasah."
        description="Informasi prestasi, kegiatan siswa, dan pengumuman resmi MI Muhammadiyah Karanganyar."
      />

      <section className="section news-page">
        <div className="container">
          <div className="news-toolbar">
            <form className="search-pill" onSubmit={submitSearch} role="search">
              <Search size={18} aria-hidden="true" />
              <input
                type="search"
                value={input}
                onChange={(event) => setInput(event.target.value)}
                placeholder="Cari berita..."
                aria-label="Cari berita"
              />
              <button type="submit">Cari</button>
            </form>

            <div className="chip-row" aria-label="Filter kategori berita">
              {[{ slug: '', name: 'Semua' }, ...kategoriList].map((item) => {
                const active = kategori === item.slug;
                return (
                  <button
                    key={item.slug || 'semua'}
                    type="button"
                    className={`chip ${active ? 'is-active' : ''}`}
                    aria-pressed={active}
                    onClick={() => pilihKategori(item.slug)}
                  >
                    {item.name}
                  </button>
                );
              })}
            </div>
          </div>

          <div id="daftar-berita" className="news-results-anchor">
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
      <div className="news-skeleton">
        <div className="skeleton skeleton--block" />
        <div className="news-skeleton__side">
          <div className="skeleton skeleton--block" />
          <div className="skeleton skeleton--block" />
        </div>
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
        <div className="news-index__top">
          <Reveal className="news-index__feature">
            <NewsCard item={state.items[0]} variant="featured" />
          </Reveal>

          {state.items.length > 1 && (
            <div className="news-index__side">
              {state.items.slice(1, 3).map((item, idx) => (
                <Reveal key={item.slug || item.id} delay={80 + idx * 80}>
                  <NewsCard item={item} variant="compact" />
                </Reveal>
              ))}
            </div>
          )}
        </div>

<<<<<<< HEAD
        <form onSubmit={handleSearch} className="hero-search" style={{ marginBottom: 24 }}>
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Cari berita..."
          />
          <button type="submit">Cari</button>
        </form>

        {loading && <p>Memuat berita...</p>}
        {error && <p>{error}</p>}
        {!loading && !error && items.length === 0 && (
          <div className="home-card">Belum ada berita yang dipublikasikan.</div>
        )}

        <div className="home-grid">
          {items.map((item) => (
            <article key={item.slug || item.id} className="home-card">
              <h3>{item.title || 'Tanpa Judul'}</h3>
              <p>{item.summary || item.excerpt || ''}</p>
              {item.slug && (
                <Link to={`/berita/${item.slug}`}>Baca selengkapnya →</Link>
              )}
            </article>
          ))}
        </div>
=======
        {state.items.length > 3 && (
          <div className="news-index__more">
            {state.items.slice(3).map((item, idx) => (
              <Reveal key={item.slug || item.id} delay={idx * 70}>
                <NewsCard item={item} variant="grid" />
              </Reveal>
            ))}
          </div>
        )}
>>>>>>> 157941a (feat(frontend): redesign semua halaman dengan tema 'Madrasah in Motion')
      </div>

      {totalPages > 1 && (
        <nav className="pagination" aria-label="Navigasi halaman berita">
          <button
            type="button"
            className="pagination__btn"
            disabled={page <= 1}
            onClick={() => onPageChange(page - 1)}
          >
            <ArrowLeft size={16} aria-hidden="true" />
            Sebelumnya
          </button>
          <span className="pagination__info">
            Halaman <strong>{page}</strong> dari {totalPages}
          </span>
          <button
            type="button"
            className="pagination__btn"
            disabled={page >= totalPages}
            onClick={() => onPageChange(page + 1)}
          >
            Berikutnya
            <ArrowRight size={16} aria-hidden="true" />
          </button>
        </nav>
      )}
    </>
  );
}

<<<<<<< HEAD
export function NewsDetailPage() {
  const { slug } = useParams();
=======
/* -------------------------------------------------------------------------- */
/*                              DETAIL BERITA                                 */
/* -------------------------------------------------------------------------- */

export function NewsDetailPage() {
  const { slug } = useParams();
  return <NewsDetailContent key={slug} slug={slug} />;
}

function NewsDetailContent({ slug }) {
>>>>>>> 157941a (feat(frontend): redesign semua halaman dengan tema 'Madrasah in Motion')
  const [article, setArticle] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
<<<<<<< HEAD
    setLoading(true);

=======
>>>>>>> 157941a (feat(frontend): redesign semua halaman dengan tema 'Madrasah in Motion')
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
      <section className="section page-state">
        <div className="container">
          <p className="page-state__text">Memuat artikel...</p>
        </div>
      </section>
    );
  }

<<<<<<< HEAD
        {loading && <p>Memuat artikel...</p>}
        {!loading && !article && (
          <div className="home-card">Artikel tidak ditemukan.</div>
        )}
        {!loading && article && (
          <article className="home-card">
            <h1>{article.title}</h1>
            {article.published_at && (
              <p style={{ color: '#64748b', fontSize: '0.9rem' }}>
                {article.published_at}
              </p>
            )}
            <div style={{ whiteSpace: 'pre-line' }}>
              {article.content || article.body || article.summary || ''}
            </div>
          </article>
=======
  if (!article) {
    return (
      <section className="section page-state">
        <div className="container empty-state">
          <p>Artikel tidak ditemukan.</p>
          <Link to="/berita" className="btn btn--outline-dark">
            <ArrowLeft size={16} aria-hidden="true" />
            Kembali ke Berita
          </Link>
        </div>
      </section>
    );
  }

  const categories = article.categories || [];
  const date = formatDate(article.published_at);

  return (
    <article className="article">
      <header className="article__hero">
        <div className="article__hero-glow" aria-hidden="true" />
        <div className="container article__hero-inner">
          <Reveal className="article__back" variant="fade">
            <Link to="/berita" className="back-link back-link--light">
              <ArrowLeft size={16} aria-hidden="true" />
              Kembali ke Berita
            </Link>
          </Reveal>

          <Reveal className="article__meta" delay={60} variant="fade">
            {categories.map((category) => (
              <span key={category.slug || category.id} className="chip chip--static">
                {category.name}
              </span>
            ))}
            {date && (
              <span className="article__date">
                <Clock size={15} aria-hidden="true" />
                {date}
              </span>
            )}
          </Reveal>

          <h1 className="article__title">
            <SplitText text={article.title || 'Berita Madrasah'} />
          </h1>

          {article.excerpt && (
            <Reveal as="p" className="article__excerpt" delay={140}>
              {article.excerpt}
            </Reveal>
          )}
        </div>
      </header>

      <div className="container article__layout">
        {article.image && (
          <Reveal className="article__media">
            <img src={article.image} alt={article.title || 'Gambar berita'} />
          </Reveal>
>>>>>>> 157941a (feat(frontend): redesign semua halaman dengan tema 'Madrasah in Motion')
        )}

        <Reveal as="div" className="article__content article-md" delay={80}>
          <ReactMarkdown>
            {article.content || article.body || article.summary || ''}
          </ReactMarkdown>
        </Reveal>

        <div className="article__footer">
          <Link to="/berita" className="btn btn--outline-dark">
            <ArrowLeft size={16} aria-hidden="true" />
            Kembali ke daftar berita
          </Link>
        </div>
      </div>
    </article>
  );
}

<<<<<<< HEAD
export function AgendaPage() {
  return (
    <section className="home-section">
      <div className="container">
        <div className="home-section__header">
          <h2>Agenda Madrasah</h2>
        </div>
        <div className="home-card">
          Belum ada jadwal agenda yang ditampilkan. Kelola data agenda melalui panel admin.
        </div>
      </div>
    </section>
=======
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
        accent="mendatang."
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
              {items.map((item, idx) => {
                const parts = dateParts(item.start_time);
                return (
                  <Reveal
                    as="article"
                    key={item.id || idx}
                    className="timeline-item"
                    delay={idx * 70}
                  >
                    <div className="timeline-item__rail" aria-hidden="true">
                      <span className="timeline-item__dot" />
                    </div>
                    <div className="timeline-item__date">
                      <span className="timeline-item__day">{parts.day}</span>
                      <span className="timeline-item__month">{parts.month}</span>
                      <span className="timeline-item__year">{parts.year}</span>
                    </div>
                    <div className="timeline-item__body">
                      <span className="timeline-item__index">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <h2>{item.title || item.name}</h2>
                      <div className="timeline-item__meta">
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
                      {item.description && <p>{item.description}</p>}
                    </div>
                  </Reveal>
                );
              })}
            </div>
          )}

          <Reveal className="agenda-page__cta" delay={100}>
            <p>Ingin tahu lebih lanjut atau mendaftar kegiatan madrasah?</p>
            <Magnetic>
              <Link to="/kontak" className="btn btn--rose">
                Hubungi Kami
                <ArrowUpRight size={17} aria-hidden="true" />
              </Link>
            </Magnetic>
          </Reveal>
        </div>
      </section>
    </>
>>>>>>> 157941a (feat(frontend): redesign semua halaman dengan tema 'Madrasah in Motion')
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
        title="Mari"
        accent="terhubung."
        description="Sampaikan pertanyaan, masukan, atau kebutuhan informasi penerimaan peserta didik baru kepada kami."
      />

      <section className="section contact-page">
        <div className="container contact-layout">
          <div className="contact-info">
            <Reveal>
              <p className="eyebrow">
                <span className="eyebrow__line" aria-hidden="true" />
                Informasi Madrasah
              </p>
              <h2 className="contact-info__title">
                Kunjungi atau <em>hubungi</em> kami
              </h2>
            </Reveal>

            <div className="contact-cards">
              <Reveal className="contact-tile" delay={80}>
                <span className="contact-tile__icon" aria-hidden="true">
                  <MapPin size={20} />
                </span>
                <div>
                  <span className="contact-tile__label">Alamat</span>
                  <p>{contactInfo.address}</p>
                </div>
              </Reveal>
              <Reveal className="contact-tile" delay={140}>
                <span className="contact-tile__icon" aria-hidden="true">
                  <Phone size={20} />
                </span>
                <div>
                  <span className="contact-tile__label">Telepon</span>
                  <p>
                    <a href={`tel:${contactInfo.phone}`}>{contactInfo.phone}</a>
                  </p>
                </div>
              </Reveal>
              <Reveal className="contact-tile" delay={200}>
                <span className="contact-tile__icon" aria-hidden="true">
                  <Mail size={20} />
                </span>
                <div>
                  <span className="contact-tile__label">Email</span>
                  <p>
                    <a href={`mailto:${contactInfo.email}`}>{contactInfo.email}</a>
                  </p>
                </div>
              </Reveal>
              <Reveal className="contact-tile" delay={260}>
                <span className="contact-tile__icon" aria-hidden="true">
                  <Globe size={20} />
                </span>
                <div>
                  <span className="contact-tile__label">Website</span>
                  <p>
                    <a
                      href={contactInfo.website}
                      target="_blank"
                      rel="noreferrer"
                    >
                      {contactInfo.website}
                    </a>
                  </p>
                </div>
              </Reveal>
            </div>

            {agenda.length > 0 && (
              <Reveal className="contact-aside-card" delay={120}>
                <h3>Agenda Terdekat</h3>
                <ul className="contact-agenda">
                  {agenda.slice(0, 3).map((item, idx) => (
                    <li key={item.id || idx}>
                      <span className="contact-agenda__dot" aria-hidden="true" />
                      <div>
                        <strong>{item.title}</strong>
                        <small>
                          {item.date}
                          {item.location ? ` · ${item.location}` : ''}
                        </small>
                      </div>
                    </li>
                  ))}
                </ul>
              </Reveal>
            )}

            {tautan.length > 0 && (
              <Reveal className="contact-aside-card" delay={160}>
                <h3>Tautan Terkait</h3>
                <ul className="contact-links">
                  {tautan.slice(0, 5).map((item) => (
                    <li key={item.id || item.url}>
                      <a href={item.url} target="_blank" rel="noreferrer">
                        <span>{item.title}</span>
                        <ExternalLink size={15} aria-hidden="true" />
                      </a>
                    </li>
                  ))}
                </ul>
              </Reveal>
            )}
          </div>

          <Reveal className="contact-form-wrap" delay={100}>
            <div className="contact-form-head">
              <span className="contact-form-kicker">Formulir Pesan</span>
              <h2>Kirim pesan kepada kami</h2>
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

              <Magnetic strength={6}>
                <button
                  type="submit"
                  className="btn btn--rose contact-submit"
                  disabled={submitting}
                >
                  {submitting ? 'Mengirim...' : 'Kirim Pesan'}
                  <Send size={17} aria-hidden="true" />
                </button>
              </Magnetic>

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
          </Reveal>
        </div>
      </section>
    </>
  );
}