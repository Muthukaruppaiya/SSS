import { useState, useEffect } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { OFFICIAL_DIVISIONS } from '../../data/services'
import { publicAsset } from '../../publicAsset'

export default function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [servicesOpen, setServicesOpen] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setMenuOpen(false)
    setServicesOpen(false)
    document.body.style.overflow = ''
  }, [location.pathname, location.hash])

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth > 991) setMenuOpen(false)
    }
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [])

  const openMenu = () => {
    setMenuOpen(true)
    document.body.style.overflow = 'hidden'
  }

  const closeMenu = () => {
    setMenuOpen(false)
    document.body.style.overflow = ''
  }

  const isServicesActive = location.pathname.startsWith('/services')
  const linkClass = ({ isActive }) => `nav-link${isActive ? ' active' : ''}`

  return (
    <header className={`header${scrolled ? ' scrolled sticky-on' : ''}`} id="siteHeader">
      <div className="header-wrap">
        <div className="header-nav">
          <div className="nav-container">
            <Link to="/" className="site-logo">
              <img src={publicAsset('/images/logo.jpg')} alt="Shanthi Social Services" className="site-logo-img" />
            </Link>

            <nav className="nav-menu" aria-label="Main navigation">
              <ul>
                <li>
                  <NavLink to="/" end className={linkClass}>Home</NavLink>
                </li>
                <li>
                  <NavLink to="/about" className={linkClass}>About us</NavLink>
                </li>
                <li
                  className={`has-dropdown${servicesOpen ? ' open' : ''}`}
                  onMouseEnter={() => setServicesOpen(true)}
                  onMouseLeave={() => setServicesOpen(false)}
                >
                  <Link
                    to="/services"
                    className={`nav-link${isServicesActive ? ' active' : ''}`}
                    onClick={() => setServicesOpen(false)}
                  >
                    Services
                    <svg className="nav-caret" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
                      <polyline points="6 9 12 15 18 9" />
                    </svg>
                  </Link>
                  <ul className="nav-dropdown">
                    {OFFICIAL_DIVISIONS.map((d) => (
                      <li key={d.slug}>
                        <Link to={d.path}>{d.title}</Link>
                      </li>
                    ))}
                  </ul>
                </li>
                <li>
                  <NavLink to="/career" className={linkClass}>Career</NavLink>
                </li>
                <li>
                  <NavLink to="/contact" className={linkClass}>Contact</NavLink>
                </li>
              </ul>
            </nav>

            <button
              className={`menu-toggle${menuOpen ? ' open' : ''}`}
              aria-label="Toggle menu"
              aria-expanded={menuOpen}
              onClick={() => (menuOpen ? closeMenu() : openMenu())}
              type="button"
            >
              <span /><span /><span />
            </button>
          </div>

          <div className="contact-btn">
            <a
              href="https://www.shanthisocialservices.org/profile.html"
              target="_blank"
              rel="noreferrer"
              className="header-profile-btn"
            >
              <span className="profile-copy">
                <span className="profile-kicker">View</span>
                <span className="profile-title">Profile</span>
              </span>
              <span className="profile-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                  <polyline points="7 10 12 15 17 10" />
                  <line x1="12" y1="15" x2="12" y2="3" />
                </svg>
              </span>
            </a>
          </div>
        </div>
      </div>

      <div className={`mobile-menu${menuOpen ? ' menu-on' : ''}`} aria-hidden={!menuOpen}>
        <button className="mobile-close" aria-label="Close menu" onClick={closeMenu} type="button">
          <span /><span />
        </button>
        <Link to="/" className="mobile-logo" onClick={closeMenu}>
          <img src={publicAsset('/images/logo.jpg')} alt="Shanthi Social Services" />
        </Link>
        <nav className="mobile-nav" aria-label="Mobile navigation">
          <ul>
            <li><NavLink to="/" end onClick={closeMenu}>Home</NavLink></li>
            <li><NavLink to="/about" onClick={closeMenu}>About us</NavLink></li>
            <li><NavLink to="/services" onClick={closeMenu}>Services</NavLink></li>
            {OFFICIAL_DIVISIONS.map((d) => (
              <li key={d.slug} className="mobile-sublink">
                <Link to={d.path} onClick={closeMenu}>{d.title}</Link>
              </li>
            ))}
            <li><NavLink to="/career" onClick={closeMenu}>Career</NavLink></li>
            <li><NavLink to="/contact" onClick={closeMenu}>Contact</NavLink></li>
          </ul>
        </nav>
        <div className="mobile-profile">
          <a href="https://www.shanthisocialservices.org/profile.html" target="_blank" rel="noreferrer">Profile</a>
        </div>
      </div>
      <div
        className={`mobile-overlay${menuOpen ? ' active' : ''}`}
        onClick={closeMenu}
        onKeyDown={() => {}}
        role="presentation"
      />
    </header>
  )
}
