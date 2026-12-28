import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { setAdminAuthenticated } from '../data/adminStorage';

export default function AdminLayout() {
  const navigate = useNavigate();

  const handleLogout = () => {
    setAdminAuthenticated(false);
    navigate('/admin/login', { replace: true });
  };

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', backgroundColor: '#FFF4F7' }}>
      <header className="site-header">
        <div className="container navbar-inner">
          <div className="brand-link">
            <img src="/logo-mi.png" alt="Logo MI Muhammadiyah Karanganyar" className="brand-logo" />
            <span className="brand-text">
              <span className="brand-title">Panel Admin</span>
              <span className="brand-subtitle">MI Muhammadiyah Karanganyar</span>
            </span>
          </div>

          <nav className="nav-links" aria-label="Navigasi admin">
            <NavLink to="/admin" end>Dashboard</NavLink>
            <NavLink to="/">Lihat Website</NavLink>
            <button
              type="button"
              onClick={handleLogout}
              className="btn btn-secondary"
              style={{ padding: '7px 14px', fontSize: '0.85rem' }}
            >
              Keluar
            </button>
          </nav>
        </div>
      </header>

      <main className="app-main container" style={{ padding: '32px 0' }}>
        <Outlet />
      </main>
    </div>
  );
}