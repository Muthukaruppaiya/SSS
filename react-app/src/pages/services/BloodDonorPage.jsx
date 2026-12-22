import { Link } from 'react-router-dom'
import { useSiteImage } from '../../context/SiteImages'
import BloodDonorForm from '../../components/shared/BloodDonorForm'

export default function BloodDonorPage() {
  const { resolveImage } = useSiteImage()

  return (
    <>
      <section className="subpage-hero">
        <div className="subpage-hero-bg">
          <img src={resolveImage('/images/donateblood.jpg')} alt="" decoding="async" />
        </div>
        <div className="subpage-hero-blob" />
        <div className="container subpage-hero-content">
          <div className="subpage-breadcrumb">
            <Link to="/">Home</Link>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <polyline points="9 18 15 12 9 6" />
            </svg>
            <Link to="/services">Services</Link>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <polyline points="9 18 15 12 9 6" />
            </svg>
            <Link to="/services/blood-bank">Blood Bank</Link>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <polyline points="9 18 15 12 9 6" />
            </svg>
            <span>Blood Donor Registration</span>
          </div>
          <span className="subpage-badge">SSS Blood Bank · Voluntary Donor Registry</span>
          <h1 className="subpage-title">Blood Donor Registration</h1>
        </div>
      </section>

      <section className="subpage-section">
        <div className="container subpage-layout">
          <div className="subpage-main">
            <BloodDonorForm />
          </div>

          <div className="subpage-sidebar">
            <div className="sidebar-card">
              <img src={resolveImage('/images/pic3.jpg')} alt="SSS Blood Bank" className="sidebar-img" decoding="async" />
              <div className="sidebar-card-body">
                <h4>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M12 22a7 7 0 0 0 7-7c0-4.3-7-13-7-13S5 10.7 5 15a7 7 0 0 0 7 7z" />
                  </svg>{' '}
                  Donor Eligibility
                </h4>
                <div className="info-list">
                  <div className="info-list-item">
                    <div>
                      <strong>Age</strong>18 to 60 years
                    </div>
                  </div>
                  <div className="info-list-item">
                    <div>
                      <strong>Weight</strong>Not less than 45 kg
                    </div>
                  </div>
                  <div className="info-list-item">
                    <div>
                      <strong>Haemoglobin</strong>Not less than 12.5 g/dl
                    </div>
                  </div>
                  <div className="info-list-item">
                    <div>
                      <strong>24×7 Helpline</strong>+91 84899 33122 / 33126 / 33127
                    </div>
                  </div>
                  <div className="info-list-item">
                    <div>
                      <strong>Email</strong>bloodbank@shanthisocialservices.org
                    </div>
                  </div>
                </div>
                <p style={{ marginTop: '1rem' }}>
                  <Link to="/services/blood-bank" className="card-link">
                    ← Back to Blood Bank Details
                  </Link>
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
