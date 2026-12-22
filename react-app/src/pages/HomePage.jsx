import { Link, useNavigate } from 'react-router-dom'
import BannerSlider from '../components/home/BannerSlider'
import JourneyTimeline from '../components/home/JourneyTimeline'
import StatsBar from '../components/home/StatsBar'
import { SERVICES } from '../data/services'
import { useSiteImage } from '../context/SiteImages'

const MAP_EMBED =
  'https://maps.google.com/maps?q=11.003522,77.039272&hl=en&z=17&output=embed'

export default function HomePage() {
  const { resolveImage } = useSiteImage()
  const navigate = useNavigate()

  return (
    <>
      <BannerSlider />
      <StatsBar />

      <section className="welcome-section section-pad" id="welcome">
        <div className="container">
          <div className="official-home-grid">
            <div className="official-home-main">
              <div className="section-title">
                <span className="title-tag">Welcome to Shanthi Social Services</span>
                <h2 className="title">Service to Humanity is Service to God</h2>
              </div>

              <div className="content-block official-copy">
                <p className="intro-text">
                  <strong>SHANTHI SOCIAL SERVICES</strong> is a Registered Public Charitable Trust founded in the year
                  1996 by the Founder Promoter &amp; Ex-CMD of Shanthi Gears Limited (a Public Limited Company
                  manufacturing Industrial Gears &amp; Gear boxes), to commemorate the memory of his wife in the best
                  and befitting manner.
                </p>

                <div className="official-stance-alert">
                  <div className="stance-badge-icon">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                      <path d="m9 12 2 2 4-4" />
                    </svg>
                  </div>
                  <div className="stance-info">
                    <h4 className="stance-title">&ldquo;The Trust does not Solicit, Request or Accept any Donation.&rdquo;</h4>
                    <p className="stance-desc">
                      From the formation of the trust in 1996, the Trust has never requested, solicited or collected any amount
                      as donation from anybody. The entire requirement of funds to meet the objects of the trust has been met
                      so far by the Founder only, dedicated strictly to selfless services for the general public without profit motive.
                    </p>
                  </div>
                </div>

                <p className="objective-text">
                  The Trust&apos;s main object is to provide high quality services to poor people for their basic -
                  educational, medical &amp; other day to day needs. Its sole objective is selfless services for the
                  general public and not for making any profits in any form or kind whatsoever.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <JourneyTimeline compact />

      <section id="services" className="services-section section-pad">
        <div className="container">
          <div className="section-title text-center">
            <span className="title-tag">Services</span>
            <h2 className="title">Our Service Divisions</h2>
            <p>
              Twelve divisions providing high quality educational, medical and day-to-day services — selfless service,
              not for profit.
            </p>
          </div>
          <div className="services-grid">
            {SERVICES.map((s) => (
              <div
                className="service-card fade-in slide-up"
                key={s.slug}
                role="link"
                tabIndex={0}
                style={{ cursor: 'pointer' }}
                onClick={(e) => {
                  if (!e.target.closest('a')) navigate(s.path)
                }}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') navigate(s.path)
                }}
              >
                <div className="service-card-bar" />
                <div className="card-img-wrap">
                  <img src={resolveImage(s.image)} alt={s.title} loading="lazy" decoding="async" />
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
        </div>
      </section>

      <section id="contact" className="contact-section section-pad">
        <div className="container">
          <div className="s-header text-center">
            <span className="s-label">Reach Out To Us</span>
            <h2 className="s-title text-white">Contact &amp; Location</h2>
            <div className="s-divider" />
          </div>
          <div className="contact-grid">
            <div className="contact-items">
              <div className="contact-item">
                <div className="contact-icon ci-teal" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                    <circle cx="12" cy="10" r="3" />
                  </svg>
                </div>
                <div className="contact-text">
                  <h4>Main Office Address</h4>
                  <p>
                    S.F.No. 128/2 (2249), Trichy Road,<br />
                    Singanallur, Coimbatore – 641 005,<br />
                    Tamil Nadu, India.
                  </p>
                </div>
              </div>

              <div className="contact-item">
                <div className="contact-icon ci-blue" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                  </svg>
                </div>
                <div className="contact-text">
                  <h4>Phone</h4>
                  <div className="contact-links-stack">
                    <a href="tel:+914222205500">+91 422 2205500</a>
                    <a href="tel:+918489933111">+91 8489933111</a>
                    <a href="tel:+918489933133">+91 8489933133</a>
                  </div>
                </div>
              </div>

              <div className="contact-item">
                <div className="contact-icon ci-indigo" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                    <polyline points="22,6 12,13 2,6" />
                  </svg>
                </div>
                <div className="contact-text">
                  <h4>Email</h4>
                  <div className="contact-links-stack">
                    <a href="mailto:info@shanthisocialservices.org">info@shanthisocialservices.org</a>
                  </div>
                </div>
              </div>

              <Link to="/contact" className="btn btn-primary" style={{ alignSelf: 'flex-start' }}>
                Full Contact Directory
              </Link>
            </div>
            <div className="map-wrap">
              <iframe title="SSS Location" src={MAP_EMBED} loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
