import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

export default function WhySection({ embedUrl, profile }) {
  const principalName = profile?.headmaster || 'Sartini, S.Pd., M.Pd.';
  const foundedYear = profile?.founded_date
    ? new Date(profile.founded_date).getFullYear()
    : 1974;

  return (
    <section className="section about" id="tentang">
      <div className="container">
        <div className="about__layout">
          <div className="about__main">
            <p className="kicker">Tentang Madrasah</p>
            <h2 className="section-title">
              Madrasah yang tumbuh dari tradisi dan kepercayaan.
            </h2>
            <p className="about__lead">
              Keberadaan MI Muhammadiyah Karanganyar sebagai salah satu amal
              usaha Muhammadiyah merupakan hasil perjuangan yang gigih dan kerja
              bersama tenaga pendidik yang dilandasi ikhlas, dedikasi, dan
              tanggung jawab.
            </p>
            <p>
              Saat ini kehadiran Madrasah Ibtidaiyah Muhammadiyah (MIM)
              Karanganyar telah memberi citra positif terhadap perkembangan
              pendidikan Islam di Kabupaten Karanganyar. Tanpa tambahan label
              sekolah unggulan, madrasah ini menampakkan citranya sebagai
              lembaga pendidikan Islam yang mengutamakan kualitas.
            </p>
            <p>
              Berada di pusat kota Karanganyar dengan lingkungan pendidikan yang
              kondusif, lahan yang luas, dan bangunan yang representatif, MI
              Muhammadiyah Karanganyar mendukung berjalannya pendidikan yang
              berkualitas serta pembinaan prestasi akademik dan non-akademik.
            </p>
            <Link to="/profil/selayang-pandang" className="text-link">
              Selengkapnya tentang MI Muhammadiyah Karanganyar
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>

          <aside className="about__aside" aria-label="Kepala Madrasah dan fakta singkat">
            <figure className="principal">
              <img
                src="/kepala-madrasah.jpg"
                alt={`${principalName}, Kepala MI Muhammadiyah Karanganyar`}
                width="225"
                height="300"
                loading="lazy"
              />
              <figcaption>
                <strong>{principalName}</strong>
                <span>Kepala Madrasah · Periode 2025–2029</span>
              </figcaption>
            </figure>

            <dl className="about__facts">
              <div>
                <dt>Berdiri</dt>
                <dd>1 Januari {foundedYear}</dd>
              </div>
              <div>
                <dt>Akreditasi</dt>
                <dd>{profile?.accreditation || 'A'}</dd>
              </div>
              <div>
                <dt>Lokasi</dt>
                <dd>Karanganyar, Jawa Tengah</dd>
              </div>
            </dl>
          </aside>
        </div>

        {embedUrl && (
          <div className="about__video">
            <div>
              <p className="kicker">Video Profil</p>
              <p className="about__video-note">
                Dokumentasi singkat tentang lingkungan dan kegiatan MI
                Muhammadiyah Karanganyar.
              </p>
            </div>
            <div className="video-frame">
              <iframe
                src={embedUrl}
                title="Video Profil MI Muhammadiyah Karanganyar"
                loading="lazy"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
              />
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
