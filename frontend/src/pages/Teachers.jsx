import { useState } from 'react';
import { teachersData } from '../data/dummyData';

export default function Teachers() {
  const [selectedDept, setSelectedDept] = useState('Semua');

  const departments = [
    'Semua',
    'Pimpinan & Manajemen',
    'Bidang Keagamaan',
    'Guru Kelas & Mata Pelajaran',
  ];

  const filteredTeachers =
    selectedDept === 'Semua'
      ? teachersData
      : teachersData.filter((teacher) => teacher.department === selectedDept);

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

      {/* Filter & Grid Guru */}
      <section className="container" style={{ paddingTop: '36px' }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', marginBottom: '32px' }}>
          {departments.map((dept) => {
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
          {filteredTeachers.map((teacher) => (
            <div
              key={teacher.id}
              style={{
                backgroundColor: 'var(--color-white)',
                border: '1px solid var(--color-sky-tint)',
                borderRadius: 'var(--radius-md)',
                overflow: 'hidden',
                boxShadow: 'var(--shadow-soft)',
              }}
            >
              <img
                src={teacher.photo}
                alt={teacher.name}
                style={{ width: '100%', height: '240px', objectFit: 'cover', display: 'block' }}
              />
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
                  {teacher.department}
                </span>
                <h3 style={{ fontSize: '1.08rem', marginBottom: '4px' }}>{teacher.name}</h3>
                <p style={{ fontSize: '0.9rem', color: 'var(--color-text-muted)' }}>{teacher.role}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}