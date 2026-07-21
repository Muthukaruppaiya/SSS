import { Link } from 'react-router-dom'
import { publicAsset } from '../publicAsset'
import { useToast } from '../components/shared/Toast'
import { OFFICIAL_DIVISIONS } from '../data/services'

const divisions = [
  {
    name: 'Project Division',
    rows: [
      ['Landline', '+91 422 2205500'],
      ['Mobile', '+91 8489933108'],
    ],
  },
  {
    name: 'Petrol Bunk',
    rows: [
      ['Landline', '+91 422 2592425 / 2205500'],
      ['Mobile', '+91 8489933141 / 8489933142'],
      ['Mail ID', 'petrolbunk@shanthisocialservices.org'],
    ],
  },
  {
    name: 'Pharmacy',
    rows: [
      ['Landline', '+91 422 2205525'],
      ['Mobile', '+91 8489933155 / 8489933156 / 8489933157 / 8489933158'],
      ['Mail ID', 'pharmacy@shanthisocialservices.org'],
    ],
  },
  {
    name: 'Diagnostic Centre',
    rows: [
      ['Landline', '+91 422 2205500'],
      ['Mobile', '+91 8489933111 / 8489933133'],
      ['Mail ID', 'lab@shanthisocialservices.org'],
    ],
  },
  {
    name: 'Medical Centre',
    rows: [
      ['Landline', '+91 422 2205500'],
      ['Mobile', '+91 8489933111 / 8489933133'],
      ['Mail ID', 'medicalcentre@shanthisocialservices.org'],
    ],
  },
  {
    name: 'Blood Bank',
    rows: [
      ['Landline', '+91 422 2205500'],
      ['Mobile', '+91 8489933122 / 8489933126 / 8489933127'],
      ['Mail ID', 'bloodbank@shanthisocialservices.org'],
    ],
  },
  {
    name: 'Radiology Services',
    rows: [
      ['Landline', '+91 422 2205500'],
      ['Mobile', '+91 8489933125 / 8489933130'],
      ['Mail ID', 'radiology@shanthisocialservices.org'],
    ],
  },
  {
    name: 'Canteen',
    rows: [
      ['Landline', '+91 422 2205500'],
      ['Mobile', '+91 8489933163 / 8489933164'],
    ],
  },
  {
    name: 'LPG Crematorium',
    rows: [
      ['Landline', '+91 422 2573723 / 2205500'],
      ['Mobile', '+91 8489933188'],
    ],
  },
  {
    name: 'Dialysis Services',
    rows: [
      ['Landline', '+91 422 2205500'],
      ['Mobile', '+91 8489933135'],
    ],
  },
  {
    name: 'Opticare Division',
    rows: [
      ['SNR Landline', '+91 422 2205500'],
      ['SNR Mobile', '+91 8489933136'],
      ['SBC Mobile', '+91 8489911400'],
      ['Mail ID', 'opticare@shanthisocialservices.org'],
    ],
  },
]

const feedbackDivisions = [
  'Project',
  'Medical Centre',
  'Pharmacy',
  'Diagnostic Centre',
  'Radiology',
  'Dialysis',
  'Blood Bank',
  'Opticare',
  'Canteen',
  'LPG Crematorium',
  'Petrol Bunk',
]

const MAP_EMBED =
  'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3916.634870425126!2d77.01777247583857!3d10.991054355201119!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ba859f97d3f0a0d%3A0xe54e3d93b3b44b64!2sShanthi%20Social%20Services!5e0!3m2!1sen!2sin!4v1716200000000!5m2!1sen!2sin'
const MAP_LINK = 'https://www.google.com/maps/search/?api=1&query=Shanthi+Social+Services+Singanallur+Coimbatore'

export default function ContactPage() {
  const { showToast } = useToast()

  const handleFeedbackSubmit = (e) => {
    e.preventDefault()
    showToast('Thank you! Your feedback has been submitted.', 'success')
    e.target.reset()
  }

  return (
    <>
      <section className="subpage-hero">
        <div className="subpage-hero-bg">
          <img src={publicAsset('/images/1.png')} alt="" />
        </div>
        <div className="subpage-hero-blob" />
        <div className="container subpage-hero-content">
          <div className="subpage-breadcrumb">
            <Link to="/">Home</Link>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <polyline points="9 18 15 12 9 6" />
            </svg>
            <span>Contact</span>
          </div>
          <span className="subpage-badge">Get in Touch</span>
          <h1 className="subpage-title">Contact &amp; Feedback</h1>
        </div>
      </section>

      <section className="subpage-section contact-page-section">
        <div className="container contact-page-container">
          {/* 1. Division directory first */}
          <div className="contact-directory">
            <div className="section-title text-center" style={{ marginBottom: '2rem' }}>
              <span className="title-tag">Directory</span>
              <h2 className="title">Division-Wise Contacts</h2>
              <p>Reach the right wing directly for faster support.</p>
            </div>
            <div className="contact-dir-grid">
              {divisions.map((d) => {
                const match = OFFICIAL_DIVISIONS.find((o) =>
                  d.name.toLowerCase().includes(o.title.split(' ')[0].toLowerCase()) ||
                  o.title.toLowerCase().includes(d.name.split(' ')[0].toLowerCase()),
                )
                return (
                  <div className="contact-dir-card" key={d.name}>
                    <div className="dir-card-top">
                      <h4>{d.name}</h4>
                      {match && (
                        <Link to={match.path} className="dir-link">
                          View →
                        </Link>
                      )}
                    </div>
                    <ul className="dir-rows">
                      {d.rows.map(([label, value], i) => (
                        <li key={`${d.name}-${i}`}>
                          {label && <span className="dir-label">{label}</span>}
                          {value.includes('@') ? (
                            <a href={`mailto:${value}`}>{value}</a>
                          ) : value.startsWith('+') || value.includes('84899') || value.includes('422') ? (
                            <a href={`tel:${value.replace(/[^\d+]/g, '')}`}>{value}</a>
                          ) : (
                            <span>{value}</span>
                          )}
                        </li>
                      ))}
                    </ul>
                  </div>
                )
              })}
            </div>
          </div>

          {/* 2. Map + Feedback form */}
          <div className="contact-duo">
            <div className="contact-duo-card map-card">
              <div className="contact-duo-head">
                <div>
                  <span className="duo-eyebrow">Find Us</span>
                  <h3>Location Map</h3>
                </div>
                <a
                  className="maps-open-btn"
                  href={MAP_LINK}
                  target="_blank"
                  rel="noreferrer"
                >
                  Open in Maps
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" width="14" height="14">
                    <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                    <polyline points="15 3 21 3 21 9" />
                    <line x1="10" y1="14" x2="21" y2="3" />
                  </svg>
                </a>
              </div>
              <div className="contact-map-frame">
                <iframe
                  src={MAP_EMBED}
                  title="Shanthi Social Services Google Maps"
                  loading="lazy"
                  allowFullScreen
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
              <p className="map-address-note">
                S.F.No. 128/2 (2249), Trichy Road, Singanallur, Coimbatore – 641 005, Tamil Nadu, India
              </p>
            </div>

            <div className="contact-duo-card form-card">
              <div className="contact-duo-head">
                <div>
                  <span className="duo-eyebrow">Write to Us</span>
                  <h3>Feedback / Suggestions</h3>
                </div>
              </div>
              <form className="contact-feedback-form" onSubmit={handleFeedbackSubmit}>
                <div className="form-row-2">
                  <div className="form-field">
                    <label className="form-label" htmlFor="contactname">Name *</label>
                    <input type="text" id="contactname" name="contactname" className="form-input" placeholder="Your full name" required />
                  </div>
                  <div className="form-field">
                    <label className="form-label" htmlFor="phone">Phone *</label>
                    <input type="tel" id="phone" name="phone" className="form-input" placeholder="10-digit mobile" required />
                  </div>
                </div>
                <div className="form-field">
                  <label className="form-label" htmlFor="email">Email</label>
                  <input type="email" id="email" name="email" className="form-input" placeholder="you@example.com" />
                </div>
                <div className="form-field">
                  <label className="form-label" htmlFor="division">Division *</label>
                  <select id="division" name="division" className="form-select" defaultValue="" required>
                    <option value="" disabled>Select division</option>
                    {feedbackDivisions.map((d) => (
                      <option key={d} value={d}>{d}</option>
                    ))}
                  </select>
                </div>
                <div className="form-field">
                  <label className="form-label" htmlFor="message">Message *</label>
                  <textarea id="message" name="message" className="form-textarea" rows={5} placeholder="Share your feedback or suggestion…" required />
                </div>
                <button type="submit" className="btn btn-primary btn-full contact-submit-btn">
                  Submit Feedback
                </button>
                <p className="form-mandatory">* Mandatory fields</p>
              </form>
            </div>
          </div>

          {/* 3. Visit / Call / Email */}
          <div className="contact-quick-strip">
            <div className="contact-quick-card">
              <div className="cq-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
              </div>
              <div>
                <h4>Visit Us</h4>
                <p>S.F.No. 128/2, Trichy Road, Singanallur, Coimbatore – 641 005</p>
              </div>
            </div>
            <div className="contact-quick-card">
              <div className="cq-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
                </svg>
              </div>
              <div>
                <h4>Call</h4>
                <p>+91 422 2205500</p>
              </div>
            </div>
            <div className="contact-quick-card">
              <div className="cq-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                  <polyline points="22,6 12,13 2,6" />
                </svg>
              </div>
              <div>
                <h4>Email</h4>
                <p>info@shanthisocialservices.org</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
