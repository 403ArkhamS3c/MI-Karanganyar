import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';

const LOGO_URL = '/logo-mi.png';

const PROFILE_ITEMS = [
  { label: 'Selayang Pandang', to: '/profil#selayang-pandang' },
  { label: 'Visi dan Misi', to: '/profil#visi-misi' },
  { label: 'Fasilitas Madrasah', to: '/profil#fasilitas' },
  { label: 'Layanan/Program Madrasah', to: '/profil#layanan-program' },
  { label: 'Civitas Akademika', to: '/profil#civitas-akademika' },
];

const PROFILE_MENU = [
  { label: 'Selayang Pandang', to: '/profil/selayang-pandang' },
  { label: 'Visi dan Misi', to: '/profil/visi-misi' },
  { label: 'Fasilitas Madrasah', to: '/profil/fasilitas' },
  { label: 'Layanan/Program Madrasah', to: '/profil/layanan-program' },
  { label: 'Civitas Akademika', to: '/profil/civitas-akademika' },
];

export default function Navbar() {
  const { pathname, hash } = useLocation();
  const [profileOpen, setProfileOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const dropdownRef = useRef(null);

  const isHome = pathname === '/';

  useEffect(() => {
    setProfileOpen(false);
    setMobileOpen(false);
  }, [pathname, hash]);

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 40);
    }
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    function handleOutsideClick(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setProfileOpen(false);
      }
    }
    function handleEscape(event) {
      if (event.key === 'Escape') {
        setProfileOpen(false);
        setMobileOpen(false);
      }
    }
    document.addEventListener('mousedown', handleOutsideClick);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
      document.removeEventListener('keydown', handleEscape);
    };
  }, []);

  const isProfilActive = pathname.startsWith('/profil');
  const headerClass =
    !isHome || scrolled ? 'site-header site-header--solid' : 'site-header';

  return (
    <header className={headerClass}>
      <div className="container site-header__inner">
        <Link to="/" className="brand-link">
          <img
            src={LOGO_URL}
            alt="Logo MI Muhammadiyah Karanganyar"
            className="brand-logo"
          />
          <span>MI Muhammadiyah Karanganyar</span>
        </Link>

        <button
          type="button"
          className="mobile-toggle"
          aria-expanded={mobileOpen}
          aria-label="Buka navigasi"
          onClick={() => setMobileOpen((prev) => !prev)}
        >
          Menu
        </button>

        <nav aria-label="Navigasi utama">
          <ul className={`nav-list ${mobileOpen ? 'open' : ''}`}>
            <li>
              <NavLink
                to="/"
                end
                className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
              >
                Beranda
              </NavLink>
            </li>

            <li
              ref={dropdownRef}
              className="nav-dropdown"
              onMouseEnter={() => {
                if (window.innerWidth > 820) setProfileOpen(true);
              }}
              onMouseLeave={() => {
                if (window.innerWidth > 820) setProfileOpen(false);
              }}
            >
              <button
                type="button"
                className={`nav-dropdown-btn ${isProfilActive ? 'active' : ''}`}
                aria-expanded={profileOpen}
                aria-haspopup="menu"
                onClick={() => setProfileOpen((prev) => !prev)}
              >
                Profil <span aria-hidden="true">v</span>
              </button>

              {profileOpen && (
                <div className="nav-dropdown-menu" role="menu">
                  {PROFILE_ITEMS.map((item) => (
                    <Link
                      key={item.to}
                      to={item.to}
                      role="menuitem"
                      className="nav-dropdown-item"
                      onClick={() => {
                        setProfileOpen(false);
                        setMobileOpen(false);
                      }}
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              )}
            </li>

            <li>
              <NavLink
                to="/berita"
                className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
              >
                Berita
              </NavLink>
            </li>

            <li>
              <NavLink
                to="/agenda"
                className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
              >
                Agenda
              </NavLink>
            </li>

            <li>
              <NavLink
                to="/kontak"
                className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
              >
                Kontak
              </NavLink>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}