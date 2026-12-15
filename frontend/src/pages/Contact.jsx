import { useEffect, useState } from 'react';
import { CalendarDays, ExternalLink, Mail, MapPin, Phone } from 'lucide-react';
import { getAgenda, getProfil, getTautan, kirimPesan } from '../services/api';
import { formatDate } from '../utils/format';

const FORM_KOSONG = { name: '', email: '', subject: '', body: '' };

export default function Contact() {
  const [profil, setProfil] = useState(null);
  const [agenda, setAgenda] = useState([]);
  const [tautan, setTautan] = useState([]);
  const [form, setForm] = useState(FORM_KOSONG);
  const [sending, setSending] = useState(false);
  const [sukses, setSukses] = useState('');
  const [galat, setGalat] = useState('');

  useEffect(() => {
    let active = true;
    Promise.all([getProfil(), getAgenda(), getTautan()])
      .then(([profilData, agendaData, tautanData]) => {
        if (!active) return;
        setProfil(profilData);
        setAgenda(agendaData.results ?? []);
        setTautan(tautanData);
      })
      .catch(() => {
        if (active) setGalat('Gagal memuat sebagian data. Pastikan backend berjalan di http://localhost:8000.');
      });
    return () => {
      active = false;
    };
  }, []);

  function ubahField(event) {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  }

  async function submitPesan(event) {
    event.preventDefault();
    setSending(true);
    setSukses('');
    setGalat('');
    try {
      await kirimPesan(form);
      setForm(FORM_KOSONG);
      setSukses('Terima kasih! Pesan Anda sudah terkirim dan akan segera kami tanggapi.');
    } catch (err) {
      setGalat(err.message || 'Gagal mengirim pesan. Silakan coba lagi.');
    } finally {
      setSending(false);
    }
  }

  const infoItems = profil
    ? [
        { icon: MapPin, label: 'Alamat', value: profil.address },
        { icon: Phone, label: 'Telepon', value: profil.phone },
        { icon: Mail, label: 'Email', value: profil.email },
      ]
    : [];

  const inputStyle = {
    width: '100%',
    padding: '11px 14px',
    borderRadius: 'var(--radius-md)',
    border: '2px solid var(--color-sky-tint)',
    fontSize: '0.92rem',
    backgroundColor: 'var(--color-white)',
    boxSizing: 'border-box',
  };

  return (
    <div style={{ paddingBottom: '56px' }}>
      {/* Header */}
      <section style={{ backgroundColor: 'var(--color-sky-tint)', padding: '56px 0' }}>
        <div className="container">
          <span
            style={{
              display: 'inline-block',
              backgroundColor: 'var(--color-white)',
              padding: '5px 14px',
              borderRadius: '999px',
              fontSize: '0.84rem',
              fontWeight: 600,
              marginBottom: '14px',
            }}
          >
            Kontak & PPDB
          </span>
          <h1 style={{ fontSize: 'clamp(1.9rem, 3.5vw, 2.6rem)', fontWeight: 800, marginBottom: '12px' }}>
            Hubungi Kami
          </h1>
          <p style={{ color: 'var(--color-text-muted)', maxWidth: '640px' }}>
            Silakan sampaikan pertanyaan, masukan, atau informasi penerimaan peserta didik baru
            melalui formulir atau kontak langsung di bawah ini.
          </p>
        </div>
      </section>

      <section className="container" style={{ paddingTop: '40px' }}>
        {galat && !sending && (
          <p style={{ color: '#B3261E', fontWeight: 600, marginBottom: '20px' }}>{galat}</p>
        )}

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
            gap: '28px',
            alignItems: 'start',
          }}
        >
          {/* Kolom kiri: informasi & agenda */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
            {/* Info kontak */}
            <div
              style={{
                backgroundColor: 'var(--color-white)',
                border: '2px solid var(--color-sky-tint)',
                borderRadius: 'var(--radius-md)',
                padding: '26px',
              }}
            >
              <h2 style={{ fontSize: '1.3rem', marginBottom: '18px' }}>Informasi Madrasah</h2>
              {infoItems.map((item) => (
                <div key={item.label} style={{ display: 'flex', gap: '12px', marginBottom: '16px' }}>
                  <item.icon size={20} style={{ color: 'var(--color-text-blue)', flexShrink: 0, marginTop: '2px' }} />
                  <div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)', fontWeight: 600 }}>
                      {item.label}
                    </div>
                    <div style={{ fontSize: '0.94rem', lineHeight: 1.55 }}>{item.value}</div>
                  </div>
                </div>
              ))}
              {profil?.website && (
                <div style={{ display: 'flex', gap: '12px' }}>
                  <ExternalLink size={20} style={{ color: 'var(--color-text-blue)', flexShrink: 0, marginTop: '2px' }} />
                  <div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)', fontWeight: 600 }}>
                      Website
                    </div>
                    <a
                      href={profil.website}
                      target="_blank"
                      rel="noreferrer"
                      style={{ fontSize: '0.94rem', color: 'var(--color-text-blue)', fontWeight: 600 }}
                    >
                      {profil.website}
                    </a>
                  </div>
                </div>
              )}
            </div>

            {/* Agenda */}
            <div
              style={{
                backgroundColor: 'var(--color-cream)',
                borderRadius: 'var(--radius-md)',
                padding: '26px',
              }}
            >
              <h2 style={{ fontSize: '1.3rem', marginBottom: '18px' }}>Agenda Terdekat</h2>
              {agenda.length === 0 ? (
                <p style={{ color: 'var(--color-text-muted)', fontSize: '0.92rem' }}>
                  Belum ada agenda.
                </p>
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                  {agenda.map((item) => (
                    <div key={item.id} style={{ display: 'flex', gap: '12px' }}>
                      <CalendarDays
                        size={20}
                        style={{ color: 'var(--color-text-blue)', flexShrink: 0, marginTop: '2px' }}
                      />
                      <div>
                        <div style={{ fontSize: '0.96rem', fontWeight: 700 }}>{item.title}</div>
                        <div style={{ fontSize: '0.86rem', color: 'var(--color-text-muted)' }}>
                          {formatDate(item.start_time)}
                          {item.location ? ` · ${item.location}` : ''}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Tautan terkait */}
            <div
              style={{
                backgroundColor: 'var(--color-white)',
                border: '2px solid var(--color-sky-tint)',
                borderRadius: 'var(--radius-md)',
                padding: '26px',
              }}
            >
              <h2 style={{ fontSize: '1.3rem', marginBottom: '18px' }}>Tautan Terkait</h2>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                {tautan.map((link) => (
                  <a
                    key={link.id}
                    href={link.url}
                    target="_blank"
                    rel="noreferrer"
                    style={{ color: 'var(--color-text-blue)', fontWeight: 600, fontSize: '0.94rem' }}
                  >
                    {link.title} →
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Kolom kanan: formulir pesan */}
          <form
            onSubmit={submitPesan}
            style={{
              backgroundColor: 'var(--color-white)',
              border: '2px solid var(--color-pastel-yellow)',
              borderRadius: 'var(--radius-md)',
              padding: '28px',
              display: 'flex',
              flexDirection: 'column',
              gap: '16px',
            }}
          >
            <h2 style={{ fontSize: '1.3rem' }}>Kirim Pesan</h2>

            {sukses && (
              <p
                style={{
                  backgroundColor: '#E6F4EA',
                  color: '#1E7B34',
                  padding: '12px 14px',
                  borderRadius: 'var(--radius-md)',
                  fontSize: '0.9rem',
                  fontWeight: 600,
                  margin: 0,
                }}
              >
                {sukses}
              </p>
            )}

            <label style={{ fontSize: '0.86rem', fontWeight: 600 }}>
              Nama Lengkap *
              <input
                name="name"
                value={form.name}
                onChange={ubahField}
                required
                style={{ ...inputStyle, marginTop: '6px' }}
              />
            </label>

            <label style={{ fontSize: '0.86rem', fontWeight: 600 }}>
              Email *
              <input
                type="email"
                name="email"
                value={form.email}
                onChange={ubahField}
                required
                style={{ ...inputStyle, marginTop: '6px' }}
              />
            </label>

            <label style={{ fontSize: '0.86rem', fontWeight: 600 }}>
              Subjek *
              <input
                name="subject"
                value={form.subject}
                onChange={ubahField}
                required
                style={{ ...inputStyle, marginTop: '6px' }}
              />
            </label>

            <label style={{ fontSize: '0.86rem', fontWeight: 600 }}>
              Pesan *
              <textarea
                name="body"
                value={form.body}
                onChange={ubahField}
                required
                rows={6}
                style={{ ...inputStyle, marginTop: '6px', resize: 'vertical' }}
              />
            </label>

            <button type="submit" className="btn btn-primary" disabled={sending}>
              {sending ? 'Mengirim…' : 'Kirim Pesan'}
            </button>
            <p style={{ fontSize: '0.78rem', color: 'var(--color-text-muted)', margin: 0 }}>
              Formulir ini dilindungi pembatasan pengiriman (maksimal 5 pesan/menit).
            </p>
          </form>
        </div>
      </section>
    </div>
  );
}
