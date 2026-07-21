import { Link } from 'react-router-dom'
import { publicAsset } from '../publicAsset'

export default function AboutPage() {
  return (
    <>
      <section className="subpage-hero">
        <div className="subpage-hero-bg">
          <img src={publicAsset('/images/founder_vision.png')} alt="" />
        </div>
        <div className="subpage-hero-blob" />
        <div className="container subpage-hero-content">
          <div className="subpage-breadcrumb">
            <Link to="/">Home</Link>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <polyline points="9 18 15 12 9 6" />
            </svg>
            <span>About us</span>
          </div>
          <span className="subpage-badge">Founder</span>
          <h1 className="subpage-title">Service to Humanity is service to God</h1>
        </div>
      </section>

      <section className="subpage-section">
        <div className="container subpage-layout">
          <div className="subpage-main">
            <div className="content-block official-copy">
              <h2>About the Founder — Shri P. Subramanian</h2>
              <p>
                Shri P. Subramanian was the Founder Promoter of Shanthi Gears Ltd, a leading Gear Manufacturer located in
                Coimbatore, Tamilnadu. He is fondly remembered as the <strong>&ldquo;Gear-man of Coimbatore&rdquo;</strong>{' '}
                for developing this industry from scratch to a successful gear company, recognised worldwide. Despite his
                illustrious work in the industry and social service sector, he shunned publicity and always maintained a
                low profile.
              </p>
              <p>
                Born on November 11th, 1942 to an agricultural family, Shri P. Subramanian, was a first-generation
                industrialist. He completed his Diploma in LME in Mechanical Engineering in 1963 and a Post Diploma in
                Production Engineering in 1966, at PSG Polytechnic, Coimbatore and worked as a teaching staff at the same
                institute. His spirit of entrepreneurship and technical acumen drove him to set up his own enterprise in
                gear manufacturing in 1968 in a small rented shed without any capital and in 1969, Shanthi Engineering
                &amp; Trading Co. was established.
              </p>
              <p>
                In the early stages of the company, Shri P. Subramanian, being a technocrat, designed &amp; built a Gear
                hobbing machine all by himself to meet his manufacturing expectations. In the year 1972, Shanthi Gear
                Products Private Ltd was incorporated and the company mainly focussed on textile gears. Later on during
                1980/81, other products like Worm &amp; Helical Reduction gear boxes were also introduced. As the company
                grew, in the year 1986, it was converted into a Public Limited company and was listed in the Indian Stock
                exchanges. The product range grew and Geared motors, Customised Industrial Gears &amp; Gear boxes were
                also manufactured. State-of-the-art machineries were imported to deliver the highest quality products to
                the clients. The company also obtained ISO 9001 &amp; AS9100C certification. This along with prompt
                delivery and after sales service made Shanthi Gears a reliable player in the Gear Industry across the
                world. Under his leadership, the customer base grew to include a wide range of industries such as
                Aerospace, Steel, Defence, Windmills, Power, Railways, Cement, Textiles, Sugars and OEMs. His continued
                passion, hard-work and dedication, saw to the steady development of the company making it a leader in its
                market.
              </p>
              <p>
                Coming from a poor economic background, he always believed in giving back to the society. From the early
                1980&apos;s, he supported the education of under privileged children in Government schools, built classrooms
                and provided scholarships. From 1987, he also focused on rural development by clearing &amp; widening
                roads, laying new roads, constructing bridges, etc., Later on, he founded Shanthi Social Services, a
                Registered Public Charitable Trust in the year 1996, to commemorate the memory of his beloved wife Mrs
                Shanthi, in the best and befitting manner by providing education, rural development, medical care, food,
                help &amp; assistance to the needy poor and deserving public without any distinction to caste, creed, race
                or religion.
              </p>
              <p>
                In 2012, as he turned 70, he decided to retire from the corporate world and shifted his complete focus
                towards the development of the Trust. The major sale proceeds received from the sale of Shanthi Gears Ltd,
                was transferred to the Trust to provide quality services at subsidized prices in various social spheres.
                Around 25,000 people, on a daily basis, are directly availing services from the Trust in various fields
                like Education, Medical, Pharmacy, Optical, Petrol Bunk and Canteen.
              </p>
              <p>
                In recognition of his impact on the Gear industry and for his philanthropic efforts, he was posthumously
                honoured with the <strong>&lsquo;Padma Shri&rsquo;</strong> award in January 2021 by the Government of
                India.
              </p>
            </div>

            <div className="content-block official-copy">
              <h2>About Shanthi Social Services</h2>
              <p>
                <strong>SHANTHI SOCIAL SERVICES</strong> is a Registered Public Charitable Trust founded in the year 1996
                by the Founder Promoter &amp; Ex-CMD of Shanthi Gears Limited, to commemorate the memory of his wife in
                the best and befitting manner.
              </p>
              <p>
                Its main motto is – <strong>&ldquo;Service to Humanity is Service to God.&rdquo;</strong>
              </p>
              <p>
                <strong>&ldquo;The Trust does not Solicit, Request or Accept any Donation.&rdquo;</strong>
              </p>
              <p>
                The Trust&apos;s main object is to provide high quality services to poor people for their basic -
                educational, medical &amp; other day to day needs. Its sole objective is selfless services for the general
                public and not for making any profits in any form or kind whatsoever.
              </p>
            </div>
          </div>

          <aside className="subpage-sidebar">
            <div className="sidebar-card">
              <div className="sidebar-card-body">
                <h3>Photo Gallery</h3>
                <img
                  src={publicAsset('/images/padmasri.jpg')}
                  alt="Padma Shri P. Subramanian"
                  className="sidebar-padma-img"
                />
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
                  S.F.No. 128/2, (2249), Trichy Road,<br />
                  Singanallur, Coimbatore – 641 005
                </p>
                <Link to="/contact" className="btn btn-primary btn-full" style={{ marginTop: '1rem' }}>
                  Contact Us
                </Link>
              </div>
            </div>
          </aside>
        </div>
      </section>
    </>
  )
}
