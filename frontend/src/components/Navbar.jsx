import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Menu, X } from 'lucide-react';

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const navLinks = [
    { to: '/', label: 'Beranda' },
    { to: '/profil', label: 'Profil' },
    { to: '/akademik', label: 'Akademik' },
    { to: '/guru', label: 'Guru' },
    { to: '/prestasi', label: 'Prestasi' },
    { to: '/berita', label: 'Berita' },
    { to: '/galeri', label: 'Galeri' },
  ];

  return (
    <header
      style={{
        backgroundColor: 'var(--color-white)',
        borderBottom: '1px solid var(--color-sky-tint)',
        position: 'sticky',
        top: 0,
        zIndex: 50,
      }}
    >
      <div
        className="container"
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          height: '76px',
        }}
      >
        {/* Logo */}
        <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <div style={{ display: 'flex', gap: '4px' }}>
            <span style={{ width: 12, height: 12, borderRadius: 4, background: '#FFE7A3' }} />
            <span style={{ width: 12, height: 12, borderRadius: '50%', background: '#A9D8F5' }} />
            <span style={{ width: 12, height: 12, borderRadius: '50%', background: '#F28B82' }} />
          </div>
          <div>
            <strong style={{ display: 'block', fontSize: '1.05rem', letterSpacing: '-0.3px' }}>
              MI KARANGANYAR
            </strong>
            <span style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)' }}>
              Madrasah Ibtidaiyah
            </span>
          </div>
        </Link>

        {/* Menu Desktop */}
        <nav className="desktop-nav" style={{ display: 'flex', gap: '24px', alignItems: 'center' }}>
          {navLinks.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              style={({ isActive }) => ({
                fontSize: '0.92rem',
                fontWeight: isActive ? 700 : 500,
                color: isActive ? 'var(--color-text-blue)' : 'var(--color-text-muted)',
                borderBottom: isActive ? '2px solid var(--color-soft-blue)' : '2px solid transparent',
                paddingBottom: '4px',
              })}
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        {/* Tombol CTA */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <Link to="/kontak" className="btn btn-primary" style={{ padding: '10px 18px', fontSize: '0.88rem' }}>
            Info PPDB
          </Link>
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle Menu"
            style={{
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              color: 'var(--color-text-blue)',
              display: 'none',
            }}
            className="mobile-menu-btn"
          >
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Dropdown Mobile */}
      {menuOpen && (
        <div
          style={{
            backgroundColor: 'var(--color-white)',
            padding: '16px 24px 24px',
            borderTop: '1px solid var(--color-sky-tint)',
            display: 'flex',
            flexDirection: 'column',
            gap: '12px',
          }}
        >
          {navLinks.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              onClick={() => setMenuOpen(false)}
              style={{ fontWeight: 600, padding: '6px 0' }}
            >
              {item.label}
            </NavLink>
          ))}
        </div>
      )}
    </header>
  );
}