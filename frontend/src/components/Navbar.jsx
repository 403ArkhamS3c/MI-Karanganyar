import { Link } from 'react-router-dom';

export default function Navbar() {
  return (
    <header style={{ backgroundColor: 'var(--color-white)', borderBottom: '1px solid var(--accent-pink-border)' }}>
      <div
        className="container"
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '20px',
          padding: '14px 0',
        }}
      >
        <Link
          to="/"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '12px',
            textDecoration: 'none',
          }}
        >
          <img
            src="/logo-mi.png"
            alt="Logo MI Muhammadiyah Karanganyar"
            style={{
              width: '44px',
              height: '44px',
              objectFit: 'contain',
              flexShrink: 0,
            }}
          />
          <div style={{ display: 'flex', flexDirection: 'column', lineHeight: 1.15 }}>
            <span style={{ fontWeight: 800, fontSize: '1.05rem', color: 'var(--accent-pink-text)' }}>
              MI Muhammadiyah Karanganyar
            </span>
            <span style={{ fontSize: '0.78rem', color: 'var(--color-text-muted)' }}>
              Madrasah Ibtidaiyah
            </span>
          </div>
        </Link>

        {/* Menu navigasi & tombol PPDB tetap di sisi kanan */}
      </div>
    </header>
  );
}