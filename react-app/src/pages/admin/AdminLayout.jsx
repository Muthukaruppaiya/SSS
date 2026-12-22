import { useEffect, useState } from 'react'
import { Link, NavLink, Outlet, useNavigate } from 'react-router-dom'
import { apiFetch, setAdminToken } from '../../api'
import { useSiteImage } from '../../context/SiteImages'
import '../../styles/admin.css'

export default function AdminLayout() {
  const navigate = useNavigate()
  const { slots, documents, reload } = useSiteImage()
  const [username, setUsername] = useState('')

  useEffect(() => {
    apiFetch('/api/auth/me')
      .then((data) => setUsername(data.username))
      .catch(() => {
        setAdminToken('')
        navigate('/admin/login', { replace: true })
      })
  }, [navigate])

  const logout = () => {
    setAdminToken('')
    navigate('/admin/login', { replace: true })
  }

  const totalSlots = slots.length || 0
  const customUploadsCount = slots.filter((s) => Boolean(s.url)).length
  const bannerSlotsCount = slots.filter(
    (s) => s.section === 'Home Banners' || s.section === 'Home banners',
  ).length
  const journalSlotsCount = slots.filter((s) => s.section === 'Journal').length

  return (
    <div className="admin-shell">
      <header className="admin-topbar">
        <div className="admin-brand">
          <div className="admin-brand-icon">SSS</div>
          <div>
            <div className="admin-kicker">Shanthi Social Services</div>
            <h1>Admin Control Centre</h1>
            <nav className="admin-nav">
              <NavLink to="/admin" end>
                🖼️ Image Manager ({totalSlots})
              </NavLink>
              <NavLink to="/admin/documents">
                📄 Document Manager
              </NavLink>
              <NavLink to="/admin/jobs">
                Job Openings
              </NavLink>
              <NavLink to="/admin/applications">
                Applications
              </NavLink>
              <NavLink to="/admin/donors">
                Blood Donors
              </NavLink>
            </nav>
          </div>
        </div>

        <div className="admin-topbar-stats">
          <div className="admin-stat-item">
            <span className="admin-stat-val">{customUploadsCount}</span>
            <span className="admin-stat-lbl">Custom Uploads</span>
          </div>
          <div className="admin-stat-divider" />
          <div className="admin-stat-item">
            <span className="admin-stat-val">{bannerSlotsCount}</span>
            <span className="admin-stat-lbl">Banner Slots</span>
          </div>
          <div className="admin-stat-divider" />
          <div className="admin-stat-item">
            <span className="admin-stat-val">{journalSlotsCount}</span>
            <span className="admin-stat-lbl">Journal Slots</span>
          </div>
        </div>

        <div className="admin-topbar-actions">
          <span className="admin-user-chip">
            <span className="admin-user-dot" />
            {username || 'Admin'}
          </span>
          <Link to="/" className="admin-btn ghost sm" target="_blank">
            View Site
          </Link>
          <button type="button" className="admin-btn ghost sm" onClick={reload} title="Reload site configuration">
            Sync
          </button>
          <button type="button" className="admin-btn sm" onClick={logout}>
            Logout
          </button>
        </div>
      </header>
      <div className="admin-content">
        <Outlet />
      </div>
    </div>
  )
}
