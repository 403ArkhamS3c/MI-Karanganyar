import { useState } from 'react';
import { useNavigate, Navigate } from 'react-router-dom';
import { isAdminAuthenticated, setAdminAuthenticated } from '../data/adminStorage';

export default function AdminLogin() {
  const navigate = useNavigate();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  if (isAdminAuthenticated()) {
    return <Navigate to="/admin" replace />;
  }

  const handleSubmit = (e) => {
    e.preventDefault();
    if (username.trim() === 'admin' && password === 'mi12345') {
      setAdminAuthenticated(true);
      navigate('/admin', { replace: true });
      return;
    }
    setError('Username atau password salah. Gunakan demo: admin / mi12345');
  };

  return (
    <section
      style={{
        minHeight: '100vh',
        display: 'grid',
        placeItems: 'center',
        padding: '24px',
        backgroundColor: '#F8FAFC',
      }}
    >
      <div
        className="card-pink"
        style={{
          width: 'min(420px, 100%)',
          padding: '32px 28px',
          backgroundColor: '#FFFFFF',
          border: '1px solid #E2E8F0',
          borderRadius: '16px',
          boxShadow: '0 10px 25px rgba(15, 23, 42, 0.06)',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '16px' }}>
          <img
            src="/logo-mi.png"
            alt="Logo MI Muhammadiyah Karanganyar"
            style={{ width: '36px', height: '36px', objectFit: 'contain' }}
          />
          <span
            className="badge-pink"
            style={{
              backgroundColor: '#EFF6FF',
              color: '#1D4ED8',
              borderColor: '#BFDBFE',
            }}
          >
            Akses Pengelola
          </span>
        </div>

        <h1 style={{ margin: '0 0 6px', fontSize: '1.5rem', color: '#0F172A' }}>
          Login Admin Madrasah
        </h1>
        <p style={{ margin: '0 0 22px', color: '#475569', fontSize: '0.92rem' }}>
          Kelola berita, pengumuman, dan informasi MI Muhammadiyah Karanganyar.
        </p>

        <form onSubmit={handleSubmit} style={{ display: 'grid', gap: '16px' }}>
          <label style={{ display: 'grid', gap: '6px', fontWeight: 600, fontSize: '0.9rem', color: '#1E293B' }}>
            Username
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="admin"
              required
              style={{
                padding: '10px 12px',
                borderRadius: '10px',
                border: '1px solid #CBD5E1',
                outlineColor: '#1D4ED8',
                fontSize: '0.95rem',
              }}
            />
          </label>

          <label style={{ display: 'grid', gap: '6px', fontWeight: 600, fontSize: '0.9rem', color: '#1E293B' }}>
            Password
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              required
              style={{
                padding: '10px 12px',
                borderRadius: '10px',
                border: '1px solid #CBD5E1',
                outlineColor: '#1D4ED8',
                fontSize: '0.95rem',
              }}
            />
          </label>

          {error && (
            <div
              style={{
                color: '#991B1B',
                backgroundColor: '#FEF2F2',
                border: '1px solid #FECACA',
                padding: '10px 12px',
                borderRadius: '10px',
                fontSize: '0.88rem',
              }}
            >
              {error}
            </div>
          )}

          <button
            type="submit"
            className="btn btn-primary"
            style={{
              marginTop: '4px',
              backgroundColor: '#1D4ED8',
              color: '#FFFFFF',
              border: 'none',
              padding: '12px',
              borderRadius: '10px',
              fontWeight: 700,
              cursor: 'pointer',
            }}
          >
            Masuk Dashboard
          </button>
        </form>
      </div>
    </section>
  );
}