import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'

const QUICK_ITEMS = [
  {
    id: 'medicine-web',
    label: 'Medicine Web Order',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#ec4899" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="m10.5 20.5 10-10a4.95 4.95 0 1 0-7-7l-10 10a4.95 4.95 0 1 0 7 7Z" />
        <path d="m8.5 8.5 7 7" />
      </svg>
    ),
    href: 'https://app.ssscbe.org/auth/landing',
    external: true,
  },
  {
    id: 'medicine-whatsapp',
    label: 'Medicine - Whatsapp Order',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="#25D366">
        <path d="M12.012 2c-5.506 0-9.989 4.478-9.99 9.984 0 1.76.459 3.474 1.33 4.982L2 22l5.176-1.348c1.458.794 3.104 1.215 4.835 1.216h.005c5.506 0 9.989-4.478 9.99-9.984 0-2.667-1.039-5.174-2.926-7.06A9.923 9.923 0 0 0 12.012 2zm4.563 14.124c-.25.703-1.428 1.292-1.97 1.376-.507.08-1.148.114-1.852-.116-.427-.14-.975-.326-1.673-.638-2.946-1.274-4.86-4.24-5.007-4.436-.146-.195-1.198-1.593-1.198-3.04 0-1.446.76-2.157 1.03-2.45.25-.27.66-.39.99-.39.12 0 .227.006.325.01.285.012.428.027.616.477.197.47.67 1.622.728 1.74.06.117.1.255.02.41-.08.166-.12.27-.237.415-.12.146-.25.325-.357.437-.12.13-.244.27-.105.53.14.26.623 1.028 1.337 1.664.92.82 1.698 1.074 1.958 1.194.26.12.41.1.56-.06.15-.16.65-.76.82-1.02.17-.26.35-.22.58-.13.23.09 1.47.69 1.72.82.25.13.42.19.48.3.06.11.06.64-.19 1.26z" />
      </svg>
    ),
    href: 'https://wa.me/917338865789',
    external: true,
  },
  {
    id: 'medicine-app',
    label: 'Medicine - Mobile App',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#2563eb" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="7" y="2" width="10" height="20" rx="2" />
        <line x1="12" y1="18" x2="12.01" y2="18" />
      </svg>
    ),
    href: 'https://play.google.com/store/apps/details?id=com.sss.sss_pharmacy',
    external: true,
  },
  {
    id: 'clinical-report',
    label: 'Clinical Report',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#8b5cf6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z" />
        <polyline points="14 2 14 8 20 8" />
        <path d="M8 13h8" />
        <path d="M8 17h8" />
      </svg>
    ),
    href: 'http://app.ssscbe.org:8080/SSSLabResults/',
    external: true,
  },
  {
    id: 'blood',
    label: 'Donate Blood',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="#ef4444" stroke="#ef4444" strokeWidth="1">
        <path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z" />
      </svg>
    ),
    to: '/services/blood-bank/donate',
    external: false,
  },
  {
    id: 'jobs',
    label: 'Job Opportunities',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#78350f" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="7" width="20" height="14" rx="2" ry="2" />
        <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
      </svg>
    ),
    to: '/career',
    external: false,
  },
  {
    id: 'feedback',
    label: 'Feedback',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#06b6d4" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
      </svg>
    ),
    to: '/contact',
    scrollTo: 'feedback-form',
    external: false,
  },
]

const canHover = () =>
  typeof window !== 'undefined' && window.matchMedia('(hover: hover) and (pointer: fine)').matches

export default function QuickAccess() {
  const [collapsed, setCollapsed] = useState(true)
  const navigate = useNavigate()
  const { pathname } = useLocation()

  const handleInternalClick = (e, item) => {
    setCollapsed(true)
    if (!item.scrollTo) return
    e.preventDefault()
    if (pathname === item.to) {
      const el = document.getElementById(item.scrollTo)
      if (el) {
        const top = Math.max(0, el.getBoundingClientRect().top + window.scrollY - 110)
        window.scrollTo({ top, behavior: 'smooth' })
        return
      }
    }
    navigate(item.to, { state: { scrollTo: item.scrollTo, ts: Date.now() } })
  }

  return (
    <aside
      className={`quick-access-sidebar ${collapsed ? 'is-collapsed' : 'is-expanded'}`}
      onMouseLeave={() => canHover() && setCollapsed(true)}
    >
      {/* Vertical Collapsed Tab - Matching user reference image */}
      <button
        type="button"
        className="quick-access-tab-btn"
        onMouseEnter={() => canHover() && setCollapsed(false)}
        onClick={() => setCollapsed(!collapsed)}
        aria-label={collapsed ? 'Open Quick Access' : 'Close Quick Access'}
        title={collapsed ? 'Hover or Click to Open' : 'Minimize'}
      >
        <span className="tab-vertical-label">QUICK ACCESS</span>
        <span className="tab-arrow-pointer">{collapsed ? '◀' : '▶'}</span>
      </button>

      {/* Main Quick Access Card Box */}
      <div className="quick-access-card-container">
        <div className="quick-access-card-header">
          <h3>Quick Access</h3>
          <button
            type="button"
            className="quick-access-close-btn"
            onClick={() => setCollapsed(true)}
            aria-label="Close"
          >
            ✕
          </button>
        </div>

        <ul className="quick-access-items-list">
          {QUICK_ITEMS.map((item) => {
            const inner = (
              <>
                <span className="item-icon-box">{item.icon}</span>
                <span className="item-text-label">{item.label}</span>
              </>
            )

            return (
              <li key={item.id} className="item-row">
                {item.external ? (
                  <a href={item.href} target="_blank" rel="noreferrer" className="item-action-link">
                    {inner}
                  </a>
                ) : (
                  <Link
                    to={item.to}
                    state={item.scrollTo ? { scrollTo: item.scrollTo } : undefined}
                    className="item-action-link"
                    onClick={(e) => handleInternalClick(e, item)}
                  >
                    {inner}
                  </Link>
                )}
              </li>
            )
          })}
        </ul>
      </div>
    </aside>
  )
}
