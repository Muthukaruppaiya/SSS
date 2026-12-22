import { useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import { Link } from 'react-router-dom'
import { useSiteImage } from '../../context/SiteImages'
import ServiceGallery from '../../components/shared/ServiceGallery'

export default function BloodBankPage() {
  const { resolveImage, galleries } = useSiteImage()
  const extraGalleries = galleries['Services: Blood Bank'] || []
  const [lightbox, setLightbox] = useState(null)

  const galleryPhotos = [
    { src: resolveImage('/images/pic3.jpg'), alt: 'SSS Blood Bank' },
    { src: resolveImage('/images/donateblood.jpg'), alt: 'Blood Donation & Donor Camp' },
  ]

  useEffect(() => {
    if (!lightbox) return undefined
    const total = lightbox.items.length
    const onKey = (e) => {
      if (e.key === 'Escape') setLightbox(null)
      if (e.key === 'ArrowRight' && total > 1) {
        setLightbox((prev) => (prev ? { ...prev, index: (prev.index + 1) % total } : null))
      }
      if (e.key === 'ArrowLeft' && total > 1) {
        setLightbox((prev) => (prev ? { ...prev, index: (prev.index - 1 + total) % total } : null))
      }
    }
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', onKey)
    }
  }, [lightbox])

  const currentLightboxItem = lightbox ? lightbox.items[lightbox.index] : null

  return (
    <>
      <section className="subpage-hero">
        <div className="subpage-hero-bg">
          <img src={resolveImage('/images/pic3.jpg')} alt="" decoding="async" />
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
            <span>Blood Bank</span>
          </div>
          <span className="subpage-badge">Licence No. 319 · Open 24×7 · Including Holidays</span>
          <h1 className="subpage-title">SSS Blood Bank</h1>
        </div>
      </section>

      <section className="subpage-section">
        <div className="container subpage-layout has-left-commitment">
          <aside className="subpage-left-rail" aria-label="Our Commitment">
            <div className="sidebar-card commitment-card">
              <div className="sidebar-card-body">
                <h4>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                    <path d="m9 12 2 2 4-4" />
                  </svg>
                  Our Commitment
                </h4>
                <div className="commitment-accent-line" aria-hidden="true" />
                <p>
                  Our commitment is to provide safe, quality blood and blood components to patients in need, around the
                  clock, every day of the year.
                </p>
              </div>
            </div>
          </aside>

          <div className="subpage-main">
            <div className="content-block">
              <h2>Quality Blood Banking</h2>
              <p>
                The Blood Bank (Licence No. <strong>319</strong>) was established on <em>March 11, 2011</em> and operates{' '}
                <strong>24×7, including holidays</strong>. It offers transfusion medicine services under a{' '}
                <strong>Senior Medical Officer</strong> and experienced technologists, issuing more than{' '}
                <strong>1,000 units every month</strong>.
              </p>
              <p>Blood donation camps are regularly organised in colleges and other institutions.</p>
              <div className="info-box">
                <div className="info-box-icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M12 22a7 7 0 0 0 7-7c0-4.3-7-13-7-13S5 10.7 5 15a7 7 0 0 0 7 7z" />
                  </svg>
                </div>
                <div className="info-box-body">
                  <h4>Your Role</h4>
                  <p>
                    This Blood Bank serves the public and patients in need. We look forward to the kind co-operation of
                    everyone in supporting this noble cause.
                  </p>
                  <p style={{ marginTop: '0.75rem' }}>
                    <Link to="/services/blood-bank/donate" className="btn btn-primary">
                      Donate Blood — Register Now
                    </Link>
                  </p>
                </div>
              </div>
            </div>

            <div className="content-block">
              <h2>Blood Components Available</h2>
              <p>Whole Blood · Packed Red Blood Cells (PRBCs) · Platelets · Fresh Frozen Plasma (FFP) · Cryoprecipitate</p>
              <div className="table-wrap">
                <table className="data-table">
                  <thead>
                    <tr>
                      <th>Item</th>
                      <th>Price (₹)</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td><strong>Whole Blood</strong></td>
                      <td className="price-cell">600</td>
                    </tr>
                    <tr>
                      <td><strong>Any Individual Component</strong></td>
                      <td className="price-cell">700</td>
                    </tr>
                    <tr>
                      <td><strong>Cryo Precipitate</strong></td>
                      <td className="price-cell">750</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            <div className="content-block">
              <h2>Donor Eligibility — Medical Examination</h2>
              <p>
                Any healthy adult (male or female) aged between <strong>18 and 60 years</strong> can donate blood.
                Haemoglobin should not be less than 12.5 g/dl; pulse 70 to 90/minute with no irregularities; oral
                temperature not exceeding 37.5°C; and body weight not less than 45 kg. The Blood Bank medical officer
                examines each donor for eligibility.
              </p>
            </div>

            <div className="content-block">
              <h2>Collection, Recovery &amp; Testing</h2>
              <p>
                <strong>Collection:</strong> Blood is collected in air-conditioned comfort under aseptic conditions. Each
                donation is monitored by a haemomixer which ensures proper mixing with anticoagulant and measures the
                exact volume (350 ml or 450 ml). Collection should not exceed 10 minutes.
              </p>
              <p>
                <strong>Donor recovery:</strong> After donation, the donor is given hot/cool drinks and snacks and
                observed for 15 minutes.
              </p>
              <p>
                <strong>Grouping and cross matching:</strong> All blood groups are detected by advanced techniques
                including cell and serum grouping. Full-panel cross-match takes approximately 60–90 minutes; the latest
                Gel Technology takes only about 25 minutes.
              </p>
              <p>
                <strong>Testing for transmissible disease:</strong> Each unit is screened by internationally approved
                methods for Hepatitis B, Hepatitis C, HIV (1&amp;2), syphilis, malaria and SGPT, using ELISA or rapid
                methods. An automatic ELISA processor (EVOLIS TWIN PLUS BIORAD) gives accurate results in about 2 hours.
              </p>
            </div>

            <div className="content-block">
              <h2>Components, Storage &amp; Issue</h2>
              <p>
                A donor unit is separated within 6 hours into Packed Red Cells, Platelet concentrate, Fresh Frozen
                Plasma and Cryoprecipitate using the T-ACE II+ automatic component extractor under aseptic laminar flow.
              </p>
              <p>
                Whole blood and packed red cells are stored at 2–6°C for 35–42 days; platelets at 22°C with agitation
                for 5 days; FFP at −30°C for one year; and Cryoprecipitate at −70°C for one year. Components are issued
                based on clinical need and transported with care in thermocol boxes.
              </p>

              <div className={`service-imgs-grid${extraGalleries.length ? ' is-replaced' : ''}`} style={{ marginTop: '1.5rem' }}>
                {galleryPhotos.map((photo, index) => (
                  <div
                    key={photo.alt}
                    className="simg-item"
                    style={{ cursor: 'pointer' }}
                    onClick={() => setLightbox({ items: galleryPhotos, index })}
                  >
                    <img src={photo.src} alt={photo.alt} decoding="async" />
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="subpage-sidebar">
            <div className="sidebar-card">
              <img
                src={resolveImage('/images/pic3.jpg')}
                alt="Blood Bank"
                className="sidebar-img"
                decoding="async"
                style={{ cursor: 'pointer' }}
                onClick={() => setLightbox({ items: galleryPhotos, index: 0 })}
              />
              <div className="sidebar-card-body">
                <h4>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="12" cy="12" r="10" />
                    <polyline points="12 6 12 12 16 14" />
                  </svg>{' '}
                  Blood Bank Contacts
                </h4>
                <div className="info-list">
                  <div className="info-list-item">
                    <div className="info-list-icon">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <circle cx="12" cy="12" r="10" />
                        <polyline points="12 6 12 12 16 14" />
                      </svg>
                    </div>
                    <div>
                      <strong>Operating Hours</strong>24×7 · Including Holidays
                    </div>
                  </div>
                  <div className="info-list-item">
                    <div className="info-list-icon">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.19 15.9a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.11 5h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L7.09 12.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 21 19.92z" />
                      </svg>
                    </div>
                    <div>
                      <strong>Mobile</strong>+91 84899 33122 / 33126 / 33127
                    </div>
                  </div>
                  <div className="info-list-item">
                    <div className="info-list-icon">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.19 15.9a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.11 5h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L7.09 12.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 21 19.92z" />
                      </svg>
                    </div>
                    <div>
                      <strong>Landline</strong>+91 422 2205500
                    </div>
                  </div>
                  <div className="info-list-item">
                    <div className="info-list-icon">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                        <polyline points="22,6 12,13 2,6" />
                      </svg>
                    </div>
                    <div>
                      <strong>Email</strong>bloodbank@shanthisocialservices.org
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="sidebar-card primary-card">
              <div className="sidebar-card-body">
                <h4>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M12 22a7 7 0 0 0 7-7c0-4.3-7-13-7-13S5 10.7 5 15a7 7 0 0 0 7 7z" />
                  </svg>{' '}
                  At a Glance
                </h4>
                <div className="qs-grid">
                  <div className="qs-box">
                    <span className="qs-num">1000+</span>
                    <span className="qs-lbl">Issues / Month</span>
                  </div>
                  <div className="qs-box">
                    <span className="qs-num">24×7</span>
                    <span className="qs-lbl">Incl. Holidays</span>
                  </div>
                  <div className="qs-box">
                    <span className="qs-num">₹600</span>
                    <span className="qs-lbl">Whole Blood</span>
                  </div>
                  <div className="qs-box">
                    <span className="qs-num">₹700</span>
                    <span className="qs-lbl">Component</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <ServiceGallery items={extraGalleries} />

      {currentLightboxItem
        ? createPortal(
            <div className="svc-lightbox" onClick={() => setLightbox(null)} role="dialog" aria-modal="true">
              <button type="button" className="svc-lightbox-close" onClick={() => setLightbox(null)} aria-label="Close">
                ×
              </button>
              {lightbox.items.length > 1 ? (
                <button
                  type="button"
                  className="svc-lightbox-nav prev"
                  onClick={(e) => {
                    e.stopPropagation()
                    setLightbox((prev) =>
                      prev ? { ...prev, index: (prev.index - 1 + prev.items.length) % prev.items.length } : null,
                    )
                  }}
                  aria-label="Previous photo"
                >
                  ‹
                </button>
              ) : null}
              <figure className="svc-lightbox-figure" onClick={(e) => e.stopPropagation()}>
                <img src={currentLightboxItem.src} alt={currentLightboxItem.alt} />
                <figcaption>
                  {currentLightboxItem.alt}
                  {lightbox.items.length > 1 ? (
                    <span>
                      {lightbox.index + 1} / {lightbox.items.length}
                    </span>
                  ) : null}
                </figcaption>
              </figure>
              {lightbox.items.length > 1 ? (
                <button
                  type="button"
                  className="svc-lightbox-nav next"
                  onClick={(e) => {
                    e.stopPropagation()
                    setLightbox((prev) =>
                      prev ? { ...prev, index: (prev.index + 1) % prev.items.length } : null,
                    )
                  }}
                  aria-label="Next photo"
                >
                  ›
                </button>
              ) : null}
            </div>,
            document.body,
          )
        : null}
    </>
  )
}
