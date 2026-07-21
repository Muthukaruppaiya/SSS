import { Link } from 'react-router-dom'
import { publicAsset } from '../publicAsset'

const CAREERS_PDF = 'https://www.shanthisocialservices.org/JOB_Opportunities.pdf'

function handleCareerSubmit(e) {
  e.preventDefault()
  alert('Thank you! Your application has been received. Our HR team will contact you shortly.')
}

export default function CareerPage() {
  return (
    <>
      <section className="subpage-hero">
        <div className="subpage-hero-bg">
          <img src={publicAsset('/images/project.jpg')} alt="" />
        </div>
        <div className="subpage-hero-blob" />
        <div className="container subpage-hero-content">
          <div className="subpage-breadcrumb">
            <Link to="/">Home</Link>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <polyline points="9 18 15 12 9 6" />
            </svg>
            <span>Career</span>
          </div>
          <span className="subpage-badge">Career</span>
          <h1 className="subpage-title">Job Application</h1>
        </div>
      </section>

      <section className="subpage-section">
        <div className="container subpage-layout">
          <div className="subpage-main">
            <div className="content-block official-copy">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem', marginBottom: '1.5rem' }}>
                <h2 style={{ margin: 0 }}>Job Application</h2>
                <a href={CAREERS_PDF} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
                  Current Openings
                </a>
              </div>

              <form className="form-stack" onSubmit={handleCareerSubmit}>
                <div className="form-field">
                  <label className="form-label" htmlFor="appliedfor">Applying for the position *</label>
                  <input type="text" id="appliedfor" name="appliedfor" className="form-input" required />
                </div>

                <div className="form-row-2">
                  <div className="form-field">
                    <label className="form-label" htmlFor="fname">First Name *</label>
                    <input type="text" id="fname" name="fname" className="form-input" required />
                  </div>
                  <div className="form-field">
                    <label className="form-label" htmlFor="lname">Last Name *</label>
                    <input type="text" id="lname" name="lname" className="form-input" required />
                  </div>
                </div>

                <div className="form-row-2">
                  <div className="form-field">
                    <label className="form-label" htmlFor="dob">Date of Birth *</label>
                    <input type="date" id="dob" name="dob" className="form-input" required />
                  </div>
                  <div className="form-field">
                    <label className="form-label" htmlFor="gender">Gender *</label>
                    <select id="gender" name="gender" className="form-select" defaultValue="" required>
                      <option value="" disabled>Select</option>
                      <option value="Male">Male</option>
                      <option value="Female">Female</option>
                    </select>
                  </div>
                </div>

                <div className="form-row-2">
                  <div className="form-field">
                    <label className="form-label" htmlFor="add1">Address</label>
                    <input type="text" id="add1" name="add1" className="form-input" />
                  </div>
                  <div className="form-field">
                    <label className="form-label" htmlFor="Pincode">Pincode</label>
                    <input type="text" id="Pincode" name="Pincode" className="form-input" maxLength={6} />
                  </div>
                </div>

                <div className="form-row-2">
                  <div className="form-field">
                    <label className="form-label" htmlFor="city">City *</label>
                    <input type="text" id="city" name="city" className="form-input" required />
                  </div>
                  <div className="form-field">
                    <label className="form-label" htmlFor="mobile">Mobile *</label>
                    <input type="tel" id="mobile" name="mobile" className="form-input" required />
                  </div>
                </div>

                <div className="form-row-2">
                  <div className="form-field">
                    <label className="form-label" htmlFor="pid">Email ID *</label>
                    <input type="email" id="pid" name="pid" className="form-input" required />
                  </div>
                  <div className="form-field">
                    <label className="form-label" htmlFor="sid">Total Exp</label>
                    <input type="text" id="sid" name="sid" className="form-input" />
                  </div>
                </div>

                <div className="form-row-2">
                  <div className="form-field">
                    <label className="form-label" htmlFor="qualification">Qualification *</label>
                    <input type="text" id="qualification" name="qualification" className="form-input" required />
                  </div>
                  <div className="form-field">
                    <label className="form-label" htmlFor="present">Present Job</label>
                    <input type="text" id="present" name="present" className="form-input" />
                  </div>
                </div>

                <div className="form-row-2">
                  <div className="form-field">
                    <label className="form-label" htmlFor="cctc">Current CTC</label>
                    <input type="text" id="cctc" name="cctc" className="form-input" />
                  </div>
                  <div className="form-field">
                    <label className="form-label" htmlFor="notice">Notice Period</label>
                    <input type="text" id="notice" name="notice" className="form-input" placeholder="Type in Months" maxLength={2} />
                  </div>
                </div>

                <div className="form-field">
                  <label className="form-label" htmlFor="ectc">Expected CTC *</label>
                  <input type="text" id="ectc" name="ectc" className="form-input" required />
                </div>

                <div className="form-field">
                  <label className="form-label" htmlFor="fileupload1">Upload Resume *</label>
                  <input type="file" id="fileupload1" name="fileupload1" className="form-input" accept=".doc,.docx,.pdf" required />
                </div>

                <button type="submit" className="btn btn-primary btn-lg">Send</button>
              </form>
            </div>
          </div>

          <aside className="subpage-sidebar">
            <div className="sidebar-card">
              <h3>Current Openings</h3>
              <p>View the latest job vacancies at Shanthi Social Services.</p>
              <a href={CAREERS_PDF} target="_blank" rel="noopener noreferrer" className="btn btn-primary btn-full" style={{ marginTop: '1rem' }}>
                Download PDF
              </a>
            </div>
            <div className="sidebar-card">
              <h3>HR Contact</h3>
              <p>
                <strong>Email:</strong> hr@shanthisocialservices.org
                <br />
                <strong>General:</strong> info@shanthisocialservices.org
              </p>
              <Link to="/contact" className="btn btn-ghost btn-full" style={{ marginTop: '1rem' }}>
                Contact Us
              </Link>
            </div>
          </aside>
        </div>
      </section>
    </>
  )
}
