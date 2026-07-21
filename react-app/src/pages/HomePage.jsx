import { Link } from 'react-router-dom'
import { useState } from 'react'
import BannerSlider from '../components/home/BannerSlider'
import StatsBar from '../components/home/StatsBar'
import SavingsCalculator from '../components/home/SavingsCalculator'
import BloodChecker from '../components/shared/BloodChecker'
import { OFFICIAL_DIVISIONS, SERVICES } from '../data/services'
import { useToast } from '../components/shared/Toast'
import { publicAsset } from '../publicAsset'

const MAP_EMBED =
  'https://maps.google.com/maps?q=Shanthi%20Social%20Services%20Singanallur%20Coimbatore&t=&z=15&ie=UTF8&iwloc=&output=embed'

const TIMELINE = [
  {
    year: '1996',
    pct: '0',
    title: 'Birth of the Trust',
    text: 'Shanthi Social Services, a Registered Public Charitable Trust, was founded to commemorate the memory of Mrs. Shanthi — providing education, rural development, medical care, food, help and assistance to the needy without distinction of caste, creed, race or religion.',
    images: [publicAsset('/images/padmasri.jpg'), publicAsset('/images/donation.jpg')],
  },
  {
    year: '2004',
    pct: '33',
    title: 'Expanding Care Wings',
    text: 'Core healthcare and utility wings grew rapidly — pharmacy, diagnostics, and community facilities began serving thousands of families every day at subsidized rates.',
    images: [publicAsset('/images/imagepharmacy.jpg'), publicAsset('/images/labreport.jpg')],
  },
  {
    year: '2012',
    pct: '66',
    title: 'Full Focus on the Trust',
    text: 'As he turned 70, Shri P. Subramanian retired from the corporate world. Major sale proceeds from Shanthi Gears Ltd were transferred to the Trust to provide quality services at subsidized prices. Around 25,000 people avail services daily.',
    images: [publicAsset('/images/donation.jpg'), publicAsset('/images/petrolbunk.jpg')],
  },
  {
    year: '2021',
    pct: '100',
    title: 'Padma Shri Honour',
    text: 'In recognition of his impact on the Gear industry and philanthropic efforts, he was posthumously honoured with the Padma Shri award in January 2021 by the Government of India.',
    images: [publicAsset('/images/padmasri.jpg'), publicAsset('/images/Opticare.jpg')],
  },
]

const SIDE_LINKS = [
  { img: publicAsset('/images/donation.jpg'), alt: 'No donations', to: '/about', external: false },
  {
    img: publicAsset('/images/NABL.jpg'),
    alt: 'NABL Accreditation',
    href: 'https://www.shanthisocialservices.org/NABL.pdf',
    external: true,
  },
  {
    img: publicAsset('/images/imagepharmacy.jpg'),
    alt: 'Online Pharmacy Enquiry',
    href: 'https://app.ssscbe.org/auth/landing',
    external: true,
  },
  {
    img: publicAsset('/images/labreport.jpg'),
    alt: 'View Lab Report',
    href: 'http://app.ssscbe.org:8080/SSSLabResults/',
    external: true,
  },
  { img: publicAsset('/images/donateblood.jpg'), alt: 'Donate Blood', to: '/services/blood-bank', external: false },
  { img: publicAsset('/images/hfeedback.jpg'), alt: 'Feedback', to: '/contact', external: false },
  { img: publicAsset('/images/jobopportunities.jpg'), alt: 'Job Opportunities', to: '/career', external: false },
]

export default function HomePage() {
  const [tab, setTab] = useState(0)
  const { showToast } = useToast()
  const [form, setForm] = useState({ name: '', phone: '', service: '', message: '' })

  const onInquiry = (e) => {
    e.preventDefault()
    showToast('Thank you! Your inquiry has been submitted.', 'success')
    setForm({ name: '', phone: '', service: '', message: '' })
  }

  return (
    <>
      <BannerSlider />
      <StatsBar />

      {/* Official welcome — content from shanthisocialservices.org */}
      <section className="welcome-section section-pad" id="welcome">
        <div className="container">
          <div className="official-home-grid">
            <div className="official-home-main">
              <div className="section-title">
                <span className="title-tag">Welcome</span>
                <h2 className="title">Shanthi Social Services</h2>
                <p className="lead">Service to Humanity is Service to God</p>
              </div>

              <div className="content-block official-copy">
                <p>
                  <strong>SHANTHI SOCIAL SERVICES</strong> is a Registered Public Charitable Trust founded in the year
                  1996 by the Founder Promoter &amp; Ex-CMD of Shanthi Gears Limited (a Public Limited Company
                  manufacturing Industrial Gears &amp; Gear boxes), to commemorate the memory of his wife in the best
                  and befitting manner.
                </p>
                <p>
                  Its main motto is – <strong>&ldquo;Service to Humanity is Service to God.&rdquo;</strong>
                </p>
                <p>
                  <strong>&ldquo;The Trust does not Solicit, Request or Accept any Donation.&rdquo;</strong>
                </p>
                <p>
                  The Trust&apos;s main object is to provide high quality services to poor people for their basic -
                  educational, medical &amp; other day to day needs. Its sole objective is selfless services for the
                  general public and not for making any profits in any form or kind whatsoever.
                </p>

                <h3>It has the following divisions:</h3>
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

                <p>
                  Further it is to be noted that from the formation of the trust in 1996, the Trust has never requested,
                  solicited or collected any amount as donation from anybody and the entire requirement of the funds to
                  meet the object of the trust has been met so far by the Founder only and further he is also desirous of
                  spending all his money, properties, resources and his whole time for meeting the objects of the Trust.
                </p>
              </div>
            </div>

            <aside className="official-home-side">
              {SIDE_LINKS.map((item) =>
                item.external ? (
                  <a
                    key={item.alt}
                    href={item.href}
                    target="_blank"
                    rel="noreferrer"
                    className="official-side-card"
                  >
                    <img src={item.img} alt={item.alt} />
                  </a>
                ) : (
                  <Link key={item.alt} to={item.to} className="official-side-card">
                    <img src={item.img} alt={item.alt} />
                  </Link>
                ),
              )}
            </aside>
          </div>
        </div>
      </section>

      <section id="founder" className="founder-section section-pad">
        <div className="container">
          <div className="founder-grid fade-in slide-up">
            <div className="founder-visual about-tag-img">
              <div className="founder-img-frame">
                <img src={publicAsset('/images/padmasri.jpg')} alt="Late Shri. P. Subramanian — Padma Shri" />
              </div>
              <div className="experience-tag">
                <div>
                  <span className="big">28</span> Years Experience
                </div>
              </div>
            </div>
            <div className="founder-content about-text">
              <div className="section-title">
                <span className="title-tag">About us / Founder</span>
                <h2 className="title">
                  Shri P. Subramanian <span>The Gear-man of Coimbatore</span>
                </h2>
                <p>
                  Shri P. Subramanian was the Founder Promoter of Shanthi Gears Ltd, a leading Gear Manufacturer located
                  in Coimbatore, Tamilnadu. He is fondly remembered as the <strong>&ldquo;Gear-man of Coimbatore&rdquo;</strong>{' '}
                  for developing this industry from scratch to a successful gear company, recognised worldwide.
                </p>
                <p>
                  Later on, he founded Shanthi Social Services in 1996 to commemorate the memory of his beloved wife{' '}
                  <strong>Mrs Shanthi</strong>. Around <strong>25,000 people</strong>, on a daily basis, are directly
                  availing services from the Trust. He was posthumously honoured with the <strong>Padma Shri</strong> in
                  January 2021.
                </p>
                <Link to="/about" className="learn-more-link">
                  learn more +
                </Link>
              </div>
            </div>
          </div>

          <div className="pledge-banner fade-in slide-up">
            <div className="pledge-icon-wrap">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="10" />
                <path d="M8 12h8" />
                <path d="M12 8v8" />
              </svg>
            </div>
            <div className="pledge-body">
              <h4>The Trust does not Solicit, Request or Accept any Donation</h4>
              <p>
                From the formation of the trust in 1996, the Trust has never requested, solicited or collected any amount
                as donation from anybody. The entire requirement of funds has been met by the Founder only.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="mission-section">
        <div className="container-fluid" style={{ padding: 0, maxWidth: '100%' }}>
          <div className="mission-boxes">
            {[
              { to: '/about', title: <>Charity<br />Mission</> },
              { to: '/services/medical-centre', title: <>Hospitals &amp;<br />Health Centers</> },
              { to: '/services/cdp-school', title: <>Schools &amp;<br />Education</> },
              { to: '/#services', title: <>Community<br />Services</> },
            ].map((m) => (
              <div className="mission-box fade-in slide-up" key={String(m.to)}>
                <h4>{m.title}</h4>
                <Link to={m.to} className="mission-link">
                  →
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="timeline" className="history-section section-pad">
        <div className="container">
          <div className="s-header text-center">
            <span className="s-label">Legacy &amp; Milestones</span>
            <h2 className="s-title">Our Journey</h2>
            <p className="s-desc">Four decades of service — from a trust founded in memory, to twelve living divisions.</p>
            <div className="s-divider" />
          </div>
          <div className="history-timeline">
            <div className="timeline-btn-with-progess">
              <div className="progress">
                <div className="progress-bar" style={{ width: `${TIMELINE[tab].pct}%` }} />
              </div>
              <ul className="timeline-tab-btns">
                {TIMELINE.map((t, i) => (
                  <li key={t.year} className={i === tab ? 'list-active' : ''}>
                    <a
                      href={`#history-${t.year}`}
                      onClick={(e) => {
                        e.preventDefault()
                        setTab(i)
                      }}
                    >
                      {t.year}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div className="tab-content">
              <div className="tab-pane active show">
                <div className="timeline-pane-grid">
                  <div className="timeline-pane-copy">
                    <div className="timeline-text">
                      <span className="timeline-tag">{TIMELINE[tab].year}</span>
                      <h3>{TIMELINE[tab].title}</h3>
                      <p>{TIMELINE[tab].text}</p>
                    </div>
                  </div>
                  <div className="timeline-pane-media">
                    <div className="timeline-images">
                      {TIMELINE[tab].images.map((src) => (
                        <div className="image" key={src}>
                          <img src={src} alt="" />
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="vertical-ops-section section-pad">
        <div className="container">
          <div className="section-title text-center">
            <span className="title-tag">Our</span>
            <h2 className="title">Vertical Operations</h2>
          </div>
          <div className="vertical-ops-grid sakthi-ops-grid">
            {OFFICIAL_DIVISIONS.map((s) => (
              <Link key={s.slug} to={s.path} className="vertical-op-item fade-in">
                <h5>{s.title}</h5>
              </Link>
            ))}
          </div>
        </div>
      </section>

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
              <div className="service-card fade-in slide-up" key={s.slug}>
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
        </div>
      </section>

      <SavingsCalculator />

      <section id="inquiries" className="inquiry-section section-pad">
        <div className="container">
          <div className="s-header text-center">
            <span className="s-label">We&apos;re Here To Help</span>
            <h2 className="s-title">Blood Status &amp; Service Inquiry</h2>
            <div className="s-divider" />
          </div>
          <div className="inquiry-grid">
            <BloodChecker />
            <div className="inquiry-card fade-in slide-up d-2">
              <div className="inq-card-head teal">
                <h3>Service &amp; Support Inquiry</h3>
              </div>
              <div className="inq-card-body">
                <form className="form-stack" onSubmit={onInquiry}>
                  <div className="form-row-2">
                    <div className="form-field">
                      <label className="form-label" htmlFor="userName">Full Name</label>
                      <input
                        id="userName"
                        className="form-input"
                        required
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                      />
                    </div>
                    <div className="form-field">
                      <label className="form-label" htmlFor="userPhone">Mobile Number</label>
                      <input
                        id="userPhone"
                        className="form-input"
                        required
                        value={form.phone}
                        onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      />
                    </div>
                  </div>
                  <div className="form-field">
                    <label className="form-label" htmlFor="inquiryService">Service Area</label>
                    <select
                      id="inquiryService"
                      className="form-select"
                      required
                      value={form.service}
                      onChange={(e) => setForm({ ...form, service: e.target.value })}
                    >
                      <option value="" disabled>Choose service area…</option>
                      {OFFICIAL_DIVISIONS.map((d) => (
                        <option key={d.slug} value={d.slug}>{d.title}</option>
                      ))}
                    </select>
                  </div>
                  <div className="form-field">
                    <label className="form-label" htmlFor="userMessage">Message / Request</label>
                    <textarea
                      id="userMessage"
                      className="form-textarea"
                      rows={4}
                      required
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                    />
                  </div>
                  <button type="submit" className="btn btn-primary btn-full">Submit Request</button>
                </form>
              </div>
            </div>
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
                <div className="contact-text">
                  <h4>Main Office Address</h4>
                  <p>
                    S.F.No. 128/2, (2249), Trichy Road,<br />
                    Singanallur, Coimbatore – 641 005,<br />
                    Tamil Nadu, India.
                  </p>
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
