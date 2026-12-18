import { useEffect, useMemo, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { Link } from 'react-router-dom'
import ServiceIcon from '../shared/ServiceIcon'
import { useSiteImage } from '../../context/SiteImages'
import { JOURNEY_INTRO, JOURNEY_PHASES, JOURNEY_PILLARS } from '../../data/journey'

const STOPS = JOURNEY_PHASES.flatMap((phase) => phase.items.map((item) => ({ ...item, phase })))

const STATS = [
  { value: '30', label: 'Years of Service' },
  { value: String(JOURNEY_PHASES.length), label: 'Phases of Growth' },
  { value: String(STOPS.length), label: 'Milestones' },
  { value: '25,000+', label: 'People Served Daily' },
]

function columnsFor(width) {
  if (width >= 1200) return 7
  if (width >= 992) return 5
  if (width >= 768) return 4
  return 1
}

function useColumns() {
  const [cols, setCols] = useState(() => (typeof window === 'undefined' ? 7 : columnsFor(window.innerWidth)))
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

function StopThumb({ item, iconSize = 32 }) {
  const { resolveImage } = useSiteImage()
  if (item.image) {
    return <img src={resolveImage(item.image)} alt={item.title} loading="lazy" />
  }
  return (
    <span className="sjr-thumb-icon">
      <ServiceIcon slug={item.icon} size={iconSize} color="#fff" />
    </span>
  )
}

function Stop({ item, index, onOpen }) {
  return (
    <button
      type="button"
      className={`sjr-stop${item.upcoming ? ' is-upcoming' : ''}`}
      style={{ '--c': item.phase.color }}
      data-phase={item.phase.id}
      onClick={() => onOpen(index)}
    >
      <span className="sjr-bubble">{item.year}</span>
      <span className="sjr-stem" aria-hidden="true" />
      <span className="sjr-card">
        <span className="sjr-thumb">
          <StopThumb item={item} />
          <span className="sjr-thumb-icon-badge" aria-hidden="true">
            <ServiceIcon slug={item.icon} size={14} />
          </span>
          {item.upcoming ? <span className="sjr-planned">Planned</span> : null}
        </span>
        <span className="sjr-card-body">
          <span className="sjr-title">{item.title}</span>
          <span className="sjr-date">{item.date}</span>
          <span className="sjr-text">{item.summary}</span>
          <span className="sjr-more">Read story →</span>
        </span>
      </span>
    </button>
  )
}

function Road({ onOpen }) {
  const cols = useColumns()
  const rows = useMemo(() => chunk(STOPS, cols), [cols])

  if (cols === 1) {
    return (
      <div className="sjr-road is-vertical">
        {STOPS.map((item, i) => (
          <Stop key={`${item.date}-${item.title}`} item={item} index={i} onOpen={onOpen} />
        ))}
      </div>
    )
  }

  let offset = 0
  return (
    <div className="sjr-road" style={{ '--cols': cols }}>
      {rows.map((row, r) => {
        const start = offset
        offset += row.length
        const reverse = r % 2 === 1
        const last = r === rows.length - 1
        const lineColors = row.map((item) => item.phase.color)
        const gradient = `linear-gradient(${reverse ? 270 : 90}deg, ${lineColors.join(', ')})`
        return (
          <div
            key={r}
            className={`sjr-row${reverse ? ' is-reverse' : ''}${last ? ' is-last' : ''}`}
            style={{ '--filled': row.length, '--line': gradient, '--turn': lineColors[lineColors.length - 1] }}
          >
            {row.map((item, i) => (
              <Stop
                key={`${item.date}-${item.title}`}
                item={item}
                index={start + i}
                onOpen={onOpen}
              />
            ))}
            {!last ? <span className={`sjr-turn ${reverse ? 'is-left' : 'is-right'}`} aria-hidden="true" /> : null}
          </div>
        )
      })}
    </div>
  )
}

function StopModal({ index, onClose, onStep }) {
  const item = STOPS[index]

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
    <div className="sjr-modal" onClick={onClose} role="dialog" aria-modal="true" aria-label={item.title}>
      <div className="sjr-modal-card" style={{ '--c': item.phase.color }} onClick={(e) => e.stopPropagation()}>
        <button type="button" className="sjr-modal-close" onClick={onClose} aria-label="Close">
          ×
        </button>
        <div className="sjr-modal-media">
          <StopThumb item={item} iconSize={64} />
          <span className="sjr-modal-year">{item.year}</span>
        </div>
        <div className="sjr-modal-body">
          <span className="sjr-modal-phase">
            Phase {item.phase.number} · {item.phase.title}
          </span>
          <h3>{item.title}</h3>
          <span className="sjr-modal-date">
            <ServiceIcon slug={item.icon} size={15} />
            {item.date}
            {item.upcoming ? <em>Planned</em> : null}
          </span>
          <p>{item.detail}</p>
          <div className="sjr-modal-nav">
            <button type="button" onClick={() => onStep(-1)} disabled={index === 0}>
              ‹ Previous
            </button>
            <span>
              {index + 1} / {STOPS.length}
            </span>
            <button type="button" onClick={() => onStep(1)} disabled={index === STOPS.length - 1}>
              Next ›
            </button>
          </div>
        </div>
      </div>
    </div>,
    document.body,
  )
}

export default function JourneyTimeline({ compact = false }) {
  const [openIndex, setOpenIndex] = useState(-1)
  const rootRef = useRef(null)

  const step = (dir) => setOpenIndex((i) => Math.min(STOPS.length - 1, Math.max(0, i + dir)))

  return (
    <section id="timeline" ref={rootRef} className={`sjr section-pad${compact ? ' is-compact' : ''}`}>
      <div className="container">
        <header className="sjr-head">
          <span className="sjr-kicker">Shanthi Social Services</span>
          <h2 className="sjr-title-main">Our Journey of Service</h2>
          <p className="sjr-strap">
            <span>Touching Lives</span>
            <span>Building Communities</span>
            <span className="sjr-years">1996 – 2026</span>
          </p>
          <p className="sjr-script is-top">For a Healthier, Happier and Stronger Society</p>
        </header>

        <div className="sjr-stats">
          {STATS.map((s) => (
            <div className="sjr-stat" key={s.label}>
              <strong>{s.value}</strong>
              <span>{s.label}</span>
            </div>
          ))}
        </div>

        {!compact ? (
          <div className="sjr-intro">
            <span className="sjr-intro-mark" aria-hidden="true">
              &ldquo;
            </span>
            <div>
              {JOURNEY_INTRO.map((para) => (
                <p key={para.slice(0, 24)}>{para}</p>
              ))}
            </div>
          </div>
        ) : null}

        <Road onOpen={setOpenIndex} />

        <p className="sjr-continues">…and the journey continues</p>

        <div className="sjr-pillars">
          {JOURNEY_PILLARS.map((pillar) => (
            <div className="sjr-pillar" key={pillar.title} title={pillar.text}>
              <span className="sjr-pillar-icon">
                <ServiceIcon slug={pillar.icon} size={24} color="#fff" />
              </span>
              <strong>{pillar.title}</strong>
              {!compact ? <small>{pillar.text}</small> : null}
            </div>
          ))}
          <p className="sjr-script is-bottom">Service with Compassion for a Better Tomorrow</p>
        </div>

        {compact ? (
          <div className="sjr-actions">
            <Link to="/about/journey" className="btn btn-primary">
              Explore the Full Journey
            </Link>
          </div>
        ) : (
          <div className="sjr-principle">
            <span className="sjr-principle-label">Our Guiding Principle</span>
            <p className="sjr-principle-quote">
              Service with Compassion. Quality with Affordability. Progress with Purpose.
            </p>
            <p className="sjr-principle-text">
              Shanthi Social Services continues to build on its founding vision: to serve humanity by making essential
              services accessible to all, with dignity, care and commitment.
            </p>
          </div>
        )}
      </div>

      {openIndex >= 0 ? <StopModal index={openIndex} onClose={() => setOpenIndex(-1)} onStep={step} /> : null}
    </section>
  )
}
