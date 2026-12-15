import { useEffect, useMemo, useState } from 'react';
import { getPengurus } from '../services/api';
import { initials } from '../utils/format';

const DEPARTMENTS = ['Semua', 'Kepala Madrasah', 'Wakil Kepala', 'Tata Usaha', 'Bendahara'];

/** Kelompokkan posisi pengurus untuk filter departemen. */
function getDepartment(position) {
  if (position.startsWith('Wakil')) return 'Wakil Kepala';
  if (position === 'Kepala Madrasah') return 'Kepala Madrasah';
  if (position.includes('Tata Usaha')) return 'Tata Usaha';
  return 'Bendahara';
}

export default function Teachers() {
  const [selectedDept, setSelectedDept] = useState('Semua');
  const [teachers, setTeachers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;
    getPengurus()
      .then((data) => active && setTeachers(data))
      .catch(() => active && setError('Gagal memuat data pengurus. Pastikan backend berjalan di http://localhost:8000.'))
      .finally(() => active && setLoading(false));
    return () => {
      active = false;
    };
  }, []);

  const withDept = useMemo(
    () => teachers.map((t) => ({ ...t, department: getDepartment(t.position) })),
    [teachers],
  );

  const filteredTeachers =
    selectedDept === 'Semua'
      ? withDept
      : withDept.filter((teacher) => teacher.department === selectedDept);

  return (
    <div style={{ paddingBottom: '56px' }}>
      {/* Header */}
      <section
        style={{
          backgroundColor: 'var(--color-sky-tint)',
          padding: '56px 0',
        }}
      >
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
            Tenaga Pendidik
          </span>
          <h1 style={{ fontSize: 'clamp(1.9rem, 3.5vw, 2.6rem)', fontWeight: 800, marginBottom: '12px' }}>
            Guru & Staf MI Karanganyar
          </h1>
          <p style={{ color: 'var(--color-text-muted)', maxWidth: '620px' }}>
            Didukung oleh guru kelas, pembina tahfidz, dan staf yang berdedikasi mendampingi
            proses belajar siswa.
          </p>
        </div>
      </section>

      {error && (
        <div className="container" style={{ paddingTop: '24px' }}>
          <p style={{ color: '#B3261E', fontWeight: 600 }}>{error}</p>
        </div>
      )}

      {/* Filter & Grid Guru */}
      <section className="container" style={{ paddingTop: '36px' }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', marginBottom: '32px' }}>
          {DEPARTMENTS.map((dept) => {
            const active = selectedDept === dept;
            return (
              <button
                key={dept}
                onClick={() => setSelectedDept(dept)}
                className="btn"
                style={{
                  padding: '9px 16px',
                  fontSize: '0.88rem',
                  backgroundColor: active ? 'var(--color-pastel-yellow)' : 'var(--color-white)',
                  borderColor: active ? 'var(--color-pastel-yellow)' : 'var(--color-sky-tint)',
                }}
              >
                {dept}
              </button>
            );
          })}
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
            gap: '24px',
          }}
        >
          {(loading ? Array.from({ length: 6 }) : filteredTeachers).map((teacher, index) => (
            <div
              key={teacher?.id ?? index}
              style={{
                backgroundColor: 'var(--color-white)',
                border: '1px solid var(--color-sky-tint)',
                borderRadius: 'var(--radius-md)',
                overflow: 'hidden',
                boxShadow: 'var(--shadow-soft)',
              }}
            >
              {loading ? (
                <div style={{ width: '100%', height: '240px', backgroundColor: 'var(--color-sky-tint)' }} />
              ) : teacher.photo ? (
                <img
                  src={teacher.photo}
                  alt={teacher.name}
                  style={{ width: '100%', height: '240px', objectFit: 'cover', display: 'block' }}
                />
              ) : (
                <div
                  aria-hidden="true"
                  style={{
                    width: '100%',
                    height: '240px',
                    background: 'linear-gradient(135deg, var(--color-sky-tint), var(--color-cream))',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '2.6rem',
                    fontWeight: 800,
                    color: 'var(--color-text-blue)',
                  }}
                >
                  {initials(teacher.name)}
                </div>
              )}
              <div style={{ padding: '20px' }}>
                <span
                  style={{
                    display: 'inline-block',
                    backgroundColor: 'var(--color-cream)',
                    padding: '4px 10px',
                    borderRadius: '999px',
                    fontSize: '0.76rem',
                    fontWeight: 600,
                    marginBottom: '8px',
                  }}
                >
                  {loading ? 'Memuat…' : teacher.department}
                </span>
                <h3 style={{ fontSize: '1.08rem', marginBottom: '4px' }}>
                  {loading ? 'Memuat…' : teacher.name}
                </h3>
                <p style={{ fontSize: '0.9rem', color: 'var(--color-text-muted)' }}>
                  {loading ? '' : teacher.position}
                </p>
                {!loading && teacher.period && (
                  <p style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)', marginTop: '4px' }}>
                    Periode {teacher.period}
                  </p>
                )}
              </div>
            </div>
          ))}
        </div>

        {!loading && !error && filteredTeachers.length === 0 && (
          <p style={{ color: 'var(--color-text-muted)', textAlign: 'center', padding: '32px 0' }}>
            Tidak ada pengurus pada kategori ini.
          </p>
        )}
      </section>
    </div>
  );
}
