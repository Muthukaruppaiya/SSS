import { Link } from 'react-router-dom'
import { SERVICES, OFFICIAL_DIVISIONS } from '../data/services'
import { publicAsset } from '../publicAsset'

export default function ServicesPage() {
  return (
    <>
      <section className="subpage-hero">
        <div className="subpage-hero-bg">
          <img src={publicAsset('/images/medicalcenterbanner.jpg')} alt="" />
        </div>
        <div className="subpage-hero-blob" />
        <div className="container subpage-hero-content">
          <div className="subpage-breadcrumb">
            <Link to="/">Home</Link>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <polyline points="9 18 15 12 9 6" />
            </svg>
            <span>Services</span>
          </div>
          <span className="subpage-badge">Selfless Service · Not for Profit</span>
          <h1 className="subpage-title">Our Service Divisions</h1>
        </div>
      </section>

      <section className="subpage-section">
        <div className="container">
          <div className="section-title text-center" style={{ marginBottom: '2.5rem' }}>
            <span className="title-tag">Shanthi Social Services</span>
            <h2 className="title">Twelve Divisions Serving the Public</h2>
            <p>
              High quality educational, medical and day-to-day services. The Trust does not Solicit, Request or Accept
              any Donation.
            </p>
          </div>

          <div className="services-grid">
            {SERVICES.map((s) => (
              <div className="service-card" key={s.slug}>
                <div className="service-card-bar" />
                <div className="card-img-wrap">
                  <img src={s.image} alt={s.title} />
                  <div className="card-img-overlay" />
                </div>
                <div className="card-body">
                  <div className="card-tag">{s.tag}</div>
                  <h3>{s.title}</h3>
                  <p>{s.desc}</p>
                  <Link to={s.path} className="card-link">
                    View Details
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                      <polyline points="9 18 15 12 9 6" />
                    </svg>
                  </Link>
                </div>
              </div>
            ))}
          </div>

          <div className="content-block official-copy" style={{ marginTop: '3rem' }}>
            <h2>Division Directory</h2>
            <ul className="official-divisions-list">
              {OFFICIAL_DIVISIONS.map((d) => (
                <li key={d.slug}>
                  <Link to={d.path}>
                    <strong>{d.title}</strong>
                  </Link>
                  {' — '}
                  {d.desc}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </>
  )
}
