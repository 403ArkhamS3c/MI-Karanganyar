import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

const DEFAULT_GALLERY_ITEMS = [
  {
    id: 'g-1',
    title: 'Kegiatan Belajar & Inovasi',
    image: '/hero-sekolah.png',
    caption: 'Suasana pembelajaran aktif di MI Muhammadiyah Karanganyar',
  },
  {
    id: 'g-2',
    title: 'Informasi PMBM',
    image: '/PMBM-1.jpeg',
    caption: 'Brosur & alur pendaftaran murid baru',
  },
  {
    id: 'g-3',
    title: 'Program & Ekstrakurikuler',
    image: '/PMBM-2.jpeg',
    caption: 'Ragam pembinaan karakter, tahfidz, dan bakat siswa',
  },
  {
    id: 'g-4',
    title: 'Lingkungan Madrasah',
    image: '/hero-sekolah.png',
    caption: 'Fasilitas dan area sekolah yang asri',
  },
  {
    id: 'g-5',
    title: 'Dokumentasi Kegiatan',
    image: '/PMBM-1.jpeg',
    caption: 'Agenda rutin dan prestasi peserta didik',
  },
];

function extractGalleryItems(overview) {
  const raw =
    overview?.galleries ||
    overview?.gallery ||
    overview?.gallery_items ||
    overview?.photos ||
    [];

  if (!Array.isArray(raw) || raw.length === 0) {
    return DEFAULT_GALLERY_ITEMS;
  }

  return raw
    .map((item, idx) => ({
      id: item.id || item.slug || `api-g-${idx}`,
      title: item.title || item.name || `Dokumentasi ${idx + 1}`,
      image:
        item.image ||
        item.image_url ||
        item.photo ||
        item.url ||
        DEFAULT_GALLERY_ITEMS[idx % DEFAULT_GALLERY_ITEMS.length].image,
      caption: item.caption || item.description || item.title || '',
    }))
    .filter((item) => Boolean(item.image));
}

function getCardTiltClass(index, total) {
  if (total <= 2) return '';
  if (index === 0) return 'gallery-card--edge-left';
  if (index === total - 1) return 'gallery-card--edge-right';
  if (index === 1) return 'gallery-card--tilt-left';
  if (index === total - 2) return 'gallery-card--tilt-right';
  return 'gallery-card--center';
}

export default function GallerySection({ overview = null, onOpenPmbm }) {
  const items = extractGalleryItems(overview).slice(0, 7);
  const [activePhoto, setActivePhoto] = useState(null);

  useEffect(() => {
    if (!activePhoto) return;
    function onKeyDown(e) {
      if (e.key === 'Escape') setActivePhoto(null);
    }
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activePhoto]);

  return (
    <section className="gallery-showcase" aria-labelledby="gallery-heading">
      <div className="gallery-showcase__inner">
        <div className="gallery-showcase__header">
          <p className="gallery-showcase__eyebrow">Galeri Madrasah</p>
          <h2 id="gallery-heading" className="gallery-showcase__title">
            PROGRAM &amp;
            <br />
            LAYANAN MADRASAH
          </h2>
          <p className="gallery-showcase__subtitle">
            MI Muhammadiyah Karanganyar menawarkan 
            berbagai program pendidikan yang dirancang 
            untuk memfasilitasi perkembangan siswa. 
            Setiap program memiliki fokus dan keunggulan tersendiri, 
            memberikan pilihan sesuai dengan minat dan bakat siswa. 
            Berikut adalah penjelasan mengenai masing-masing program:
          </p>

          <div className="gallery-showcase__actions">
            {typeof onOpenPmbm === 'function' ? (
              <button
                type="button"
                className="gallery-showcase__cta"
                onClick={onOpenPmbm}
              >
                Lihat Info PMBM
              </button>
            ) : (
              <Link to="/profil/selayang-pandang" className="gallery-showcase__cta">
                Jelajahi Profil
              </Link>
            )}
          </div>
        </div>

        <div className="gallery-fan" role="list">
          {items.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              role="listitem"
              className={`gallery-card ${getCardTiltClass(idx, items.length)}`}
              onClick={() => setActivePhoto(item)}
              aria-label={`Buka foto ${item.title}`}
            >
              <img
                src={item.image}
                alt={item.caption || item.title}
                loading="lazy"
                className="gallery-card__img"
              />
            </button>
          ))}
        </div>
      </div>

      {activePhoto && (
        <div
          className="pmbm-modal"
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.title}
          onClick={() => setActivePhoto(null)}
        >
          <div className="pmbm-modal__box" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="pmbm-modal__close"
              aria-label="Tutup galeri"
              onClick={() => setActivePhoto(null)}
            >
              ×
            </button>
            <img
              src={activePhoto.image}
              alt={activePhoto.caption || activePhoto.title}
              className="pmbm-modal__img"
            />
          </div>
        </div>
      )}
    </section>
  );
}