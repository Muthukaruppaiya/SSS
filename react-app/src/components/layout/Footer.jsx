import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'

export default function Footer() {
  const [showTop, setShowTop] = useState(false)

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 400)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <footer className="footer sakthi-footer">
      <div className="container">
        <div className="footer-grid sakthi-footer-grid">
          <div className="footer-col">
            <h4>Main Menu</h4>
            <ul>
              <li><Link to="/">Home</Link></li>
              <li><Link to="/about">About Us</Link></li>
              <li><Link to="/services">Services</Link></li>
              <li><Link to="/career">Career</Link></li>
              <li><Link to="/contact">Contact Us</Link></li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Medical Wings</h4>
            <ul>
              <li><Link to="/services/pharmacy">Pharmacy</Link></li>
              <li><Link to="/services/radiology">Radiology</Link></li>
              <li><Link to="/services/dialysis">Dialysis</Link></li>
              <li><Link to="/services/diagnostic-centre">Diagnostic Centre</Link></li>
              <li><Link to="/services/blood-bank">Blood Bank</Link></li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Social Wings</h4>
            <ul>
              <li><Link to="/services/canteen">Canteen</Link></li>
              <li><Link to="/services/petrol-bunk">Petrol Bunk</Link></li>
              <li><Link to="/services/crematorium">Crematorium</Link></li>
              <li><Link to="/services/opticare">Opticare</Link></li>
              <li><Link to="/services/cdp-school">CDP School</Link></li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Our Wings</h4>
            <ul>
              <li><Link to="/services/medical-centre">Medical Centre</Link></li>
              <li><Link to="/services/project-division">Project Division</Link></li>
              <li><Link to="/#timeline">Our Journey</Link></li>
              <li><Link to="/#calculator">Savings Calculator</Link></li>
              <li>
                <a href="https://www.shanthisocialservices.org/profile.html" target="_blank" rel="noreferrer">
                  View Profile
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom sakthi-footer-bottom">
          <p className="footer-copy">&copy; {new Date().getFullYear()} Shanthi Social Services. All Rights Reserved.</p>
          <button
            type="button"
            className={`back-to-top${showTop ? ' visible' : ''}`}
            aria-label="Back to top"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="18 15 12 9 6 15" />
            </svg>
          </button>
        </div>
      </div>
    </footer>
  )
}
