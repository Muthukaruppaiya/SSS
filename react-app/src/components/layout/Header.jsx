import { useState, useEffect } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { OFFICIAL_DIVISIONS } from '../../data/services'
import { useSiteImage } from '../../context/SiteImages'
import ServiceIcon from '../shared/ServiceIcon'

const ABOUT_LINKS = [
  {
    to: '/about/founder',
    label: 'The Founder',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="8" r="4" />
        <path d="M4 21v-1a6 6 0 0 1 6-6h4a6 6 0 0 1 6 6v1" />
      </svg>
    ),
  },
  {
    to: '/about/journey',
    label: 'Our Journey',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="6" cy="19" r="2" />
        <circle cx="18" cy="5" r="2" />
        <path d="M8 19h8.5a3.5 3.5 0 0 0 0-7h-9a3.5 3.5 0 0 1 0-7H16" />
      </svg>
    ),
  },
]

export default function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [servicesOpen, setServicesOpen] = useState(false)
  const [aboutOpen, setAboutOpen] = useState(false)
  const location = useLocation()
  const { resolveImage } = useSiteImage()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setMenuOpen(false)
    setServicesOpen(false)
    setAboutOpen(false)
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
  const isAboutActive = location.pathname.startsWith('/about')
  const linkClass = ({ isActive }) => `nav-link${isActive ? ' active' : ''}`

  return (
    <header className={`header${scrolled ? ' scrolled sticky-on' : ''}`} id="siteHeader">
      <div className="header-wrap">
        <div className="header-nav">
          <div className="nav-container">
            <Link to="/" className="site-logo">
              <img src={resolveImage('/images/logo.png')} alt="Shanthi Social Services" className="site-logo-img" />
            </Link>

            <nav className="nav-menu" aria-label="Main navigation">
              <ul>
                <li>
                  <NavLink to="/" end className={linkClass}>Home</NavLink>
                </li>
                <li
                  className={`has-dropdown${aboutOpen ? ' open' : ''}`}
                  onMouseEnter={() => setAboutOpen(true)}
                  onMouseLeave={() => setAboutOpen(false)}
                >
                  <Link
                    to="/about"
                    className={`nav-link${isAboutActive ? ' active' : ''}`}
                    onClick={() => setAboutOpen(false)}
                  >
                    About us
                    <svg className="nav-caret" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
                      <polyline points="6 9 12 15 18 9" />
                    </svg>
                  </Link>
                  <ul className="nav-dropdown">
                    {ABOUT_LINKS.map((item) => (
                      <li key={item.to}>
                        <Link to={item.to} className="dropdown-item-link" onClick={() => setAboutOpen(false)}>
                          <span className="dropdown-item-icon">{item.icon}</span>
                          <span className="dropdown-item-title">{item.label}</span>
                        </Link>
                      </li>
                    ))}
                  </ul>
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
                        <Link to={d.path} className="dropdown-item-link">
                          <span className="dropdown-item-icon">
                            <ServiceIcon slug={d.slug} size={18} />
                          </span>
                          <span className="dropdown-item-title">{d.title}</span>
                        </Link>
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
        </div>
      </div>

      <div className={`mobile-menu${menuOpen ? ' menu-on' : ''}`} aria-hidden={!menuOpen}>
        <button className="mobile-close" aria-label="Close menu" onClick={closeMenu} type="button">
          <span /><span />
        </button>
        <Link to="/" className="mobile-logo" onClick={closeMenu}>
          <img src={resolveImage('/images/logo.png')} alt="Shanthi Social Services" />
        </Link>
        <nav className="mobile-nav" aria-label="Mobile navigation">
          <ul>
            <li><NavLink to="/" end onClick={closeMenu}>Home</NavLink></li>
            <li><NavLink to="/about" onClick={closeMenu}>About us</NavLink></li>
            {ABOUT_LINKS.map((item) => (
              <li key={item.to} className="mobile-sublink">
                <Link to={item.to} onClick={closeMenu} style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
                  {item.icon}
                  <span>{item.label}</span>
                </Link>
              </li>
            ))}
            <li><NavLink to="/services" onClick={closeMenu}>Services</NavLink></li>
            {OFFICIAL_DIVISIONS.map((d) => (
              <li key={d.slug} className="mobile-sublink">
                <Link to={d.path} onClick={closeMenu} style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
                  <ServiceIcon slug={d.slug} size={16} />
                  <span>{d.title}</span>
                </Link>
              </li>
            ))}
            <li><NavLink to="/career" onClick={closeMenu}>Career</NavLink></li>
            <li><NavLink to="/contact" onClick={closeMenu}>Contact</NavLink></li>
          </ul>
        </nav>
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
