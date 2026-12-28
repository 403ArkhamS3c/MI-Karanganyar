import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { ChevronDown, Menu, X } from 'lucide-react';

const LOGO_URL = '/logo-mi.png';

const PROFILE_ITEMS = [
  { label: 'Selayang Pandang', to: '/profil/selayang-pandang' },
  { label: 'Visi dan Misi', to: '/profil/visi-misi' },
  { label: 'Fasilitas Madrasah', to: '/profil/fasilitas' },
  { label: 'Layanan/Program Madrasah', to: '/profil/layanan-program' },
  { label: 'Civitas Akademika', to: '/profil/civitas-akademika' },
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
      setScrolled(window.scrollY > 36);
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
  const headerClass = [
    'site-header',
    !isHome || scrolled ? 'site-header--solid' : 'site-header--transparent',
    scrolled ? 'is-scrolled' : '',
    mobileOpen ? 'is-menu-open' : '',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <header className={headerClass}>
      <div className="container site-header__inner">
        <Link to="/" className="brand-link" onClick={closeMenus}>
          <span className="brand-logo-wrap">
            <img
              src={LOGO_URL}
              alt="Logo MI Muhammadiyah Karanganyar"
              className="brand-logo"
            />
          </span>
          <span className="brand-text">
            <span className="brand-text__top">MI Muhammadiyah</span>
            <span className="brand-text__bottom">Karanganyar</span>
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

        <nav aria-label="Navigasi utama" className="site-nav">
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
                if (window.innerWidth > 900) setProfileOpen(true);
              }}
              onMouseLeave={() => {
                if (window.innerWidth > 900) setProfileOpen(false);
              }}
            >
              <button
                type="button"
                className={`nav-dropdown-btn ${isProfilActive ? 'active' : ''}`}
                aria-expanded={profileOpen}
                aria-haspopup="menu"
                onClick={() => {
                  if (window.innerWidth > 900) {
                    setProfileOpen(true);
                  } else {
                    setProfileOpen((prev) => !prev);
                  }
                }}
              >
                Profil
                <ChevronDown
                  size={15}
                  className={profileOpen ? 'chevron is-open' : 'chevron'}
                />
              </button>

<<<<<<< HEAD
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
=======
              <div className={`nav-dropdown-menu ${profileOpen ? 'is-open' : ''}`}>
                <div className="nav-dropdown-menu__label">Tentang Madrasah</div>
                {PROFILE_ITEMS.map((item, index) => (
                  <Link
                    key={item.to}
                    to={item.to}
                    role="menuitem"
                    className="nav-dropdown-item"
                    onClick={closeMenus}
                  >
                    <span className="nav-dropdown-item__num">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    {item.label}
                  </Link>
                ))}
              </div>
>>>>>>> 157941a (feat(frontend): redesign semua halaman dengan tema 'Madrasah in Motion')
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
