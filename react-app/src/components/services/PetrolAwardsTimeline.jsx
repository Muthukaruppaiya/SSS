import { useEffect, useMemo, useState } from 'react'
import { createPortal } from 'react-dom'
import { PETROL_AWARDS } from '../../data/petrolAwards'

const STATS = [
  { value: '19 Years', label: '2005–06 to 2023–24' },
  { value: String(PETROL_AWARDS.length), label: 'Annual Milestones' },
  { value: 'Rank #1', label: 'All-India MS Offtake' },
  { value: 'RO-1 & RO-2', label: 'Honoured Outlets' },
]

const FILTERS = [
  { id: 'all', label: 'All Milestones', count: PETROL_AWARDS.length },
  { id: 'divisional', label: 'Divisional & State', count: PETROL_AWARDS.filter((a) => a.category === 'divisional').length },
  { id: 'clubs', label: "Gold Circle & Chairman's Club", count: PETROL_AWARDS.filter((a) => a.category === 'clubs').length },
  { id: 'national', label: 'All-India #1 & National', count: PETROL_AWARDS.filter((a) => a.category === 'national').length },
]

const HONOUR_SHORTCUTS = [
  { year: '2010-11', label: 'Gold Circle' },
  { year: '2012-13', label: "Chairman's Club" },
  { year: '2020-21', label: 'Elite Dhruva' },
  { year: '2022-23', label: 'XP95 India #1' },
  { year: '2023-24', label: "Chairman's Panel" },
]

const EXCELLENCE_PILLARS = [
  { icon: 'chart', title: 'Consistent Growth', text: '19 years of sustained volume and lubricant excellence.' },
  { icon: 'star', title: 'Customer Focus', text: 'Serving 11,000+ motorists daily across RO-1 and RO-2.' },
  { icon: 'automation', title: 'Operational Excellence', text: 'Fully automated NANF dispensing and accurate billing.' },
  { icon: 'medal', title: 'Trusted IOCL Partnership', text: 'Gold Circle, Elite Dhruva, and Chairman’s Panel member.' },
  { icon: 'trophy', title: 'National Recognition', text: 'Multiple All-India Rank No. 1 honours in MS & XP95.' },
]

function AwardIcon({ type, size = 14 }) {
  switch (type) {
    case 'chart':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M3 3v18h18" />
          <path d="m7 14 4-4 4 3 5-6" />
        </svg>
      )
    case 'automation':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="2" y="3" width="20" height="14" rx="2" />
          <path d="M8 21h8" />
          <path d="M12 17v4" />
        </svg>
      )
    case 'nozzle':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M3 22V6a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v16" />
          <path d="M13 10h2a2 2 0 0 1 2 2v5a2 2 0 0 0 4 0V8l-3-3" />
          <path d="M6 8h4" />
        </svg>
      )
    case 'medal':
    case 'rank1':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="8" r="6" />
          <path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11" />
        </svg>
      )
    case 'star':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
        </svg>
      )
    case 'oil':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z" />
        </svg>
      )
    default:
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6" />
          <path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18" />
          <path d="M4 22h16" />
          <path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22" />
          <path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22" />
          <path d="M18 2H6v7a6 6 0 0 0 12 0V2Z" />
        </svg>
      )
  }
}

function CheckMini() {
  return (
    <svg className="petrol-check-ico" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <polyline points="20 6 9 17 4 12" />
    </svg>
  )
}

function columnsFor(width) {
  if (width >= 1024) return 4
  if (width >= 640) return 2
  return 1
}

function useColumns() {
  const [cols, setCols] = useState(() => (typeof window === 'undefined' ? 4 : columnsFor(window.innerWidth)))
  useEffect(() => {
    const onResize = () => setCols(columnsFor(window.innerWidth))
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [])
  return cols
}

function chunk(list, size) {
  const rows = []
  for (let i = 0; i < list.length; i += size) rows.push(list.slice(i, i + size))
  return rows
}

function AwardStop({ item, index, filter, resolveImage, onOpen }) {
  const isDim = filter !== 'all' && item.category !== filter
  const isActive = filter !== 'all' && item.category === filter
  const isMarquee = item.category === 'national' || item.year === '2012-13'

  return (
    <button
      type="button"
      className={`sjr-stop petrol-award-stop${isDim ? ' is-dim' : ''}${isActive ? ' is-active' : ''}${isMarquee ? ' is-marquee' : ''}`}
      style={{ '--c': item.color }}
      onClick={() => onOpen(index)}
    >
      <span className="sjr-bubble">{item.year}</span>
      <span className="sjr-stem" aria-hidden="true" />
      <span className="sjr-card">
        <span className="sjr-thumb petrol-award-thumb">
          <img src={resolveImage(`/${item.imageKey}`)} alt={`${item.year} — ${item.title}`} loading="lazy" />
          <span className="petrol-thumb-scrim" aria-hidden="true" />
          <span className="sjr-thumb-icon-badge" aria-hidden="true">
            <AwardIcon type={item.icon} size={14} />
          </span>
          <span className="petrol-award-tag">{item.badge}</span>
        </span>
        <span className="sjr-card-body">
          <span className="sjr-title">{item.title}</span>
          <ul className="petrol-award-list">
            {item.bullets.map((b) => (
              <li key={b}>
                <span className="petrol-check-dot">
                  <CheckMini />
                </span>
                <span>{b}</span>
              </li>
            ))}
          </ul>
          <span className="petrol-card-footer">
            <span className="petrol-step-num">Milestone #{String(index + 1).padStart(2, '0')}</span>
            <span className="sjr-more">Details →</span>
          </span>
        </span>
      </span>
    </button>
  )
}

function AwardModal({ index, resolveImage, onClose, onStep }) {
  const item = PETROL_AWARDS[index]

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowRight') onStep(1)
      if (e.key === 'ArrowLeft') onStep(-1)
    }
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = prev
      window.removeEventListener('keydown', onKey)
    }
  }, [onClose, onStep])

  return createPortal(
    <div className="sjr-modal" onClick={onClose} role="dialog" aria-modal="true" aria-label={`IOCL Awards ${item.year}`}>
      <div className="sjr-modal-card" style={{ '--c': item.color }} onClick={(e) => e.stopPropagation()}>
        <button type="button" className="sjr-modal-close" onClick={onClose} aria-label="Close">
          ×
        </button>
        <div className="sjr-modal-media">
          <img src={resolveImage(`/${item.imageKey}`)} alt={`SSS IOCL Petrol Bunk ${item.year}`} />
          <span className="sjr-modal-year">{item.year}</span>
        </div>
        <div className="sjr-modal-body">
          <span className="sjr-modal-phase">IOCL Fuel Retail Division · FY {item.year}</span>
          <h3>{item.title}</h3>
          <span className="sjr-modal-date">
            <AwardIcon type={item.icon} size={15} />
            {item.badge}
          </span>
          <ul className="petrol-award-modal-list">
            {item.bullets.map((b) => (
              <li key={b}>{b}</li>
            ))}
          </ul>
          <div className="sjr-modal-nav">
            <button type="button" onClick={() => onStep(-1)} disabled={index === 0}>
              ‹ Previous
            </button>
            <span>
              {index + 1} / {PETROL_AWARDS.length}
            </span>
            <button type="button" onClick={() => onStep(1)} disabled={index === PETROL_AWARDS.length - 1}>
              Next ›
            </button>
          </div>
        </div>
      </div>
    </div>,
    document.body,
  )
}

export default function PetrolAwardsTimeline({ resolveImage }) {
  const cols = useColumns()
  const rows = useMemo(() => chunk(PETROL_AWARDS, cols), [cols])
  const [filter, setFilter] = useState('all')
  const [openIndex, setOpenIndex] = useState(-1)

  const step = (dir) => setOpenIndex((i) => Math.min(PETROL_AWARDS.length - 1, Math.max(0, i + dir)))
  const openByYear = (year) => {
    const idx = PETROL_AWARDS.findIndex((a) => a.year === year)
    if (idx >= 0) setOpenIndex(idx)
  }

  let offset = 0

  return (
    <section className="sjr petrol-awards-section section-pad" aria-label="IOCL Awards and Achievements Timeline">
      <div className="container">
        <header className="sjr-head">
          <span className="sjr-kicker">IOCL Recognised · Fuel Retail Division</span>
          <h2 className="sjr-title-main">Awards &amp; Achievements</h2>
          <p className="sjr-strap">
            <span>Divisional</span>
            <span>State &amp; National Honours</span>
            <span className="sjr-years">2005–06 – 2023–24</span>
          </p>
          <p className="sjr-script is-top">A Journey of Excellence Recognised by Indian Oil Corporation Limited</p>
        </header>

        <div className="sjr-stats">
          {STATS.map((s) => (
            <div className="sjr-stat" key={s.label}>
              <strong>{s.value}</strong>
              <span>{s.label}</span>
            </div>
          ))}
        </div>

        <div className="petrol-honours-ribbon" aria-label="Key IOCL Honours">
          <span className="petrol-honours-label">Key Honours:</span>
          {HONOUR_SHORTCUTS.map((h) => (
            <button
              key={h.year}
              type="button"
              className="petrol-honour-chip"
              onClick={() => openByYear(h.year)}
              title={`View ${h.year} — ${h.label}`}
            >
              <AwardIcon type="trophy" size={12} />
              <span>{h.label}</span>
              <em>{h.year}</em>
            </button>
          ))}
        </div>

        <div className="petrol-awards-filters" role="group" aria-label="Filter milestones by honour level">
          {FILTERS.map((f) => (
            <button
              key={f.id}
              type="button"
              className={`petrol-filter-pill${filter === f.id ? ' is-active' : ''}`}
              onClick={() => setFilter(f.id)}
            >
              <span>{f.label}</span>
              <strong>{f.count}</strong>
            </button>
          ))}
        </div>

        {cols === 1 ? (
          <div className="sjr-road is-vertical">
            {PETROL_AWARDS.map((item, i) => (
              <AwardStop
                key={item.year}
                item={item}
                index={i}
                filter={filter}
                resolveImage={resolveImage}
                onOpen={setOpenIndex}
              />
            ))}
          </div>
        ) : (
          <div className="sjr-road" style={{ '--cols': cols }}>
            {rows.map((row, r) => {
              const start = offset
              offset += row.length
              const reverse = r % 2 === 1
              const last = r === rows.length - 1
              const lineColors = row.map((item) => item.color)
              const gradient = `linear-gradient(${reverse ? 270 : 90}deg, ${lineColors.join(', ')})`
              return (
                <div
                  key={r}
                  className={`sjr-row${reverse ? ' is-reverse' : ''}${last ? ' is-last' : ''}`}
                  style={{ '--filled': row.length, '--line': gradient, '--turn': lineColors[lineColors.length - 1] }}
                >
                  {row.map((item, i) => (
                    <AwardStop
                      key={item.year}
                      item={item}
                      index={start + i}
                      filter={filter}
                      resolveImage={resolveImage}
                      onOpen={setOpenIndex}
                    />
                  ))}
                  {!last ? (
                    <span className={`sjr-turn ${reverse ? 'is-left' : 'is-right'}`} aria-hidden="true">
                      <span className="petrol-turn-chevron">{reverse ? '↓' : '↓'}</span>
                    </span>
                  ) : null}
                </div>
              )
            })}
          </div>
        )}

        <p className="sjr-continues">…fueling a better tomorrow</p>

        <div className="sjr-pillars">
          {EXCELLENCE_PILLARS.map((pillar) => (
            <div className="sjr-pillar" key={pillar.title} title={pillar.text}>
              <span className="sjr-pillar-icon">
                <AwardIcon type={pillar.icon} size={22} />
              </span>
              <strong>{pillar.title}</strong>
              <small>{pillar.text}</small>
            </div>
          ))}
          <p className="sjr-script is-bottom">Driven by Performance · Committed to Service</p>
        </div>
      </div>

      {openIndex >= 0 ? (
        <AwardModal
          index={openIndex}
          resolveImage={resolveImage}
          onClose={() => setOpenIndex(-1)}
          onStep={step}
        />
      ) : null}
    </section>
  )
}
