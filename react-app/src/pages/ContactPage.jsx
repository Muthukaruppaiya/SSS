import { Link } from 'react-router-dom'
import { useSiteImage } from '../context/SiteImages'
import { useToast } from '../components/shared/Toast'
import { OFFICIAL_DIVISIONS } from '../data/services'

const PhoneIcon = ({ className = '', style }) => (
  <svg className={className} style={style} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
  </svg>
)

const LandlineIcon = ({ className = '', style }) => (
  <svg className={className} style={style} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
  </svg>
)

const MobileIcon = ({ className = '', style }) => (
  <svg className={className} style={style} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="5" y="2" width="14" height="20" rx="2" ry="2" />
    <line x1="12" y1="18" x2="12.01" y2="18" strokeWidth="2.5" />
  </svg>
)

const MailIcon = ({ className = '', style }) => (
  <svg className={className} style={style} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
    <polyline points="22,6 12,13 2,6" />
  </svg>
)

const WhatsAppIcon = ({ className = '', style }) => (
  <svg className={className} style={style} viewBox="0 0 24 24" fill="currentColor">
    <path d="M12.012 2c-5.506 0-9.989 4.478-9.99 9.984 0 1.76.459 3.474 1.33 4.982L2 22l5.176-1.348c1.458.794 3.104 1.215 4.835 1.216h.005c5.506 0 9.989-4.478 9.99-9.984 0-2.667-1.039-5.174-2.926-7.06A9.923 9.923 0 0 0 12.012 2zm.005 16.347h-.004a8.31 8.31 0 0 1-4.237-1.161l-.304-.181-3.149.821.839-3.064-.199-.316a8.293 8.293 0 0 1-1.272-4.455c0-4.58 3.727-8.307 8.311-8.307 2.218 0 4.303.864 5.871 2.434a8.26 8.26 0 0 1 2.43 5.867c0 4.582-3.727 8.309-8.31 8.309zm4.558-6.223c-.25-.125-1.477-.728-1.706-.811-.228-.083-.394-.125-.56.125-.166.25-.644.811-.79 1.018-.145.166-.291.187-.54.062-.25-.125-1.055-.389-2.01-1.24-.743-.662-1.245-1.48-1.391-1.73-.146-.25-.015-.385.11-.509.112-.112.25-.291.374-.437.125-.146.166-.25.25-.416.083-.166.042-.312-.021-.437-.062-.125-.56-1.352-.768-1.85-.203-.487-.41-.421-.56-.428l-.478-.007c-.166 0-.436.062-.664.312-.228.25-.873.853-.873 2.08 0 1.228.894 2.413 1.018 2.58.125.166 1.76 2.688 4.263 3.769.596.257 1.061.41 1.424.526.598.19 1.142.163 1.572.099.48-.071 1.477-.603 1.684-1.185.208-.582.208-1.081.146-1.185-.062-.104-.228-.187-.478-.312z"/>
  </svg>
)

const DIVISION_ICONS = {
  'Project Division': (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M11 14h2a2 2 0 1 0 0-4h-3c-.6 0-1.1.2-1.4.6L3 16" />
      <path d="m7 20 1.6-1.4c.3-.4.8-.6 1.4-.6h4c1.1 0 2.1-.4 2.8-1.2l4.6-4.4a2 2 0 0 0-2.75-2.91l-4.2 3.9" />
      <path d="m2 15 6 6" />
      <path d="M19.5 8.5c.7-.7 1.5-1.6 1.5-2.7A2.73 2.73 0 0 0 16 4a2.78 2.78 0 0 0-5 1.8c0 1.2.8 2 1.5 2.8L16 12Z" />
    </svg>
  ),
  'CDP School': (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
      <path d="M6 12v5c3 3 9 3 12 0v-5" />
    </svg>
  ),
  'Petrol Bunk': (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M3 22V5a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v17M13 11h4a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2M17 11V7l-2-2M7 9h2" />
    </svg>
  ),
  Pharmacy: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="m10.5 20.5 10-10a4.95 4.95 0 1 0-7-7l-10 10a4.95 4.95 0 1 0 7 7Z" />
      <path d="m8.5 8.5 7 7" />
    </svg>
  ),
  'Diagnostic Centre': (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M6 18h8" />
      <path d="M3 22h18" />
      <path d="M14 22a7 7 0 1 0 0-14h-1" />
      <path d="M9 14h2" />
      <path d="M9 12a2 2 0 0 1-2-2V6h6v4a2 2 0 0 1-2 2Z" />
      <path d="M12 6V3a1 1 0 0 0-1-1H9a1 1 0 0 0-1 1v3" />
    </svg>
  ),
  'Medical Centre': (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M11 2v2" />
      <path d="M5 2v2" />
      <path d="M5 3H4a2 2 0 0 0-2 2v4a6 6 0 0 0 12 0V5a2 2 0 0 0-2-2h-1" />
      <path d="M8 15a6 6 0 0 0 12 0v-3" />
      <circle cx="20" cy="10" r="2" />
    </svg>
  ),
  'Blood Bank': (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M12 22a7 7 0 0 0 7-7c0-4.3-7-13-7-13S5 10.7 5 15a7 7 0 0 0 7 7z" />
    </svg>
  ),
  'Radiology Services': (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <circle cx="12" cy="12" r="10" />
      <path d="M12 12 7.5 4.2M12 12l8 2M12 12l-3.5 8" />
    </svg>
  ),
  Canteen: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="5" />
      <circle cx="12" cy="12" r="2.5" />
      <path d="M2.5 3v4a1.5 1.5 0 0 0 3 0V3" />
      <path d="M4 3v18" />
      <ellipse cx="20" cy="5.5" rx="1.75" ry="2.5" />
      <path d="M20 8v13" />
    </svg>
  ),
  'LPG Crematorium': (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z" />
    </svg>
  ),
  'Dialysis Services': (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
    </svg>
  ),
  'Opticare Division': (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M2.06 12.35a1 1 0 0 1 0-.7 10.75 10.75 0 0 1 19.88 0 1 1 0 0 1 0 .7 10.75 10.75 0 0 1-19.88 0" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  ),
}

function parseNumbers(rawVal) {
  if (!rawVal) return []
  const parts = rawVal.split('/').map((s) => s.trim()).filter(Boolean)
  const result = []

  let basePrefix = ''
  if (parts[0]) {
    if (parts[0].startsWith('+91 422')) {
      basePrefix = '+91 422 '
    } else if (parts[0].startsWith('+91')) {
      basePrefix = '+91 '
    }
  }

  parts.forEach((p, idx) => {
    if (idx === 0) {
      result.push(p)
    } else {
      if (p.startsWith('+')) {
        result.push(p)
      } else if (p.length === 10) {
        result.push(`+91 ${p}`)
      } else if (basePrefix) {
        result.push(`${basePrefix}${p}`)
      } else {
        result.push(p)
      }
    }
  })
  return result
}

const divisions = [
  {
    name: 'Project Division',
    rows: [
      ['Landline', '+91 422 2205500'],
      ['Mobile', '+91 8489933108'],
    ],
  },
  {
    name: 'CDP School',
    rows: [
      ['Landline', '+91 422 2205500'],
      ['Mobile', '+91 8489933108'],
    ],
  },
  {
    name: 'Petrol Bunk',
    rows: [
      ['Landline', '+91 422 2592425 / 2205500'],
      ['Singanallur Mobile', '+91 8489933141 / 8489933142'],
      ['Kangeyampalayam Mobile', '+91 8489933161'],
      ['Mail ID', 'petrolbunk@shanthisocialservices.org'],
    ],
  },
  {
    name: 'Pharmacy',
    rows: [
      ['Landline', '+91 422 2205525'],
      ['Mobile', '+91 8489933155 / 8489933156 / 8489933157 / 8489933158'],
      ['WhatsApp', '+91 73388 65789'],
      ['Mail ID', 'pharmacy@shanthisocialservices.org'],
    ],
  },
  {
    name: 'Diagnostic Centre',
    rows: [
      ['Landline', '+91 422 2205500'],
      ['Singanallur Mobile', '+91 8489933132 / 8489933134'],
      ['Saibaba Colony Mobile', '+91 8489933182'],
      ['Mail ID', 'lab@shanthisocialservices.org'],
    ],
  },
  {
    name: 'Medical Centre',
    rows: [
      ['Landline', '+91 422 2205500'],
      ['Mobile', '+91 8489933111 / 8489933133'],
      ['Consultation Mobile', '+91 8489933118 / 8489933183'],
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
      ['WhatsApp', '+91 84899 33130'],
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
      ['SNR Mobile', '+91 8489933136 / 8489933137'],
      ['SBC Mobile', '+91 8489911400 / 8489911401'],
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

const DIVISION_THEMES = {
  'Project Division': {
    badgeText: 'Infrastructure & Projects',
    gradient: 'linear-gradient(135deg, #475569 0%, #334155 100%)',
    accent: '#475569',
    lightBg: 'rgba(71, 85, 105, 0.08)',
  },
  'Petrol Bunk': {
    badgeText: '24×7 Fuel & Service',
    gradient: 'linear-gradient(135deg, #f59e0b 0%, #d97706 100%)',
    accent: '#f59e0b',
    lightBg: 'rgba(245, 158, 11, 0.08)',
  },
  Pharmacy: {
    badgeText: 'Subsidized Medicines',
    gradient: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
    accent: '#10b981',
    lightBg: 'rgba(16, 185, 129, 0.08)',
  },
  'Diagnostic Centre': {
    badgeText: 'NABL Accredited Lab',
    gradient: 'linear-gradient(135deg, #06b6d4 0%, #0284c7 100%)',
    accent: '#06b6d4',
    lightBg: 'rgba(6, 182, 212, 0.08)',
  },
  'Medical Centre': {
    badgeText: 'Outpatient & Emergency',
    gradient: 'linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%)',
    accent: '#3b82f6',
    lightBg: 'rgba(59, 130, 246, 0.08)',
  },
  'Blood Bank': {
    badgeText: '24×7 Donor Bank',
    gradient: 'linear-gradient(135deg, #ef4444 0%, #b91c1c 100%)',
    accent: '#ef4444',
    lightBg: 'rgba(239, 68, 68, 0.08)',
  },
  'Radiology Services': {
    badgeText: 'CT / X-Ray / Ultrasound',
    gradient: 'linear-gradient(135deg, #8b5cf6 0%, #6d28d9 100%)',
    accent: '#8b5cf6',
    lightBg: 'rgba(139, 92, 246, 0.08)',
  },
  Canteen: {
    badgeText: 'Hygienic Low Cost Meals',
    gradient: 'linear-gradient(135deg, #f97316 0%, #c2410c 100%)',
    accent: '#f97316',
    lightBg: 'rgba(249, 115, 22, 0.08)',
  },
  'LPG Crematorium': {
    badgeText: 'Dignified Services',
    gradient: 'linear-gradient(135deg, #f43f5e 0%, #be123c 100%)',
    accent: '#f43f5e',
    lightBg: 'rgba(244, 63, 94, 0.08)',
  },
  'Dialysis Services': {
    badgeText: 'Subsidized Dialysis Care',
    gradient: 'linear-gradient(135deg, #14b8a6 0%, #0d9488 100%)',
    accent: '#14b8a6',
    lightBg: 'rgba(20, 184, 166, 0.08)',
  },
  'Opticare Division': {
    badgeText: 'Optical & Eye Testing',
    gradient: 'linear-gradient(135deg, #6366f1 0%, #4338ca 100%)',
    accent: '#6366f1',
    lightBg: 'rgba(99, 102, 241, 0.08)',
  },
}

import { useState } from 'react'

export default function ContactPage() {
  const { showToast } = useToast()
  const { resolveImage } = useSiteImage()
  const [searchQuery, setSearchQuery] = useState('')
  const [activeCategory, setActiveCategory] = useState('All')
  const [viewMode, setViewMode] = useState('grid') // 'grid' or 'list'

  const categories = ['All', 'Medical & Healthcare', 'Diagnostics & Radiology', 'Community Services']

  const getCategoryForDivision = (name) => {
    if (['Pharmacy', 'Medical Centre', 'Blood Bank', 'Dialysis Services', 'Opticare Division'].includes(name)) {
      return 'Medical & Healthcare'
    }
    if (['Diagnostic Centre', 'Radiology Services'].includes(name)) {
      return 'Diagnostics & Radiology'
    }
    return 'Community Services'
  }

  const handleCopy = (text, typeName) => {
    navigator.clipboard.writeText(text)
    showToast(`Copied ${typeName || text} to clipboard!`, 'success')
  }

  const filteredDivisions = divisions.filter((d) => {
    const matchesCategory =
      activeCategory === 'All' || getCategoryForDivision(d.name) === activeCategory
    const matchesSearch =
      d.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      d.rows.some(([lbl, val]) => val.toLowerCase().includes(searchQuery.toLowerCase()))
    return matchesCategory && matchesSearch
  })

  const handleFeedbackSubmit = (e) => {
    e.preventDefault()
    showToast('Thank you! Your feedback has been submitted.', 'success')
    e.target.reset()
  }

  return (
    <>
      <section className="subpage-hero">
        <div className="subpage-hero-bg">
          <img src={resolveImage('/images/1.png')} alt="" />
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
            <div className="section-title text-center" style={{ marginBottom: '1.5rem' }}>
              <span className="title-tag">Directory</span>
              <h2 className="title">Division-Wise Contacts</h2>
              <p>Reach any wing directly via Phone Call, WhatsApp, or Email.</p>
            </div>

            {/* Directory Controls Bar */}
            <div className="dir-controls-bar">
              <div className="dir-search-box">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="search-icon">
                  <circle cx="11" cy="11" r="8" />
                  <line x1="21" y1="21" x2="16.65" y2="16.65" />
                </svg>
                <input
                  type="text"
                  placeholder="Search division or contact..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="dir-search-input"
                />
                {searchQuery && (
                  <button className="clear-search-btn" onClick={() => setSearchQuery('')}>
                    ×
                  </button>
                )}
              </div>

              <div className="dir-category-pills">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    className={`cat-pill ${activeCategory === cat ? 'active' : ''}`}
                    onClick={() => setActiveCategory(cat)}
                  >
                    {cat}
                  </button>
                ))}
              </div>

              <div className="view-mode-toggle">
                <button
                  className={`mode-btn ${viewMode === 'grid' ? 'active' : ''}`}
                  onClick={() => setViewMode('grid')}
                  title="Grid Cards View"
                >
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="16" height="16">
                    <rect x="3" y="3" width="7" height="7" />
                    <rect x="14" y="3" width="7" height="7" />
                    <rect x="14" y="14" width="7" height="7" />
                    <rect x="3" y="14" width="7" height="7" />
                  </svg>
                </button>
                <button
                  className={`mode-btn ${viewMode === 'list' ? 'active' : ''}`}
                  onClick={() => setViewMode('list')}
                  title="Compact List View"
                >
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="16" height="16">
                    <line x1="8" y1="6" x2="21" y2="6" />
                    <line x1="8" y1="12" x2="21" y2="12" />
                    <line x1="8" y1="18" x2="21" y2="18" />
                    <line x1="3" y1="6" x2="3.01" y2="6" />
                    <line x1="3" y1="12" x2="3.01" y2="12" />
                    <line x1="3" y1="18" x2="3.01" y2="18" />
                  </svg>
                </button>
              </div>
            </div>

            {/* Division Grid / List */}
            {filteredDivisions.length === 0 ? (
              <div className="no-dir-results">
                <p>No divisions found matching "{searchQuery}"</p>
                <button className="btn btn-secondary" onClick={() => { setSearchQuery(''); setActiveCategory('All'); }}>
                  Reset Filters
                </button>
              </div>
            ) : viewMode === 'list' ? (
              <div className="contact-dir-list">
                {filteredDivisions.map((d) => {
                  const theme = DIVISION_THEMES[d.name] || {
                    badgeText: 'Official Division',
                    gradient: 'linear-gradient(135deg, #fb6e27 0%, #e0530c 100%)',
                    accent: '#fb6e27',
                    lightBg: 'rgba(251, 110, 39, 0.08)',
                  }
                  const match = OFFICIAL_DIVISIONS.find(
                    (o) =>
                      d.name.toLowerCase().includes(o.title.split(' ')[0].toLowerCase()) ||
                      o.title.toLowerCase().includes(d.name.split(' ')[0].toLowerCase()),
                  )

                  return (
                    <div className="contact-list-row" key={d.name}>
                      <div className="list-left">
                        <div className="list-avatar" style={{ background: theme.gradient }}>
                          {DIVISION_ICONS[d.name]}
                        </div>
                        <div>
                          <h4 className="list-title">{d.name}</h4>
                          <span className="list-badge">{theme.badgeText}</span>
                        </div>
                      </div>

                      <div className="list-actions-group">
                        {(() => {
                          const hasDedicatedWhatsApp = d.rows.some(([lbl]) =>
                            (lbl || '').toLowerCase().includes('whatsapp'),
                          )
                          return d.rows.map(([label, value], i) => {
                          const labelLower = (label || '').toLowerCase()
                          const isMail = labelLower.includes('mail') || value.includes('@')
                          const isWhatsAppOnly = labelLower.includes('whatsapp')
                          const isMobile = labelLower.includes('mobile')

                          if (isMail) {
                            return (
                              <a
                                key={i}
                                href={`mailto:${value}`}
                                className="btn-act btn-act-email list-act-btn"
                                title={`Email ${value}`}
                              >
                                <MailIcon className="act-icon" />
                                <span>Email</span>
                              </a>
                            )
                          }

                          const numbers = parseNumbers(value)
                          return numbers.map((num, nIdx) => {
                            const cleanTel = num.replace(/[^\d+]/g, '')
                            const cleanDigits = num.replace(/[^\d]/g, '')
                            const isWhatsApp =
                              !hasDedicatedWhatsApp &&
                              (isMobile || (cleanDigits.length === 12 && cleanDigits.startsWith('918')))

                            if (isWhatsAppOnly) {
                              return (
                                <a
                                  key={`${i}-${nIdx}`}
                                  href={`https://wa.me/${cleanDigits}`}
                                  target="_blank"
                                  rel="noreferrer"
                                  className="btn-act btn-act-whatsapp list-act-btn"
                                  title={`WhatsApp ${num}`}
                                >
                                  <WhatsAppIcon className="act-icon" />
                                  <span>{num}</span>
                                </a>
                              )
                            }

                            return (
                              <div key={`${i}-${nIdx}`} className="list-btn-pair">
                                <a
                                  href={`tel:${cleanTel}`}
                                  className="btn-act btn-act-call list-act-btn"
                                  title={`Call ${num}`}
                                >
                                  {isMobile ? (
                                    <MobileIcon className="act-icon" />
                                  ) : (
                                    <PhoneIcon className="act-icon" />
                                  )}
                                  <span>{num}</span>
                                </a>
                                {isWhatsApp && (
                                  <a
                                    href={`https://wa.me/${cleanDigits}`}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="btn-act btn-act-whatsapp list-act-btn"
                                    title={`WhatsApp ${num}`}
                                  >
                                    <WhatsAppIcon className="act-icon" />
                                    <span>WhatsApp</span>
                                  </a>
                                )}
                              </div>
                            )
                          })
                        })
                        })()}

                        {match && (
                          <Link to={match.path} className="dir-link list-view-link">
                            View Wing →
                          </Link>
                        )}
                      </div>
                    </div>
                  )
                })}
              </div>
            ) : (
              <div className="contact-dir-grid">
                {filteredDivisions.map((d) => {
                  const theme = DIVISION_THEMES[d.name] || {
                    badgeText: 'Official Division',
                    gradient: 'linear-gradient(135deg, #fb6e27 0%, #e0530c 100%)',
                    accent: '#fb6e27',
                    lightBg: 'rgba(251, 110, 39, 0.08)',
                  }
                  const match = OFFICIAL_DIVISIONS.find(
                    (o) =>
                      d.name.toLowerCase().includes(o.title.split(' ')[0].toLowerCase()) ||
                      o.title.toLowerCase().includes(d.name.split(' ')[0].toLowerCase()),
                  )

                  return (
                    <div
                      className="contact-dir-card"
                      key={d.name}
                      style={{ '--card-accent': theme.accent, '--card-light-bg': theme.lightBg }}
                    >
                      <div className="dir-card-header">
                        <div className="dir-title-group">
                          <div
                            className="dir-icon-avatar"
                            style={{ background: theme.gradient, color: '#fff' }}
                          >
                            {DIVISION_ICONS[d.name] || (
                              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <path d="M19 21V5a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1" />
                              </svg>
                            )}
                          </div>
                          <div>
                            <h4>{d.name}</h4>
                            <div className="status-badge-row">
                              <span className="live-pulse-dot" />
                              <span className="dir-badge-tag">{theme.badgeText}</span>
                            </div>
                          </div>
                        </div>
                        {match && (
                          <Link to={match.path} className="dir-link" title="Explore division">
                            View Wing →
                          </Link>
                        )}
                      </div>

                      <div className="dir-rows-container">
                        {(() => {
                          const hasDedicatedWhatsApp = d.rows.some(([lbl]) =>
                            (lbl || '').toLowerCase().includes('whatsapp'),
                          )
                          return d.rows.map(([label, value], i) => {
                          const labelLower = (label || '').toLowerCase()
                          const isMail = labelLower.includes('mail') || value.includes('@')
                          const isWhatsAppOnly = labelLower.includes('whatsapp')
                          const isMobile = labelLower.includes('mobile')

                          if (isMail) {
                            return (
                              <div key={`${d.name}-${i}`} className="dir-section-box">
                                <div className="dir-section-head">
                                  <MailIcon className="head-icon mail-icon-color" />
                                  <span>{label || 'MAIL ID'}</span>
                                </div>
                                <div className="dir-section-actions">
                                  <div className="action-row">
                                    <a
                                      href={`mailto:${value}`}
                                      className="btn-act btn-act-email"
                                      title={`Email ${value}`}
                                    >
                                      <MailIcon className="act-icon" />
                                      <span>Send Email</span>
                                    </a>
                                    <button
                                      className="btn-copy-mini"
                                      onClick={() => handleCopy(value, 'Email')}
                                      title={`Copy ${value}`}
                                    >
                                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="13" height="13">
                                        <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
                                        <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
                                      </svg>
                                    </button>
                                  </div>
                                </div>
                              </div>
                            )
                          }

                          const numbers = parseNumbers(value)

                          if (isWhatsAppOnly) {
                            return (
                              <div key={`${d.name}-${i}`} className="dir-section-box">
                                <div className="dir-section-head">
                                  <WhatsAppIcon className="head-icon whatsapp-icon-color" />
                                  <span>{label}</span>
                                </div>
                                <div className="dir-section-actions">
                                  {numbers.map((num, nIdx) => {
                                    const cleanDigits = num.replace(/[^\d]/g, '')
                                    return (
                                      <div key={nIdx} className="action-row">
                                        <a
                                          href={`https://wa.me/${cleanDigits}`}
                                          target="_blank"
                                          rel="noreferrer"
                                          className="btn-act btn-act-whatsapp btn-act-whatsapp-full"
                                          title={`WhatsApp ${num}`}
                                        >
                                          <WhatsAppIcon className="act-icon" />
                                          <span>{num}</span>
                                        </a>
                                        <button
                                          className="btn-copy-mini"
                                          onClick={() => handleCopy(num, `WhatsApp ${num}`)}
                                          title={`Copy ${num}`}
                                        >
                                          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="13" height="13">
                                            <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
                                            <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
                                          </svg>
                                        </button>
                                      </div>
                                    )
                                  })}
                                </div>
                              </div>
                            )
                          }

                          return (
                            <div key={`${d.name}-${i}`} className="dir-section-box">
                              <div className="dir-section-head">
                                {isMobile ? (
                                  <MobileIcon className="head-icon mobile-icon-color" />
                                ) : (
                                  <LandlineIcon className="head-icon landline-icon-color" />
                                )}
                                <span>{label}</span>
                              </div>
                              <div className="dir-section-actions">
                                {numbers.map((num, nIdx) => {
                                  const cleanTel = num.replace(/[^\d+]/g, '')
                                  const cleanDigits = num.replace(/[^\d]/g, '')
                                  const isWhatsApp =
                                    !hasDedicatedWhatsApp &&
                                    (isMobile || (cleanDigits.length === 12 && cleanDigits.startsWith('918')))

                                  return (
                                    <div key={nIdx} className="action-row">
                                      <a
                                        href={`tel:${cleanTel}`}
                                        className="btn-act btn-act-call"
                                        title={`Call ${num}`}
                                      >
                                        {isMobile ? (
                                          <MobileIcon className="act-icon" />
                                        ) : (
                                          <PhoneIcon className="act-icon" />
                                        )}
                                        <span>{num}</span>
                                      </a>
                                      {isWhatsApp && (
                                        <a
                                          href={`https://wa.me/${cleanDigits}`}
                                          target="_blank"
                                          rel="noreferrer"
                                          className="btn-act btn-act-whatsapp"
                                          title={`WhatsApp ${num}`}
                                        >
                                          <WhatsAppIcon className="act-icon" />
                                          <span>WhatsApp</span>
                                        </a>
                                      )}
                                      <button
                                        className="btn-copy-mini"
                                        onClick={() => handleCopy(num, `Phone ${num}`)}
                                        title={`Copy ${num}`}
                                      >
                                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="13" height="13">
                                          <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
                                          <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
                                        </svg>
                                      </button>
                                    </div>
                                  )
                                })}
                              </div>
                            </div>
                          )
                        })
                        })()}
                      </div>
                    </div>
                  )
                })}
              </div>
            )}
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
