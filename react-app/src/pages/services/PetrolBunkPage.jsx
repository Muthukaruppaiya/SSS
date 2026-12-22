import { useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import { Link } from 'react-router-dom'
import { useSiteImage } from '../../context/SiteImages'
import PetrolAwardsTimeline from '../../components/services/PetrolAwardsTimeline'
import ServiceGallery from '../../components/shared/ServiceGallery'

export default function PetrolBunkPage() {
  const { resolveImage, galleries } = useSiteImage()
  const extraGalleries = galleries['Services: Petrol Bunk'] || []
  const [lightbox, setLightbox] = useState(null)

  const galleryPhotos = [
    { src: resolveImage('/images/pic1.jpg'), alt: 'SSS Petrol Bunk' },
    { src: resolveImage('/images/petrolbunk.jpg'), alt: 'Petrol Bunk Night View' },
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
          <img src={resolveImage('/images/pic1.jpg')} alt="IOCL Petrol Bunk" decoding="async" />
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
            <span>Petrol Bunk</span>
          </div>
          <span className="subpage-badge">Right Quality &amp; Right Quantity · 24×7 · IOCL</span>
          <h1 className="subpage-title">SSS IOCL Petrol Bunk</h1>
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
                  Our commitment is to supply the right quality and right quantity of fuel, with transparency, extra
                  care and round-the-clock service.
                </p>
              </div>
            </div>
          </aside>

          <div className="subpage-main">
            <div className="content-block">
              <h2>RO-1 Singanallur</h2>
              <p>
                RO-1 at Singanallur was established on <em>April 14, 2005</em>. In <em>2007</em> it became the{' '}
                <strong>first IOCL Auto LPG dispensing station (ALDS) in Coimbatore</strong>. It operates{' '}
                <strong>24×7</strong> and is rated <strong>No.1 in Coimbatore district</strong> for sales and service.
                More than <strong>8,000 customers</strong> are served daily.
              </p>
              <p>
                Billing is fully computerized (<strong>NANF — No Automation No Fuel</strong>) with cashiers at every
                dispensing unit.
              </p>
              <p>
                <strong>Free services:</strong> air and nitrogen filling; two-wheeler oil change; dust caps, stickers
                and windshield cleaning.
              </p>
              <div className="info-box">
                <div className="info-box-icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                  </svg>
                </div>
                <div className="info-box-body">
                  <h4>Payments</h4>
                  <p>
                    GPRS card machines are available at every counter, along with <strong>XTRAREWARDS</strong>,{' '}
                    <strong>XTRAPOWER</strong>.
                  </p>
                </div>
              </div>
            </div>

            <div className="content-block">
              <h2>Products Offered</h2>
              <p>Petrol · XTRAPREMIUM · HSD (Diesel) · XTRAGREEN · Auto LPG · SERVO Lubricants · SERVO XPRESS</p>
            </div>

            <div className="content-block">
              <h2>RO-2 Kangeyampalayam</h2>
              <p>
                RO-2 at Kangeyampalayam has been operated by the Trust as a{' '}
                <strong>COCO (Company Owned Company Operated) ad hoc</strong> outlet since <em>March 20, 2020</em>.
                Sales have grown from about <strong>30 KL per month to about 1,000 KL per month</strong> (MS ~400 KL and
                HSD ~600 KL), serving more than <strong>3,000 customers</strong> daily.
              </p>
              <p>
                The outlet received the <strong>IOCL Exemplary Performance Adhoc Dealership</strong> recognition for FY
                2022–23.
              </p>
              <div className="table-wrap">
                <table className="data-table">
                  <thead>
                    <tr>
                      <th>Outlet</th>
                      <th>Location</th>
                      <th>Hours</th>
                      <th>Contact</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td><strong>Singanallur (RO-1)</strong></td>
                      <td>S.F.No.128/2, (2249), Trichy Road, Singanallur, Coimbatore – 641005</td>
                      <td>24 hours</td>
                      <td>
                        +91 84899 33141 / 33142
                        <br />
                        +91 422 2205500
                        <br />
                        petrolbunk@shanthisocialservices.org
                      </td>
                    </tr>
                    <tr>
                      <td><strong>Kangeyampalayam (RO-2)</strong></td>
                      <td>S.F.No.323/513, Kadambadi Village, Kangayampalayam, Sulur, Coimbatore – 641401</td>
                      <td>24 hours</td>
                      <td>
                        +91 84899 33161
                        <br />
                        petrolbunk@shanthisocialservices.org
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>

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
                src={resolveImage('/images/pic1.jpg')}
                alt="Petrol Bunk"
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
                  Petrol Bunk Contacts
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
                      <strong>Hours</strong>24×7, 365 days
                    </div>
                  </div>
                  <div className="info-list-item">
                    <div className="info-list-icon">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.19 15.9a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.11 5h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L7.09 12.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 21 19.92z" />
                      </svg>
                    </div>
                    <div>
                      <strong>Singanallur</strong>+91 84899 33141 / 33142
                    </div>
                  </div>
                  <div className="info-list-item">
                    <div className="info-list-icon">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.19 15.9a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.11 5h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L7.09 12.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 21 19.92z" />
                      </svg>
                    </div>
                    <div>
                      <strong>Kangeyampalayam</strong>+91 84899 33161
                    </div>
                  </div>
                  <div className="info-list-item">
                    <div className="info-list-icon">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.19 15.9a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.11 5h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L7.09 12.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 21 19.92z" />
                      </svg>
                    </div>
                    <div>
                      <strong>Landline</strong>+91 422 2592425 / 2205500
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
                      <strong>Email</strong>petrolbunk@shanthisocialservices.org
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="sidebar-card primary-card">
              <div className="sidebar-card-body">
                <h4>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                  </svg>{' '}
                  At a Glance
                </h4>
                <div className="qs-grid">
                  <div className="qs-box">
                    <span className="qs-num">8000+</span>
                    <span className="qs-lbl">Customers Daily (RO-1)</span>
                  </div>
                  <div className="qs-box">
                    <span className="qs-num">NANF</span>
                    <span className="qs-lbl">Computerized</span>
                  </div>
                  <div className="qs-box">
                    <span className="qs-num">~1000 KL</span>
                    <span className="qs-lbl">RO-2 Monthly Sales</span>
                  </div>
                  <div className="qs-box">
                    <span className="qs-num">2005</span>
                    <span className="qs-lbl">Started</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <PetrolAwardsTimeline resolveImage={resolveImage} />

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
