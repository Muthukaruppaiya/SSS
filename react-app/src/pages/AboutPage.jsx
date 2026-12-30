import { Link } from 'react-router-dom'
import { useSiteImage } from '../context/SiteImages'
import JourneyTimeline from '../components/home/JourneyTimeline'

const HERO = {
  all: { crumb: null, badge: 'Founder', title: 'Service to Humanity is service to God' },
  founder: { crumb: 'The Founder', badge: 'Founder', title: 'The Founder' },
  journey: { crumb: 'Our Journey', badge: '1996 – 2026', title: 'Our Journey of Service' },
}

export default function AboutPage({ view = 'all' }) {
  const { resolveImage } = useSiteImage()
  const hero = HERO[view] || HERO.all
  const showFounder = view !== 'journey'
  const showAboutTrust = view === 'all'
  const showJourney = view !== 'founder'

  return (
    <>
      <section className="subpage-hero">
        <div className="subpage-hero-bg">
          <img src={resolveImage('/images/founder_vision.png')} alt="" />
        </div>
        <div className="subpage-hero-blob" />
        <div className="container subpage-hero-content">
          <div className="subpage-breadcrumb">
            <Link to="/">Home</Link>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <polyline points="9 18 15 12 9 6" />
            </svg>
            {hero.crumb ? (
              <>
                <Link to="/about">About us</Link>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <polyline points="9 18 15 12 9 6" />
                </svg>
                <span>{hero.crumb}</span>
              </>
            ) : (
              <span>About us</span>
            )}
          </div>
          <span className="subpage-badge">{hero.badge}</span>
          <h1 className="subpage-title">{hero.title}</h1>
        </div>
      </section>

      {showFounder ? (
      <section className="subpage-section">
        <div className="container subpage-layout">
          <div className="subpage-main">
            <div className="content-block official-copy founder-story" id="founder">
              <h2>About the Founder — Shri&nbsp;P.&nbsp;Subramanian</h2>
              <p className="founder-lead">
                One of the most well-known, admired and respected Industrialist in Coimbatore, Late&nbsp;Shri.&nbsp;P.&nbsp;Subramanian,
                the promoter &amp; ex-chairman of Shanthi Gears Limited, is fondly remembered as the{' '}
                <strong>&ldquo;Gear-Man of Coimbatore&rdquo;</strong>. He rose from humble beginnings to create Shanthi
                Gears Limited, one of the reputed Gear Manufacturing Company with a world-wide presence.
              </p>
              <p>
                He was also the founder &amp; managing trustee of Shanthi Social Services, a registered charitable trust
                which he founded in the year 1996 to commemorate the memory of his wife Ms&nbsp;Shanthi&nbsp;Subramanian in a
                befitting manner with a single motto -
              </p>
              <blockquote className="founder-quote">&lsquo;Service to Humanity is Service to God&rsquo;</blockquote>
              <p>
                He set a perfect example of generosity and leadership in all his endeavours. Despite his illustrious work
                in the industry and social service sector, he shunned publicity and always maintained a low profile.
              </p>

              <figure className="founder-figure is-right is-portrait">
                <img src={resolveImage('/images/founder/founder-young.jpg')} alt="Young Shri P. Subramanian" loading="lazy" />
                <figcaption>Shri&nbsp;P.&nbsp;Subramanian in his early years</figcaption>
              </figure>
              <p>
                Born on November 11th, 1942 to an agricultural family, Shri&nbsp;P.&nbsp;Subramanian, a first-generation
                industrialist, hails from an agricultural family. He had a very humble beginning and as a young boy, his
                sharp acumen for mathematics and passion for engineering, paved the way in choosing his career as a
                mechanical engineer. He completed his Diploma in LME in Mechanical Engineering in 1963 and a Post Diploma
                in Production Engineering in 1966, at PSG Polytechnic, Coimbatore. After completing his degree, he then
                started his career as a teaching staff at the same institution.
              </p>
              <p>
                His spirit of entrepreneurship and technical acumen drove him to set up his own enterprise in gear
                manufacturing in 1968 in a small, rented shed without any capital to manufacture textile gears for the
                local textile mills and in 1969, Shanthi Engineering &amp; Trading Co. was established.
              </p>
              <p>
                In the early stages of the company, Shri&nbsp;P.&nbsp;Subramanian, being a technocrat, designed &amp; built a Gear
                hobbing machine all by himself to meet his manufacturing expectations. In the year 1972, Shanthi Gear
                Products Private Ltd was incorporated and the company mainly focussed on textile gears.
              </p>
              <p>
                Later, during 1980/81, other products like Worm &amp; Helical Reduction gear boxes were also introduced.
                As the company grew, in the year 1986, to scale newer heights and to explore unchartered territories, the
                company went public by listing in all major Indian stock exchanges. The product range grew and Geared
                motors, Customised Industrial Gears &amp; Gear boxes were also being manufactured.
              </p>

              <figure className="founder-figure is-wide">
                <img src={resolveImage('/images/founder/shanthi-gears.png')} alt="Shanthi Gears Limited factory" loading="lazy" />
                <figcaption>Shanthi Gears Limited, Coimbatore</figcaption>
              </figure>
              <p>
                It catered to a wide range of industries such as Aerospace, Steel, Defence, Windmills, Power, Paper,
                Railways, Cement, Textiles, Sugar, Crane &amp; Material handling, Mining, Compressors, Rubber &amp;
                Plastics and other OEM&rsquo;s, providing the highest quality products matching international standards
                and scale using the world class state-of-the-art imported and custom-built machineries.
              </p>
              <p>
                Besides, he ensured following all the norms of the international standards and industry best practises,
                be it, ISO 9001, AS 9100C (Aero Space Standards for manufacturing) supported by the latest ERP solutions
                for system &amp; process control and administration.
              </p>
              <p>
                He breathed quality and that very idea/initiative was the fulcrum in every aspect of his work including
                all the facilities he had set up from time to time.
              </p>
              <p className="founder-highlight">
                When we look back at the reflections of his personality, he always strongly believed in the motto{' '}
                <strong>&lsquo;WORK IS WORSHIP&rsquo;</strong>, and that only dedication and hard work can bring success
                in life. He applied his thoughts on unconventional initiatives and progressive innovations at every stage
                of work, be it – Men... Machines... and Material.
              </p>
              <p>
                In fact, Shanthi Gears limited was one of the few companies in Coimbatore which was functioning without a
                recognized trade union in this part of the country. There are opinions &lsquo;for&rsquo; and
                &lsquo;against&rsquo; running a manufacturing company without a trade union; Mr.&nbsp;Subramanian felt that
                having separate union functionaries [from outside] is irrelevant, when the head of the company can take
                care of the welfare of each and every employee, personally. Therefore, he managed without trade unions all
                through his tenure of 50 + years. He walked his talk by regularly taking care of the needs &amp;
                grievances of the employees directly and also gave them stock options and shared the promoters shares with
                his employees. And finally, he shared part of the proceeds of the final sale of his company – Shanthi
                Gears Limited, with his loyal employees when he decided to retire.
              </p>
              <p className="founder-highlight">
                In the 1970&rsquo;s, even before the concepts like Corporate Social Responsibility had assumed importance,
                Shri.&nbsp;P.&nbsp;Subramanian had clearly realized its need. Hailing from a humble background, he always took the
                opportunity to help the poor in need. Even before the organisation grew big, in a parallel manner, he
                always engaged in social service activities like constructing buildings and other facilities for
                Government schools, providing scholarships for education, laying rural roads, etc., As the chairman of his
                company, in addition to growing businesses, he knew that it is also very important and imperative to build
                sustainable relationship with the large community by taking responsibility of the impact of organizations
                actions which ultimately percolates down to the customers, suppliers, employees, shareholders, communities
                and other stakeholders in particular and well-being of humanity as a whole. In a nutshell, to put it
                sacrosanct, he believed,{' '}
                <strong>
                  &ldquo;the community is not just another stakeholder in business, but is in fact the very purpose of its
                  existence&rdquo;
                </strong>
              </p>

              <figure className="founder-figure is-wide">
                <img src={resolveImage('/images/founder/sss-campus.jpg')} alt="Shanthi Social Services campus" loading="lazy" />
                <figcaption>Shanthi Social Services campus, Singanallur</figcaption>
              </figure>
              <p>
                Later on, he founded Shanthi Social Services, a Registered Public Charitable Trust in the year 1996, to
                commemorate the memory of his beloved wife Mrs&nbsp;Shanthi, in the best and befitting manner by providing
                education, rural development, medical care, food, help &amp; assistance to the needy poor and deserving
                public without any distinction to caste, creed, race or religion.
              </p>

              <figure className="founder-figure is-right is-portrait">
                <img src={resolveImage('/images/founder/founder-portrait.jpg')} alt="Shri P. Subramanian" loading="lazy" />
                <figcaption>Shri&nbsp;P.&nbsp;Subramanian</figcaption>
              </figure>
              <p>
                In 2012, as he turned 70, he decided to retire from the corporate world and shifted his complete focus
                towards the development of the Trust. The major sale proceeds received from the sale of Shanthi Gears Ltd,
                was transferred to the Trust to provide quality services at subsidized prices in various social spheres.
                Around 25,000 people, on a daily basis, are directly availing services from the Trust in various fields
                like Education, Medical, Pharmacy, Optical, Petrol Bunk and Canteen.
              </p>
              <p>
                He showcased his humane gesture even in little things that mattered in the trust till his last days of
                life.
              </p>
              <p>
                <strong>
                  In recognition of his impact on the Gear industry and for his philanthropic efforts, he was posthumously
                  honoured with the &lsquo;Padma Shri&rsquo; award in January 2021 by the Government of India.
                </strong>
              </p>
              <p className="founder-closing">
                A visionary by birth, his life has been an inspiration for many and will serve as a beacon light for the
                generations to come.
              </p>
            </div>

            {showAboutTrust ? (
            <div className="content-block official-copy">
              <h2>About Shanthi Social Services</h2>
              
              {/* Motto Banner */}
              <div className="official-motto-box">
                <div className="motto-quote-icon">&ldquo;</div>
                <div className="motto-content">
                  <p className="motto-text">Service to Humanity is Service to God</p>
                  <span className="motto-sub">Main Motto of Shanthi Social Services — Established 1996</span>
                </div>
              </div>

              <p className="intro-text">
                <strong>SHANTHI SOCIAL SERVICES</strong> is a Registered Public Charitable Trust founded in the year 1996
                by the Founder Promoter &amp; Ex-CMD of Shanthi Gears Limited, to commemorate the memory of his wife in
                the best and befitting manner.
              </p>

              {/* Stance Box */}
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
                    From the formation of the trust in 1996, the Trust has never requested or collected any amount as donation from anybody.
                    The entire requirement of funds is met by the Founder, dedicated strictly to selfless services for the general public without profit motive.
                  </p>
                </div>
              </div>

              <p className="objective-text">
                The Trust&apos;s main object is to provide high quality services to poor people for their basic -
                educational, medical &amp; other day to day needs. Its sole objective is selfless services for the general
                public and not for making any profits in any form or kind whatsoever.
              </p>
            </div>
            ) : null}
          </div>

          <aside className="subpage-sidebar about-sidebar">
            <div className="sidebar-card">
              <div className="sidebar-card-body">
                <h3>Photo Gallery</h3>
                <img
                  src={resolveImage('/images/padmasri.jpg')}
                  alt="Padma Shri P. Subramanian"
                  className="sidebar-padma-img"
                />
              </div>
            </div>
            <div className="sidebar-card padma-shri-card">
              <div className="sidebar-card-body">
                <div className="padma-emblem-wrap">
                  <img
                    src={resolveImage('/images/padma-shri-emblem.jpg')}
                    alt="Padma Shri Award Emblem"
                    className="padma-emblem-img"
                  />
                </div>
                <p className="padma-emblem-text">
                  In recognition of his impact on the Gear industry and for his philanthropic efforts, he was
                  posthumously honoured with the &lsquo;<strong>Padma Shri</strong>&rsquo; award in January 2021 by the
                  Government of India.
                </p>
              </div>
            </div>
            <div className="sidebar-card">
              <div className="sidebar-card-body">
                <h3>Our Stance</h3>
                <p>The Trust does not Solicit, Request or Accept any Donation.</p>
              </div>
            </div>
            <div className="sidebar-card">
              <div className="sidebar-card-body">
                <h3>Get in Touch</h3>
                <p>
                  S.F.No. 128/2 (2249), Trichy Road, Singanallur, Coimbatore – 641 005, Tamil Nadu, India.
                </p>
                <div className="about-touch-links">
                  <a href="tel:+914222205500">+91 422 2205500</a>
                  <a href="tel:+918489933111">+91 8489933111</a>
                  <a href="tel:+918489933133">+91 8489933133</a>
                  <a href="mailto:info@shanthisocialservices.org">info@shanthisocialservices.org</a>
                </div>
                <Link to="/contact" className="btn btn-primary btn-full" style={{ marginTop: '1rem' }}>
                  Contact Us
                </Link>
              </div>
            </div>
          </aside>
        </div>
      </section>
      ) : null}

      {showJourney ? <JourneyTimeline /> : null}
    </>
  )
}
