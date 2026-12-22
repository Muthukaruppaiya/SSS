import { useState, useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { useSiteImage } from '../context/SiteImages'
import { apiFetch } from '../api'

export default function CareerPage() {
  const { resolveImage } = useSiteImage()
  const [jobs, setJobs] = useState([])
  const [loadingJobs, setLoadingJobs] = useState(true)
  const [jobsError, setJobsError] = useState('')
  const [activeDept, setActiveDept] = useState('all')
  const [searchQuery, setSearchQuery] = useState('')

  // Form State
  const [formSubmitted, setFormSubmitted] = useState(false)
  const [formBusy, setFormBusy] = useState(false)
  const [formError, setFormError] = useState('')
  const [resumeFile, setResumeFile] = useState(null)

  const [formData, setFormData] = useState({
    appliedfor: '',
    fname: '',
    lname: '',
    dob: '',
    gender: '',
    add1: '',
    Pincode: '',
    city: 'Coimbatore',
    mobile: '',
    pid: '',
    sid: '',
    qualification: '',
    present: '',
    cctc: '',
    notice: '',
    ectc: ''
  })

  const formRef = useRef(null)

  useEffect(() => {
    let isMounted = true
    apiFetch('/api/jobs')
      .then((data) => {
        if (!isMounted) return
        setJobs(Array.isArray(data) ? data : [])
        setJobsError('')
      })
      .catch((err) => {
        if (!isMounted) return
        setJobs([])
        setJobsError(err.message || 'Could not load job openings.')
      })
      .finally(() => {
        if (isMounted) setLoadingJobs(false)
      })

    return () => {
      isMounted = false
    }
  }, [])

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const scrollToSection = (id, focusId) => {
    const el = document.getElementById(id)
    if (el) {
      const top = Math.max(0, el.getBoundingClientRect().top + window.scrollY - 104)
      window.scrollTo({ top, behavior: 'smooth' })
    }
    if (focusId) {
      setTimeout(() => {
        document.getElementById(focusId)?.focus({ preventScroll: true })
      }, 450)
    }
  }

  // Pre-fill position & scroll to form
  const handleApplyClick = (jobTitle) => {
    setFormData((prev) => ({ ...prev, appliedfor: jobTitle }))
    scrollToSection('apply-form', 'fname')
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!formData.appliedfor || !formData.fname || !formData.lname || !formData.mobile || !formData.pid || !formData.qualification) {
      alert('Please complete all mandatory fields marked *.')
      return
    }
    if (!resumeFile) {
      alert('Please upload your resume (PDF or Word).')
      return
    }

    setFormBusy(true)
    setFormError('')
    try {
      const body = new FormData()
      Object.entries(formData).forEach(([key, value]) => body.append(key, value))
      body.append('resume', resumeFile)
      await apiFetch('/api/applications', { method: 'POST', body })
      setFormSubmitted(true)
      setResumeFile(null)
      if (formRef.current) {
        formRef.current.scrollIntoView({ behavior: 'smooth', block: 'center' })
      }
    } catch (err) {
      setFormError(err.message || 'Could not send your application. Please try again.')
    } finally {
      setFormBusy(false)
    }
  }

  // Department mapping helper
  const matchesDept = (jobDept) => {
    if (activeDept === 'all') return true
    if (!jobDept) return false
    const d = jobDept.toLowerCase()
    if (activeDept === 'medical') return d.includes('medical') || d.includes('doctor')
    if (activeDept === 'nursing') return d.includes('nursing') || d.includes('patient')
    if (activeDept === 'pharmacy') return d.includes('pharmacy') || d.includes('lab')
    if (activeDept === 'admin') return d.includes('admin') || d.includes('support')
    return true
  }

  const filteredJobs = jobs.filter((job) => {
    const inDept = matchesDept(job.department)
    const inSearch =
      job.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (job.department || '').toLowerCase().includes(searchQuery.toLowerCase()) ||
      (job.qualification || '').toLowerCase().includes(searchQuery.toLowerCase())
    return inDept && inSearch
  })

  return (
    <div className="career-page-wrapper">
      {/* Light Aesthetic Hero Header */}
      <section className="career-hero light-theme-hero" style={{ padding: '3.5rem 0 3rem' }}>
        <div className="career-hero-overlay light-overlay" />
        <div className="career-hero-bg">
          <img src={resolveImage('/images/project.jpg')} alt="Careers" />
        </div>
        <div className="container career-hero-content">
          <div className="subpage-breadcrumb light-breadcrumb">
            <Link to="/">Home</Link>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="14" height="14">
              <polyline points="9 18 15 12 9 6" />
            </svg>
            <span>Career</span>
          </div>

          <span className="career-badge light-badge">Careers at Shanthi Social Services</span>
          <h1 className="career-hero-title light-title" style={{ fontSize: 'clamp(2rem, 3.2vw, 3rem)' }}>
            Join Our Team <span className="highlight">Serving Humanity</span>
          </h1>
          <p className="career-hero-desc light-desc" style={{ maxWidth: '640px', marginBottom: '1.5rem', fontSize: '1rem' }}>
            Explore current opportunities at Shanthi Social Services. Submit your details online to build a fulfilling career in healthcare and community service.
          </p>

          <div className="career-hero-ctas" style={{ marginBottom: 0 }}>
            <button type="button" className="btn btn-primary" onClick={() => scrollToSection('openings')}>
              View Job Openings
            </button>
            <button
              type="button"
              className="btn btn-ghost light-ghost"
              onClick={() => scrollToSection('apply-form', 'appliedfor')}
            >
              Apply Online
            </button>
          </div>
        </div>
      </section>

      {/* Dynamic Job Openings Showcase */}
      <section className="career-section openings-section" id="openings" style={{ padding: '3rem 0' }}>
        <div className="container">
          <div className="openings-header">
            <div>
              <span className="subpage-badge">Career Opportunities</span>
              <h2>Current Open Positions</h2>
            </div>
            <button
              type="button"
              className="btn btn-ghost download-pdf-btn"
              onClick={() => scrollToSection('apply-form', 'appliedfor')}
            >
              Apply Online
            </button>
          </div>

          {/* Filter Tabs & Search */}
          <div className="filter-controls-wrapper">
            <div className="dept-tabs">
              <button className={`dept-tab ${activeDept === 'all' ? 'active' : ''}`} onClick={() => setActiveDept('all')}>
                All Roles ({jobs.length})
              </button>
              <button className={`dept-tab ${activeDept === 'medical' ? 'active' : ''}`} onClick={() => setActiveDept('medical')}>
                Medical
              </button>
              <button className={`dept-tab ${activeDept === 'nursing' ? 'active' : ''}`} onClick={() => setActiveDept('nursing')}>
                Nursing
              </button>
              <button className={`dept-tab ${activeDept === 'pharmacy' ? 'active' : ''}`} onClick={() => setActiveDept('pharmacy')}>
                Pharmacy & Lab
              </button>
              <button className={`dept-tab ${activeDept === 'admin' ? 'active' : ''}`} onClick={() => setActiveDept('admin')}>
                Admin & Ops
              </button>
            </div>

            <div className="job-search-box">
              <input
                type="text"
                placeholder="Search job title..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              {searchQuery && (
                <button className="clear-search" onClick={() => setSearchQuery('')}>&times;</button>
              )}
            </div>
          </div>

          {/* Job List */}
          {loadingJobs ? (
            <div className="no-jobs-card">
              <p>Loading job vacancies…</p>
            </div>
          ) : jobsError ? (
            <div className="no-jobs-card">
              <h3>Could not load openings</h3>
              <p>{jobsError}</p>
            </div>
          ) : jobs.length === 0 ? (
            <div className="no-jobs-card">
              <h3>No open positions right now</h3>
              <p>When HR publishes a vacancy in Admin, it will appear here. You can still submit a general application below.</p>
            </div>
          ) : filteredJobs.length === 0 ? (
            <div className="no-jobs-card">
              <h3>No open positions matching your search</h3>
              <p>Try clearing filters or submit a general job application below.</p>
              <button className="btn btn-ghost" onClick={() => { setActiveDept('all'); setSearchQuery('') }}>
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="jobs-grid">
              {filteredJobs.map((job) => (
                <div key={job.id} className="job-card">
                  <div>
                    <div className="job-meta-top">
                      <span className="job-dept-chip">{job.department || 'General'}</span>
                      <span className="job-type-chip">{job.type || 'Full Time'}</span>
                    </div>
                    <h3 className="job-title">{job.title}</h3>
                    <div className="job-key-details">
                      <span>📍 {job.location || 'Singanallur, Coimbatore'}</span>
                      {job.experience ? <span>💼 Exp: {job.experience}</span> : null}
                      {job.qualification ? <span>🎓 {job.qualification}</span> : null}
                    </div>
                    {job.description ? <p className="job-desc">{job.description}</p> : null}
                  </div>

                  <div className="job-card-actions">
                    <button
                      type="button"
                      className="btn btn-primary btn-apply-role"
                      onClick={() => handleApplyClick(job.title)}
                    >
                      Apply Now
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Job Application Form */}
      <section className="career-section form-section" id="apply-form" ref={formRef} style={{ padding: '3rem 0' }}>
        <div className="container subpage-layout">
          <div className="subpage-main">
            <div className="content-block career-form-container">
              <div className="form-header-badge">
                <span className="subpage-badge">Online Application</span>
                <h2>Job Application Form</h2>
                <p>Complete the form below to submit your details directly to our HR team.</p>
              </div>

              {formSubmitted ? (
                <div className="submission-success-card">
                  <div className="success-icon">✓</div>
                  <h3>Application Submitted Successfully!</h3>
                  <p>
                    Thank you for applying for <strong>"{formData.appliedfor || 'Job Position'}"</strong>.
                  </p>
                  <p className="success-sub">
                    Our HR team has received your information and will contact you if shortlisted.
                  </p>
                  <button
                    className="btn btn-primary"
                    onClick={() => {
                      setFormSubmitted(false)
                      setFormError('')
                      setResumeFile(null)
                      setFormData({
                        appliedfor: '',
                        fname: '',
                        lname: '',
                        dob: '',
                        gender: '',
                        add1: '',
                        Pincode: '',
                        city: 'Coimbatore',
                        mobile: '',
                        pid: '',
                        sid: '',
                        qualification: '',
                        present: '',
                        cctc: '',
                        notice: '',
                        ectc: ''
                      })
                    }}
                  >
                    Submit Another Application
                  </button>
                </div>
              ) : (
                <form className="form-stack career-form" onSubmit={handleSubmit}>
                  <div className="form-field">
                    <label className="form-label" htmlFor="appliedfor">Applying for Position *</label>
                    <input
                      type="text"
                      id="appliedfor"
                      name="appliedfor"
                      className="form-input"
                      placeholder="e.g. Senior Resident Doctor, Staff Nurse, Pharmacist"
                      value={formData.appliedfor}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="form-row-2">
                    <div className="form-field">
                      <label className="form-label" htmlFor="fname">First Name *</label>
                      <input
                        type="text"
                        id="fname"
                        name="fname"
                        className="form-input"
                        value={formData.fname}
                        onChange={handleChange}
                        required
                      />
                    </div>
                    <div className="form-field">
                      <label className="form-label" htmlFor="lname">Last Name *</label>
                      <input
                        type="text"
                        id="lname"
                        name="lname"
                        className="form-input"
                        value={formData.lname}
                        onChange={handleChange}
                        required
                      />
                    </div>
                  </div>

                  <div className="form-row-2">
                    <div className="form-field">
                      <label className="form-label" htmlFor="dob">Date of Birth *</label>
                      <input
                        type="date"
                        id="dob"
                        name="dob"
                        className="form-input"
                        value={formData.dob}
                        onChange={handleChange}
                        required
                      />
                    </div>
                    <div className="form-field">
                      <label className="form-label" htmlFor="gender">Gender *</label>
                      <select
                        id="gender"
                        name="gender"
                        className="form-select"
                        value={formData.gender}
                        onChange={handleChange}
                        required
                      >
                        <option value="" disabled>Select Gender</option>
                        <option value="Male">Male</option>
                        <option value="Female">Female</option>
                        <option value="Other">Other</option>
                      </select>
                    </div>
                  </div>

                  <div className="form-field">
                    <label className="form-label" htmlFor="add1">Address</label>
                    <input
                      type="text"
                      id="add1"
                      name="add1"
                      className="form-input"
                      value={formData.add1}
                      onChange={handleChange}
                    />
                  </div>

                  <div className="form-row-2">
                    <div className="form-field">
                      <label className="form-label" htmlFor="city">City</label>
                      <input
                        type="text"
                        id="city"
                        name="city"
                        className="form-input"
                        value={formData.city}
                        onChange={handleChange}
                      />
                    </div>
                    <div className="form-field">
                      <label className="form-label" htmlFor="Pincode">Pincode</label>
                      <input
                        type="text"
                        id="Pincode"
                        name="Pincode"
                        className="form-input"
                        value={formData.Pincode}
                        onChange={handleChange}
                      />
                    </div>
                  </div>

                  <div className="form-row-2">
                    <div className="form-field">
                      <label className="form-label" htmlFor="mobile">Mobile Number *</label>
                      <input
                        type="tel"
                        id="mobile"
                        name="mobile"
                        className="form-input"
                        value={formData.mobile}
                        onChange={handleChange}
                        required
                      />
                    </div>
                    <div className="form-field">
                      <label className="form-label" htmlFor="pid">Email ID *</label>
                      <input
                        type="email"
                        id="pid"
                        name="pid"
                        className="form-input"
                        value={formData.pid}
                        onChange={handleChange}
                        required
                      />
                    </div>
                  </div>

                  <div className="form-row-2">
                    <div className="form-field">
                      <label className="form-label" htmlFor="qualification">Qualification *</label>
                      <input
                        type="text"
                        id="qualification"
                        name="qualification"
                        className="form-input"
                        placeholder="e.g. MBBS, B.Sc Nursing, B.Pharm, B.Com"
                        value={formData.qualification}
                        onChange={handleChange}
                        required
                      />
                    </div>
                    <div className="form-field">
                      <label className="form-label" htmlFor="sid">Total Experience</label>
                      <input
                        type="text"
                        id="sid"
                        name="sid"
                        className="form-input"
                        placeholder="e.g. 2 Years"
                        value={formData.sid}
                        onChange={handleChange}
                      />
                    </div>
                  </div>

                  <div className="form-row-2">
                    <div className="form-field">
                      <label className="form-label" htmlFor="present">Present Job</label>
                      <input
                        type="text"
                        id="present"
                        name="present"
                        className="form-input"
                        value={formData.present}
                        onChange={handleChange}
                      />
                    </div>
                    <div className="form-field">
                      <label className="form-label" htmlFor="notice">Notice Period</label>
                      <input
                        type="text"
                        id="notice"
                        name="notice"
                        className="form-input"
                        placeholder="e.g. 30 days"
                        value={formData.notice}
                        onChange={handleChange}
                      />
                    </div>
                  </div>

                  <div className="form-row-2">
                    <div className="form-field">
                      <label className="form-label" htmlFor="cctc">Current CTC</label>
                      <input
                        type="text"
                        id="cctc"
                        name="cctc"
                        className="form-input"
                        value={formData.cctc}
                        onChange={handleChange}
                      />
                    </div>
                    <div className="form-field">
                      <label className="form-label" htmlFor="ectc">Expected CTC *</label>
                      <input
                        type="text"
                        id="ectc"
                        name="ectc"
                        className="form-input"
                        value={formData.ectc}
                        onChange={handleChange}
                        required
                      />
                    </div>
                  </div>

                  <div className="form-field">
                    <label className="form-label" htmlFor="resume">Upload Resume * (PDF or Word)</label>
                    <input
                      type="file"
                      id="resume"
                      name="resume"
                      className="form-input"
                      accept=".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
                      onChange={(e) => setResumeFile(e.target.files?.[0] || null)}
                      required
                    />
                    <span className="form-hint">
                      {resumeFile ? `Selected: ${resumeFile.name}` : 'Maximum 8 MB. PDF, DOC or DOCX.'}
                    </span>
                  </div>

                  {formError ? <p className="form-error">{formError}</p> : null}

                  <button type="submit" className="btn btn-primary btn-lg" style={{ marginTop: '1.25rem' }} disabled={formBusy}>
                    {formBusy ? 'Sending…' : 'Send Application'}
                  </button>
                </form>
              )}
            </div>
          </div>

          {/* Sidebar */}
          <aside className="subpage-sidebar">
            <div className="sidebar-card vacancies-side-card light-side-card">
              <div className="sidebar-card-body">
                <h3>Current Openings</h3>
                {jobs.length === 0 ? (
                  <p>No vacancies are published in Job Openings right now. You can still send a general application.</p>
                ) : (
                  <>
                    <p>{jobs.length} open {jobs.length === 1 ? 'role' : 'roles'} from the Job Openings board.</p>
                    <ul className="sidebar-openings-list">
                      {jobs.slice(0, 5).map((job) => (
                        <li key={job.id}>
                          <button type="button" onClick={() => handleApplyClick(job.title)}>
                            {job.title}
                          </button>
                        </li>
                      ))}
                    </ul>
                  </>
                )}
                <button
                  type="button"
                  className="btn btn-primary btn-full"
                  style={{ marginTop: '1rem' }}
                  onClick={() => scrollToSection('openings')}
                >
                  View all openings
                </button>
              </div>
            </div>

            <div className="sidebar-card hr-contact-card">
              <div className="sidebar-card-body">
                <h3>HR Contact & Walk-Ins</h3>
                <p className="hr-intro">Reach out to our HR department:</p>
                <div className="hr-contact-list">
                  <div className="hr-item">
                    <div>
                      <span className="hr-label">Email</span>
                      <a href="mailto:hr@shanthisocialservices.org" className="hr-value">hr@shanthisocialservices.org</a>
                    </div>
                  </div>
                  <div className="hr-item">
                    <div>
                      <span className="hr-label">Helpline</span>
                      <a href="tel:+914222205500" className="hr-value">0422 2205500</a>
                    </div>
                  </div>
                  <div className="hr-item">
                    <div>
                      <span className="hr-label">Mobile</span>
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.2rem' }}>
                        <a href="tel:+918489933115" className="hr-value">+91 8489933115</a>
                        <a href="tel:+918489933116" className="hr-value">+91 8489933116</a>
                      </div>
                    </div>
                  </div>
                  <div className="hr-item">
                    <div>
                      <span className="hr-label">Address</span>
                      <span className="hr-value-text">
                        Shanthi Social Services, S.F.No. 128/2 (2249), Trichy Road, Singanallur, Coimbatore – 641 005, Tamil Nadu, India.
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </section>
    </div>
  )
}
