import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { ChevronDown, Menu, Search, X } from 'lucide-react';
import { PROFILE_MENU_ITEMS } from '../data/siteData';

export default function Navbar() {
  const { pathname } = useLocation();
  const [profileOpen, setProfileOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const dropdownRef = useRef(null);

  const closeMenus = () => {
    setProfileOpen(false);
    setMobileOpen(false);
  };

  useEffect(() => {
    function handleOutsideClick(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setProfileOpen(false);
      }
    }
    function handleEscape(event) {
      if (event.key === 'Escape') closeMenus();
    }
    document.addEventListener('click', handleOutsideClick);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('click', handleOutsideClick);
      document.removeEventListener('keydown', handleEscape);
    };
  }, []);

  const isProfilActive = pathname.startsWith('/profil');

  return (
    <header className="site-header">
      <div className="topbar">
        <div className="container topbar__inner">
          <span>Madrasah Ibtidaiyah Muhammadiyah · Karanganyar, Jawa Tengah</span>
          <div className="topbar__links">
            <span>Terakreditasi A</span>
            <Link to="/kontak">Kontak</Link>
          </div>
        </div>
      </div>

      <div className="container site-header__inner">
        <Link to="/" className="brand-link" onClick={closeMenus}>
          <img
            src="/logo-mi.png"
            alt="Logo MI Muhammadiyah Karanganyar"
            className="brand-logo"
            width="128"
            height="128"
          />
          <span className="brand-text">
            <span className="brand-text__name">MI Muhammadiyah</span>
            <span className="brand-text__place">Karanganyar</span>
          </span>
        </Link>

        <button
          type="button"
          className="mobile-toggle"
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? 'Tutup navigasi' : 'Buka navigasi'}
          onClick={() => setMobileOpen((prev) => !prev)}
        >
          {mobileOpen ? <X size={20} /> : <Menu size={20} />}
        </button>

        <nav
          aria-label="Navigasi utama"
          className={`site-nav ${mobileOpen ? 'is-open' : ''}`}
        >
          <ul className="nav-list">
            <li>
              <NavLink
                to="/"
                end
                onClick={closeMenus}
                className={({ isActive }) => `nav-link ${isActive ? 'is-active' : ''}`}
              >
                Beranda
              </NavLink>
            </li>

            <li
              ref={dropdownRef}
              className="nav-dropdown"
              onMouseEnter={() => {
                if (window.innerWidth > 960) setProfileOpen(true);
              }}
              onMouseLeave={() => {
                if (window.innerWidth > 960) setProfileOpen(false);
              }}
            >
              <button
                type="button"
                className={`nav-link nav-dropdown-btn ${isProfilActive ? 'is-active' : ''}`}
                aria-expanded={profileOpen}
                aria-haspopup="true"
                onClick={() => setProfileOpen((prev) => !prev)}
              >
                Profil
                <ChevronDown
                  size={14}
                  className={profileOpen ? 'chevron is-open' : 'chevron'}
                  aria-hidden="true"
                />
              </button>

              <div className={`nav-dropdown-menu ${profileOpen ? 'is-open' : ''}`}>
                {PROFILE_MENU_ITEMS.map((item, index) => (
                  <Link
                    key={item.to}
                    to={item.to}
                    className="nav-dropdown-item"
                    onClick={closeMenus}
                  >
                    <span>{item.label}</span>
                    <span className="nav-dropdown-item__num">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                  </Link>
                ))}
              </div>
            </li>

            <li>
              <NavLink
                to="/berita"
                onClick={closeMenus}
                className={({ isActive }) => `nav-link ${isActive ? 'is-active' : ''}`}
              >
                Berita
              </NavLink>
            </li>

            <li>
              <NavLink
                to="/agenda"
                onClick={closeMenus}
                className={({ isActive }) => `nav-link ${isActive ? 'is-active' : ''}`}
              >
                Agenda
              </NavLink>
            </li>

            <li>
              <NavLink
                to="/kontak"
                onClick={closeMenus}
                className={({ isActive }) => `nav-link ${isActive ? 'is-active' : ''}`}
              >
                Kontak
              </NavLink>
            </li>

            <li>
              <Link
                to="/berita"
                className="nav-link nav-link--icon"
                aria-label="Cari berita"
                onClick={closeMenus}
              >
                <Search size={17} aria-hidden="true" />
              </Link>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
