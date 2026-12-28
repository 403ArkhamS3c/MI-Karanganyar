import { Link } from 'react-router-dom';
import { ArrowRight, Play } from 'lucide-react';
import { Reveal } from './Motion';

export default function WhySection({ embedUrl }) {
  return (
    <section className="section why" id="tentang">
      <div className="why__pattern" aria-hidden="true" />
      <div className="container">
        <div className="why__layout">
          <div className="why__lead">
            <Reveal className="eyebrow" variant="fade">
              <span className="eyebrow__line" aria-hidden="true" />
              Tentang Madrasah
            </Reveal>
            <Reveal as="h2" className="why__title" delay={80}>
              Kenapa harus
              <em> MI Muhammadiyah</em>
              <br />
              Karanganyar?
            </Reveal>
            <Reveal className="why__index" delay={160} variant="fade">
              <span>01</span>
              <span className="why__index-line" aria-hidden="true" />
              <span className="why__index-total">04</span>
            </Reveal>
          </div>

          <div className="why__body">
            <Reveal as="p" className="why__para why__para--lead" delay={100}>
              Keberadaan MI Muhammadiyah Karanganyar sebagai salah satu amal
              usaha Muhammadiyah di samping Amal Usaha-amal usaha yang lain. MI
              Muhammadiyah Karanganyar bukanlah merupakan produk warisan yang
              sudah matang dan tinggal menikmati, namun merupakan hasil
              perjuangan yang gigih, dan hasil kerja yang dilakukan
              persyarikatan dengan tenaga pendidiknya dilandasi dengan ikhlas,
              penuh dedikasi, tanggung jawab dan selalu menjunjung tinggi
              cita-cita persyarikatan.
            </Reveal>

            <Reveal as="p" className="why__para" delay={180}>
              Saat ini kehadiran Madrasah Ibtidaiyah Muhammadiyah (MIM)
              Karanganyar telah memberi citra positif terhadap perkembangan
              pendidikan Islam di Kabupaten Karanganyar. Kendati tanpa tambahan
              label Sekolah Unggulan atau sejenisnya, madrasah ini telah mampu
              menampakkan citranya sebagai lembaga pendidikan Islam yang
              mengutamakan kualitas.
            </Reveal>

            <Reveal delay={260}>
              <Link to="/profil/selayang-pandang" className="text-link">
                Lebih lengkap tentang MIM Karanganyar
                <ArrowRight size={17} aria-hidden="true" />
              </Link>
            </Reveal>
          </div>
        </div>

        {embedUrl && (
          <Reveal className="why__video-wrap" delay={120}>
            <div className="why__video-frame">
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
            <div className="why__video-badge">
              <span className="why__video-icon" aria-hidden="true">
                <Play size={18} fill="currentColor" />
              </span>
              <span>
                <small>Video Profil</small>
                <strong>MI Muhammadiyah Karanganyar</strong>
              </span>
            </div>
          </Reveal>
        )}
      </div>
    </section>
  );
}
