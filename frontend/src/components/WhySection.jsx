import { Link } from 'react-router-dom';

export default function WhySection() {
  return (
    <section className="why-section" aria-labelledby="why-heading">
      <div className="container why-grid">
        <h2 id="why-heading" className="why-title">
          Kenapa harus MI Muhammadiyah
          <br />
          Karanganyar?
        </h2>

        <div className="why-right">
          <div className="why-accent-line" aria-hidden="true" />

          <p className="why-paragraph">
            Keberadaan MI Muhammadiyah Karanganyar sebagai salah satu amal usaha
            Muhammadiyah di samping amal usaha yang lain bukanlah produk warisan
            yang sudah matang dan tinggal menikmati, namun merupakan hasil
            perjuangan yang gigih dan kerja persyarikatan bersama tenaga
            pendidik yang dilandasi keikhlasan, dedikasi, tanggung jawab, serta
            menjunjung tinggi cita-cita persyarikatan.
          </p>

          <p className="why-paragraph">
            Saat ini kehadiran Madrasah Ibtidaiyah Muhammadiyah (MIM)
            Karanganyar telah memberi citra positif bagi perkembangan pendidikan
            Islam di Kabupaten Karanganyar. Kendati tanpa label tambahan
            tertentu, madrasah ini terus menampakkan citranya sebagai lembaga
            pendidikan Islam yang mengutamakan kualitas.
          </p>

          <div className="why-link-wrap">
            <Link to="/profil" className="why-link">
              Lebih lengkap tentang MIM Karanganyar
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}